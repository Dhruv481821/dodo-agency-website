import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact-links";

export function Contact() {
  const whatsappUrl = buildWhatsAppUrl(siteConfig.contact.whatsappNumber, "Hi, I'd like to discuss a website project.");
  const mailtoUrl = buildMailtoUrl(siteConfig.contact.email, "Website project inquiry");

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="contact-title"
          eyebrow="Start a project"
          title="Tell us about your project"
          description="Share what you need and we will get back to you. Pricing is a custom quotation based on your requirements."
        />
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-5">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-white">Prefer to talk directly?</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                You can message us instead of using the form. Messages sent this way are handled by WhatsApp or your email app and are
                not stored by this website.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                {whatsappUrl ? (
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost justify-start">
                    <Icon name="whatsapp" />
                    Chat on WhatsApp
                  </a>
                ) : null}
                {mailtoUrl ? (
                  <a href={mailtoUrl} className="btn-ghost justify-start">
                    <Icon name="mail" />
                    {siteConfig.contact.email}
                  </a>
                ) : null}
                {!whatsappUrl && !mailtoUrl ? (
                  <p className="text-sm text-muted">Direct contact options will appear here once they are configured. Use the form for now.</p>
                ) : null}
              </div>
            </div>
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-white">What to include</h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[0.95rem] text-muted marker:text-violet-400">
                <li>What your business does</li>
                <li>The pages or features you need</li>
                <li>Any websites you like</li>
                <li>Your preferred timeline</li>
              </ul>
            </div>
          </div>
          <div className="card !transform-none p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
