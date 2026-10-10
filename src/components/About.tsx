import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";

const values = [
  {
    title: "Clear communication",
    description: "Plain-language updates, so you understand what is being built and why.",
  },
  {
    title: "Built to last",
    description: "Clean, maintainable code and sensible technology choices that are easy to support later.",
  },
  {
    title: "Honest scope",
    description: "Every project is quoted individually once your requirements are understood.",
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="about-title"
          eyebrow="About"
          title={`About ${siteConfig.name}`}
          description={`${siteConfig.name} is an independent web development agency focused on practical, well-crafted websites and web applications for businesses of all kinds.`}
        />
        <ul className="grid gap-5 md:grid-cols-3">
          {values.map((value) => (
            <li key={value.title} className="card scroll-reveal p-6">
              <h3 className="text-lg font-semibold text-white">{value.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{value.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
