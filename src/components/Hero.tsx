import Link from "next/link";
import { HeroOrb } from "@/components/HeroOrb";
import { Icon } from "@/components/Icon";
import { siteConfig } from "@/config/site";

const highlights = ["Custom design", "Mobile-first", "SEO foundations", "Ongoing support"];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="container-x grid items-center gap-14 pb-20 pt-16 md:pb-28 md:pt-24 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p
            className="reveal mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.04] px-3.5 py-1.5 text-sm text-violet-200"
            style={{ ["--delay" as string]: "0ms" }}
          >
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-gradient-to-r from-violet to-blue" />
            Web development for businesses in any industry
          </p>
          <h1
            id="hero-title"
            className="reveal text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
            style={{ ["--delay" as string]: "80ms" }}
          >
            Websites and web apps that make your business <span className="gradient-text">stand out online.</span>
          </h1>
          <p
            className="reveal mt-6 max-w-xl text-lg leading-relaxed text-muted"
            style={{ ["--delay" as string]: "160ms" }}
          >
            {siteConfig.name} designs and builds custom business sites, online stores, portfolios, landing pages and web
            applications — and keeps them running smoothly after launch.
          </p>
          <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row" style={{ ["--delay" as string]: "240ms" }}>
            <Link href="/#contact" className="btn-primary">
              Start a project
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
            <Link href="/#work" className="btn-ghost">
              See concept work
            </Link>
          </div>
          <ul className="reveal mt-10 flex flex-wrap gap-2" style={{ ["--delay" as string]: "320ms" }}>
            {highlights.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive 3D orb (decorative). Falls back to a static orb without WebGL. */}
        <div className="reveal mx-auto w-full max-w-[21rem] sm:max-w-[28rem] lg:max-w-none" style={{ ["--delay" as string]: "200ms" }}>
          <HeroOrb />
        </div>
      </div>
    </section>
  );
}
