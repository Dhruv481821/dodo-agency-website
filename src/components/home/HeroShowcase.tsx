"use client";

import Link from "next/link";
import { useState } from "react";
import { DeviceFrame } from "@/components/DeviceFrame";
import type { Project } from "@/config/projects";

export function HeroShowcase({ items }: { items: readonly Project[] }) {
  const [index, setIndex] = useState(0);
  const current = items[index] ?? items[0];

  return (
    <div className="float-slow relative mx-auto max-w-[34rem] lg:ml-auto lg:mr-0 lg:max-w-none lg:pl-6">
      <DeviceFrame image={current.image} variant="laptop" priority sizes="(min-width: 1024px) 560px, 90vw" />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Featured project preview">
          {items.map((item, i) => (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={i === index}
              onClick={() => setIndex(i)}
              className={`rounded-full border px-3 py-1 text-[0.72rem] font-semibold transition-colors ${
                i === index
                  ? "border-navy bg-navy text-white"
                  : "border-line-strong bg-bg text-muted hover:border-accent hover:text-accent"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>
        <Link href={`/work/${current.slug}`} className="text-xs font-semibold text-accent hover:underline">
          Case study →
        </Link>
      </div>
      <p className="mt-2 text-xs font-medium text-muted lg:text-right">
        {current.title} · {current.imageNote}
      </p>
    </div>
  );
}
