/**
 * Selected Work content. Every statement here was checked against the project's own repository
 * (README, docs, source) — do not add claims, metrics, URLs or clients that are not verifiable there.
 * Screenshots were captured from local builds of the real applications (see `imageNote`).
 */

export type ProjectCategory = "Web Apps" | "AI & Tools" | "Interactive & UI";

export interface ProjectImage {
  /** Path under /public. */
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

export interface Project {
  readonly slug:
    | "devtrack-ai"
    | "ssl-monitor"
    | "dresher"
    | "leadhunter"
    | "skillforge-ai"
    | "aether-wallpapers"
    | "personal-portfolio"
    | "internship-tracker"
    | "apex-sundown";
  readonly index: string;
  readonly title: string;
  readonly category: ProjectCategory;
  readonly kind: string;
  /** Whether to highlight on the home page preview grid. */
  readonly featured: boolean;
  /** One-line description for compact cards. */
  readonly summary: string;
  readonly status: string;
  readonly pitch: string;
  readonly architecture: string;
  readonly facts: readonly string[];
  readonly stack: readonly string[];
  /** Only set when the repository was verified to exist. Omit rather than guess. */
  readonly repoUrl?: string;
  /** Optional verified live deployment URL. */
  readonly liveUrl?: string;
  readonly image: ProjectImage;
  /** Honest provenance label shown under the screenshot. */
  readonly imageNote: string;
}

export const projectCategories: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Web Apps",
  "AI & Tools",
  "Interactive & UI",
];

export const projects: readonly Project[] = [
  {
    slug: "devtrack-ai",
    index: "01",
    title: "DevTrack AI",
    category: "AI & Tools",
    kind: "Full-stack web application",
    featured: true,
    summary: "GitHub activity, practice, résumés and job applications in one place, so AI can reason across them.",
    status: "Early development",
    pitch:
      "A developer operating system that brings GitHub activity, DSA practice, notes, résumés and job applications into one place — so AI can reason across them instead of in isolation.",
    architecture:
      "Modular monolith built on Java 21 and Spring Boot 3 with PostgreSQL persistence, React 19 + TypeScript frontend, and an in-process event bus enforcing strict module boundaries.",
    facts: [
      "Foundation in place: email and Google sign-in, refresh-token rotation with reuse detection, dashboard shell, profile and settings.",
      "Modular monolith on Java 21 and Spring Boot 3, with module boundaries enforced through an in-process event bus.",
      "AI agents are read-only by design, which bounds the damage a prompt-injection attack could do.",
      "Documented before it was coded: a 20-document engineering blueprint that includes a self-critical architecture review.",
    ],
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Java 21", "Spring Boot 3", "PostgreSQL", "Google Gemini"],
    repoUrl: "https://github.com/Dhruv481821/DEVTRACK-AI",
    image: {
      src: "/work/devtrack-ai.webp",
      width: 1600,
      height: 740,
      alt: "DevTrack AI web app showing the Resumes page with a create-resume form and an empty state, beside a sidebar listing Dashboard, Resumes, Certificates, Job Tracker, Projects, Profile and Settings.",
    },
    imageNote: "Screenshot · local build, empty test account",
  },
  {
    slug: "ssl-monitor",
    index: "02",
    title: "SSL Monitor",
    category: "Web Apps",
    kind: "Monitoring service with API, dashboard and MCP server",
    featured: true,
    summary: "Checks domains on a schedule, tracks certificate expiry and history, and alerts by webhook or email.",
    status: "In development",
    pitch:
      "Know before certificates fail. Add your domains once; SSL Monitor checks them on a schedule, tracks expiry and history, and alerts you by webhook or email.",
    architecture:
      "Shared domain core powering a Fastify REST API, React + WebGL dashboard, scheduled TLS/DNS worker, PostgreSQL (Neon), and an authenticated 9-tool MCP server.",
    facts: [
      "Authenticated dashboard with domain details, certificate information, check history, alert filtering and notification settings.",
      "An interactive 3D Earth view with day/night lighting, a reduced-motion mode and a fallback when WebGL is unavailable.",
      "Web, API, background worker and an authenticated MCP server (nine tools) all share one domain layer.",
      "Security-first: Argon2id password hashing, short-lived JWTs, SSRF-safe DNS and TLS inspection, and per-user ownership checks.",
    ],
    stack: ["React", "Vite", "TypeScript", "Node.js", "Fastify", "PostgreSQL (Neon)", "MCP SDK"],
    repoUrl: "https://github.com/Dhruv481821/SSL-Monitor",
    image: {
      src: "/work/ssl-monitor.webp",
      width: 1600,
      height: 1000,
      alt: "SSL Monitor sign-in screen: a 3D Earth with orbit rings and the heading Global SSL Monitoring on the left, and a Welcome back sign-in form on the right.",
    },
    imageNote: "Screenshot · local build, sign-in screen",
  },
  {
    slug: "dresher",
    index: "03",
    title: "Dresher",
    category: "AI & Tools",
    kind: "AI wardrobe & outfit planner",
    featured: true,
    summary: "Scans garments in-browser with ONNX models, removes backgrounds, and ranks outfit combinations by occasion.",
    status: "Hosted build & Android",
    pitch:
      "An offline-capable wardrobe stylist that scans clothing photos, extracts transparent garment cutouts with U2NetP and CLIP, and suggests outfits by occasion, season and colour balance.",
    architecture:
      "Client-first React + TypeScript app running U2NetP and CLIP via ONNX Runtime Web (or local Python stylist service), with IndexedDB storage and a native Android build.",
    facts: [
      "Runs background removal (U2NetP) and zero-shot garment/occasion classification (CLIP) locally via ONNX Runtime Web or Python.",
      "Stores garment photos, tags and saved looks in IndexedDB with optional password-encrypted local profiles.",
      "Supports women's and men's wardrobes, accessories, travel packing checklists and shuffle-based styling.",
      "Includes a companion native Android build using native ONNX inference.",
    ],
    stack: ["React", "TypeScript", "Vite", "ONNX Runtime Web", "Python", "IndexedDB"],
    repoUrl: "https://github.com/Dhruv481821/dresher",
    image: {
      src: "/work/dresher.webp",
      width: 1600,
      height: 1000,
      alt: "Dresher AI wardrobe web app showing outfit recommendation cards, garment category filters, occasion selectors, and AI Scan controls.",
    },
    imageNote: "Screenshot · local production build",
  },
  {
    slug: "leadhunter",
    index: "04",
    title: "LeadHunter",
    category: "AI & Tools",
    kind: "Local-first AI sales & outreach workspace",
    featured: false,
    summary: "Discovers, scores, and enriches leads locally with SQLite persistence and Ollama-powered outreach drafts.",
    status: "Local build",
    pitch:
      "A Next.js sales intelligence workspace that organizes lead discovery, enrichment, scoring, and follow-up outreach in a local SQLite database with optional local LLM drafting.",
    architecture:
      "Next.js App Router with SQLite (better-sqlite3 in WAL mode), Zod-validated API routes, and local Ollama integration for lead qualification and message generation.",
    facts: [
      "Multi-stage pipeline covering Discover, Leads, Outreach, Follow-ups, and Settings views.",
      "Local SQLite database with structured scoring, enrichment, and sales-intelligence modules.",
      "Integrates local Ollama inference for AI lead qualification and tailored outreach copy.",
    ],
    stack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "SQLite", "Zod", "Ollama"],
    image: {
      src: "/work/leadhunter.webp",
      width: 1600,
      height: 1000,
      alt: "LeadHunter Next.js dashboard showing lead discovery, qualification scoring cards, and outreach pipeline navigation.",
    },
    imageNote: "Screenshot · local production build",
  },
  {
    slug: "skillforge-ai",
    index: "05",
    title: "SkillForge AI",
    category: "AI & Tools",
    kind: "Full-stack assessment platform",
    featured: true,
    summary: "Skill quizzes, timed JavaScript coding practice, and local AI interview feedback for students.",
    status: "Source available",
    pitch:
      "A full-stack assessment platform where students take randomized technical and communication quizzes, solve timed JavaScript problems against test cases, and receive structured interview feedback from a local Ollama model.",
    architecture:
      "Express + MongoDB backend with session-based auth, rate-limited login, and local Ollama (qwen2.5) evaluation paired with a Tailwind CSS frontend.",
    facts: [
      "Account system with hashed passwords, expiring sessions, login attempt rate limiting, and admin question management.",
      "Personal dashboard tracking latest, average, and best scores across past quiz attempts.",
      "Timed JavaScript coding workspace evaluated against test cases, plus AI interview scoring via local Ollama (qwen2.5).",
    ],
    stack: ["HTML/CSS", "JavaScript", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Ollama"],
    repoUrl: "https://github.com/Dhruv481821/SkillForge-AI",
    image: {
      src: "/work/skillforge-ai.webp",
      width: 800,
      height: 509,
      alt: "SkillForge AI student dashboard displaying recent quiz scores, performance summary cards, and navigation to skill tests and coding practice.",
    },
    imageNote: "Screenshot · local app dashboard",
  },
  {
    slug: "aether-wallpapers",
    index: "06",
    title: "Aether Wallpapers",
    category: "Interactive & UI",
    kind: "Interactive visual effects web app",
    featured: true,
    summary: "Live-rendered canvas and WebGL-style living wallpapers plus AMOLED static collections in the browser.",
    status: "Web MVP built",
    pitch:
      "A futuristic living-wallpaper showcase where every animated effect — from Nebula Drift and Liquid Chrome to Neon Grid — renders live in the browser without heavy video files.",
    architecture:
      "Vite 5 + React 18 + React Router 6 SPA with custom HTML5 Canvas and CSS shader-style compositors, localStorage state, and pre-generated AMOLED assets.",
    facts: [
      "Includes 13 live-rendered canvas/CSS effects across six categories alongside 10 pure-black AMOLED/AOD static wallpapers.",
      "Discovery page with live search, category/type filters, sorting, and aspect-ratio previews (9:16 to 9:22).",
      "Persistent favourites, unlocked effects, and plan state stored in localStorage behind clean service interfaces.",
    ],
    stack: ["React 18", "TypeScript", "Vite 5", "React Router 6", "Tailwind CSS 3", "HTML5 Canvas"],
    image: {
      src: "/work/aether-wallpapers.webp",
      width: 1600,
      height: 1000,
      alt: "Aether Wallpapers homepage featuring a live animated dark-mode hero canvas, category navigation, and featured living wallpaper previews.",
    },
    imageNote: "Screenshot · local production build",
  },
  {
    slug: "personal-portfolio",
    index: "07",
    title: "Personal Portfolio",
    category: "Interactive & UI",
    kind: "Front-end website",
    featured: true,
    summary: "An interactive developer portfolio with a command palette and an in-browser SQL playground.",
    status: "Source available",
    pitch:
      "A dark, interactive developer portfolio with a database-schema animated background, a command palette and an in-browser SQL playground for querying the projects.",
    architecture:
      "Code-split React 19 + TypeScript + Tailwind CSS v4 single-page experience with Framer Motion animations and an in-browser SQL query engine.",
    facts: [
      "React 19, TypeScript, Vite and Tailwind CSS v4, with Framer Motion for scroll and hover interactions.",
      "A ⌘K / Ctrl+K command palette, a dark and light theme toggle, and a playground that queries the project data with SQL.",
      "Accessible and light by design: reduced-motion support, visible focus states, code-split sections and lazy-loaded images.",
      "SEO groundwork with Open Graph, Twitter Cards and structured data.",
    ],
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4", "Framer Motion"],
    repoUrl: "https://github.com/Dhruv481821/portfolio",
    image: {
      src: "/work/personal-portfolio.webp",
      width: 1600,
      height: 1000,
      alt: "Personal portfolio home section: a navigation bar, the headline “I build things from the database up.”, short introduction, two buttons and an animated database-schema background.",
    },
    imageNote: "Screenshot · production build, home section",
  },
  {
    slug: "internship-tracker",
    index: "08",
    title: "Internship Tracker",
    category: "Web Apps",
    kind: "Full-stack tracking tool",
    featured: false,
    summary: "Tracks job and internship applications across pipeline stages with a zero-framework Java REST API and MySQL.",
    status: "Source available",
    pitch:
      "Built to replace scattered notes during internship applications — tracks company, role, pipeline stage, follow-up deadlines and live interview rates.",
    architecture:
      "Zero-framework Java HTTP server (`com.sun.net.httpserver`) connected to MySQL via JDBC, paired with a lightweight vanilla JS fetch frontend.",
    facts: [
      "Tracks applications from Applied and OA/Test through Interview, Offer, Rejected or Ghosted.",
      "Highlights overdue follow-ups automatically and computes live total, interview and offer rates.",
      "Hand-rolled Java REST API using com.sun.net.httpserver backed by MySQL over JDBC.",
    ],
    stack: ["HTML/CSS", "JavaScript", "Java", "MySQL", "JDBC"],
    repoUrl: "https://github.com/Dhruv481821/internship-tracker",
    image: {
      src: "/work/internship-tracker.webp",
      width: 1600,
      height: 1000,
      alt: "Internship Application Tracker interface with summary stat cards, add-application form, and pipeline status table.",
    },
    imageNote: "Screenshot · local frontend build",
  },
  {
    slug: "apex-sundown",
    index: "09",
    title: "Apex Sundown",
    category: "Interactive & UI",
    kind: "3D WebGL & Android racing game",
    featured: false,
    summary: "Browser and Android 3D racing game with drift mechanics, nitro boost, traffic and procedural Web Audio.",
    status: "Playable build (v0.22)",
    pitch:
      "A self-contained 3D WebGL racing game runnable directly in desktop browsers or as a signed Android APK, featuring multiple circuits, weather conditions and synthesized engine audio.",
    architecture:
      "Single-bundle WebGL + Web Audio engine packaged for desktop browsers and Android WebView with adaptive resolution and live frame-interval telemetry.",
    facts: [
      "Supports rain, snow and night circuits with traffic, drift recovery, and nitro boost physics.",
      "Procedural Web Audio engine, nitro and tyre-skid sound effects with live audio testing controls.",
      "Adaptive resolution, mirror toggles, and live FPS / frame-interval telemetry for mobile GPU tuning.",
    ],
    stack: ["HTML5", "WebGL", "JavaScript", "Web Audio API", "Android WebView"],
    image: {
      src: "/work/apex-sundown.webp",
      width: 1600,
      height: 1000,
      alt: "Apex Sundown 3D racing game start screen with circuit selection, graphics settings, and WebGL canvas backdrop.",
    },
    imageNote: "Screenshot · local playable build",
  },
];
