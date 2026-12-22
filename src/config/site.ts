/**
 * Central brand + contact configuration.
 *
 * Edit values via environment variables (see .env.example) rather than in code.
 * IMPORTANT: Next.js only inlines NEXT_PUBLIC_* variables into browser code when they are
 * referenced as literal `process.env.NEXT_PUBLIC_NAME` expressions, so do not alias `process.env`.
 */

const clean = (value: string | undefined): string => (value ?? "").trim();

function resolveSiteUrl(value: string | undefined): string {
  const candidate = clean(value) || "http://localhost:3000";
  try {
    return new URL(candidate).origin;
  } catch {
    return "http://localhost:3000";
  }
}

const socialCandidates = [
  {
    label: "LinkedIn",
    url: clean(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN) || "https://www.linkedin.com/in/dhurv-sharma-sd/",
  },
  {
    label: "GitHub",
    url: clean(process.env.NEXT_PUBLIC_SOCIAL_GITHUB) || "https://github.com/Dhruv481821",
  },
  { label: "Instagram", url: clean(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM) },
  { label: "X", url: clean(process.env.NEXT_PUBLIC_SOCIAL_X) },
];

export const siteConfig = {
  name: clean(process.env.NEXT_PUBLIC_SITE_NAME) || "Dodo",
  /** Shown on the Studio and legal pages. */
  ownerName: clean(process.env.NEXT_PUBLIC_OWNER_NAME) || "Dhruv Sharma",
  tagline:
    clean(process.env.NEXT_PUBLIC_SITE_TAGLINE) ||
    "Custom websites and web applications for growing businesses.",
  url: resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  contact: {
    email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    /** Digits only, including country code. Empty string means "not configured". */
    whatsappNumber: clean(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER).replace(/\D/g, ""),
    /** Optional Cal.com / Calendly https:// URL for scheduling a discovery call. */
    bookingUrl: clean(process.env.NEXT_PUBLIC_BOOKING_URL),
  },
  social: socialCandidates.filter((item) => /^https:\/\//i.test(item.url)),
} as const;

export type SiteConfig = typeof siteConfig;
