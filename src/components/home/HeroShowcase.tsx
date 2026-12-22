"use client";

import Link from "next/link";
import { useState } from "react";
import { HeroOrbCanvas } from "@/components/orb/HeroOrbCanvas";
import { projects, type Project } from "@/config/projects";

export function HeroShowcase({ items }: { items: readonly Project[] }) {
  const [index, setIndex] = useState(0);
  const current = items[index] ?? items[0];

  return (
    <div className="relative h-[380px] w-full overflow-hidden rounded-[1.75rem] border border-line bg-navy/95 shadow-[0_32px_70px_-24px_rgb(10_17_36/0.55)] sm:h-[440px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 75% 20%, rgba(31,92,255,0.28), transparent 55%), radial-gradient(circle at 20% 80%, rgba(111,159,255,0.16), transparent 55%)",
        }}
      />

      {/* Interactive 3D WebGL Morphing Orb */}
      <div className="absolute inset-0">
        <HeroOrbCanvas />
      </div>

      {/* Floating Capability Chips */}
      <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between p-4 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="rounded-2xl border border-white/15 bg-[#0f172a]/80 px-4 py-2.5 backdrop-blur-md">
            <p className="text-[0.65rem] font-bold uppercase tracking-widest text-[#60a5fa]">Architecture</p>
            <p className="mt-0.5 text-sm font-bold text-white">Next.js · Java · AI</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-[#0f172a]/80 px-4 py-2.5 backdrop-blur-md">
            <p className="text-[0.65rem] font-bold uppercase tracking-widest text-[#60a5fa]">Portfolio</p>
            <p className="mt-0.5 text-sm font-bold text-white">{String(projects.length).padStart(2, "0")} Live Builds</p>
          </div>
        </div>

        {/* Bottom Interactive Featured Bar */}
        <div className="pointer-events-auto rounded-2xl border border-white/15 bg-[#0f172a]/85 p-3.5 backdrop-blur-md sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[0.65rem] font-bold uppercase tracking-widest text-[#60a5fa]">Featured · {current.category}</p>
              <p className="mt-0.5 text-sm font-bold text-white">{current.title}</p>
            </div>
            <Link
              href={`/work/${current.slug}`}
              className="inline-flex items-center gap-1 rounded-full bg-[#1f5cff] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#3566eb]"
            >
              Case study →
            </Link>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Featured project preview">
            {items.map((item, i) => (
              <button
                key={item.slug}
                type="button"
                role="tab"
                aria-selected={i === index}
                onClick={() => setIndex(i)}
                className={`rounded-full border px-2.5 py-1 text-[0.7rem] font-semibold transition-colors ${
                  i === index
                    ? "border-[#60a5fa] bg-white text-[#0a1124]"
                    : "border-white/15 bg-white/5 text-white/80 hover:border-white/35 hover:text-white"
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
