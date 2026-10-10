import { Icon, type IconName } from "@/components/Icon";

const steps: readonly { icon: IconName; title: string; text: string }[] = [
  { icon: "file", title: "Plan", text: "We talk through your goals, content and features. You receive a written proposal and quote." },
  { icon: "pen", title: "Design", text: "Page structure and visual direction, shared for your feedback before development." },
  { icon: "code", title: "Develop", text: "Built in stages and tested on phones, tablets and desktops." },
  { icon: "rocket", title: "Launch", text: "Deployment, domain setup and a handover so you can run the site." },
];

export function HowItWorks() {
  return (
    <section id="process" aria-labelledby="process-title" className="section bg-white">
      <div className="container-x">
        <p className="eyebrow">How it works</p>
        <h2 id="process-title" className="h2 mt-4 max-w-xl">
          Four steps from first message to launch.
        </h2>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="card relative p-6">
              <span className="icon-tile">
                <Icon name={step.icon} className="h-6 w-6" />
              </span>
              <p className="mt-5 text-xs font-bold tracking-widest text-accent">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="h3 mt-1">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-muted">Scope, timeline and price for your project are set out in the written proposal.</p>
      </div>
    </section>
  );
}
