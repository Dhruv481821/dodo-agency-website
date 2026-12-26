/**
 * Selectable values for the inquiry form. Edit labels freely.
 * If you change a `value`, existing database rows keep the old value (stored as plain text).
 *
 * Budget options are deliberately currency-neutral. Replace them with real ranges in your
 * own currency once you know your pricing, e.g. { value: "under-50k", label: "Under 50,000" }.
 */

export interface Option<V extends string = string> {
  readonly value: V;
  readonly label: string;
}

export const projectTypeOptions = [
  { value: "business-website", label: "Business website" },
  { value: "animated-video", label: "Animated video" },
  { value: "ecommerce", label: "E-commerce store" },
  { value: "portfolio", label: "Portfolio website" },
  { value: "landing-page", label: "Landing page" },
  { value: "web-app", label: "Web application" },
  { value: "redesign", label: "Website redesign" },
  { value: "maintenance", label: "Maintenance & support" },
  { value: "seo", label: "SEO foundations" },
  { value: "other", label: "Something else" },
] as const satisfies readonly Option[];

export const budgetOptions = [
  { value: "not-sure", label: "Not sure yet" },
  { value: "starter", label: "Starter project" },
  { value: "growing", label: "Growing business project" },
  { value: "large", label: "Large or complex project" },
  { value: "ongoing", label: "Ongoing support / retainer" },
] as const satisfies readonly Option[];

export const timelineOptions = [
  { value: "asap", label: "As soon as possible" },
  { value: "1-month", label: "Within 1 month" },
  { value: "1-3-months", label: "1 to 3 months" },
  { value: "3-plus-months", label: "3+ months" },
  { value: "flexible", label: "Flexible / not sure" },
] as const satisfies readonly Option[];

export function labelFor(options: readonly Option[], value: string | undefined): string {
  if (!value) return "";
  return options.find((option) => option.value === value)?.label ?? value;
}
