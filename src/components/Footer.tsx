import Link from "next/link";
import { Wordmark } from "@/components/ui/Wordmark";
import { navItems } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact-links";

const linkClass = "text-sm text-muted transition-colors hover:text-accent";

export function Footer() {
  const mailto = buildMailtoUrl(siteConfig.contact.email);
  const securityMailto = buildMailtoUrl(siteConfig.contact.email, "Security report");
  const whatsapp = buildWhatsAppUrl(siteConfig.contact.whatsappNumber);
  const year = new Date().getFullYear();

  return (
    <footer className="studio-footer">
      <div className="container-x grid gap-10 py-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link href="/" aria-label={`${siteConfig.name} home`}>
            <Wordmark />
          </Link>
          <p className="mt-4 max-w-xs text-sm text-muted">{siteConfig.tagline}</p>
          {siteConfig.social.length > 0 ? (
            <ul aria-label="Social links" className="mt-5 flex flex-wrap gap-2">
              {siteConfig.social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center rounded-full border border-line-strong px-4 text-[0.82rem] font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="eyebrow">Explore</p>
          <ul className="mt-4 space-y-2.5">
            {[...navItems, { href: "/blog", label: "Notes" }].map((item) => (
              <li key={item.href}>
                <Link className={linkClass} href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link className={linkClass} href="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="eyebrow">Contact &amp; legal</p>
          <ul className="mt-4 space-y-2.5">
            {mailto ? (
              <li className="break-all">
                <a className={linkClass} href={mailto}>
                  {siteConfig.contact.email}
                </a>
              </li>
            ) : null}
            {whatsapp ? (
              <li>
                <a className={linkClass} href={whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
            ) : null}
            <li>
              <Link className={linkClass} href="/privacy">
                Privacy
              </Link>
            </li>
            <li>
              <Link className={linkClass} href="/terms">
                Terms
              </Link>
            </li>
            {securityMailto ? (
              <li>
                <a className={linkClass} href={securityMailto}>
                  Security contact
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-1 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <a href="#main">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
