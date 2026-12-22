export interface BlogPost {
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly publishedAt: string;
  readonly readTime: string;
  readonly tags: readonly string[];
  readonly sections: readonly {
    readonly heading: string;
    readonly body: readonly string[];
  }[];
}

export const posts: readonly BlogPost[] = [
  {
    slug: "in-browser-onnx-with-dresher",
    title: "Running U2NetP and CLIP in the browser with ONNX Runtime Web",
    summary: "How Dresher removes garment backgrounds and classifies outfits locally without uploading user photos to a server.",
    publishedAt: "2026-11-18",
    readTime: "4 min read",
    tags: ["ONNX Runtime", "AI", "TypeScript", "IndexedDB"],
    sections: [
      {
        heading: "Why local inference mattered",
        body: [
          "Wardrobe photos are personal. Instead of shipping every image to a cloud GPU, Dresher runs U2NetP for background removal and CLIP for zero-shot occasion scoring directly on the user's device.",
          "In development, a local Python service handles CPU inference; in the hosted static build, ONNX Runtime Web runs the same quantized models inside the browser.",
        ],
      },
      {
        heading: "Storage without a backend",
        body: [
          "Resized garment cutouts are stored as transparent WebP images in IndexedDB, while checklist state lives in localStorage. Optional local profiles encrypt wardrobe records with a user password.",
        ],
      },
    ],
  },
  {
    slug: "ssl-monitor-shared-domain-and-mcp",
    title: "Sharing one domain layer across an API, worker, and 9-tool MCP server",
    summary: "Structuring SSL Monitor so the web dashboard, background scheduler, and AI agent tools never drift out of sync.",
    publishedAt: "2026-10-29",
    readTime: "5 min read",
    tags: ["Fastify", "PostgreSQL", "MCP SDK", "Security"],
    sections: [
      {
        heading: "One domain core, four entry points",
        body: [
          "SSL Monitor exposes a Fastify REST API, a scheduled TLS/DNS check worker, a React dashboard, and an authenticated MCP server with nine tools.",
          "Keeping domain validation, ownership checks, and SSRF-safe DNS/TLS inspection in a single shared layer ensures every interface enforces the exact same rules.",
        ],
      },
      {
        heading: "Security defaults",
        body: [
          "Passwords use Argon2id hashing, sessions rely on short-lived JWTs, and every domain query checks user ownership before inspecting a certificate.",
        ],
      },
    ],
  },
  {
    slug: "devtrack-ai-modular-monolith",
    title: "Documenting a 20-part blueprint before writing DevTrack AI",
    summary: "Why a modular monolith on Java 21, Spring Boot 3, and read-only AI agents keeps complexity under control.",
    publishedAt: "2026-09-14",
    readTime: "4 min read",
    tags: ["Java 21", "Spring Boot", "Architecture", "Gemini"],
    sections: [
      {
        heading: "Boundaries via an in-process event bus",
        body: [
          "DevTrack AI brings GitHub activity, DSA practice, résumés, and job applications into one workspace. Instead of splitting into premature microservices, modules communicate through an in-process event bus.",
        ],
      },
      {
        heading: "Read-only AI guardrails",
        body: [
          "AI agents in DevTrack AI are read-only by design. They can reason across your notes and applications, but cannot mutate records — bounding the blast radius of any prompt-injection attempt.",
        ],
      },
    ],
  },
];
