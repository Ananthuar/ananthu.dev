export const GITHUB_USERNAME = "Ananthuar";

export const PERSONAL_DATA = {
  name: "Ananthu A R",
  handle: "ananthu.dev",
  monogram: "AR",
  githubUsername: GITHUB_USERNAME,
  role: "AI / ML / NLP Engineer & Computer Science Builder",
  tagline: "Architecting autonomous intelligence, real-time media pipelines, and resilient software systems.",
  availability: "Open to AI/ML roles, internships & research collaborations",
  location: "Kerala, India",
  coordinates: "9.4981° N · 76.3388° E",
  about:
    "I am a Computer Science & Engineering student focused on Artificial Intelligence, Machine Learning, Deep Learning, and Natural Language Processing. Moving fluidly across Python ML backends, low-latency Kotlin/WebRTC pipelines, Electron desktop studios, and Flutter mobile systems, I engineer intelligent tools that solve tangible real-world problems without bloat.",
  philosophy: [
    {
      index: "01",
      label: "PRIVACY-FIRST INTELLIGENCE",
      detail: "Blending local inference (Ollama, Vosk, SQLite) with cloud reasoning where it matters most.",
    },
    {
      index: "02",
      label: "ZERO-COPY SYSTEMS",
      detail: "Engineering close to hardware — from Linux kernel telemetry models to GPU-direct CameraX WebRTC streams.",
    },
    {
      index: "03",
      label: "HUMAN-CENTERED CRAFT",
      detail: "Turning dense research papers and complex models into fast, tactile, accessible applications.",
    },
  ],
  contact: {
    email: "ananthuar03@gmail.com",
    github: "https://github.com/Ananthuar",
    linkedin: "https://linkedin.com/in/ananthuar03",
    whatsapp: "https://wa.me/917025677058",
  },
  resume: "https://drive.google.com/file/d/1tk1l9Flq8oIW7TEv5QoWg8OyIC7UdNuR/view?usp=drivesdk",
  resumeLocal: "/_ananthu_ar_resume_.pdf",
  profilePhoto: "/profile.png",
  education: [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "College of Engineering and Management, Punnapra (CAPE)",
      location: "Alappuzha, Kerala",
      duration: "2024 – 2027",
      badge: "IN PROGRESS",
      description:
        "Specialising in Artificial Intelligence, Machine Learning, Deep Learning, and NLP. Actively building multi-agent assessment systems, personal AI assistants, and real-time systems across Linux, Android, and Web.",
    },
    {
      degree: "Diploma in Computer Engineering",
      institution: "Government Polytechnic College, Chelakkara",
      location: "Thrissur, Kerala",
      duration: "2021 – 2024",
      badge: "COMPLETED",
      description:
        "Three-year computer engineering foundation covering programming, operating systems, networking, databases, and applied software engineering.",
    },
  ],
  experience: [
    {
      role: "Robotics Engineer Intern",
      company: "Inker Robotics Pvt. Ltd.",
      location: "Kerala, India",
      duration: "Apr 2023 – May 2023",
      index: "EXP // 01",
      description:
        "Bridged software intelligence with physical robotic platforms—gaining hands-on experience in robotics, AI/ML workflows, and assisting senior engineers with system integration and hardware-in-the-loop testing.",
      tags: ["Robotics", "AI / ML", "Embedded Systems", "Testing"],
    },
  ],
  recognition: [
    {
      year: "2025",
      title: "TinkerHub Useless Projects — 2025",
      subtitle: "Built & showcased ProofIt — a Flutter accountability app enforcing photographic verification before tasks can be marked complete.",
      href: "https://www.tinkerhub.org/events/Q2Q1TQKX6Q/Useless%20Projects",
    },
  ],
  skillGroups: [
    {
      domain: "AI / ML / NLP",
      code: "01",
      items: ["Machine Learning", "Deep Learning", "Multi-Agent LLMs", "NLP & Semantics", "Whisper / Vosk STT", "Scikit-Learn"],
    },
    {
      domain: "LANGUAGES",
      code: "02",
      items: ["Python", "Kotlin", "Dart", "TypeScript", "JavaScript", "Java", "C / C++"],
    },
    {
      domain: "SYSTEMS & PLATFORMS",
      code: "03",
      items: ["Flutter", "React & Vite", "Three.js / WebGL", "Electron", "WebRTC & CameraX", "Linux / Arch"],
    },
    {
      domain: "DATA & INFRA",
      code: "04",
      items: ["Firebase & Firestore", "SQLite", "Groq / Ollama", "OBS Studio Integration", "Git & CI/CD", "Data Structures"],
    },
  ],
};

/**
 * Curated metadata overlays keyed by lowercase GitHub repository name.
 * Live stats (updated date, stars, forks, topics, description fallback) merge automatically from GitHub!
 * Any brand-new public GitHub repo NOT listed here is still auto-discovered & rendered seamlessly.
 */
export const CURATED_PROJECT_OVERRIDES = {
  ezra: {
    title: "Ezra",
    category: "AI // VOICE ASSISTANT",
    tagline: "JARVIS-inspired personal AI assistant with persistent memory, natural voice, and offline wake-word detection.",
    summary:
      "A privacy-conscious, zero-cost personal AI assistant featuring dual cloud/local reasoning (Groq + Ollama), SQLite persistent memory, Whisper speech recognition, Edge TTS streaming playback, WebRTC VAD silence detection, and offline Vosk 'Hey Ezra' hands-free standby with a permissioned tool registry.",
    highlights: [
      "Dual online/offline brain switching between Groq LLMs and local Ollama models",
      "Offline grammar-constrained Vosk Indian-English wake-word detection ('Hey Ezra')",
      "Persistent SQLite memory + permissioned read-only & system automation tool registry",
    ],
    techStack: ["Python", "Groq", "Ollama", "Whisper", "Vosk", "SQLite", "WebRTC VAD"],
    image: "/ezra.jpg",
    type: "landscape",
    status: "Active Development",
    threeArchetype: "neuralCore",
    priority: 100,
    featured: true,
  },
  "mahanaim-cam": {
    title: "MAHANAIM CAM",
    category: "REAL-TIME MEDIA // v1.0.0",
    tagline: "Watermark-free Android-to-desktop wireless webcam engineered for church live streaming and OBS Studio.",
    summary:
      "Turns any Android smartphone into a zero-copy CameraX → WebRTC GPU-accelerated desktop camera over LAN or USB tethering. Ships with QR-code pairing, remote camera controls (zoom, exposure, torch, EIS), automatic ON AIR tally, and clean OBS Browser Source output.",
    highlights: [
      "Zero-copy CameraX Preview to WebRTC SurfaceTextureHelper hardware encoding pipeline",
      "Cross-platform Electron + React + TypeScript desktop studio with OBS Browser Source",
      "Remote DataChannel controls for zoom, tap-to-focus, exposure, white balance & ON AIR tally",
    ],
    techStack: ["Kotlin", "Jetpack Compose", "WebRTC", "CameraX", "Electron", "React", "TypeScript"],
    image: "/mahanaim_cam.jpg",
    type: "landscape",
    status: "v1.0.0 Released",
    liveUrl: "https://github.com/Ananthuar/mahanaim-cam/releases/latest",
    liveLabel: "Releases",
    threeArchetype: "opticalFrustum",
    priority: 95,
    featured: true,
  },
  "adaptive-concept-evaluation-system": {
    title: "ACES",
    category: "AI // MULTI-AGENT EDTECH",
    tagline: "Adaptive Concept Evaluation System measuring genuine conceptual mastery beyond rote memorization.",
    summary:
      "AI-driven educational assessment platform synthesizing 25 recent (2025–2026) research papers. Uses Multi-Agent LLM orchestration, curriculum-grounded semantic rubric grading, and Item Response Theory (IRT) to dynamically recalibrate problem complexity and expose granular learning gaps.",
    highlights: [
      "Multi-agent LLM semantic evaluator & fault analyzer grounded in academic rubrics",
      "Item Response Theory (IRT) engine for real-time dynamic difficulty scaling",
      "Multi-dimensional Understanding Index analytics dashboard for educators",
    ],
    techStack: ["Multi-Agent LLMs", "NLP", "Python", "IRT Analytics", "Vector DB", "RAG"],
    image: "/aces.jpg",
    type: "landscape",
    status: "B.Tech Capstone",
    threeArchetype: "knowledgeLattice",
    priority: 90,
    featured: true,
  },
  "crash-sense": {
    title: "Crash Sense",
    category: "SYSTEMS // PREDICTIVE ML",
    tagline: "AI-powered application crash prediction and anomaly analysis daemon for Linux environments.",
    summary:
      "Continuously monitors 19 normalized Linux telemetry features—CPU/memory acceleration, I/O intensity, network bursts, and sliding-window divergences—using an adaptive Random Forest model that retrains on real crash logs to anticipate failures before downtime occurs.",
    highlights: [
      "19 hardware-agnostic normalized system telemetry features & rolling trend indicators",
      "Adaptive Random Forest & Gradient Boosting pipeline merging live crash logs",
      "Background Linux daemon + desktop monitoring interface",
    ],
    techStack: ["Python", "Scikit-Learn", "Linux Systems", "Telemetry ML", "Shell"],
    image: "/crash_sense.png",
    type: "landscape",
    status: "ML System",
    threeArchetype: "kernelRing",
    priority: 85,
    featured: true,
  },
  mahanaimgospelministriesinternational: {
    title: "Mahanaim Gospel Ministries",
    category: "WEB // MULTILINGUAL",
    tagline: "Modern animated, multilingual community web platform for Mahanaim Gospel Team & Worship Center.",
    summary:
      "Production multilingual digital home highlighting worship services, outreach programmes, live events, and ministry leadership with fluid motion choreography and real-time Firestore content updates.",
    highlights: [
      "Multilingual interface with dynamic Firestore-backed programmes and events",
      "Expressive motion design deployed live on Firebase Hosting",
    ],
    techStack: ["JavaScript", "Firebase Hosting", "Firestore", "HTML/CSS", "Multilingual"],
    image: "/mahanaim.png",
    type: "landscape",
    liveUrl: "https://mahanaimgospelteamwebsite.web.app/",
    liveLabel: "Live Site",
    threeArchetype: "orbitalRibbon",
    priority: 75,
    featured: true,
  },
  proofit: {
    title: "ProofIt",
    category: "MOBILE // ACCOUNTABILITY",
    tagline: "Accountability task manager enforcing photographic proof before any task can be marked complete.",
    summary:
      "Built and showcased at TinkerHub Useless Projects 2025—reimagines personal productivity by requiring visual evidence capture to close tasks, powered by Flutter, Google ML Kit, local sqflite persistence, and Firebase.",
    highlights: [
      "Mandatory photo-proof workflow eliminating unchecked checkbox fatigue",
      "Showcased at TinkerHub Useless Projects 2025",
    ],
    techStack: ["Flutter", "Dart", "Google ML Kit", "sqflite", "Firebase"],
    image: "/proofit.png",
    type: "mobile",
    threeArchetype: "mobilePrism",
    priority: 65,
    featured: false,
  },
  carenet: {
    title: "CareNet",
    category: "MOBILE // SOCIAL IMPACT",
    tagline: "Direct charity connection and resource orchestration mobile app bridging helpers and those in need.",
    summary:
      "Cross-platform Flutter application streamlining community charitable giving by directly connecting help-seekers and donors with transparent requests, real-time updates, and Firebase-backed coordination.",
    highlights: [
      "Direct peer-to-community matching eliminating donation friction",
      "Built in Flutter & Dart with real-time Firebase backend",
    ],
    techStack: ["Flutter", "Dart", "Firebase", "Mobile UI/UX"],
    image: "/care_net.png",
    type: "mobile",
    threeArchetype: "careMesh",
    priority: 60,
    featured: false,
  },
};

/**
 * Projects not yet hosted as public GitHub repos (kept alongside auto-synced GitHub projects).
 */
export const STATIC_EXTRA_PROJECTS = [
  {
    id: "static-krishi-mithra",
    repoName: null,
    title: "Krishi Mithra",
    category: "RESEARCH // AGRITECH",
    tagline: "Academic research designing a direct farmer-to-consumer marketplace with algorithmic supply-demand matching.",
    summary:
      "Architecture and system-analytics research aimed at removing intermediaries in fresh agricultural supply chains through predictive demand matching, transparent pricing, and mobile-first farmer onboarding.",
    highlights: [
      "Algorithmic supply-demand matching to reduce post-harvest spoilage",
      "Direct farmer-to-consumer pricing model & system architecture study",
    ],
    techStack: ["Academic Research", "System Analytics", "Flutter Architecture", "Matching Algorithms"],
    image: "/krishi_mithra.png",
    type: "landscape",
    status: "Research Phase",
    github: null,
    liveUrl: null,
    pushedAt: "2025-11-01T00:00:00Z",
    primaryLanguage: "Research",
    stars: 0,
    forks: 0,
    topics: ["agritech", "research"],
    threeArchetype: "terrainGrid",
    priority: 70,
    featured: false,
    isAutoDiscovered: false,
    isStaticResearch: true,
  },
];

/**
 * Repos to exclude from the portfolio project showcase automatically.
 */
export const IGNORED_REPOS = new Set([
  "ananthuar",
  "ananthu.dev",
]);

/**
 * Authentic source code snippets from Ananthu's real repositories for the skippable boot code-wall.
 */
export const CODE_WALL_SNIPPETS = [
  {
    file: "~/Ananthuar/Ezra/backend/core/brain.py",
    lang: "python",
    lines: [
      'from groq import Groq',
      'from backend.memory.database import EzraMemory',
      'from backend.tools.registry import EzraToolRegistry',
      'from backend.security.permissions import PermissionLevel',
      '',
      'class EzraBrain:',
      '    READ_ONLY_TOOLS = {',
      '        "system.status", "system.cpu", "system.memory",',
      '        "media.current_track", "applications.list",',
      '    }',
      '    def __init__(self):',
      '        self.provider = os.getenv("AI_PROVIDER", "groq")',
      '        self.ollama_model = os.getenv("OLLAMA_MODEL", "ezra")',
      '        self.memory = EzraMemory()',
    ],
  },
  {
    file: "~/Ananthuar/mahanaim-cam/CameraXWebRtcCapturer.kt",
    lang: "kotlin",
    lines: [
      'package com.mahanaim.cam.camera',
      'import androidx.camera.core.Preview',
      'import org.webrtc.SurfaceTextureHelper',
      'import org.webrtc.TextureBufferImpl',
      '',
      '// Zero-copy CameraX -> WebRTC GPU pipeline',
      '// Frames remain on GPU as OES textures straight',
      '// into the hardware encoder with live EV & zoom.',
      'private const val TAG = "MahanaimCAM/Camera"',
      'fun bindSurfaceToEncoder(helper: SurfaceTextureHelper) {',
      '    preview.setSurfaceProvider(gpuExecutor, request ->',
      '        streamZeroCopyFrame(request, helper))',
      '}',
    ],
  },
  {
    file: "~/Ananthuar/CRASH-SENSE/backend/train_model.py",
    lang: "python",
    lines: [
      'from sklearn.ensemble import RandomForestClassifier',
      'FEATURE_NAMES = [',
      '    "cpu_percent", "memory_percent", "disk_usage_percent",',
      '    "cpu_rate_of_change", "memory_rate_of_change",',
      '    "io_read_intensity", "io_write_intensity",',
      '    "cpu_acceleration", "window_divergence_memory",',
      ']',
      '# System-agnostic normalized telemetry classifier',
      'model = RandomForestClassifier(n_estimators=200, random_state=42)',
      'joblib.dump(model, "backend/models/crash_rf_model.joblib")',
    ],
  },
];
