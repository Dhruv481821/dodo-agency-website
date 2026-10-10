import Link from "next/link";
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

        {/* Decorative browser mock — purely visual */}
        <div aria-hidden="true" className="reveal relative mx-auto w-full max-w-md lg:max-w-none" style={{ ["--delay" as string]: "200ms" }}>
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-violet/30 via-transparent to-blue/30 blur-3xl" />
          <div className="drift overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-2xl shadow-violet/20">
            <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="ml-3 h-5 flex-1 rounded-md bg-white/5" />
            </div>
            <div className="space-y-5 p-6">
              <div className="h-3 w-24 rounded-full bg-gradient-to-r from-violet to-blue" />
              <div className="space-y-2.5">
                <div className="h-5 w-4/5 rounded-md bg-white/15" />
                <div className="h-5 w-3/5 rounded-md bg-white/15" />
              </div>
              <div className="space-y-2">
                <div className="h-2.5 w-full rounded-full bg-white/8" />
                <div className="h-2.5 w-11/12 rounded-full bg-white/8" />
              </div>
              <div className="h-9 w-32 rounded-full bg-gradient-to-r from-violet to-blue" />
              <div className="grid grid-cols-3 gap-3 pt-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-24 rounded-xl border border-line bg-white/[0.04] p-3">
                    <div className="mb-3 h-6 w-6 rounded-lg bg-gradient-to-br from-violet/70 to-blue/70" />
                    <div className="h-2 w-3/4 rounded-full bg-white/15" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
