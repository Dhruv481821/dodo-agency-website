import { Icon, type IconName } from "@/components/Icon";

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Java & Spring Boot",
  "PostgreSQL",
  "Supabase",
  "MongoDB",
  "Docker",
] as const;

const standards: readonly { icon: IconName; title: string; text: string }[] = [
  {
    icon: "check",
    title: "Accessible by default",
    text: "Semantic HTML, keyboard navigation, high-contrast palettes, and reduced-motion support.",
  },
  {
    icon: "lock",
    title: "Security-conscious",
    text: "Server-side validation, rate-limited forms, and strict separation between public and private config.",
  },
  {
    icon: "clock",
    title: "Built to last",
    text: "Typed codebases, automated tests, and clean documentation so future updates stay straightforward.",
  },
];

export function TechStackSection() {
  return (
    <section aria-labelledby="stack-title" className="section bg-white">
      <div className="container-x">
        <div className="card overflow-hidden p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="eyebrow">Engineering &amp; stack</p>
              <h2 id="stack-title" className="h2 mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">
                Modern tools, proven fundamentals.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Every project is built with widely supported open-source technologies — no proprietary lock-in or fragile page builders.
              </p>
              <ul aria-label="Core technologies" className="mt-6 flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <ul className="grid gap-5 sm:grid-cols-3">
                {standards.map((item) => (
                  <li key={item.title} className="rounded-2xl border border-line bg-tint/40 p-5">
                    <span className="icon-tile !h-10 !w-10">
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-[0.98rem] font-semibold text-fg">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
