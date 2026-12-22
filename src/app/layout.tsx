import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { WebVitals } from "@/components/WebVitals";
import { siteConfig } from "@/config/site";

/** Self-hosted (bundled) font: no requests to third-party font servers. Licence: src/app/fonts/FONT-LICENSES.txt */
const inter = localFont({
  src: "./fonts/inter-variable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const title = `${siteConfig.name} — Custom websites & web applications`;
const description = `${siteConfig.tagline} Business sites, online stores, portfolios, landing pages, web apps, redesigns and ongoing maintenance, priced by custom quotation.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: `%s | ${siteConfig.name}` },
  description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title,
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#fbe7d7",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.name,
  description,
  url: siteConfig.url,
  founder: {
    "@type": "Person",
    name: siteConfig.ownerName,
  },
  sameAs: siteConfig.social.map((item) => item.url),
};

/**
 * Root layout is intentionally bare (html + body). The header, footer and skip link live in
 * `(site)/layout.tsx` so that the 404 page can render on its own, as designed.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <WebVitals />
        {children}
      </body>
    </html>
  );
}
