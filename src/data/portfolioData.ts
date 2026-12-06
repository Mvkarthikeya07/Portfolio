export type StationId =
  | 'overview'
  | 'command'
  | 'patents'
  | 'publications'
  | 'projects'
  | 'experience'
  | 'volunteering'
  | 'athletics'
  | 'contact';

export type LightingMood = 'obsidian' | 'daylight' | 'telemetry';

export interface PatentItem {
  id: string;
  applicationNo: string;
  publicationNo?: string;
  title: string;
  shortTitle: string;
  filedDate: string;
  status: 'Filed' | 'Published';
  role?: string;
  domain: string;
  summary: string;
  highlights: string[];
  accentColor: string;
}

export interface PublicationItem {
  id: string;
  title: string;
  shortTitle: string;
  journal: string;
  journalShort: string;
  date: string;
  volumeNote?: string;
  peerReviewScore?: string;
  url: string;
  summary: string;
  tags: string[];
  spineColor: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  period: string;
  category: string;
  stack: string[];
  metrics: string[];
  description: string;
  repoUrl?: string;
  simulationMode?: 'vision' | 'biometric' | 'agents' | 'voice';
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  subtitle?: string;
  mode: string;
  location: string;
  duration: string;
  period: string;
  skills: string[];
  description: string;
  highlights: string[];
}

export interface HackathonItem {
  id: string;
  name: string;
  date: string;
  recognition: string;
  credentialId?: string;
  track?: string;
  url?: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  credentialId?: string;
  url?: string;
  skills?: string[];
  highlight?: string;
}

export const PROFILE = {
  name: 'Mannava Venkata Karthikeya',
  monogram: 'MVK',
  tagline: 'AI/ML Engineer · Computer Vision · Multi-Agent & Explainable AI Systems',
  location: 'Guntur, Andhra Pradesh, India',
  fullAddress:
    'SF1, Goldenplaza, Addepalli Vari Street, Beside Navabharat Spun Pipes Company, Polakampadu, Tadepalli Mandal, Guntur District, Andhra Pradesh, India, 522501',
  email: 'km4805@srmist.edu.in',
  phone: '+91 98664 38295',
  github: 'https://github.com/Mvkarthikeya07',
  linkedin: 'https://www.linkedin.com/in/m-v-karthikeya-b26a2131b/',
  education: [
    {
      institution: 'SRM Institute of Science and Technology, Vadapalani',
      degree: 'B.Tech, Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
      period: 'Expected 2027',
      grade: 'CGPA 8.80 / 10',
      notes: 'Full Sports Scholarship (B.Tech) · Minor Project (21CSP302L) awarded 99/100',
    },
    {
      institution: 'Happy Valley School, Tadepalli',
      degree: 'Class XII – CBSE (MPC)',
      period: '2023',
      grade: '74%',
      notes: 'Long-term Merit-Based Sports Scholarship (Grades 9–12)',
    },
    {
      institution: 'Happy Valley School, Tadepalli',
      degree: 'Class X – CBSE',
      period: '2021',
      grade: '70%',
      notes: 'National & SGFI Table Tennis Athlete',
    },
  ],
  stats: [
    { label: 'Published Patents', value: '4', accent: 'text-cyan-300' },
    { label: 'Journal Publications', value: '5', accent: 'text-indigo-300' },
    { label: 'End-to-End Projects', value: '40', accent: 'text-emerald-300' },
    { label: 'Internships', value: '5', accent: 'text-amber-300' },
    { label: 'Hackathons', value: '6', accent: 'text-rose-300' },
    { label: 'Minor Project Score', value: '99/100', accent: 'text-sky-300' },
  ],
};

export const PATENTS: PatentItem[] = [
  {
    id: 'patent-indoor-cv',
    applicationNo: '202641094118',
    title:
      'System and method for secure, session-gated, real-time indoor object detection employing route-independent authentication gating and domain-curated semantic class-whitelist filtering',
    shortTitle: 'Session-Gated Indoor Object Detection',
    filedDate: 'Filed Aug 4, 2026',
    status: 'Published',
    domain: 'Security-Aware Real-Time Computer Vision',
    summary:
      'A security-aware real-time computer vision system that interposes a post-inference semantic class-whitelist filter to eliminate context-inappropriate misclassifications without retraining the underlying neural network. The architecture couples pre-allocation, route-independent cryptographic session gating across continuous multipart streaming and discrete REST endpoints with a multi-threaded serving layer, achieving resource-efficient, concurrent multi-user inference from a shared, singly-loaded model instance while preventing unauthenticated endpoint bypass.',
    highlights: [
      'Post-inference semantic class-whitelist filter eliminates out-of-context detections with zero retraining',
      'Pre-allocation, route-independent cryptographic session gating across multipart streams & REST endpoints',
      'Multi-threaded serving layer shares a single loaded neural model across concurrent authenticated users',
      'Published Indian Patent Application (App. No. 202641094118)',
    ],
    accentColor: '#38bdf8',
  },
  {
    id: 'patent-multi-agent',
    applicationNo: '202641094119',
    title: 'Dependency-Aware Concurrency Control for Multi-Agent Computing Systems',
    shortTitle: 'Dependency-Aware Multi-Agent Concurrency',
    filedDate: 'Filed Aug 4, 2026',
    status: 'Published',
    role: 'Sole Inventor',
    domain: 'Distributed Multi-Agent Orchestration',
    summary:
      'Solo-inventor research on dependency-aware orchestration of asynchronous multi-agent systems, integrating field-level dependency graphs, optimistic concurrency control, copy-on-write state isolation, multimodal confidence normalization, and bounded agent invocation cascades to reduce redundant inference, improve shared-state consistency, and enable resource-efficient execution.',
    highlights: [
      'Field-level dependency graphs track fine-grained agent read/write state contracts',
      'Optimistic concurrency control + copy-on-write (CoW) state isolation prevent race conditions',
      'Multimodal confidence normalization harmonizes heterogeneous agent outputs',
      'Published Indian Patent Application (Sole Inventor · App. No. 202641094119)',
    ],
    accentColor: '#818cf8',
  },
  {
    id: 'patent-aegisai',
    applicationNo: '202641083844',
    title:
      'AEGISAI: Offline Biometric Authentication System with Neural Face Recognition and Multi-Stage Liveness Detection',
    shortTitle: 'AEGISAI Offline Biometric Auth',
    filedDate: 'Filed Jul 31, 2026',
    status: 'Published',
    domain: 'Edge Biometrics & Privacy-Preserving AI',
    summary:
      'Developed an edge-computing biometric authentication system integrating neural face recognition, multi-stage liveness detection, and adaptive authentication for secure offline identity verification. The invention emphasizes privacy-preserving AI, hardware-assisted security, efficient CPU-based inference, and resilient authentication against presentation and replay attacks. Published by the Indian Patent Office under Application No. 202641083844.',
    highlights: [
      '100% offline edge-computing verification with privacy-preserving neural face embeddings',
      'Multi-stage liveness pipeline resilient to photo, video, and replay presentation attacks',
      'Adaptive authentication thresholds optimized for efficient CPU-based inference',
      'Published by the Indian Patent Office (App. No. 202641083844)',
    ],
    accentColor: '#34d399',
  },
  {
    id: 'patent-adas',
    applicationNo: '202641039229',
    publicationNo: 'IN202641039229 A1',
    title: 'Autonomous Driving and Advanced Driver Systems',
    shortTitle: 'Autonomous Driving & ADAS Perception',
    filedDate: 'Filed Mar 27, 2026',
    status: 'Published',
    domain: 'Autonomous Vehicles & ADAS',
    summary:
      'Published Indian Patent Application on an AI-powered autonomous driving and Advanced Driver Assistance System (ADAS). The invention integrates machine learning, computer vision, multi-sensor perception, trajectory planning, and intelligent decision-making to enhance vehicle safety, navigation, and transportation efficiency. Published by the Intellectual Property Office, Government of India (Publication No. IN202641039229 A1).',
    highlights: [
      'Integrates ML, computer vision, and multi-sensor perception for real-time road understanding',
      'Trajectory planning and intelligent decision-making modules for ADAS safety',
      'Linked to Modular Hybrid Perception Framework (MHPF) validated across 45+ driving scenarios',
      'Published by Intellectual Property Office, Govt. of India (IN202641039229 A1)',
    ],
    accentColor: '#f59e0b',
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'pub-ijert',
    title: 'A Data-Driven Framework for Student Retention and Academic Risk Prediction using Machine Learning',
    shortTitle: 'Student Retention & Academic Risk ML',
    journal: 'International Journal of Engineering Research & Technology (IJERT)',
    journalShort: 'IJERT',
    date: 'Apr 5, 2026',
    peerReviewScore: '93 / 100 Peer Review Score',
    url: 'https://www.ijert.org/a-data-driven-framework-for-student-retention-and-academic-risk-prediction-using-machine-learning-ijertv15is040138',
    summary:
      'Developed a machine learning-based framework to predict student retention and academic risk using data-driven insights. Published in IJERT (April 2026) with a peer review score of 93/100, highlighting strong originality and technical quality.',
    tags: ['Predictive Analytics', 'EdTech ML', 'Peer Review 93/100'],
    spineColor: '#0284c7',
  },
  {
    id: 'pub-indjcst',
    title:
      'An Explainable Deterministic Framework for Preventive Health Risk Stratification with Multilingual Decision Support for Low-Resource Environments',
    shortTitle: 'Explainable Preventive Health AI',
    journal: 'Indian Journal of Computer Science and Technology (INDJCST)',
    journalShort: 'INDJCST',
    date: 'Mar 6, 2026',
    url: 'https://www.indjcst.com/archives/paper-details?paperid=290&papertitle=an-explainable-deterministic-framework-for-preventive-health-risk-stratification-with-multilingual-decision-support-for-low-resource-environments',
    summary:
      'Proposes an explainable deterministic framework for preventive health risk stratification designed for low-resource environments. Integrates multilingual decision support to improve accessibility and interpretability in healthcare analytics, enabling transparent risk assessment and informed preventive healthcare decisions.',
    tags: ['Explainable AI', 'Healthcare Analytics', 'Multilingual DSS'],
    spineColor: '#059669',
  },
  {
    id: 'pub-ijrar',
    title: 'A Machine Learning-Based Approach for Automobile Price Prediction',
    shortTitle: 'Automobile Price Prediction ML',
    journal: 'International Journal of Research and Analytical Reviews (IJRAR)',
    journalShort: 'IJRAR',
    date: 'Dec 19, 2025',
    url: 'https://www.ijrar.org/viewfull.php?p_id=IJRAR25D2970',
    summary:
      'Peer-reviewed research paper analyzing key factors influencing vehicle pricing and implementing regression-based models for accurate and efficient price estimation, demonstrating feature engineering, preprocessing, and rigorous model evaluation.',
    tags: ['Regression Models', 'Feature Engineering', 'Automotive Analytics'],
    spineColor: '#d97706',
  },
  {
    id: 'pub-ijirt-wine',
    title: 'Predictive Modeling of Wine Quality Using Advanced Machine Learning Techniques',
    shortTitle: 'Wine Quality Predictive Modeling',
    journal: 'IJIRT – International Journal of Innovative Research in Technology',
    journalShort: 'IJIRT',
    date: 'Nov 13, 2025',
    volumeNote: 'Volume 12, Issue 6 (2025)',
    url: 'https://ijirt.org/article?manuscript=187067',
    summary:
      'Evaluates multiple supervised learning models on physicochemical indicators to identify high-accuracy classifiers for wine quality prediction. Published in IJIRT, Volume 12, Issue 6 (2025).',
    tags: ['Supervised Learning', 'Classification', 'Vol. 12 Issue 6'],
    spineColor: '#9333ea',
  },
  {
    id: 'pub-ijireeice',
    title: 'Comparative Analysis of User-Based and Item-Based Collaborative Filtering Using the MovieLens Dataset',
    shortTitle: 'Collaborative Filtering on MovieLens',
    journal:
      'IJIREEICE – International Journal of Innovative Research in Electrical, Electronics, Instrumentation and Control Engineering',
    journalShort: 'IJIREEICE',
    date: 'Nov 7, 2025',
    volumeNote: 'Vol. 13, Issue 11 (2025)',
    url: 'https://ijireeice.com/papers/comparative-analysis-of-user-based-and-item-based-collaborative-filtering-using-the-movielens-dataset/',
    summary:
      'Comparative study evaluating similarity metrics, recommendation accuracy, and scalability between user-based and item-based collaborative filtering approaches on the MovieLens dataset.',
    tags: ['Recommender Systems', 'Collaborative Filtering', 'Scalability'],
    spineColor: '#e11d48',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-mhpf',
    name: 'Modular Hybrid Perception Framework (MHPF)',
    subtitle: 'Confidence-Driven Adaptive Fusion for Lane & Traffic Object Detection',
    period: 'Nov – Dec 2025',
    category: 'Computer Vision / Autonomous ADAS',
    stack: ['Python', 'OpenCV', 'YOLOv8', 'NumPy'],
    metrics: ['91% mAP@0.5', '86% Lane mIoU', '<35 ms Latency · 28 FPS Edge GPU', 'Zero LiDAR · 99/100 Score'],
    description:
      'Introduced Confidence-Driven Adaptive Fusion (CDAF), dynamically shifting perception authority between classical computer vision and YOLOv8 using live confidence scoring. Validated across 45+ real-world driving scenarios and deployable on NVIDIA Jetson Orin & Qualcomm SA8155P automotive SoCs. Published as Indian Patent App. IN202641039229 A1 and submitted to Tata Technologies InnoVent-27.',
    repoUrl:
      'https://github.com/Mvkarthikeya07/Modular-Hybrid-Perception-Framework-for-Real-Time-Lane-and-Traffic-Object-Detection',
    simulationMode: 'vision',
  },
  {
    id: 'proj-nexus',
    name: 'NEXUS-DMS',
    subtitle: 'Multimodal AI Framework for Real-Time Driver Vigilance Monitoring',
    period: 'Aug 2026',
    category: 'Computer Vision / Road Safety',
    stack: ['Python', 'MediaPipe', 'YOLOv8', 'OpenCV', 'Flask', 'Twilio'],
    metrics: ['25–30 FPS on CPU', 'EAR / MAR + Head Pose', 'Multi-Layer FP Filter', 'GPS + SMS Tiered Alerts'],
    description:
      'Real-time driver vigilance system on a standard webcam fusing MediaPipe FaceMesh (EAR/MAR & head-pose analysis) with YOLOv8 phone detection and a multi-layer false-positive filter. Features a tiered alert pipeline (voice warning, persistent buzzer, Twilio SMS with GPS location & Maps link) and a Flask analytics dashboard.',
    repoUrl:
      'https://github.com/Mvkarthikeya07/NEXUS-DMS-A-Multimodal-AI-Framework-for-Real-Time-Driver-Vigilance-Monitoring',
    simulationMode: 'vision',
  },
  {
    id: 'proj-cityverse',
    name: 'CityVerse',
    subtitle: 'A Cognitive World Model for Autonomous Smart-City Simulation and Planning',
    period: '2026',
    category: 'Cognitive World Models / Multi-Agent Simulation',
    stack: ['Python', 'World Modeling', 'Multi-Agent AI', 'Autonomous Planning'],
    metrics: ['Cognitive World Model', 'Smart-City Simulation', 'Autonomous Planning'],
    description:
      'Cognitive world modeling architecture designed for autonomous smart-city simulation and urban planning, combining structured spatial dynamics with multi-agent reasoning for scenario forecasting and decision support.',
    repoUrl:
      'https://github.com/Mvkarthikeya07/CityVerse-A-Cognitive-World-Model-for-Autonomous-Smart-City-Simulation-and-Planning',
    simulationMode: 'agents',
  },
  {
    id: 'proj-finsage',
    name: 'FINSAGE AI',
    subtitle: 'Autonomous Multi-Agent Financial Intelligence Platform (SBI Hackathon 2026)',
    period: '2026',
    category: 'Agentic AI / FinTech',
    stack: ['Python', 'Multi-Agent Systems', 'LLM Integration', 'What-If Simulator'],
    metrics: ['Engagement Agent', 'Understanding Agent', 'What-If Simulator', 'SBI Global Fintech Fest'],
    description:
      'Agentic-AI banking and financial intelligence platform built for SBI Hackathon 2026. Combines a proactive conversational Engagement Agent, an Understanding Agent extracting financial profiles naturally for frictionless onboarding, and gamified savings challenges with a What-If Simulator.',
    repoUrl:
      'https://github.com/Mvkarthikeya07/FINSAGE-AI-Autonomous-Multi-Agent-Financial-Intelligence-Platform',
    simulationMode: 'agents',
  },
  {
    id: 'proj-jarvis',
    name: 'J.A.R.V.I.S',
    subtitle: 'Autonomous AI Desktop Assistant with Real-Time Voice Control',
    period: 'Mar – Apr 2026',
    category: 'Agentic AI / HCI',
    stack: ['Python', 'Speech Recognition', 'LLM Integration', 'Automation', 'GUI'],
    metrics: ['Wake-Word Detection', 'Multi-Step LLM Reasoning', 'OSC AI Build 1.0 Shortlisted'],
    description:
      'Voice-controlled desktop assistant executing real-time OS commands and multi-step workflows through wake-word detection and LLM-based reasoning. Shortlisted across both Idea and Build elimination checkpoints at OSC AI Build 1.0.',
    repoUrl:
      'https://github.com/Mvkarthikeya07/J.A.R.V.I.S-Autonomous-AI-Desktop-Assistant-with-Real-Time-Voice-Control',
    simulationMode: 'voice',
  },
  {
    id: 'proj-smartattend',
    name: 'SmartAttend',
    subtitle: 'AI-Powered Mobile Face Recognition Attendance Management System',
    period: 'Jul 2026',
    category: 'Computer Vision / EdTech Security',
    stack: ['Python', 'Flask', 'OpenCV', 'YOLOv8', 'MySQL', 'Twilio'],
    metrics: ['7-of-10 Temporal Voting', 'Auto-Retraining', 'Salted SHA-256 + OTP', 'Mobile MJPEG Stream'],
    description:
      'Multi-role (Admin, Faculty, Student) attendance platform combining YOLOv8 face detection, LBPH recognition, and a 7-of-10 temporal voting filter to eliminate false positives. Includes timetable-aware PRESENT/LATE/ABSENT marking, OTP verification, and SMS/email alerts.',
    repoUrl:
      'https://github.com/Mvkarthikeya07/SmartAttend-AI-Powered-Mobile-Face-Recognition-Attendance-Management-System',
    simulationMode: 'biometric',
  },
  {
    id: 'proj-health-xai',
    name: 'Explainable Preventive Health Risk Assessment Framework',
    subtitle: 'Multilingual Decision Support for Low-Resource Healthcare',
    period: 'Jan – Feb 2026',
    category: 'Explainable AI / Healthcare',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Streamlit'],
    metrics: ['Interpretable Stratification', 'Multilingual UI', 'INDJCST Published'],
    description:
      'Transparent clinical and lifestyle risk stratification engine paired with multilingual decision support to empower preventive healthcare access in low-resource environments.',
  },
  {
    id: 'proj-interview',
    name: 'AI-Driven Adaptive Interview Simulation & Evaluation Platform',
    subtitle: 'Full-Stack Proctored Candidate Assessment System (AXIOML 2026 Showcase)',
    period: 'Feb 2026',
    category: 'AI Assessment / EdTech',
    stack: ['Python', 'Flask', 'SQLite', 'JavaScript'],
    metrics: ['Adaptive Questioning', 'Automated Scoring', 'Intelligent Browser Proctoring'],
    description:
      'Full-stack AI interview simulator presented at AXIOML 2026 featuring adaptive question generation, automated candidate evaluation, intelligent browser-based proctoring, and performance analytics.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-intakeoff',
    company: 'InTakeoff',
    role: 'Machine Learning Intern',
    subtitle: 'Machine Learning Internship Completion Certificate',
    mode: 'Remote',
    location: 'Remote',
    duration: '3 mos',
    period: 'Apr 2026 – Jun 2026',
    skills: ['Machine Learning', 'Python'],
    description:
      'Completed a 3-month machine learning internship applying Python-based ML techniques; awarded the Machine Learning Internship Completion Certificate by InTakeOff.',
    highlights: ['Applied Python ML workflows on real analytical deliverables', 'Awarded Completion Certificate'],
  },
  {
    id: 'exp-embsys',
    company: 'Embsys Intelligence Pvt Ltd',
    role: 'Computer Vision Intern',
    subtitle: 'AI Engineer Intern | Computer Vision & Production Pipelines',
    mode: 'On-site',
    location: 'Chennai, Tamil Nadu, India',
    duration: '3 mos',
    period: 'Feb 2026 – Apr 2026',
    skills: ['Computer Vision', 'YOLOv8'],
    description:
      'Contributed as an AI Engineer Intern focused on Computer Vision and production pipelines, working with YOLOv8-based object detection in an on-site engineering environment.',
    highlights: ['YOLOv8 object detection production pipelines', 'On-site computer vision engineering in Chennai'],
  },
  {
    id: 'exp-skillfied',
    company: 'SkillFied Mentor',
    role: 'Machine Learning Engineer Intern',
    subtitle: 'Machine Learning Internship',
    mode: 'Remote',
    location: 'Remote',
    duration: '2 mos',
    period: 'Dec 2025 – Jan 2026',
    skills: ['Machine Learning', 'Python'],
    description:
      'Built and deployed supervised regression models for healthcare and environmental datasets: preprocessing, evaluation (R², RMSE), and Flask web deployment.',
    highlights: ['Healthcare & environmental regression modeling', 'Evaluated with R² & RMSE, deployed via Flask'],
  },
  {
    id: 'exp-internpe',
    company: 'InternPe',
    role: 'AI/ML Intern',
    mode: 'Remote',
    location: 'Remote',
    duration: '2 mos',
    period: 'Nov 2025 – Dec 2025',
    skills: ['Python', 'Machine Learning'],
    description:
      'Developed and evaluated machine learning models for applied analytical problem statements in Python, with feature engineering and comparative model performance analysis.',
    highlights: ['Feature engineering & multi-model benchmarking', 'Comparative model performance analysis'],
  },
  {
    id: 'exp-rinl',
    company: 'Rashtriya Ispat Nigam Limited (RINL)',
    role: 'Database Management System Intern',
    mode: 'On-site',
    location: 'Visakhapatnam, Andhra Pradesh, India',
    duration: '2 mos',
    period: 'Dec 2024 – Jan 2025',
    skills: ['SQLite', 'DBMS', 'SQL'],
    description:
      'Worked within the IT & ERP department executing SQL queries and supporting enterprise database systems for large-scale industrial operations.',
    highlights: ['Enterprise SQL & ERP backend data workflows', 'Large-scale steel plant industrial operations'],
  },
];

export const HACKATHONS: HackathonItem[] = [
  {
    id: 'hack-tata',
    name: 'Tata Technologies InnoVent-27',
    date: '2026',
    recognition: 'National Innovation Challenge · AI at the Edge (Autonomous & ADAS)',
    description:
      'Submitted MHPF (CDAF fusion: 91% mAP@0.5, 86% lane mIoU, <35 ms @ 28 FPS without LiDAR) to a 3-stage industry-judged national challenge spanning 671+ engineering colleges and 20,000+ innovators.',
  },
  {
    id: 'hack-osc',
    name: 'OSC AI Build 1.0 (National)',
    date: 'May – Jun 2026',
    recognition: 'Shortlisted in Both Idea & Build Elimination Rounds',
    track: 'AI/ML Track — "AI for Builders"',
    description:
      'Competed with J.A.R.V.I.S autonomous voice desktop assistant, clearing both Idea Submission (May 20, 2026) and Build Phase (Jun 12, 2026) checkpoints.',
  },
  {
    id: 'hack-hackelite',
    name: 'HACKELITE 2026 — 24-Hour Hackathon',
    date: 'Feb 2026',
    recognition: 'Certificate of Merit · SRM IST',
    credentialId: 'SRMIST-FET- VDP/HACKELITE- 2026/Final/ 48',
    description:
      'Awarded Certificate of Merit in a multi-round 24-hour CSE hackathon at SRM Institute of Science and Technology for rapid prototyping, scalable systems design, and teamwork under strict time constraints.',
  },
  {
    id: 'hack-sbi',
    name: 'SBI Hackathon 2026 (Global Fintech Fest)',
    date: '2026',
    recognition: 'Participant · State Bank of India & HackCulture',
    description:
      'Built FINSAGE AI, an agentic-AI banking platform combining an Engagement Agent, Understanding Agent, and What-If Simulator with gamified savings challenges.',
  },
  {
    id: 'hack-axioml',
    name: 'AXIOML 2026 — National Level Hackathon',
    date: 'Feb 2026',
    recognition: 'National-Level Participant · Prathyusha Engineering College',
    url: 'https://www.linkedin.com/posts/m-v-karthikeya-b26a2131b_hackathon-axioml2026-artificialintelligence-activity-7437492275678515200-QQbR/',
    description:
      'Presented an AI-powered adaptive interview simulation and candidate evaluation platform featuring automated assessment, adaptive questioning, and intelligent browser-based proctoring.',
  },
  {
    id: 'hack-innoclash',
    name: "INNOCLASH'26 — 24-Hour International SDG Hackathon",
    date: 'Feb 2026',
    recognition: 'Certificate of Participation · Rajalakshmi Institute of Technology & iDataMind (UAE)',
    description:
      'Built an SDG-aligned AI engineering solution addressing real-world sustainability challenges during a 24-hour international hackathon.',
  },
];

export const SKILLS = {
  languages: ['Python', 'Java', 'SQL', 'JavaScript', 'C'],
  aiMl: [
    'Computer Vision',
    'YOLOv8',
    'MediaPipe',
    'Deep Learning',
    'Natural Language Processing',
    'LLM Integration',
    'Multi-Agent Systems',
    'Explainable AI',
    'Scikit-learn',
    'Text Mining & Biomedical Signals',
  ],
  engineering: [
    'Docker & Kubernetes (K8s)',
    'Flask',
    'Streamlit',
    'MySQL & SQLite',
    'REST APIs',
    'OpenCV',
    'Internet of Things (IoT)',
    'Compiler Design',
    'Twilio',
    'Pandas / NumPy / Matplotlib',
    'Git / GitHub',
  ],
  spokenLanguages: [
    'English (Professional)',
    'Telugu (Native)',
    'Hindi (Limited)',
    'German (Fundamental)',
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-udemy-dl',
    title: 'A Deep Understanding of Deep Learning (with Python Intro)',
    issuer: 'Udemy',
    date: 'Jun 2026',
    credentialId: 'UC-5919811b-82ed-45f7-a37b-5165c3aebe3c',
    url: 'https://ude.my/UC-5919811b-82ed-45f7-a37b-5165c3aebe3c',
    skills: ['Deep Learning', 'Python'],
  },
  {
    id: 'cert-iot-201',
    title: 'Internet of Things 201',
    issuer: 'Infosys Springboard',
    date: 'Jun 2026',
    url: 'https://verify.onwingspan.com',
    skills: ['Internet of Things (IoT)'],
  },
  {
    id: 'cert-nptel-java',
    title: 'Programming in Java – NPTEL Elite (98%)',
    issuer: 'NPTEL',
    date: 'May 2026',
    credentialId: 'NPTEL26CS36S1150307332',
    url: 'https://internalapp.nptel.ac.in/B2C/exam_form/candidate_login/candidate_scores.php?courseid=noc26-cs36',
    skills: ['Java', 'OOP'],
    highlight: '98% Elite',
  },
  {
    id: 'cert-compiler',
    title: 'Compiler Design – Professional Certificate Program',
    issuer: 'European Open University (Europe Academy)',
    date: 'Mar 2026',
    url: 'https://academyeurope.org/lp-profile/M%20V%20Karthikeya/certificates/',
    skills: ['Compiler Design', 'Programming Languages'],
  },
  {
    id: 'cert-docker-k8s',
    title: 'Docker and Kubernetes: The Complete Course from Zero to Hero',
    issuer: 'Udemy (33 Hours Hands-on)',
    date: 'Feb 2026',
    credentialId: 'UC-0d7c93ee-ba2c-410f-b8ea-0a2f595ad49a',
    url: 'https://ude.my/UC-0d7c93ee-ba2c-410f-b8ea-0a2f595ad49a',
    skills: ['Docker', 'Kubernetes (K8s)'],
  },
  {
    id: 'cert-cisco-ai',
    title: 'Introduction to Modern AI',
    issuer: 'Cisco Networking Academy',
    date: 'Feb 2026',
    url: 'https://www.credly.com/badges/fe6b64ab-e278-4b81-b562-97c1ec28a8e6',
    skills: ['AI', 'Machine Learning', 'LLMs'],
  },
  {
    id: 'cert-vodafone-ml',
    title: 'Machine Learning & AI (Text Mining, NLP, Computer Vision)',
    issuer: 'Vodafone Idea Foundation',
    date: 'Dec 2025',
    credentialId: 'VFMLS25_147334',
    skills: ['Text Mining', 'Sentiment Analysis NLP', 'Biomedical Signals'],
  },
  {
    id: 'cert-outskill-genai',
    title: 'Generative AI Mastermind',
    issuer: 'Outskill',
    date: 'Dec 2025',
    skills: ['Generative AI', 'Prompt Engineering'],
  },
  {
    id: 'cert-ms-soar',
    title: 'SOAR – AI to be Aware (NSQF Skill Competency)',
    issuer: 'Microsoft',
    date: 'Nov 2025',
    credentialId: '2025111299992372-140841',
    url: 'https://lnkd.in/gxEfHbvj',
    skills: ['Artificial Intelligence', 'Digital Literacy'],
  },
  {
    id: 'cert-infosys-net',
    title: 'Network Fundamentals',
    issuer: 'Infosys Springboard',
    date: 'Oct 2025',
    skills: ['Computer Networking', 'Network Security', 'TCP/IP'],
  },
  {
    id: 'cert-nptel-ml',
    title: 'Introduction to Machine Learning',
    issuer: 'NPTEL – IIT Kharagpur',
    date: 'Sep 2025',
    credentialId: 'NPTEL25CS149S232304579',
    url: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs149/Course/NPTEL25CS149S23320457909182753.pdf',
    skills: ['Machine Learning', 'Python'],
  },
  {
    id: 'cert-jhu-nn',
    title: 'Introduction to Neural Networks',
    issuer: 'The Johns Hopkins University (Coursera)',
    date: 'Aug 2025',
    url: 'https://lnkd.in/g49pXeUz',
    skills: ['Neural Networks', 'Backpropagation'],
  },
  {
    id: 'cert-genai-llm',
    title: 'Generative AI with Large Language Models',
    issuer: 'Coursera (AWS & DeepLearning.AI)',
    date: 'Jul 2025',
    credentialId: 'MG35H51N4BN',
    url: 'https://www.coursera.org/account/accomplishments/verify/MG35H514N4BN',
    skills: ['Generative AI', 'LLMs'],
  },
  {
    id: 'cert-ibm-genai',
    title: 'Generative AI: Elevate Your Data Science Career',
    issuer: 'IBM (Coursera)',
    date: 'Jul 2025',
    credentialId: 'MXMJ44S4SZHC',
    url: 'https://www.coursera.org/verify/MXMJ44S4SZHC',
    skills: ['Generative AI', 'Data Science'],
  },
  {
    id: 'cert-dlai-everyone',
    title: 'AI For Everyone',
    issuer: 'DeepLearning.AI (Coursera)',
    date: 'Jul 2025',
    credentialId: 'KMSY4663Y4HB',
    url: 'https://coursera.org/verify/KMSY4663Y4HB',
    skills: ['AI Strategy', 'Deep Learning'],
  },
  {
    id: 'cert-ibm-py',
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM (Coursera)',
    date: 'Jul 2025',
    credentialId: 'PFGIGT8H1A481',
    url: 'https://coursera.org/verify/PFGIGT8H1A481',
    skills: ['Python', 'Data Science'],
  },
  {
    id: 'cert-umich-py',
    title: 'Programming for Everybody (Getting Started with Python)',
    issuer: 'University of Michigan (Coursera)',
    date: 'Jul 2025',
    credentialId: 'YUPVO2WJYV',
    url: 'https://www.coursera.org/account/accomplishments/verify/UTUPY0X2LJJV',
    skills: ['Python', 'Programming'],
  },
  {
    id: 'cert-dip',
    title: 'Digital Image Processing',
    issuer: 'Great Learning',
    date: 'Mar 2025',
    url: 'https://www.mygreatlearning.com/certificate/DJEXECUK',
    skills: ['Digital Image Processing', 'Computer Vision'],
  },
  {
    id: 'cert-oracle-java',
    title: 'Java Programming (Oracle Academy)',
    issuer: 'Oracle',
    date: 'Oct 2024',
    credentialId: 'User 1923958348',
    skills: ['Java', 'OOP'],
  },
  {
    id: 'cert-cloud-webinar',
    title: 'Webinar on Cloud & DevOps Opportunities in the AI Era',
    issuer: 'Marian College Kuttikkanam (Autonomous)',
    date: 'May 2024',
    credentialId: 'Q8wTQ0oPX6',
    skills: ['Cloud & DevOps Fundamentals'],
  },
  {
    id: 'cert-c-beg',
    title: 'C for Beginners',
    issuer: 'Great Learning',
    date: 'Nov 2023',
    skills: ['C', 'Problem Solving'],
  },
];

export interface SportsRecordItem {
  category: string;
  year: string;
  result: string;
  note?: string;
}

export interface DonatedProjectItem {
  id: string;
  name: string;
  subtitle: string;
  summary: string;
  stack: string[];
  domains: string[];
  repoUrl: string;
  liveUrl: string;
  extraLinkLabel?: string;
  extraLinkUrl?: string;
}

export const VOLUNTEERING = {
  org: 'Sri Aravinda Educational Society',
  role: 'NGO Volunteer · Community Development & Education Support',
  period: 'May 2025 – Jul 2025 (6-Month Engagement)',
  summary:
    'Completed a six-month NGO service engagement supporting academic coordination and school operations, contributing to community development initiatives and student support activities. Engineered, donated, and deployed two full-stack web systems to modernize school administration and NGO welfare operations.',
  donatedProjects: [
    {
      id: 'ngo-connect',
      name: 'NGOConnect',
      subtitle: 'An Integrated Digital Information System for Education, Welfare & Donation Management',
      summary:
        'Full-stack Flask + SQLite (ngo.db) platform replacing paper/spreadsheet workflows with centralized Beneficiary, Volunteer, and Donation management, live SQL SUM() aggregate metrics dashboard, Jinja2 modular layouts, and CRUD operations.',
      stack: ['Python', 'Flask', 'SQLite', 'Jinja2', 'HTML5', 'CSS3', 'JavaScript'],
      domains: ['Beneficiary Registry', 'Volunteer Roster', 'Donation Tracking', 'Live SQL Metrics'],
      repoUrl:
        'https://github.com/Mvkarthikeya07/NGOConnect-An-Integrated-Digital-Information-System-for-Education-Welfare-and-Donation-Management',
      liveUrl: 'https://sri-aravinda-educational-soc-ngo.vercel.app/',
    },
    {
      id: 'ngo-student-ims',
      name: 'Role-Based Student Information Management System',
      subtitle: 'Enterprise-Style DBMS Web Application with Role-Based Access Control (RBAC)',
      summary:
        'Database-centric academic ERP module with Teacher (full CRUD, multi-field search, Pandas CSV export) and Student (read-only) dashboards, session authentication, and multi-step password recovery. Reflects enterprise DBMS workflows practiced at RINL (Vizag Steel Plant).',
      stack: ['Python', 'Flask', 'SQLite', 'Pandas', 'Bootstrap', 'RBAC'],
      domains: ['Teacher & Student RBAC', 'Multi-Step Recovery', 'CSV Data Export', 'Multi-Field Search'],
      repoUrl:
        'https://github.com/Mvkarthikeya07/Role-Based-Student-Information-Management-System-Using-Relational-Database-Design',
      liveUrl: 'https://sri-aravinda-student-management-system.vercel.app/login',
      extraLinkLabel: 'RINL DBMS Certificate',
      extraLinkUrl:
        'https://www.linkedin.com/posts/m-v-karthikeya-b26a2131b_internship-databasemanagement-dbms-activity-7354786606924357632-7TfI',
    },
  ] as DonatedProjectItem[],
};

export const ATHLETICS_AND_SERVICE = {
  bio: 'Dedicated and disciplined Table Tennis athlete with 8+ years of competitive experience across Cadet, Sub-Junior, Junior, Youth, SGFI, CBSE, and Senior (Men’s) categories. Represented Andhra Pradesh across 18+ National Championships and 5–6 Zonal tournaments, plus international representation in Japan.',
  careerHighlights: [
    { label: 'Experience', value: '8+ Yrs' },
    { label: 'Nationals', value: '18+' },
    { label: 'Zonals', value: '5–6' },
    { label: 'India Rank', value: '#5 CBSE' },
  ],
  tableTennis: [
    'India Rank #5 at CBSE National Championship (Youth Boys, 2022)',
    'Represented India at an international tournament in Japan',
    '18+ National Championship appearances (State, CBSE, SGFI & Senior) and 5–6 Zonal levels',
    'Multiple-time State Champion (2017 Cadet · 2020 Sub-Junior 6 Titles)',
    '5× Consecutive CBSE Cluster 1st Place Champion (2018–2022)',
    'SGFI Champion: 1st Place (2018 — Top 18 Nationals, 2020) · 3rd Place (2019, 2021)',
  ],
  stateAndNationals: [
    { category: 'Men’s (Senior)', year: '2023', result: '4th Place, State Championship', note: 'Senior Nationals participation' },
    { category: 'Youth Boys', year: '2023', result: '3rd Place, State Championship', note: 'Nationals participation' },
    { category: 'Youth Boys', year: '2022', result: '4th Place, State Championship', note: 'Nationals · India Rank #5 (CBSE Nationals)' },
    { category: 'Junior Boys', year: '2021', result: '4th Place, State Championship', note: 'Nationals participation' },
    { category: 'Sub-Junior', year: '2020', result: '1st Place, State Champion (6 Titles)', note: 'Nationals participation' },
    { category: 'Junior Boys', year: '2019', result: '4th Place, State Championship', note: 'Nationals participation' },
    { category: 'Sub-Junior', year: '2019', result: '3rd Place, State Championship', note: 'Nationals participation' },
    { category: 'Sub-Junior', year: '2018', result: '2nd Place, State Championship', note: 'Nationals participation' },
    { category: 'Cadet', year: '2017', result: '1st Place, State Champion', note: 'Nationals participation' },
    { category: 'Cadet', year: '2016', result: '3rd Place, State Championship', note: 'Nationals participation' },
  ] as SportsRecordItem[],
  cbseClusters: [
    { category: 'CBSE Cluster', year: '2022', result: '1st Place', note: 'Achieved India Rank #5 at Nationals' },
    { category: 'CBSE Cluster', year: '2021', result: '1st Place', note: 'Nationals participation' },
    { category: 'CBSE Cluster', year: '2020', result: '1st Place', note: 'Nationals participation' },
    { category: 'CBSE Cluster', year: '2019', result: '1st Place', note: 'Nationals participation' },
    { category: 'CBSE Cluster', year: '2018', result: '1st Place', note: 'Nationals participation' },
  ] as SportsRecordItem[],
  sgfi: [
    { category: 'SGFI Nationals', year: '2021', result: '3rd Place', note: 'Nationals participation' },
    { category: 'SGFI Nationals', year: '2020', result: '1st Place', note: 'Nationals participation' },
    { category: 'SGFI Nationals', year: '2019', result: '3rd Place', note: 'Nationals participation' },
    { category: 'SGFI Nationals', year: '2018', result: '1st Place', note: 'Top 18 in Nationals' },
  ] as SportsRecordItem[],
  athleticSkills: [
    'Advanced forehand & backhand topspin techniques',
    'Strong match temperament & pressure handling',
    'Reflex-based fast attack & rally endurance',
    'Strategic gameplay with spin & placement focus',
    'Team leadership & mentoring',
    'High stamina, fitness & discipline',
  ],
  scholarships: [
    {
      title: 'Full Sports Scholarship / Sports Quota (B.Tech CSE – AIML)',
      org: 'SRM Institute of Science and Technology, Chennai',
      date: 'Aug 2023 – Present',
      detail: 'Awarded a full tuition sports scholarship under Sports Quota in recognition of national-level table tennis excellence.',
    },
    {
      title: 'Merit-Based Sports Scholarship (Grades 9–12)',
      org: 'Happy Valley International School (2021–2023 Higher Secondary)',
      date: 'Jun 2018',
      detail: 'Long-term secondary & higher secondary sports scholarship for sustained state & national achievements.',
    },
  ],
};

export interface StationConfig {
  id: StationId;
  label: string;
  shortLabel: string;
  subtitle: string;
  cameraPos: [number, number, number];
  targetPos: [number, number, number];
  pinPos?: [number, number, number];
}

export const STATIONS: StationConfig[] = [
  {
    id: 'overview',
    label: 'Portfolio Overview',
    shortLabel: 'Overview',
    subtitle: 'Interactive 3D Portfolio',
    cameraPos: [7.0, 4.35, 9.6],
    targetPos: [-0.95, 1.28, 0.15],
  },
  {
    id: 'command',
    label: 'Command Core',
    shortLabel: 'Core & AI',
    subtitle: 'Neural Telemetry · Profile · Skills',
    cameraPos: [0.3, 2.35, 3.65],
    targetPos: [0, 1.55, -0.45],
    pinPos: [0, 2.38, -0.35],
  },
  {
    id: 'patents',
    label: 'Patent Vault',
    shortLabel: 'Patents (4)',
    subtitle: '4 Published Indian Patent Applications',
    cameraPos: [-3.95, 2.25, 2.95],
    targetPos: [-2.85, 1.45, -0.15],
    pinPos: [-2.9, 2.18, -0.2],
  },
  {
    id: 'publications',
    label: 'Research Library',
    shortLabel: 'Papers (5)',
    subtitle: '5 Peer-Reviewed Journal Publications',
    cameraPos: [3.95, 2.3, 2.95],
    targetPos: [2.85, 1.5, -0.25],
    pinPos: [2.95, 2.02, -0.2],
  },
  {
    id: 'projects',
    label: 'Edge Vision & Systems',
    shortLabel: 'Projects (40)',
    subtitle: 'MHPF · NEXUS-DMS · AEGISAI · J.A.R.V.I.S',
    cameraPos: [-1.45, 2.15, 4.15],
    targetPos: [-1.55, 1.28, 1.25],
    pinPos: [-1.62, 1.52, 1.42],
  },
  {
    id: 'experience',
    label: 'Career & Credentials',
    shortLabel: 'Experience',
    subtitle: '5 Internships · 6 Hackathons · 21 Certs',
    cameraPos: [1.55, 2.75, 3.55],
    targetPos: [1.55, 2.1, -1.85],
    pinPos: [1.55, 3.02, -1.85],
  },
  {
    id: 'volunteering',
    label: 'NGO & Volunteering',
    shortLabel: 'Volunteering',
    subtitle: 'Sri Aravinda Educational Society · 2 Live Donated Apps',
    cameraPos: [-1.55, 2.75, 3.55],
    targetPos: [-1.55, 2.1, -1.85],
    pinPos: [-1.55, 3.02, -1.85],
  },
  {
    id: 'athletics',
    label: 'Athlete & Honors',
    shortLabel: 'Athletics',
    subtitle: '18+ Nationals · India Rank #5 · Sports Quota',
    cameraPos: [2.85, 1.95, 3.9],
    targetPos: [1.8, 1.18, 1.3],
    pinPos: [1.85, 1.52, 1.45],
  },
  {
    id: 'contact',
    label: 'Connect & Dossier',
    shortLabel: 'Contact',
    subtitle: 'km4805@srmist.edu.in · Guntur, India',
    cameraPos: [0, 3.1, 6.2],
    targetPos: [0, 1.45, 0],
  },
];
