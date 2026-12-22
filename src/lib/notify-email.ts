import type { InquiryInput } from "@/lib/inquiry-schema";

/** Sends an optional Resend notification when RESEND_API_KEY and INQUIRY_NOTIFY_EMAIL are configured. */
export async function sendInquiryNotification(data: InquiryInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.INQUIRY_NOTIFY_EMAIL?.trim();
  if (!apiKey || !to) return;

  const from = process.env.RESEND_FROM_EMAIL?.trim() || "Dodo Studio <onboarding@resend.dev>";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `New project inquiry: ${data.projectType} — ${data.name}`,
        text: [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          data.phone ? `Phone: ${data.phone}` : null,
          data.businessName ? `Business: ${data.businessName}` : null,
          `Project type: ${data.projectType}`,
          data.budget ? `Budget: ${data.budget}` : null,
          data.timeline ? `Timeline: ${data.timeline}` : null,
          data.existingWebsite ? `Existing website: ${data.existingWebsite}` : null,
          "",
          "Requirements:",
          data.requirements,
        ]
          .filter(Boolean)
          .join("\n"),
      }),
    });

    if (!response.ok) {
      console.error("inquiry_email_notify_failed", { status: response.status });
    }
  } catch {
    console.error("inquiry_email_notify_error");
  }
}
