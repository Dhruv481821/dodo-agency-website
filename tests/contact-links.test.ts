import { describe, expect, it } from "vitest";
import { buildInquiryMessage, buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact-links";
import { inquirySchema } from "@/lib/inquiry-schema";

describe("buildWhatsAppUrl", () => {
  it("strips formatting from the configured number and encodes the message", () => {
    expect(buildWhatsAppUrl("+1 (555) 010-0199", "Hello & welcome\nline 2")).toBe(
      "https://wa.me/15550100199?text=Hello%20%26%20welcome%0Aline%202",
    );
  });

  it("returns a plain chat link without a message", () => {
    expect(buildWhatsAppUrl("15550100199")).toBe("https://wa.me/15550100199");
  });

  it("returns null for missing or implausible numbers", () => {
    expect(buildWhatsAppUrl("")).toBeNull();
    expect(buildWhatsAppUrl("abc")).toBeNull();
    expect(buildWhatsAppUrl("123")).toBeNull();
    expect(buildWhatsAppUrl("1".repeat(16))).toBeNull();
  });
});

describe("buildMailtoUrl", () => {
  it("encodes subject and body", () => {
    expect(buildMailtoUrl("hello@example.com", "New project", "Line 1\nLine 2 & more")).toBe(
      "mailto:hello@example.com?subject=New%20project&body=Line%201%0ALine%202%20%26%20more",
    );
  });

  it("rejects addresses that could inject extra mailto parameters", () => {
    expect(buildMailtoUrl("a@example.com?bcc=x@evil.com")).toBeNull();
    expect(buildMailtoUrl("a@example.com,b@example.com")).toBeNull();
    expect(buildMailtoUrl("not-an-email")).toBeNull();
    expect(buildMailtoUrl("")).toBeNull();
  });
});

describe("buildInquiryMessage", () => {
  const parsed = inquirySchema.parse({
    name: "Test Person",
    email: "test.person@example.com",
    projectType: "ecommerce",
    requirements: "An online store for handmade items.",
    budget: "starter",
    privacyAccepted: true,
  });

  it("uses validated data and human-readable labels, and omits email/phone", () => {
    const message = buildInquiryMessage(parsed);
    expect(message).toContain("Name: Test Person");
    expect(message).toContain("Project type: E-commerce store");
    expect(message).toContain("Budget: Starter project");
    expect(message).toContain("An online store for handmade items.");
    expect(message).not.toContain("test.person@example.com");
  });

  it("truncates very long requirements", () => {
    const long = inquirySchema.parse({ ...parsed, requirements: "x".repeat(2500) });
    expect(buildInquiryMessage(long).length).toBeLessThan(1300);
  });

  it("keeps all details for an explicit draft, including long text and reply details", () => {
    const requirements = "A & B? #1\n" + "x".repeat(2400);
    const data = inquirySchema.parse({ ...parsed, requirements, phone: "+1 555 010 0199" });
    const draft = buildInquiryMessage(data, true);
    expect(draft).toContain(data.email);
    expect(draft).toContain(data.phone);
    expect(draft).toContain(requirements);
    const mail = new URL(buildMailtoUrl("hello@example.com", "Project", draft)!);
    const chat = new URL(buildWhatsAppUrl("15550100199", draft)!);
    expect(mail.searchParams.get("body")).toBe(draft);
    expect(chat.searchParams.get("text")).toBe(draft);
  });
});
