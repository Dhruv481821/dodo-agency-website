import { SectionHeading } from "@/components/SectionHeading";

interface Concept {
  title: string;
  industry: string;
  description: string;
  features: string[];
  from: string;
  to: string;
}

const concepts: Concept[] = [
  {
    title: "Restaurant website",
    industry: "Food & hospitality",
    description: "A warm, appetising site with a menu, opening hours, location and an enquiry route for table requests.",
    features: ["Menu pages", "Opening hours", "Map & directions"],
    from: "#f97316",
    to: "#be123c",
  },
  {
    title: "Boutique online store",
    industry: "Retail & e-commerce",
    description: "A product-focused storefront layout with category browsing, product detail pages and a cart flow.",
    features: ["Product catalogue", "Cart & checkout flow", "Mobile shopping"],
    from: "#a855f7",
    to: "#ec4899",
  },
  {
    title: "Fitness studio site",
    industry: "Health & wellness",
    description: "An energetic marketing site presenting classes, trainers and membership enquiry options.",
    features: ["Class overview", "Trainer profiles", "Membership enquiry"],
    from: "#22c55e",
    to: "#0ea5e9",
  },
  {
    title: "Consulting firm website",
    industry: "Professional services",
    description: "A trust-building corporate site with service pages, team profiles and a clear contact path.",
    features: ["Service pages", "Team section", "Case-study layout"],
    from: "#3b82f6",
    to: "#6366f1",
  },
  {
    title: "SaaS product landing page",
    industry: "Software",
    description: "A conversion-focused landing page with feature highlights, plan overview and a sign-up call to action.",
    features: ["Feature sections", "Plan comparison", "Sign-up CTA"],
    from: "#8b5cf6",
    to: "#06b6d4",
  },
  {
    title: "Photographer portfolio",
    industry: "Creative",
    description: "A gallery-first portfolio with fast image loading, project pages and an enquiry form.",
    features: ["Gallery grid", "Project pages", "Enquiry form"],
    from: "#eab308",
    to: "#f43f5e",
  },
];

function Preview({ from, to }: { from: string; to: string }) {
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-xl border border-white/10 bg-ink/60">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
      </div>
      <div className="space-y-3 p-4">
        <div className="h-20 rounded-lg" style={{ background: `linear-gradient(135deg, ${from}, ${to})`, opacity: 0.9 }} />
        <div className="h-2.5 w-2/3 rounded-full bg-white/20" />
        <div className="h-2 w-1/2 rounded-full bg-white/10" />
        <div className="grid grid-cols-3 gap-2 pt-1">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-10 rounded-md bg-white/[0.06]" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Portfolio() {
  return (
    <section id="work" aria-labelledby="work-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="work-title"
          eyebrow="Portfolio"
          title="Concept projects across industries"
          description="These are illustrative design concepts that show the kind of work we can build. They are not client projects — real case studies will be added as they are completed."
        />
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {concepts.map((concept) => (
            <li key={concept.title} className="card scroll-reveal flex flex-col p-5">
              <Preview from={concept.from} to={concept.to} />
              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="text-xs font-medium uppercase tracking-wider text-muted">{concept.industry}</span>
                <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-0.5 text-xs font-semibold text-amber-200">
                  Concept · not a real client
                </span>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-white">{concept.title}</h3>
              <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted">{concept.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Typical features">
                {concept.features.map((feature) => (
                  <li key={feature} className="chip">
                    {feature}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
