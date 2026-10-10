/**
 * Selected Work content. Every statement here was checked against the project's own repository
 * (README, docs, source) — do not add claims, metrics, URLs or clients that are not verifiable there.
 * Screenshots were captured from local builds of the real applications (see `imageNote`).
 */

export interface ProjectImage {
  /** Path under /public. */
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

export interface Project {
  readonly slug: "devtrack-ai" | "ssl-monitor" | "personal-portfolio";
  readonly index: string;
  readonly title: string;
  readonly kind: string;
  /** One-line description for compact cards. */
  readonly summary: string;
  readonly status: string;
  readonly pitch: string;
  readonly facts: readonly string[];
  readonly stack: readonly string[];
  /** Only set when the repository was verified to exist. Omit rather than guess. */
  readonly repoUrl?: string;
  readonly image: ProjectImage;
  /** Honest provenance label shown under the screenshot. */
  readonly imageNote: string;
}

export const projects: readonly Project[] = [
  {
    slug: "devtrack-ai",
    index: "01",
    title: "DevTrack AI",
    kind: "Full-stack web application",
    summary: "GitHub activity, practice, résumés and job applications in one place, so AI can reason across them.",
    status: "Early development",
    pitch:
      "A developer operating system that brings GitHub activity, DSA practice, notes, résumés and job applications into one place — so AI can reason across them instead of in isolation.",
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
    kind: "Monitoring service with API, dashboard and MCP server",
    summary: "Checks domains on a schedule, tracks certificate expiry and history, and alerts by webhook or email.",
    status: "In development",
    pitch:
      "Know before certificates fail. Add your domains once; SSL Monitor checks them on a schedule, tracks expiry and history, and alerts you by webhook or email.",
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
    slug: "personal-portfolio",
    index: "03",
    title: "Personal Portfolio",
    kind: "Front-end website",
    summary: "An interactive developer portfolio with a command palette and an in-browser SQL playground.",
    status: "Source available",
    pitch:
      "A dark, interactive developer portfolio with a database-schema animated background, a command palette and an in-browser SQL playground for querying the projects.",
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
];
