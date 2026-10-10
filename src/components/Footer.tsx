import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact-links";

export function Footer() {
  const mailto = buildMailtoUrl(siteConfig.contact.email);
  const whatsapp = buildWhatsAppUrl(siteConfig.contact.whatsappNumber);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="container-x grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-lg font-bold text-white">{siteConfig.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{siteConfig.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <p className="text-sm font-semibold text-white">Explore</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><Link className="hover:text-white" href="/#services">Services</Link></li>
            <li><Link className="hover:text-white" href="/#work">Portfolio</Link></li>
            <li><Link className="hover:text-white" href="/#process">Process</Link></li>
            <li><Link className="hover:text-white" href="/#faq">FAQ</Link></li>
            <li><Link className="hover:text-white" href="/#contact">Contact</Link></li>
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold text-white">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {mailto ? (
              <li><a className="hover:text-white" href={mailto}>{siteConfig.contact.email}</a></li>
            ) : null}
            {whatsapp ? (
              <li><a className="hover:text-white" href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            ) : null}
            {siteConfig.social.map((item) => (
              <li key={item.label}>
                <a className="hover:text-white" href={item.url} target="_blank" rel="noopener noreferrer">{item.label}</a>
              </li>
            ))}
            <li><Link className="hover:text-white" href="/#contact">Project inquiry form</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <ul className="flex gap-5">
            <li><Link className="hover:text-white" href="/privacy">Privacy</Link></li>
            <li><Link className="hover:text-white" href="/terms">Terms</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
