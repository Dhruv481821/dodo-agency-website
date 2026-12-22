import { Icon, type IconName } from "@/components/Icon";
import { siteConfig } from "@/config/site";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact-links";

/** Both actions open the configured WhatsApp number with a prefilled draft. There is no call-booking system. */
export const whatsappLinks = {
  chat: (draft = "Hi, I'd like to discuss a website project.") =>
    buildWhatsAppUrl(siteConfig.contact.whatsappNumber, draft),
  call: () =>
    buildWhatsAppUrl(siteConfig.contact.whatsappNumber, "Hi, I'd like to request a call about a website project."),
};

function ActionCard({
  href,
  icon,
  title,
  note,
  whatsapp = false,
  external = true,
}: {
  href: string;
  icon: IconName;
  title: string;
  note: string;
  whatsapp?: boolean;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="card card-lift group flex items-center gap-4 p-4 sm:p-5"
    >
      <span className={`icon-tile ${whatsapp ? "icon-tile-whatsapp" : ""}`}>
        <Icon name={icon} className="h-6 w-6" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-fg">{title}</span>
        <span className="block truncate text-sm text-muted">{note}</span>
      </span>
      <Icon name="arrow" className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
    </a>
  );
}

/** Chat / call-request / booking / email cards. Each one is hidden when its contact detail is not configured. */
export function WhatsAppActions() {
  const chat = whatsappLinks.chat();
  const call = whatsappLinks.call();
  const bookingUrl = /^https:\/\//i.test(siteConfig.contact.bookingUrl) ? siteConfig.contact.bookingUrl : "";
  const mailto = buildMailtoUrl(siteConfig.contact.email, "Website project inquiry");
  if (!chat && !call && !bookingUrl && !mailto) return null;
  return (
    <div className="flex flex-col gap-3">
      {bookingUrl ? <ActionCard href={bookingUrl} icon="clock" title="Book a discovery call" note="Pick a time slot directly" /> : null}
      {chat ? <ActionCard href={chat} icon="whatsapp" title="Chat on WhatsApp" note="Opens WhatsApp with a draft message" whatsapp /> : null}
      {call ? <ActionCard href={call} icon="phone" title="Request a call" note="Sent as a WhatsApp message" /> : null}
      {mailto ? <ActionCard href={mailto} icon="mail" title="Email" note={siteConfig.contact.email} external={false} /> : null}
    </div>
  );
}
