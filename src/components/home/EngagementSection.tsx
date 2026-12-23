"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { estimate, extras, inr, plans } from "@/config/pricing";

export function EngagementSection() {
  const [selected, setSelected] = useState<string>("starter");
  const [items, setItems] = useState<string[]>([]);
  const quote = estimate(selected, items)!;
  return (
    <section id="pricing" aria-labelledby="engagement-title" className="section options scroll-mt-24">
      <div className="container-x">
        <p className="eyebrow">Website pricing · INR</p>
        <h2 id="engagement-title" className="h2 mt-4">Build your quote.</h2>
        <p className="mt-4">Choose a starting package, then add the features you need.</p>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {plans.map(plan => (
            <article key={plan.id} className="card flex flex-col" data-picked={selected === plan.id}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-semibold">{plan.title}</h3>
                <span className="tag">{plan.time}</span>
              </div>
              <p className="my-5">From <strong className="block text-5xl tracking-tight">{inr(plan.price)}</strong></p>
              <ul className="space-y-3 border-t border-line pt-5 text-sm">
                {plan.features.map(feature => <li key={feature} className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 shrink-0" />{feature}
                </li>)}
              </ul>
              <button type="button" aria-pressed={selected === plan.id} className="btn w-full" onClick={() => setSelected(plan.id)}>
                {selected === plan.id ? "Selected" : "Choose"} {plan.title}
              </button>
            </article>
          ))}
        </div>
        <div className="quote-panel mt-6 flex flex-wrap items-center justify-between gap-6">
          <fieldset className="min-w-0 grow">
            <legend className="mb-3 text-xl font-semibold">Optional extras</legend>
            {extras.map(e => (
              <label key={e.id} className="flex max-w-lg cursor-pointer items-center gap-3 py-2">
                <input type="checkbox" className="size-5 shrink-0 accent-orange-600" checked={items.includes(e.id)}
                  onChange={() => setItems(prev => prev.includes(e.id) ? prev.filter(i => i !== e.id) : [...prev, e.id])} />
                {e.label}<span className="ml-auto">+{inr(e.price)}</span>
              </label>
            ))}
          </fieldset>
          <div>
            <output aria-live="polite">{quote.plan.title} · Estimated from
              <strong className="my-2 block text-4xl tracking-tight">{inr(quote.total)}</strong>
            </output>
            <Link className="btn btn-primary" href={"/contact?plan=" + selected + "&extras=" + items.join(",") + "#inquiry"}>Request this quote ↗</Link>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted">Base timelines are estimates. Domain, hosting and paid services cost extra. I’ll confirm scope, price and delivery in writing. <Link className="underline" href="/contact">Ask about custom projects</Link></p>
      </div>
    </section>
  );
}
