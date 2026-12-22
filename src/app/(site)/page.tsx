import { EngagementSection } from "@/components/home/EngagementSection";
import { FaqSection } from "@/components/home/FaqSection";
import { HomeHero } from "@/components/home/HomeHero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ServicesSection } from "@/components/home/ServicesSection";
import { StudioSection } from "@/components/home/StudioSection";
import { TechStackSection } from "@/components/home/TechStackSection";
import { WorkPreview } from "@/components/home/WorkPreview";
import { whatsappLinks } from "@/components/WhatsAppActions";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { primaryCta } from "@/config/navigation";

export default function HomePage() {
  const whatsapp = whatsappLinks.chat();
  return (
    <>
      <HomeHero />
      <ServicesSection />
      <WorkPreview />
      <StudioSection />
      <TechStackSection />
      <EngagementSection />
      <HowItWorks />
      <FaqSection />
      <div className="pt-14 sm:pt-20">
        <CtaBand eyebrow="Let’s build together" title={<>Have a project <span className="accent">in mind?</span></>}>
          <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
          {whatsapp ? (
            <ButtonLink href={whatsapp} external variant="ghost" icon="whatsapp" arrow={false}>
              Chat on WhatsApp
            </ButtonLink>
          ) : null}
        </CtaBand>
      </div>
    </>
  );
}
