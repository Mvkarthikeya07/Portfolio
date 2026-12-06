import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { PATENTS, PUBLICATIONS, STATIONS, LightingMood, StationId } from '../data/portfolioData';
import {
  SimMode,
  createBrushedMetalTexture,
  createExperienceBoardTexture,
  createFloorGridTexture,
  createJournalCoverTexture,
  createLiveMainScreen,
  createPCBTexture,
  createPaddleRubberBumpTexture,
  createPatentPlaqueTexture,
  createSideScreenTexture,
  createTTNetTexture,
  createVolunteeringBoardTexture,
  createWalnutWoodTexture,
} from './textures';

export interface ProjectedPin {
  id: StationId;
  x: number;
  y: number;
  visible: boolean;
}

export interface PortfolioSceneCallbacks {
  onSelectStation: (id: StationId) => void;
  onHoverStation: (id: StationId | null) => void;
  onPinsUpdate: (pins: ProjectedPin[]) => void;
  onReady: () => void;
}

export class PortfolioScene {
  private container: HTMLElement;
  private callbacks: PortfolioSceneCallbacks;

  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private composer: EffectComposer;
  private bloomPass: UnrealBloomPass;
  private controls: OrbitControls;
  private pmremGenerator: THREE.PMREMGenerator;
  private envRT: THREE.WebGLRenderTarget;

  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2(-99, -99);
  private pointerDownPos = { x: 0, y: 0 };
  private interactiveRoots: Map<THREE.Object3D, StationId> = new Map();

  private clock = new THREE.Clock();
  private rafId = 0;
  private disposed = false;

  // Camera transition state
  private isTransitioning = false;
  private transitionProgress = 0;
  private transitionDuration = 1.15;
  private camStart = new THREE.Vector3();
  private camEnd = new THREE.Vector3();
  private targetStart = new THREE.Vector3();
  private targetEnd = new THREE.Vector3();

  // Live animated scene objects
  private mainScreen = createLiveMainScreen();
  private simMode: SimMode = 'vision';
  private activeStation: StationId = 'overview';
  private hoveredStation: StationId | null = null;

  private neuralCoreGroup = new THREE.Group();
  private agentRings: THREE.Mesh[] = [];
  private visionCars: THREE.Group[] = [];
  private livenessPlane!: THREE.Mesh;
  private ttBall!: THREE.Mesh;
  private ttPaddleGroup = new THREE.Group();
  private patentMeshes: THREE.Mesh[] = [];
  private gpuFans: THREE.Mesh[] = [];
  private ambientParticles!: THREE.Points;

  // Lighting refs for mood switching
  private keyLight!: THREE.SpotLight;
  private rimLight!: THREE.PointLight;
  private hemiLight!: THREE.HemisphereLight;
  private deskGlowStrip!: THREE.MeshStandardMaterial;

  private disposables: Array<{ dispose: () => void }> = [];

  constructor(container: HTMLElement, callbacks: PortfolioSceneCallbacks) {
    this.container = container;
    this.callbacks = callbacks;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#050811');
    this.scene.fog = new THREE.FogExp2('#050811', 0.042);

    this.camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 80);
    const overview = STATIONS[0];
    this.camera.position.set(...overview.cameraPos);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    container.appendChild(this.renderer.domElement);

    // Physically based studio environment reflections
    this.pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.envRT = this.pmremGenerator.fromScene(roomEnv, 0.04);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.65;
    roomEnv.dispose();

    // Post-processing with subtle realistic bloom
    this.composer = new EffectComposer(this.renderer);
    const renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(renderPass);

    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.34, 0.55, 0.82);
    this.composer.addPass(this.bloomPass);

    const outputPass = new OutputPass();
    this.composer.addPass(outputPass);

    // Smooth damped OrbitControls
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.set(...overview.targetPos);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.055;
    this.controls.maxPolarAngle = Math.PI * 0.485;
    this.controls.minPolarAngle = 0.2;
    this.controls.minDistance = 2.0;
    this.controls.maxDistance = 15.5;
    this.controls.rotateSpeed = 0.72;
    this.controls.zoomSpeed = 0.85;

    this.controls.addEventListener('start', () => {
      // Allow user drag to immediately interrupt scripted fly-to
      this.isTransitioning = false;
    });

    this.track(this.mainScreen.texture);
    this.buildLighting();
    this.buildArchitecture();
    this.buildCommandCore();
    this.buildPatentVault();
    this.buildResearchLibrary();
    this.buildEdgeVisionRig();
    this.buildExperienceWall();
    this.buildVolunteeringWall();
    this.buildAthleticsCorner();
    this.buildAmbientParticles();

    this.bindEvents();
    this.animate();

    // Signal ready on next frame so initial render completes cleanly
    requestAnimationFrame(() => {
      if (!this.disposed) this.callbacks.onReady();
    });
  }

  private track<T extends { dispose: () => void }>(item: T): T {
    this.disposables.push(item);
    return item;
  }

  private registerInteractive(root: THREE.Object3D, stationId: StationId) {
    this.interactiveRoots.set(root, stationId);
  }

  private buildLighting() {
    this.hemiLight = new THREE.HemisphereLight('#7dd3fc', '#0f172a', 0.45);
    this.scene.add(this.hemiLight);

    // Warm overhead studio key light casting soft shadows
    this.keyLight = new THREE.SpotLight('#fff5e6', 46, 26, Math.PI * 0.32, 0.65, 1.4);
    this.keyLight.position.set(3.2, 7.6, 5.4);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(1024, 1024);
    this.keyLight.shadow.bias = -0.0004;
    this.scene.add(this.keyLight);

    // Cool cyan rim light behind desk
    this.rimLight = new THREE.PointLight('#38bdf8', 16, 16, 1.5);
    this.rimLight.position.set(-2.5, 3.8, -3.2);
    this.scene.add(this.rimLight);

    // Subtle indigo fill light from right
    const fillLight = new THREE.DirectionalLight('#818cf8', 0.85);
    fillLight.position.set(5.5, 3.0, -2.5);
    this.scene.add(fillLight);

    // Local gallery lights for Patent & Publication pedestals
    const patentSpot = new THREE.SpotLight('#38bdf8', 18, 8, Math.PI * 0.25, 0.7, 1.4);
    patentSpot.position.set(-2.85, 4.4, 1.4);
    patentSpot.target.position.set(-2.85, 1.2, -0.15);
    this.scene.add(patentSpot, patentSpot.target);

    const pubSpot = new THREE.SpotLight('#fde68a', 18, 8, Math.PI * 0.25, 0.7, 1.4);
    pubSpot.position.set(2.85, 4.4, 1.4);
    pubSpot.target.position.set(2.85, 1.2, -0.25);
    this.scene.add(pubSpot, pubSpot.target);
  }

  private buildArchitecture() {
    const floorTex = this.track(createFloorGridTexture());
    const floorMat = this.track(
      new THREE.MeshStandardMaterial({
        map: floorTex,
        color: '#94a3b8',
        metalness: 0.3,
        roughness: 0.38,
      })
    );
    const floor = new THREE.Mesh(this.track(new THREE.CircleGeometry(22, 64)), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Subtle glowing floor boundary ring
    const ringGeo = this.track(new THREE.RingGeometry(4.95, 5.0, 96));
    const ringMat = this.track(
      new THREE.MeshBasicMaterial({
        color: '#38bdf8',
        transparent: true,
        opacity: 0.16,
        side: THREE.DoubleSide,
      })
    );
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.004;
    this.scene.add(ring);

    // Architectural curved rear acoustic backdrop wall
    const wallMat = this.track(
      new THREE.MeshStandardMaterial({
        color: '#0c1322',
        metalness: 0.2,
        roughness: 0.78,
      })
    );
    const backWall = new THREE.Mesh(this.track(new THREE.BoxGeometry(11.5, 4.6, 0.24)), wallMat);
    backWall.position.set(0, 2.3, -2.55);
    backWall.receiveShadow = true;
    this.scene.add(backWall);

    // Architectural vertical dark-walnut/titanium fins along back wall
    const finGeo = this.track(new THREE.BoxGeometry(0.06, 4.3, 0.12));
    const finMat = this.track(
      new THREE.MeshStandardMaterial({
        color: '#1e293b',
        metalness: 0.65,
        roughness: 0.35,
      })
    );
    const fins = new THREE.InstancedMesh(finGeo, finMat, 28);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 28; i++) {
      dummy.position.set(-5.2 + i * 0.385, 2.25, -2.4);
      dummy.updateMatrix();
      fins.setMatrixAt(i, dummy.matrix);
    }
    fins.castShadow = true;
    fins.receiveShadow = true;
    this.scene.add(fins);

    // Subtle LED cove light bar along top of wall
    this.deskGlowStrip = this.track(
      new THREE.MeshStandardMaterial({
        color: '#38bdf8',
        emissive: '#38bdf8',
        emissiveIntensity: 1.9,
        roughness: 0.2,
      })
    );
    const coveBar = new THREE.Mesh(this.track(new THREE.BoxGeometry(10.8, 0.035, 0.04)), this.deskGlowStrip);
    coveBar.position.set(0, 4.35, -2.35);
    this.scene.add(coveBar);
  }

  private buildCommandCore() {
    const group = new THREE.Group();
    this.scene.add(group);

    // Rich walnut wood-grain tabletop with brushed aluminum chamfered perimeter
    const walnut = createWalnutWoodTexture();
    this.track(walnut.map);
    this.track(walnut.roughnessMap);

    const brushedBump = this.track(createBrushedMetalTexture());

    const tabletopMat = this.track(
      new THREE.MeshPhysicalMaterial({
        map: walnut.map,
        roughnessMap: walnut.roughnessMap,
        color: '#8f6b56',
        metalness: 0.06,
        roughness: 0.42,
        clearcoat: 0.35,
        clearcoatRoughness: 0.28,
      })
    );
    const tabletop = new THREE.Mesh(this.track(new THREE.BoxGeometry(4.3, 0.075, 1.85)), tabletopMat);
    tabletop.position.set(0, 0.88, 0.22);
    tabletop.castShadow = true;
    tabletop.receiveShadow = true;
    group.add(tabletop);

    const trimMat = this.track(
      new THREE.MeshStandardMaterial({
        color: '#64748b',
        metalness: 0.88,
        roughness: 0.24,
        bumpMap: brushedBump,
        bumpScale: 0.002,
      })
    );
    const frontTrim = new THREE.Mesh(this.track(new THREE.BoxGeometry(4.32, 0.02, 0.02)), this.deskGlowStrip);
    frontTrim.position.set(0, 0.85, 1.145);
    group.add(frontTrim);

    // Desk legs with cross-brace
    const legGeo = this.track(new THREE.BoxGeometry(0.08, 0.86, 1.42));
    [-1.92, 1.92].forEach((lx) => {
      const leg = new THREE.Mesh(legGeo, trimMat);
      leg.position.set(lx, 0.43, 0.22);
      leg.castShadow = true;
      leg.receiveShadow = true;
      group.add(leg);
    });
    const crossbar = new THREE.Mesh(this.track(new THREE.BoxGeometry(3.84, 0.05, 0.06)), trimMat);
    crossbar.position.set(0, 0.32, -0.25);
    group.add(crossbar);

    // Desk mat with subtle stitched border
    const matMesh = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(1.62, 0.008, 0.66)),
      this.track(new THREE.MeshStandardMaterial({ color: '#090e1a', roughness: 0.9, metalness: 0.04 }))
    );
    matMesh.position.set(0.02, 0.922, 0.48);
    matMesh.receiveShadow = true;
    group.add(matMesh);

    // Dual Studio Monitor Speakers (left & right of main monitor)
    const speakerMat = this.track(
      new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.55, metalness: 0.15 })
    );
    const wooferMat = this.track(
      new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.42, metalness: 0.35 })
    );
    [-1.56, 1.56].forEach((sx) => {
      const spk = new THREE.Group();
      spk.position.set(sx, 1.07, -0.35);
      spk.rotation.y = sx < 0 ? 0.26 : -0.26;
      const cab = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.2, 0.3, 0.22)), speakerMat);
      cab.castShadow = true;
      spk.add(cab);
      const woofer = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.062, 0.04, 0.02, 24)), wooferMat);
      woofer.rotation.x = Math.PI / 2;
      woofer.position.set(0, -0.04, 0.105);
      spk.add(woofer);
      const tweeter = new THREE.Mesh(
        this.track(new THREE.SphereGeometry(0.022, 16, 16)),
        this.track(new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.7, roughness: 0.25 }))
      );
      tweeter.position.set(0, 0.075, 0.108);
      spk.add(tweeter);
      group.add(spk);
    });

    // Mini-ITX Tempered-Glass AI Workstation Tower (far left of desk)
    const pcGroup = new THREE.Group();
    pcGroup.position.set(-1.82, 1.15, 0.36);
    pcGroup.rotation.y = 0.28;
    const pcFrame = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(0.24, 0.44, 0.42)),
      this.track(new THREE.MeshStandardMaterial({ color: '#0f172a', metalness: 0.7, roughness: 0.3 }))
    );
    pcFrame.castShadow = true;
    pcGroup.add(pcFrame);

    // Tempered glass panel facing inward
    const pcGlass = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(0.012, 0.4, 0.38)),
      this.track(
        new THREE.MeshPhysicalMaterial({
          color: '#cbd5e1',
          transmission: 0.85,
          transparent: true,
          roughness: 0.08,
          ior: 1.5,
        })
      )
    );
    pcGlass.position.x = 0.122;
    pcGroup.add(pcGlass);

    // Internal GPU shroud & spinning glowing radiator fans
    const gpuBlock = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(0.14, 0.055, 0.28)),
      this.track(new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.85, roughness: 0.25 }))
    );
    gpuBlock.position.set(0.02, -0.05, 0);
    pcGroup.add(gpuBlock);

    [-0.1, 0.1].forEach((fz) => {
      const fanRing = new THREE.Mesh(
        this.track(new THREE.TorusGeometry(0.055, 0.008, 10, 24)),
        this.track(new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#38bdf8', emissiveIntensity: 1.6 }))
      );
      fanRing.rotation.y = Math.PI / 2;
      fanRing.position.set(0.09, 0.08, fz);
      pcGroup.add(fanRing);

      const fanBlades = new THREE.Mesh(
        this.track(new THREE.CylinderGeometry(0.048, 0.048, 0.01, 6)),
        this.track(new THREE.MeshStandardMaterial({ color: '#94a3b8', metalness: 0.6, roughness: 0.3 }))
      );
      fanBlades.rotation.z = Math.PI / 2;
      fanBlades.position.set(0.088, 0.08, fz);
      pcGroup.add(fanBlades);
      this.gpuFans.push(fanBlades);
    });
    group.add(pcGroup);

    // Research Notebook + Metal Pen + Matte Tumbler Mug on desk
    const notebook = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(0.22, 0.018, 0.29)),
      this.track(new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.72 }))
    );
    notebook.position.set(0.74, 0.928, 0.56);
    notebook.rotation.y = -0.18;
    notebook.castShadow = true;
    group.add(notebook);

    const pen = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.006, 0.006, 0.16, 12)),
      trimMat
    );
    pen.rotation.set(0, 0.35, Math.PI / 2);
    pen.position.set(0.75, 0.944, 0.56);
    group.add(pen);

    const mug = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.042, 0.038, 0.11, 24)),
      this.track(new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.4, roughness: 0.32 }))
    );
    mug.position.set(0.96, 0.975, 0.42);
    mug.castShadow = true;
    group.add(mug);

    // Articulated Aluminum Desk Task Lamp (right back corner)
    const lampBase = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.08, 0.09, 0.02, 24)), trimMat);
    lampBase.position.set(1.75, 0.93, 0.35);
    group.add(lampBase);
    const lampStem = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.012, 0.012, 0.55, 12)), trimMat);
    lampStem.position.set(1.75, 1.2, 0.35);
    lampStem.rotation.z = 0.15;
    group.add(lampStem);
    const lampHead = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.28, 0.022, 0.05)), trimMat);
    lampHead.position.set(1.58, 1.46, 0.35);
    lampHead.rotation.z = -0.2;
    group.add(lampHead);
    const lampGlow = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(0.24, 0.008, 0.03)),
      this.track(new THREE.MeshStandardMaterial({ color: '#fef3c7', emissive: '#fde68a', emissiveIntensity: 2.2 }))
    );
    lampGlow.position.set(1.58, 1.448, 0.35);
    lampGlow.rotation.z = -0.2;
    group.add(lampGlow);

    // Curved Ultrawide OLED Monitor (cylindrical arc facing user)
    const monitorStand = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.045, 0.055, 0.52, 24)), trimMat);
    monitorStand.position.set(0, 1.16, -0.45);
    monitorStand.castShadow = true;
    group.add(monitorStand);

    const standBase = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.45, 0.02, 0.28)), trimMat);
    standBase.position.set(0, 0.925, -0.42);
    group.add(standBase);

    const radius = 2.6;
    const arcAngle = 0.68;
    const screenGeo = this.track(
      new THREE.CylinderGeometry(radius, radius, 0.78, 48, 1, true, Math.PI - arcAngle / 2, arcAngle)
    );
    const screenMat = this.track(
      new THREE.MeshBasicMaterial({
        map: this.mainScreen.texture,
        side: THREE.BackSide,
      })
    );
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 1.54, 2.2);
    group.add(screenMesh);

    // Outer metallic monitor shell behind curved screen
    const shellGeo = this.track(
      new THREE.CylinderGeometry(radius + 0.025, radius + 0.025, 0.82, 48, 1, true, Math.PI - arcAngle / 2 - 0.015, arcAngle + 0.03)
    );
    const shellMat = this.track(
      new THREE.MeshStandardMaterial({
        color: '#1e293b',
        metalness: 0.8,
        roughness: 0.3,
        side: THREE.DoubleSide,
      })
    );
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    shellMesh.position.set(0, 1.54, 2.2);
    shellMesh.castShadow = true;
    group.add(shellMesh);

    // Vertical secondary telemetry monitor on the left
    const sideScreenGroup = new THREE.Group();
    sideScreenGroup.position.set(-1.18, 1.48, -0.22);
    sideScreenGroup.rotation.y = 0.42;
    const sideBezel = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(0.52, 0.78, 0.03)),
      this.track(new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.85, roughness: 0.25 }))
    );
    sideBezel.castShadow = true;
    sideScreenGroup.add(sideBezel);
    const sideDisplay = new THREE.Mesh(
      this.track(new THREE.PlaneGeometry(0.48, 0.73)),
      this.track(new THREE.MeshBasicMaterial({ map: this.track(createSideScreenTexture()) }))
    );
    sideDisplay.position.z = 0.017;
    sideScreenGroup.add(sideDisplay);
    group.add(sideScreenGroup);

    // Mechanical Aluminum Keyboard with Instanced Keycaps + USB-C Cable
    const kbChassis = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(0.64, 0.022, 0.24)),
      this.track(new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.88, roughness: 0.28 }))
    );
    kbChassis.position.set(-0.08, 0.935, 0.44);
    kbChassis.castShadow = true;
    group.add(kbChassis);

    const kbCable = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.005, 0.005, 0.48, 8)),
      this.track(new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.5 }))
    );
    kbCable.rotation.x = Math.PI / 2;
    kbCable.position.set(-0.08, 0.925, 0.08);
    group.add(kbCable);

    const keyGeo = this.track(new THREE.BoxGeometry(0.032, 0.015, 0.032));
    const keyMat = this.track(new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.45, metalness: 0.1 }));
    const keycaps = new THREE.InstancedMesh(keyGeo, keyMat, 60);
    const kDummy = new THREE.Object3D();
    let idx = 0;
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 15; c++) {
        kDummy.position.set(-0.35 + c * 0.039, 0.953, 0.36 + r * 0.042);
        kDummy.updateMatrix();
        keycaps.setMatrixAt(idx++, kDummy.matrix);
      }
    }
    group.add(keycaps);

    // Studio mouse
    const mouseMesh = new THREE.Mesh(
      this.track(new THREE.CapsuleGeometry(0.036, 0.05, 8, 16)),
      this.track(new THREE.MeshPhysicalMaterial({ color: '#1e293b', roughness: 0.22, clearcoat: 0.8 }))
    );
    mouseMesh.rotation.x = Math.PI / 2;
    mouseMesh.scale.set(1, 1, 0.65);
    mouseMesh.position.set(0.42, 0.94, 0.45);
    group.add(mouseMesh);

    // Holographic Neural Core & Multi-Agent Concurrency Sphere (right side of desk)
    const emitterPad = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.24, 0.28, 0.04, 32)), trimMat);
    emitterPad.position.set(1.22, 0.94, 0.15);
    emitterPad.castShadow = true;
    group.add(emitterPad);

    const padRing = new THREE.Mesh(
      this.track(new THREE.TorusGeometry(0.22, 0.01, 12, 48)),
      this.track(new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#38bdf8', emissiveIntensity: 2.2 }))
    );
    padRing.rotation.x = Math.PI / 2;
    padRing.position.set(1.22, 0.962, 0.15);
    group.add(padRing);

    this.neuralCoreGroup.position.set(1.22, 1.35, 0.15);
    group.add(this.neuralCoreGroup);

    // Glass refractive shell
    const glassSphere = new THREE.Mesh(
      this.track(new THREE.SphereGeometry(0.2, 32, 32)),
      this.track(
        new THREE.MeshPhysicalMaterial({
          color: '#bae6fd',
          transmission: 0.88,
          opacity: 1,
          transparent: true,
          roughness: 0.06,
          ior: 1.48,
          thickness: 0.4,
          clearcoat: 1,
        })
      )
    );
    this.neuralCoreGroup.add(glassSphere);

    // Inner glowing icosahedron kernel
    const innerKernel = new THREE.Mesh(
      this.track(new THREE.IcosahedronGeometry(0.085, 1)),
      this.track(
        new THREE.MeshStandardMaterial({
          color: '#38bdf8',
          emissive: '#38bdf8',
          emissiveIntensity: 2.4,
          wireframe: true,
        })
      )
    );
    this.neuralCoreGroup.add(innerKernel);

    // Orbital dependency rings & agent nodes
    const ringColors = ['#38bdf8', '#818cf8', '#34d399'];
    ringColors.forEach((col, i) => {
      const orb = new THREE.Mesh(
        this.track(new THREE.TorusGeometry(0.27 + i * 0.045, 0.006, 12, 64)),
        this.track(new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.4 }))
      );
      orb.rotation.set(i * 0.8, i * 0.5, 0.3);
      this.neuralCoreGroup.add(orb);
      this.agentRings.push(orb);

      const node = new THREE.Mesh(
        this.track(new THREE.SphereGeometry(0.024, 16, 16)),
        this.track(new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 2.2 }))
      );
      orb.add(node);
      node.position.set(0.27 + i * 0.045, 0, 0);
    });

    this.registerInteractive(group, 'command');
  }

  private buildPatentVault() {
    const group = new THREE.Group();
    group.position.set(-2.85, 0, -0.15);
    group.rotation.y = 0.42;
    this.scene.add(group);

    // Architectural Museum Pedestal
    const pedMat = this.track(
      new THREE.MeshPhysicalMaterial({
        color: '#0f172a',
        metalness: 0.35,
        roughness: 0.28,
        clearcoat: 0.6,
      })
    );
    const pedestal = new THREE.Mesh(this.track(new THREE.BoxGeometry(1.75, 0.96, 0.72)), pedMat);
    pedestal.position.y = 0.48;
    pedestal.castShadow = true;
    pedestal.receiveShadow = true;
    group.add(pedestal);

    // Brushed brass trim collar + Museum Glass Display Vitrine Frame
    const brassMat = this.track(
      new THREE.MeshStandardMaterial({ color: '#d97706', metalness: 0.88, roughness: 0.25 })
    );
    const collar = new THREE.Mesh(this.track(new THREE.BoxGeometry(1.79, 0.04, 0.76)), brassMat);
    collar.position.y = 0.96;
    group.add(collar);

    const vitrineGlass = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(1.74, 0.78, 0.68)),
      this.track(
        new THREE.MeshPhysicalMaterial({
          color: '#e0f2fe',
          transmission: 0.92,
          transparent: true,
          opacity: 1,
          roughness: 0.04,
          ior: 1.5,
          depthWrite: false,
        })
      )
    );
    vitrineGlass.position.y = 1.37;
    group.add(vitrineGlass);

    // 4 Corner brass rails for glass vitrine
    [
      [-0.86, -0.33],
      [0.86, -0.33],
      [-0.86, 0.33],
      [0.86, 0.33],
    ].forEach(([rx, rz]) => {
      const rail = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.018, 0.79, 0.018)), brassMat);
      rail.position.set(rx, 1.37, rz);
      group.add(rail);
    });

    // 4 Physical Etched Patent Plaques fanned in an arc
    PATENTS.forEach((patent, i) => {
      const tex = this.track(createPatentPlaqueTexture(patent, i));
      const plaqueGroup = new THREE.Group();
      const xOffset = (i - 1.5) * 0.41;
      const zOffset = Math.abs(i - 1.5) * 0.07;
      plaqueGroup.position.set(xOffset, 1.38, zOffset);
      plaqueGroup.rotation.y = (1.5 - i) * 0.13;

      // Frosted acrylic bevel backing
      const acrylic = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(0.36, 0.49, 0.025)),
        this.track(
          new THREE.MeshPhysicalMaterial({
            color: '#e0f2fe',
            transmission: 0.6,
            transparent: true,
            roughness: 0.15,
            ior: 1.49,
          })
        )
      );
      acrylic.castShadow = true;
      plaqueGroup.add(acrylic);

      // Etched front face
      const face = new THREE.Mesh(
        this.track(new THREE.PlaneGeometry(0.33, 0.45)),
        this.track(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.3, metalness: 0.2 }))
      );
      face.position.z = 0.014;
      plaqueGroup.add(face);

      // Metallic slot stand
      const slot = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.28, 0.04, 0.08)), brassMat);
      slot.position.y = -0.26;
      plaqueGroup.add(slot);

      this.patentMeshes.push(face);
      group.add(plaqueGroup);
    });

    this.registerInteractive(group, 'patents');
  }

  private buildResearchLibrary() {
    const group = new THREE.Group();
    group.position.set(2.85, 0, -0.25);
    group.rotation.y = -0.42;
    this.scene.add(group);

    // Walnut & steel archival shelf pedestal
    const shelfMat = this.track(
      new THREE.MeshPhysicalMaterial({
        color: '#171c2b',
        metalness: 0.3,
        roughness: 0.34,
        clearcoat: 0.5,
      })
    );
    const base = new THREE.Mesh(this.track(new THREE.BoxGeometry(1.85, 0.96, 0.75)), shelfMat);
    base.position.y = 0.48;
    base.castShadow = true;
    base.receiveShadow = true;
    group.add(base);

    const lightStrip = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(1.75, 0.02, 0.04)),
      this.track(new THREE.MeshStandardMaterial({ color: '#fde68a', emissive: '#f59e0b', emissiveIntensity: 1.5 }))
    );
    lightStrip.position.set(0, 0.97, 0.33);
    group.add(lightStrip);

    // 5 Hardcover Journal Monographs fanned cleanly on display stands
    const pageMat = this.track(new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.85 }));

    PUBLICATIONS.forEach((pub, i) => {
      const bookGroup = new THREE.Group();
      const xOff = (i - 2) * 0.34;
      bookGroup.position.set(xOff, 1.24, Math.abs(i - 2) * 0.05);
      bookGroup.rotation.y = (2 - i) * 0.14;
      bookGroup.rotation.x = -0.14;

      const coverTex = this.track(createJournalCoverTexture(pub));
      const coverMat = this.track(new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.38, metalness: 0.12 }));

      // Front cover
      const bookMesh = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.28, 0.39, 0.042)), [
        pageMat,
        this.track(new THREE.MeshStandardMaterial({ color: pub.spineColor, roughness: 0.4 })),
        pageMat,
        pageMat,
        coverMat,
        this.track(new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.5 })),
      ]);
      bookMesh.castShadow = true;
      bookGroup.add(bookMesh);
      group.add(bookGroup);
    });

    this.registerInteractive(group, 'publications');
  }

  private buildEdgeVisionRig() {
    const group = new THREE.Group();
    group.position.set(-1.55, 0, 1.25);
    group.rotation.y = 0.25;
    this.scene.add(group);

    // Workbench pedestal
    const benchMat = this.track(
      new THREE.MeshStandardMaterial({ color: '#101726', metalness: 0.45, roughness: 0.35 })
    );
    const bench = new THREE.Mesh(this.track(new THREE.BoxGeometry(1.55, 0.88, 1.05)), benchMat);
    bench.position.y = 0.44;
    bench.castShadow = true;
    bench.receiveShadow = true;
    group.add(bench);

    // Jetson Orin / Edge Compute Module on PCB Carrier Board with machined heatsink fins
    const pcbTex = this.track(createPCBTexture());
    const pcbBoard = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(0.52, 0.014, 0.42)),
      this.track(new THREE.MeshStandardMaterial({ map: pcbTex, roughness: 0.35, metalness: 0.25 }))
    );
    pcbBoard.position.set(-0.36, 0.89, -0.2);
    group.add(pcbBoard);

    const aluMat = this.track(
      new THREE.MeshStandardMaterial({ color: '#94a3b8', metalness: 0.9, roughness: 0.24 })
    );
    const chassis = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.4, 0.06, 0.3)), aluMat);
    chassis.position.set(-0.36, 0.93, -0.2);
    chassis.castShadow = true;
    group.add(chassis);

    // Heatsink fins
    for (let f = 0; f < 9; f++) {
      const fin = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.015, 0.045, 0.28)), aluMat);
      fin.position.set(-0.52 + f * 0.04, 0.98, -0.2);
      group.add(fin);
    }

    // Dual Stereo Optical Camera Bar + Volumetric FOV Frustum Cones (MHPF + NEXUS-DMS)
    const camBar = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(0.38, 0.08, 0.09)),
      this.track(new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.75, roughness: 0.3 }))
    );
    camBar.position.set(0.25, 1.05, -0.32);
    camBar.castShadow = true;
    group.add(camBar);

    const lensGlassMat = this.track(
      new THREE.MeshPhysicalMaterial({
        color: '#38bdf8',
        transmission: 0.85,
        ior: 1.52,
        roughness: 0.05,
        metalness: 0.1,
        clearcoat: 1,
      })
    );
    const frustumMat = this.track(
      new THREE.MeshBasicMaterial({
        color: '#22d3ee',
        transparent: true,
        opacity: 0.09,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    [-0.1, 0.1].forEach((lx) => {
      const barrel = new THREE.Mesh(
        this.track(new THREE.CylinderGeometry(0.032, 0.036, 0.045, 24)),
        this.track(new THREE.MeshStandardMaterial({ color: '#0f172a', metalness: 0.9, roughness: 0.2 }))
      );
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0.25 + lx, 1.05, -0.26);
      group.add(barrel);

      const glass = new THREE.Mesh(this.track(new THREE.SphereGeometry(0.026, 20, 20)), lensGlassMat);
      glass.scale.z = 0.45;
      glass.position.set(0.25 + lx, 1.05, -0.238);
      group.add(glass);

      const frustum = new THREE.Mesh(this.track(new THREE.ConeGeometry(0.22, 0.54, 4, 1, true)), frustumMat);
      frustum.rotation.x = -Math.PI * 0.42;
      frustum.rotation.z = Math.PI / 4;
      frustum.position.set(0.25 + lx, 0.99, 0.01);
      group.add(frustum);
    });

    // Illuminated ADAS Road Perception Test Pad in front of cameras
    const roadPad = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(0.76, 0.02, 0.56)),
      this.track(new THREE.MeshStandardMaterial({ color: '#090d16', roughness: 0.55, metalness: 0.2 }))
    );
    roadPad.position.set(0.25, 0.89, 0.12);
    group.add(roadPad);

    // Glowing lane lines
    const laneMat = this.track(
      new THREE.MeshStandardMaterial({ color: '#22d3ee', emissive: '#22d3ee', emissiveIntensity: 1.8 })
    );
    [-0.18, 0.18].forEach((lx) => {
      const lane = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.015, 0.006, 0.5)), laneMat);
      lane.position.set(0.25 + lx, 0.903, 0.12);
      group.add(lane);
    });

    // Detailed Miniature Vehicles (Chassis + Cabin + Wheels + Headlights) inside YOLOv8 Bounding Boxes
    const bboxMat = this.track(new THREE.MeshBasicMaterial({ color: '#38bdf8', wireframe: true }));
    const carMat = this.track(new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.72, roughness: 0.28 }));
    const cabinMat = this.track(new THREE.MeshStandardMaterial({ color: '#0f172a', metalness: 0.4, roughness: 0.2 }));
    const headlightMat = this.track(new THREE.MeshBasicMaterial({ color: '#fef08a' }));
    [-0.08, 0.09].forEach((cx, idx) => {
      const carGroup = new THREE.Group();
      const body = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.078, 0.026, 0.14)), carMat);
      const cabin = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.064, 0.022, 0.072)), cabinMat);
      cabin.position.set(0, 0.022, -0.006);
      const hlL = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.015, 0.008, 0.005)), headlightMat);
      hlL.position.set(-0.024, 0, 0.071);
      const hlR = hlL.clone();
      hlR.position.x = 0.024;
      const bbox = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.105, 0.072, 0.17)), bboxMat);
      bbox.position.y = 0.01;
      carGroup.add(body, cabin, hlL, hlR, bbox);
      carGroup.position.set(0.25 + cx, 0.922, idx === 0 ? 0.02 : 0.22);
      group.add(carGroup);
      this.visionCars.push(carGroup);
    });

    // AEGISAI Liveness Scan Plane sweeping above Jetson
    this.livenessPlane = new THREE.Mesh(
      this.track(new THREE.PlaneGeometry(0.36, 0.28)),
      this.track(
        new THREE.MeshBasicMaterial({
          color: '#34d399',
          transparent: true,
          opacity: 0.24,
          side: THREE.DoubleSide,
        })
      )
    );
    this.livenessPlane.rotation.x = Math.PI / 2;
    this.livenessPlane.position.set(-0.36, 1.05, 0.16);
    group.add(this.livenessPlane);

    this.registerInteractive(group, 'projects');
  }

  private buildExperienceWall() {
    const group = new THREE.Group();
    group.position.set(1.55, 2.08, -1.85);
    this.scene.add(group);

    // Floating glass-and-aluminum wall display panel
    const frame = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(2.65, 1.38, 0.06)),
      this.track(new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.85, roughness: 0.26 }))
    );
    frame.castShadow = true;
    group.add(frame);

    const boardTex = this.track(createExperienceBoardTexture());
    const board = new THREE.Mesh(
      this.track(new THREE.PlaneGeometry(2.55, 1.28)),
      this.track(new THREE.MeshBasicMaterial({ map: boardTex }))
    );
    board.position.z = 0.032;
    group.add(board);

    // Floating shelf underneath with 3 crystal hackathon trophies
    const shelf = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(2.3, 0.04, 0.28)),
      this.track(new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.8, roughness: 0.25 }))
    );
    shelf.position.set(0, -0.82, 0.14);
    shelf.castShadow = true;
    group.add(shelf);

    const trophyColors = ['#38bdf8', '#fbbf24', '#818cf8'];
    trophyColors.forEach((col, i) => {
      const crystal = new THREE.Mesh(
        this.track(new THREE.OctahedronGeometry(0.09, 0)),
        this.track(
          new THREE.MeshPhysicalMaterial({
            color: col,
            transmission: 0.72,
            ior: 1.6,
            roughness: 0.08,
            emissive: col,
            emissiveIntensity: 0.28,
          })
        )
      );
      crystal.position.set(-0.65 + i * 0.65, -0.68, 0.16);
      crystal.scale.set(0.85, 1.4, 0.85);
      group.add(crystal);
    });

    this.registerInteractive(group, 'experience');
  }

  private buildVolunteeringWall() {
    const group = new THREE.Group();
    group.position.set(-1.55, 2.08, -1.85);
    this.scene.add(group);

    // Floating glass-and-aluminum wall display panel mirroring Experience Wall
    const frame = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(2.65, 1.38, 0.06)),
      this.track(new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.85, roughness: 0.26 }))
    );
    frame.castShadow = true;
    group.add(frame);

    const boardTex = this.track(createVolunteeringBoardTexture());
    const board = new THREE.Mesh(
      this.track(new THREE.PlaneGeometry(2.55, 1.28)),
      this.track(new THREE.MeshBasicMaterial({ map: boardTex }))
    );
    board.position.z = 0.032;
    group.add(board);

    // Floating shelf underneath with 2 glowing deployed web-app glass tablets
    const shelf = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(2.3, 0.04, 0.28)),
      this.track(new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.8, roughness: 0.25 }))
    );
    shelf.position.set(0, -0.82, 0.14);
    shelf.castShadow = true;
    group.add(shelf);

    ['#34d399', '#38bdf8'].forEach((col, i) => {
      const tablet = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(0.42, 0.26, 0.02)),
        this.track(
          new THREE.MeshPhysicalMaterial({
            color: col,
            transmission: 0.65,
            ior: 1.5,
            roughness: 0.1,
            emissive: col,
            emissiveIntensity: 0.32,
          })
        )
      );
      tablet.position.set(-0.52 + i * 1.04, -0.67, 0.16);
      tablet.rotation.x = -0.18;
      group.add(tablet);
    });

    this.registerInteractive(group, 'volunteering');
  }

  private buildAthleticsCorner() {
    const group = new THREE.Group();
    group.position.set(1.8, 0, 1.3);
    group.rotation.y = -0.35;
    this.scene.add(group);

    // Sleek dark pedestal base
    const ped = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(1.38, 0.84, 0.96)),
      this.track(new THREE.MeshStandardMaterial({ color: '#0f172a', metalness: 0.35, roughness: 0.35 }))
    );
    ped.position.y = 0.42;
    ped.castShadow = true;
    ped.receiveShadow = true;
    group.add(ped);

    // Miniature Competition Table Tennis Surface
    const tableTop = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(1.26, 0.035, 0.84)),
      this.track(
        new THREE.MeshPhysicalMaterial({
          color: '#1d4ed8',
          roughness: 0.24,
          metalness: 0.08,
          clearcoat: 0.55,
        })
      )
    );
    tableTop.position.y = 0.86;
    tableTop.castShadow = true;
    tableTop.receiveShadow = true;
    group.add(tableTop);

    // Crisp white sidelines, endlines & centerline
    const lineMat = this.track(new THREE.MeshBasicMaterial({ color: '#f8fafc' }));
    const centerLine = new THREE.Mesh(this.track(new THREE.BoxGeometry(1.24, 0.004, 0.01)), lineMat);
    centerLine.position.y = 0.88;
    group.add(centerLine);
    [-0.41, 0.41].forEach((lz) => {
      const side = new THREE.Mesh(this.track(new THREE.BoxGeometry(1.25, 0.004, 0.012)), lineMat);
      side.position.set(0, 0.88, lz);
      group.add(side);
    });

    // ITT-style Net Assembly with metal clamp posts & textured mesh
    const netTex = this.track(createTTNetTexture());
    const netMat = this.track(
      new THREE.MeshStandardMaterial({ map: netTex, transparent: true, roughness: 0.75, side: THREE.DoubleSide })
    );
    const net = new THREE.Mesh(this.track(new THREE.PlaneGeometry(0.88, 0.115)), netMat);
    net.rotation.y = Math.PI / 2;
    net.position.y = 0.936;
    group.add(net);

    const postMat = this.track(new THREE.MeshStandardMaterial({ color: '#64748b', metalness: 0.85, roughness: 0.25 }));
    [-0.44, 0.44].forEach((pz) => {
      const post = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.008, 0.008, 0.125, 12)), postMat);
      post.position.set(0, 0.94, pz);
      group.add(post);
    });

    // Realistic 3D Table Tennis Paddle (Laminated wood edge + dimpled red/black rubber + flared handle)
    const rubberBump = this.track(createPaddleRubberBumpTexture());
    const woodCore = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.148, 0.148, 0.007, 36)),
      this.track(new THREE.MeshStandardMaterial({ color: '#d97706', roughness: 0.6 }))
    );
    woodCore.scale.set(1, 1, 1.08);

    const blade = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.145, 0.145, 0.004, 36)),
      this.track(
        new THREE.MeshStandardMaterial({
          color: '#dc2626',
          bumpMap: rubberBump,
          bumpScale: 0.0045,
          roughness: 0.45,
          metalness: 0.05,
        })
      )
    );
    blade.position.y = 0.0055;
    blade.scale.set(1, 1, 1.08);
    blade.castShadow = true;

    const backRubber = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.144, 0.144, 0.004, 36)),
      this.track(
        new THREE.MeshStandardMaterial({
          color: '#09090b',
          bumpMap: rubberBump,
          bumpScale: 0.0045,
          roughness: 0.45,
        })
      )
    );
    backRubber.position.y = -0.0055;
    backRubber.scale.set(1, 1, 1.08);

    const handle = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.02, 0.028, 0.16, 18)),
      this.track(new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.5 }))
    );
    handle.rotation.x = Math.PI / 2;
    handle.position.z = 0.2;
    handle.castShadow = true;

    this.ttPaddleGroup.add(woodCore, blade, backRubber, handle);
    this.ttPaddleGroup.position.set(-0.28, 1.08, 0.14);
    this.ttPaddleGroup.rotation.set(0.45, 0.35, -0.35);
    group.add(this.ttPaddleGroup);

    // 3-Star Competition Ball
    this.ttBall = new THREE.Mesh(
      this.track(new THREE.SphereGeometry(0.036, 24, 24)),
      this.track(
        new THREE.MeshPhysicalMaterial({
          color: '#fff7ed',
          roughness: 0.25,
          clearcoat: 0.4,
        })
      )
    );
    this.ttBall.position.set(0.24, 1.02, -0.05);
    this.ttBall.castShadow = true;
    group.add(this.ttBall);

    // Scholarship Crystal Award on right edge
    const award = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.05, 0.08, 0.26, 6)),
      this.track(
        new THREE.MeshPhysicalMaterial({
          color: '#fbbf24',
          transmission: 0.65,
          ior: 1.55,
          roughness: 0.08,
          emissive: '#f59e0b',
          emissiveIntensity: 0.22,
        })
      )
    );
    award.position.set(0.45, 1.01, 0.24);
    group.add(award);

    this.registerInteractive(group, 'athletics');
  }

  private buildAmbientParticles() {
    const count = 220;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = 0.4 + Math.random() * 4.8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    const geo = this.track(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = this.track(
      new THREE.PointsMaterial({
        color: '#38bdf8',
        size: 0.028,
        transparent: true,
        opacity: 0.42,
      })
    );
    this.ambientParticles = new THREE.Points(geo, mat);
    this.scene.add(this.ambientParticles);
  }

  public flyToStation(id: StationId) {
    const station = STATIONS.find((s) => s.id === id) || STATIONS[0];
    this.activeStation = id;
    this.camStart.copy(this.camera.position);
    this.targetStart.copy(this.controls.target);
    this.camEnd.set(...station.cameraPos);
    this.targetEnd.set(...station.targetPos);
    this.transitionProgress = 0;
    this.isTransitioning = true;
  }

  public setSimMode(mode: SimMode) {
    this.simMode = mode;
  }

  public setLightingMood(mood: LightingMood) {
    if (mood === 'obsidian') {
      this.scene.background = new THREE.Color('#050811');
      (this.scene.fog as THREE.FogExp2).color.set('#050811');
      this.keyLight.color.set('#fff5e6');
      this.keyLight.intensity = 46;
      this.rimLight.color.set('#38bdf8');
      this.rimLight.intensity = 16;
      this.hemiLight.intensity = 0.45;
      this.deskGlowStrip.color.set('#38bdf8');
      this.deskGlowStrip.emissive.set('#38bdf8');
      this.bloomPass.strength = 0.34;
    } else if (mood === 'daylight') {
      this.scene.background = new THREE.Color('#0f172a');
      (this.scene.fog as THREE.FogExp2).color.set('#0f172a');
      this.keyLight.color.set('#ffffff');
      this.keyLight.intensity = 72;
      this.rimLight.color.set('#bae6fd');
      this.rimLight.intensity = 12;
      this.hemiLight.intensity = 1.05;
      this.deskGlowStrip.color.set('#e0f2fe');
      this.deskGlowStrip.emissive.set('#7dd3fc');
      this.bloomPass.strength = 0.22;
    } else {
      this.scene.background = new THREE.Color('#02040a');
      (this.scene.fog as THREE.FogExp2).color.set('#02040a');
      this.keyLight.color.set('#38bdf8');
      this.keyLight.intensity = 34;
      this.rimLight.color.set('#a855f7');
      this.rimLight.intensity = 24;
      this.hemiLight.intensity = 0.3;
      this.deskGlowStrip.color.set('#22d3ee');
      this.deskGlowStrip.emissive.set('#22d3ee');
      this.bloomPass.strength = 0.48;
    }
  }

  private resolveStationFromObject(obj: THREE.Object3D | null): StationId | null {
    let curr: THREE.Object3D | null = obj;
    while (curr) {
      const hit = this.interactiveRoots.get(curr);
      if (hit) return hit;
      curr = curr.parent;
    }
    return null;
  }

  private bindEvents() {
    window.addEventListener('resize', this.handleResize);
    this.renderer.domElement.addEventListener('pointermove', this.handlePointerMove);
    this.renderer.domElement.addEventListener('pointerdown', this.handlePointerDown);
    this.renderer.domElement.addEventListener('pointerup', this.handlePointerUp);
  }

  private handleResize = () => {
    if (this.disposed) return;
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
    this.bloomPass.setSize(w, h);
  };

  private handlePointerMove = (e: PointerEvent) => {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.pointer, this.camera);
    const roots = Array.from(this.interactiveRoots.keys());
    const hits = this.raycaster.intersectObjects(roots, true);
    const station = hits.length > 0 ? this.resolveStationFromObject(hits[0].object) : null;

    if (station !== this.hoveredStation) {
      this.hoveredStation = station;
      this.renderer.domElement.style.cursor = station ? 'pointer' : 'grab';
      this.callbacks.onHoverStation(station);
    }
  };

  private handlePointerDown = (e: PointerEvent) => {
    this.pointerDownPos = { x: e.clientX, y: e.clientY };
  };

  private handlePointerUp = (e: PointerEvent) => {
    const dx = e.clientX - this.pointerDownPos.x;
    const dy = e.clientY - this.pointerDownPos.y;
    if (Math.hypot(dx, dy) > 6) return; // Ignore orbit drags

    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.pointer, this.camera);
    const roots = Array.from(this.interactiveRoots.keys());
    const hits = this.raycaster.intersectObjects(roots, true);
    if (hits.length > 0) {
      const station = this.resolveStationFromObject(hits[0].object);
      if (station) {
        this.callbacks.onSelectStation(station);
      }
    }
  };

  private updateProjectedPins() {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    const v = new THREE.Vector3();
    const pins: ProjectedPin[] = [];

    for (const s of STATIONS) {
      if (!s.pinPos) continue;
      v.set(...s.pinPos);
      v.project(this.camera);
      const visible = v.z < 1 && v.x >= -0.95 && v.x <= 0.95 && v.y >= -0.95 && v.y <= 0.95;
      pins.push({
        id: s.id,
        x: (v.x * 0.5 + 0.5) * w,
        y: (-v.y * 0.5 + 0.5) * h,
        visible,
      });
    }
    this.callbacks.onPinsUpdate(pins);
  }

  private animate = () => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.animate);

    const delta = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;

    // Smooth camera fly-to interpolation (cubic easeInOut)
    if (this.isTransitioning) {
      this.transitionProgress = Math.min(1, this.transitionProgress + delta / this.transitionDuration);
      const t = this.transitionProgress;
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      this.camera.position.lerpVectors(this.camStart, this.camEnd, ease);
      this.controls.target.lerpVectors(this.targetStart, this.targetEnd, ease);

      if (t >= 1) {
        this.isTransitioning = false;
      }
    }

    this.controls.update();

    // Update live telemetry screen
    this.mainScreen.update(elapsed, this.simMode);

    // Neural core rotation & orbital agents & PC cooling fans
    this.neuralCoreGroup.position.y = 1.35 + Math.sin(elapsed * 1.8) * 0.025;
    this.agentRings.forEach((ring, idx) => {
      ring.rotation.y += delta * (0.55 + idx * 0.25);
      ring.rotation.x += delta * (0.3 - idx * 0.12);
    });
    this.gpuFans.forEach((fan) => {
      fan.rotation.x += delta * 14;
    });

    // Vision rig vehicle & liveness sweep animations
    this.visionCars.forEach((car, i) => {
      car.position.z = ((elapsed * (0.24 + i * 0.08) + i * 0.26) % 0.44) - 0.1;
    });
    if (this.livenessPlane) {
      this.livenessPlane.position.y = 0.96 + (Math.sin(elapsed * 2.6) * 0.5 + 0.5) * 0.22;
    }

    // Table tennis ball realistic rally bounce & paddle hover
    if (this.ttBall) {
      const bounce = Math.abs(Math.sin(elapsed * 4.2));
      this.ttBall.position.y = 0.918 + bounce * 0.19;
      this.ttBall.position.x = Math.sin(elapsed * 2.1) * 0.34;
    }
    this.ttPaddleGroup.position.y = 1.08 + Math.sin(elapsed * 1.9) * 0.02;
    this.ttPaddleGroup.rotation.z = -0.35 + Math.sin(elapsed * 1.4) * 0.08;

    // Gentle hover on hovered station artifacts
    if (this.activeStation === 'patents' || this.hoveredStation === 'patents') {
      this.patentMeshes.forEach((m, idx) => {
        m.parent!.position.y = 1.38 + Math.sin(elapsed * 2.2 + idx * 0.7) * 0.015;
      });
    }

    if (this.ambientParticles) {
      this.ambientParticles.rotation.y = elapsed * 0.018;
    }

    this.composer.render();
    this.updateProjectedPins();
  };

  public dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    this.renderer.domElement.removeEventListener('pointermove', this.handlePointerMove);
    this.renderer.domElement.removeEventListener('pointerdown', this.handlePointerDown);
    this.renderer.domElement.removeEventListener('pointerup', this.handlePointerUp);

    this.controls.dispose();
    this.composer.dispose();
    this.envRT.dispose();
    this.pmremGenerator.dispose();
    this.disposables.forEach((d) => d.dispose());
    this.renderer.dispose();

    if (this.renderer.domElement.parentElement === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
