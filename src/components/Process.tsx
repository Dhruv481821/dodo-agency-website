import { SectionHeading } from "@/components/SectionHeading";

const steps = [
  {
    title: "Discover",
    description: "We talk through your business, audience, goals and requirements so the project is scoped properly.",
  },
  {
    title: "Design",
    description: "You review the structure and visual direction before any heavy development begins.",
  },
  {
    title: "Build",
    description: "Your site or app is developed and tested across phones, tablets and desktops.",
  },
  {
    title: "Launch & support",
    description: "We deploy it, hand over what you need to know, and offer ongoing maintenance if you want it.",
  },
];

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="process-title"
          eyebrow="Process"
          title="A simple four-step way of working"
          description="No jargon and no surprises — you always know what stage the project is at."
        />
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="card scroll-reveal p-6">
              <span className="gradient-text text-4xl font-extrabold">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
