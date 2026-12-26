/**
 * Single source of truth for navigation. Route links must point at a real route file and
 * `/#id` links at an `id` rendered on the home page (both enforced by tests/navigation.test.ts).
 */

export interface NavItem {
  readonly href: string;
  readonly label: string;
}

export const navItems: readonly NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/demos", label: "Demos" },
  { href: "/videos", label: "Videos" },
  { href: "/about", label: "About" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
];

/** The single call-to-action used everywhere (header, hero, CTA bands). */
export const primaryCta = { href: "/contact", label: "Start a project" } as const;

/** Section ids that the home page renders. */
export const homeSectionIds = ["services", "work", "process", "studio", "faq", "pricing"] as const;

/** Public, indexable routes (used by the sitemap). `/thank-you` and `/admin` are deliberately absent. */
export const indexableRoutes = ["/", "/work", "/demos", "/videos", "/about", "/blog", "/contact", "/privacy", "/terms"] as const;
