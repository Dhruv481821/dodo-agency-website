import type { Metadata } from "next";
import { Icon, type IconName } from "@/components/Icon";
import { whatsappLinks } from "@/components/WhatsAppActions";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { primaryCta } from "@/config/navigation";
import { projects } from "@/config/projects";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.name} and founder ${siteConfig.ownerName} — independent web and full-stack software development studio.`,
  alternates: { canonical: "/about" },
};

const skillGroups: readonly { title: string; items: readonly string[] }[] = [
  { title: "Frontend & UI", items: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "HTML5 Canvas / WebGL"] },
  { title: "Backend & Data", items: ["Node.js", "Fastify / Express", "Java 21 & Spring Boot", "PostgreSQL", "MongoDB", "SQLite"] },
  { title: "AI & Tooling", items: ["Google Gemini API", "ONNX Runtime Web", "Ollama (Local LLMs)", "MCP SDK", "Vitest & Playwright"] },
];

const values: readonly { icon: IconName; title: string; text: string }[] = [
  { icon: "user", title: "Direct builder access", text: "You speak directly with the engineer designing and writing your product." },
  { icon: "shield", title: "Honest scope", text: "Written proposals with clear deliverables — no inflated claims or hidden fees." },
  { icon: "code", title: "Clean handover", text: "Standard open-source tools, typed codebases, and documentation you can own." },
];

export default function AboutPage() {
  const whatsapp = whatsappLinks.chat();

  return (
    <>
      <PageHero
        eyebrow="About the studio"
        title={
          <>
            Built by <span className="accent">{siteConfig.ownerName}.</span>
          </>
        }
        description={`${siteConfig.name} is an independent software and web development studio focused on clear interfaces, reliable backends, and practical AI tooling.`}
      />

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <p className="eyebrow">Background</p>
            <h2 className="h2 text-[clamp(1.7rem,3vw,2.3rem)]">From full-stack web apps to local-first AI tools.</h2>
            <p className="text-[0.98rem] leading-relaxed text-muted">
              Every project in the {siteConfig.name} portfolio — {projects.length} public and local builds spanning Next.js dashboards,
              Java + Spring Boot monoliths, in-browser ONNX vision apps, and WebGL experiences — was engineered end-to-end from schema
              design to deployment.
            </p>
            <p className="text-[0.98rem] leading-relaxed text-muted">
              Whether you need a fast company website, a custom web application, or an AI workflow integrated cleanly into your existing
              stack, the goal stays the same: ship maintainable software without unnecessary complexity.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="/dodo-studio-profile.txt"
                download="dodo-studio-profile.txt"
                className="btn btn-ghost"
              >
                <Icon name="file" className="h-4 w-4" />
                Download studio profile
              </a>
              <ButtonLink href="/work" variant="ghost">
                Explore {projects.length} projects
              </ButtonLink>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            {values.map((item) => (
              <div key={item.title} className="card flex gap-4 p-5">
                <span className="icon-tile">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-fg">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-tint/50">
        <div className="container-x">
          <p className="eyebrow">Technical capabilities</p>
          <h2 className="h2 mt-3">Tools used across production builds.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {skillGroups.map((group) => (
              <div key={group.title} className="card p-6">
                <h3 className="h3">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Work together"
        title={
          <>
            Have a project <span className="accent">in mind?</span>
          </>
        }
      >
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
        {whatsapp ? (
          <ButtonLink href={whatsapp} external variant="ghost" icon="whatsapp" arrow={false}>
            Chat on WhatsApp
          </ButtonLink>
        ) : null}
      </CtaBand>
    </>
  );
}
