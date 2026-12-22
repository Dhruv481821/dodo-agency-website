import { budgetOptions, labelFor, projectTypeOptions, timelineOptions } from "@/config/inquiry-options";
import type { InquiryInput } from "@/lib/inquiry-schema";

const MAX_DETAILS_IN_MESSAGE = 900;

/** wa.me link for a configured number. Returns null when the number is missing or implausible. */
export function buildWhatsAppUrl(number: string, message?: string): string | null {
  const digits = number.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) return null;
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** mailto link. Returns null for an unusable address (guards against header/param injection). */
export function buildMailtoUrl(email: string, subject?: string, body?: string): string | null {
  const address = email.trim();
  if (!address || /[\s<>?&,;]/.test(address) || !/^[^@]+@[^@]+\.[^@]+$/.test(address)) return null;
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${address}${params.length ? `?${params.join("&")}` : ""}`;
}

/** Human-readable message built only from validated form data. */
export function buildInquiryMessage(data: InquiryInput, fullDraft = false): string {
  const lines = ["Hi, I'd like to discuss a website project.", "", `Name: ${data.name}`];
  if (fullDraft) {
    lines.push("Email: " + data.email);
    if (data.phone) lines.push("Phone: " + data.phone);
  }
  if (data.businessName) lines.push(`Business: ${data.businessName}`);
  lines.push(`Project type: ${labelFor(projectTypeOptions, data.projectType)}`);
  if (data.budget) lines.push(`Budget: ${labelFor(budgetOptions, data.budget)}`);
  if (data.timeline) lines.push(`Timeline: ${labelFor(timelineOptions, data.timeline)}`);
  if (data.existingWebsite) lines.push(`Current website: ${data.existingWebsite}`);
  const details =
    !fullDraft && data.requirements.length > MAX_DETAILS_IN_MESSAGE
      ? `${data.requirements.slice(0, MAX_DETAILS_IN_MESSAGE).trimEnd()}…`
      : data.requirements;
  lines.push("", "Details:", details);
  return lines.join("\n");
}
