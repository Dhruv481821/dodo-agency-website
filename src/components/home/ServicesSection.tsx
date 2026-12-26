import Link from "next/link";
import { Icon, type IconName } from "@/components/Icon";

const services: readonly {
  icon: IconName;
  title: string;
  description: string;
  deliverables: readonly string[];
  link?: { href: string; label: string };
}[] = [
  {
    icon: "layers",
    title: "Business Websites",
    description: "Fast, responsive company sites and landing pages structured around clear messaging and lead capture.",
    deliverables: ["Custom UI design", "Mobile-first layout", "SEO & metadata"],
    link: { href: "/demos", label: "Try the website demos" },
  },
  {
    icon: "pen",
    title: "Animated Videos",
    description: "I turn your idea into a short animated video, from the first storyboard to the final edit.",
    deliverables: ["Storyboard", "Animation", "Video export"],
    link: { href: "/videos", label: "Explore animated videos" },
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
    <section id="services" aria-labelledby="services-title" className="offer section">
      <div>
        <p className="eyebrow">Services</p>
        <h2 id="services-title">What I <br/>build<span>.</span></h2>
        <Link className="btn btn-primary" href="/contact">Get a quote ↗</Link>
      </div>
      <div className="service-menu">
        {services.map((service, i) => (
          <details key={service.title} open={i === 0} name="service">
            <summary>
              <small>0{i + 1}</small>
              {service.title}
              <span className="faq-icon" aria-hidden="true" />
            </summary>
            <div>
              <Icon name={service.icon} className="size-7 shrink-0"/>
              <div>
                <p>{service.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {service.deliverables.map(item => <li key={item} className="tag">{item}</li>)}
                </ul>
                {service.link && <Link className="mt-5 inline-block font-semibold underline underline-offset-4" href={service.link.href}>{service.link.label} ↗</Link>}
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
