import Link from "next/link";
import { Icon, type IconName } from "@/components/Icon";

const services: readonly {
  icon: IconName;
  title: string;
  description: string;
  deliverables: readonly string[];
}[] = [
  {
    icon: "layers",
    title: "Business Websites",
    description: "Fast, responsive company sites and landing pages structured around clear messaging and lead capture.",
    deliverables: ["Custom UI design", "Mobile-first layout", "SEO & metadata"],
  },
  {
    icon: "code",
    title: "Web Applications",
    description: "Full-stack dashboards, portals, and internal tools with authentication, databases, and clean APIs.",
    deliverables: ["Next.js & React", "Postgres / MongoDB", "Role-based auth"],
  },
  {
    icon: "bolt",
    title: "AI & Automation",
    description: "Practical AI integrations — document workflows, model APIs, local inference, and MCP tooling.",
    deliverables: ["LLM & Gemini APIs", "Custom workflows", "Safe guardrails"],
  },
  {
    icon: "pen",
    title: "Redesigns & Polish",
    description: "Modernizing outdated interfaces into accessible, maintainable TypeScript codebases.",
    deliverables: ["UI refresh", "Accessibility fixes", "Speed optimization"],
  },
  {
    icon: "rocket",
    title: "Product MVPs",
    description: "Focused first versions built to validate an idea with real users without bloated overhead.",
    deliverables: ["Core user flows", "Clean architecture", "Deploy & handover"],
  },
  {
    icon: "shield",
    title: "Ongoing Maintenance",
    description: "Optional post-launch updates, dependency care, and feature iterations agreed in writing.",
    deliverables: ["Bug fixes", "Feature updates", "Uptime checks"],
  },
];

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-title" className="section bg-tint/50">
      <div className="container-x">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Capabilities</p>
            <h2 id="services-title" className="h2 mt-4 max-w-2xl">
              Everything needed to take a digital product from idea to launch.
            </h2>
          </div>
          <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
            Request a custom quote <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="card card-lift flex flex-col p-6">
              <span className="icon-tile">
                <Icon name={service.icon} className="h-5 w-5" />
              </span>
              <h3 className="h3 mt-5 text-[1.18rem]">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
              <ul aria-label={`${service.title} deliverables`} className="mt-auto flex flex-wrap gap-1.5 pt-5">
                {service.deliverables.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
