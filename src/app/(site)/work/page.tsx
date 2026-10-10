import type { Metadata } from "next";
import { ProjectRow } from "@/components/ProjectRow";
import { whatsappLinks } from "@/components/WhatsAppActions";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { primaryCta } from "@/config/navigation";
import { projects } from "@/config/projects";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Work",
  description: `Selected projects built by ${siteConfig.name}: ${projects.map((p) => p.title).join(", ")}. The studio's own work, shown with real screenshots.`,
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const whatsapp = whatsappLinks.chat();
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title={
          <>
            Selected <span className="accent">projects.</span>
          </>
        }
        description="My own projects, built to show how I work. They are not client commissions. Screenshots come from real builds and are labelled with where they were taken."
      />
      <section aria-label="Projects" className="container-x space-y-6 py-12 sm:py-16">
        {projects.map((project, index) => (
          <ProjectRow key={project.slug} project={project} flip={index % 2 === 1} />
        ))}
      </section>
      <CtaBand eyebrow="Next step" title={<>Have a project <span className="accent">in mind?</span></>} description="Tell me what you need and I will reply with questions or a proposal.">
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
        {whatsapp ? (
          <ButtonLink href={whatsapp} external variant="ghost" icon="whatsapp" arrow={false}>
            Chat on WhatsApp
          </ButtonLink>
        ) : null}
      </CtaBand>
    </>
  );
}
