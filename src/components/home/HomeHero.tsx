import { DeviceFrame } from "@/components/DeviceFrame";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { GlassShapes } from "@/components/ui/GlassShapes";
import { primaryCta } from "@/config/navigation";
import { projects } from "@/config/projects";

/** Stats are facts about this site, not marketing metrics. The count comes from the actual project list. */
const stats = [
  { value: String(projects.length), label: "projects", note: "Built and shown in the portfolio" },
  { value: "Direct", label: "contact", note: "Work directly with the developer" },
  { value: "Custom", label: "quotes", note: "Pricing based on your requirements" },
] as const;

export function HomeHero() {
  const showcase = projects.find((project) => project.slug === "ssl-monitor") ?? projects[0];
  return (
    <section aria-labelledby="hero-title" className="page-bg relative overflow-hidden">
      <GlassShapes variant="hero" className="-right-24 -top-16 hidden h-[115%] w-[52rem] opacity-70 lg:block" />
      <div className="container-x relative grid items-center gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-24">
        <div className="min-w-0 lg:col-span-6">
          <p className="eyebrow reveal">Independent web studio</p>
          <h1
            id="hero-title"
            className="display reveal mt-5 text-[clamp(2.7rem,6.6vw,4.9rem)]"
            style={{ "--d": "60ms" } as React.CSSProperties}
          >
            Digital products for <span className="accent">ambitious businesses.</span>
          </h1>
          <p className="lede reveal mt-6" style={{ "--d": "120ms" } as React.CSSProperties}>
            I design, build and maintain websites and web applications around what your business needs.
          </p>
          <div className="reveal mt-8 flex flex-wrap gap-3" style={{ "--d": "180ms" } as React.CSSProperties}>
            <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
            <ButtonLink href="/work" variant="ghost">
              See my work
            </ButtonLink>
          </div>
          <dl className="reveal mt-12 grid max-w-xl grid-cols-3 gap-4" style={{ "--d": "240ms" } as React.CSSProperties}>
            {stats.map((item) => (
              <div key={item.value}>
                <dt className="text-xl font-bold tracking-tight text-fg sm:text-2xl">
                  {item.value} <span className="font-semibold text-fg/80">{item.label}</span>
                </dt>
                <dd className="mt-1 text-xs leading-snug text-muted sm:text-[0.8rem]">{item.note}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative min-w-0 lg:col-span-6">
          <div className="float-slow relative mx-auto max-w-[34rem] lg:ml-auto lg:mr-0 lg:max-w-none lg:pl-6">
            <DeviceFrame image={showcase.image} variant="laptop" priority sizes="(min-width: 1024px) 560px, 90vw" />
            <p className="mt-5 text-center text-xs font-medium text-muted lg:text-right">
              {showcase.title} · {showcase.imageNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
