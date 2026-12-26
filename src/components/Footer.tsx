import Link from "next/link";
import { Wordmark } from "@/components/ui/Wordmark";
import { navItems } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact-links";

export function Footer() {
  const mailto = buildMailtoUrl(siteConfig.contact.email);
  const securityMailto = buildMailtoUrl(siteConfig.contact.email, "Security report");
  const whatsapp = buildWhatsAppUrl(siteConfig.contact.whatsappNumber);
  const year = new Date().getFullYear();

  return (
    <footer className="studio-footer">
      <div className="container-x">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" aria-label={`${siteConfig.name} home`}>
              <Wordmark />
            </Link>
            {siteConfig.social.length > 0 && (
              <ul aria-label="Social links" className="flex flex-wrap gap-x-4">
                {siteConfig.social.map(({ label, url }) => (
                  <li key={label}>
                    <a href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow">Explore</p>
            <ul className="footer-pages">
              {[...navItems, { href: "/blog", label: "Notes" }].map(({ href, label }) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow">Get in touch</p>
            <div className="footer-contact">
              <Link href="/contact">Contact form</Link>
              {whatsapp && <a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>}
              {mailto && <a href={mailto}>{siteConfig.contact.email}</a>}
            </div>
          </div>
        </div>

        <div className="footer-base">
          <p>© {year} {siteConfig.name}</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            {securityMailto && <a href={securityMailto}>Security contact</a>}
          </nav>
          <a href="#main">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
