import { Icon, type IconName } from "@/components/Icon";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { primaryCta } from "@/config/navigation";

const models: readonly {
  icon: IconName;
  badge: string;
  title: string;
  summary: string;
  includes: readonly string[];
}[] = [
  {
    icon: "layers",
    badge: "Fixed scope",
    title: "Custom Website",
    summary: "Ideal for businesses, portfolios, and product launches that need a fast, credible web presence.",
    includes: ["Custom responsive design", "SEO & Open Graph metadata", "Contact & WhatsApp integration", "Deployment & handover"],
  },
  {
    icon: "code",
    badge: "Milestone based",
    title: "Web App / MVP",
    summary: "Full-stack applications, dashboards, or AI-powered tools built in staged, testable milestones.",
    includes: ["Database & API architecture", "Authentication & security", "Automated tests & type safety", "Source code ownership"],
  },
  {
    icon: "shield",
    badge: "Optional retainer",
    title: "Maintenance & Growth",
    summary: "Ongoing updates, performance tuning, and new feature iterations agreed separately in writing.",
    includes: ["Dependency & security updates", "UI refinements & new pages", "Monitoring & bug fixes", "Direct developer support"],
  },
];

export function EngagementSection() {
  return (
    <section aria-labelledby="engagement-title" className="section bg-tint/50">
      <div className="container-x">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Engagement models</p>
            <h2 id="engagement-title" className="h2 mt-4 max-w-xl">
              Clear ways to work together, quoted to your scope.
            </h2>
          </div>
          <ButtonLink href={primaryCta.href} variant="ghost">
            Get a custom quote
          </ButtonLink>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {models.map((model) => (
            <article key={model.title} className="card card-lift flex flex-col p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="icon-tile">
                  <Icon name={model.icon} className="h-5 w-5" />
                </span>
                <span className="tag font-semibold text-accent">{model.badge}</span>
              </div>
              <h3 className="h3 mt-5 text-[1.25rem]">{model.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{model.summary}</p>
              <ul className="mt-5 space-y-2.5 border-t border-line pt-5 text-sm text-fg/90">
                {model.includes.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Icon name="check" className="h-4 w-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <ButtonLink href={primaryCta.href} variant="ghost" className="mt-6 w-full">
                Discuss {model.title.toLowerCase()}
              </ButtonLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
