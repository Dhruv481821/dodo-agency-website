import type { Metadata } from "next";
import { WorkShowcase } from "@/components/WorkShowcase";
import { whatsappLinks } from "@/components/WhatsAppActions";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { primaryCta } from "@/config/navigation";
import { projects } from "@/config/projects";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Work",
  description: `Projects built by ${siteConfig.name}: ${projects.map((p) => p.title).join(", ")}. Personal and studio builds shown with real screenshots.`,
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const whatsapp = whatsappLinks.chat();
  return (
    <>
      <PageHero
        art="work" eyebrow="Project archive"
        title={
          <>
            All work<sup> ({projects.length})</sup>
          </>
        }
        description="Personal projects and studio experiments. Explore the designs, try the live demos and see how I built them."
      />
      <WorkShowcase projects={projects} />
      <CtaBand
        eyebrow="Next step"
        title={
          <>
            Have a project <span className="accent">in mind?</span>
          </>
        }
        description="Tell me what you need and I will reply with questions or a written proposal."
      >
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
