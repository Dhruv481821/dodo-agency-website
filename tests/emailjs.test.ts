import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { inquirySchema } from "@/lib/inquiry-schema";

const inquiry = inquirySchema.parse({
  name: "QA",
  email: "test@example.com",
  projectType: "web-app",
  requirements: "A dashboard for our sales team.",
  privacyAccepted: true,
});

describe("direct inquiry delivery", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv("NEXT_PUBLIC_EMAILJS_SERVICE_ID", "studio");
    vi.stubEnv("NEXT_PUBLIC_EMAILJS_TEMPLATE_ID", "inquiry");
    vi.stubEnv("NEXT_PUBLIC_EMAILJS_PUBLIC_KEY", "public");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("sends the complete brief to the fixed template without accepting a recipient", async () => {
    const request = vi.fn().mockResolvedValue(new Response("OK"));
    vi.stubGlobal("fetch", request);
    const { sendProjectEmail } = await import("@/lib/emailjs");
    await sendProjectEmail({ ...inquiry, requirements: "A".repeat(3000) });
    expect(request).toHaveBeenCalledOnce();
    const [url, options] = request.mock.calls[0];
    expect(url).toBe("https://api.emailjs.com/api/v1.0/email/send");
    expect(JSON.parse(options.body).template_params).toEqual({
      from_name: "QA",
      from_email: inquiry.email,
      message: expect.stringContaining("A".repeat(3000)),
    });
  });

  it.each([200, 400, 429, 500])("rejects an unconfirmed response with status %i", async status => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Error", { status })));
    const { sendProjectEmail } = await import("@/lib/emailjs");
    await expect(sendProjectEmail(inquiry)).rejects.toThrow();
  });

  it("does not submit a filled honeypot", async () => {
    const request = vi.fn();
    vi.stubGlobal("fetch", request);
    const { sendProjectEmail } = await import("@/lib/emailjs");
    await expect(sendProjectEmail({ ...inquiry, faxNumber: "spam" })).rejects.toThrow();
    expect(request).not.toHaveBeenCalled();
  });
});
