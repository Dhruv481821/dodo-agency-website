import { Icon, type IconName } from "@/components/Icon";
import { SectionHeading } from "@/components/SectionHeading";

const services: { icon: IconName; title: string; description: string }[] = [
  {
    icon: "site",
    title: "Business websites",
    description: "Clear, credible company sites that explain what you do and make it easy for customers to get in touch.",
  },
  {
    icon: "cart",
    title: "E-commerce",
    description: "Online stores with product catalogues, carts and checkout flows tailored to how you sell.",
  },
  {
    icon: "portfolio",
    title: "Portfolios",
    description: "Showcase sites for creatives and professionals that present your work with polish.",
  },
  {
    icon: "landing",
    title: "Landing pages",
    description: "Focused single-purpose pages for launches, campaigns and lead generation.",
  },
  {
    icon: "app",
    title: "Web applications",
    description: "Custom dashboards, internal tools and customer-facing apps built around your workflow.",
  },
  {
    icon: "redesign",
    title: "Website redesign",
    description: "Modernise an outdated site: better design, faster performance and a smoother experience on phones.",
  },
  {
    icon: "maintenance",
    title: "Maintenance & support",
    description: "Updates, fixes and improvements after launch so your site stays reliable and current.",
  },
  {
    icon: "seo",
    title: "SEO foundations",
    description: "Semantic structure, metadata and performance basics that help search engines understand your site.",
  },
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="services-title"
          eyebrow="Services"
          title="Everything you need to get online and grow"
          description="From a single page to a full web application, each project is scoped around your goals and quoted individually."
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <li key={service.title} className="card scroll-reveal p-6">
              <span className="icon-tile">
                <Icon name={service.icon} />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-white">{service.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{service.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
