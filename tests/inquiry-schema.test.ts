import { describe, expect, it } from "vitest";
import { firstFieldErrors, inquirySchema } from "@/lib/inquiry-schema";

const valid = {
  name: "  Test Person ",
  email: "test.person@example.com",
  phone: "",
  businessName: "",
  projectType: "business-website",
  requirements: "We need a five page website for our shop.",
  budget: "",
  timeline: "",
  existingWebsite: "",
  privacyAccepted: true,
  faxNumber: "",
};

describe("inquirySchema", () => {
  it("accepts a valid inquiry and normalises optional fields", () => {
    const result = inquirySchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Test Person");
      expect(result.data.phone).toBeUndefined();
      expect(result.data.budget).toBeUndefined();
      expect(result.data.existingWebsite).toBeUndefined();
    }
  });

  it("rejects missing name, bad email and short requirements with field messages", () => {
    const result = inquirySchema.safeParse({ ...valid, name: " ", email: "nope", requirements: "short" });
    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = firstFieldErrors(result.error);
      expect(errors.name).toBeDefined();
      expect(errors.email).toBeDefined();
      expect(errors.requirements).toBeDefined();
    }
  });

  it("requires privacy acknowledgement", () => {
    const result = inquirySchema.safeParse({ ...valid, privacyAccepted: false });
    expect(result.success).toBe(false);
    if (!result.success) expect(firstFieldErrors(result.error).privacyAccepted).toBeDefined();
  });

  it("rejects unknown project types, budgets and timelines", () => {
    expect(inquirySchema.safeParse({ ...valid, projectType: "hack-nasa" }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...valid, budget: "a-million" }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...valid, timeline: "yesterday" }).success).toBe(false);
  });

  it("accepts known optional selections", () => {
    const result = inquirySchema.safeParse({ ...valid, budget: "starter", timeline: "asap" });
    expect(result.success).toBe(true);
  });

  it("enforces input length limits", () => {
    expect(inquirySchema.safeParse({ ...valid, name: "a".repeat(101) }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...valid, requirements: "a".repeat(3001) }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...valid, businessName: "a".repeat(121) }).success).toBe(false);
  });

  it("validates phone numbers", () => {
    expect(inquirySchema.safeParse({ ...valid, phone: "+1 (555) 010-0199" }).success).toBe(true);
    expect(inquirySchema.safeParse({ ...valid, phone: "call me" }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...valid, phone: "12345" }).success).toBe(false);
  });

  it("normalises website addresses and rejects unsafe schemes", () => {
    const ok = inquirySchema.safeParse({ ...valid, existingWebsite: "example.com/shop" });
    expect(ok.success).toBe(true);
    if (ok.success) expect(ok.data.existingWebsite).toBe("https://example.com/shop");
    expect(inquirySchema.safeParse({ ...valid, existingWebsite: "javascript://alert(1)" }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...valid, existingWebsite: "not a url" }).success).toBe(false);
  });
});
