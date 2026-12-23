export const plans = [
  { id: "starter", title: "Starter", price: 4999, type: "landing-page", time: "3–5 days", features: ["One responsive page", "WhatsApp enquiry button", "Launch & handover"] },
  { id: "professional", title: "Professional", price: 9999, type: "business-website", time: "7–10 days", features: ["Up to five responsive pages", "Contact form & WhatsApp", "Basic SEO & launch support"] },
  { id: "premium", title: "Premium", price: 19999, type: "business-website", time: "15+ days", features: ["Everything in Professional", "Custom motion design", "One backend integration"] },
] as const;

export const extras = [
  { id: "page", label: "One extra page", price: 1500 },
  { id: "blog", label: "Blog setup", price: 3000 },
  { id: "booking", label: "Booking calendar embed", price: 2000 },
] as const;

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export function estimate(id: string, items: string[]) {
  const plan = plans.find(p => p.id === id);
  if (!plan) return null;
  const chosen = extras.filter(e => items.includes(e.id));
  const total = chosen.reduce((sum, e) => sum + e.price, plan.price as number);
  const details = chosen.map(e => e.label).join(", ");
  return { plan, total, summary: [plan.title + " website", details, "Estimated from " + inr(total)].filter(Boolean).join(" · ") };
}
