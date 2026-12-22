import { buildInquiryMessage } from "@/lib/contact-links";
import type { InquiryInput } from "@/lib/inquiry-schema";

// The fixed recipient belongs to the EmailJS template. Never pass a recipient from the form.
const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim();
const template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim();
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim();

export const emailDeliveryEnabled = Boolean(service && template && publicKey);

export async function sendProjectEmail(data: InquiryInput) {
  if (!emailDeliveryEnabled || data.faxNumber) throw new Error("Invalid request");

  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.timeout(20000),
    body: JSON.stringify({
      service_id: service,
      template_id: template,
      user_id: publicKey,
      template_params: {
        from_name: data.name.replace(/[\r\n]+/g, " "),
        from_email: data.email,
        message: "DODO AGENCY — Website inquiry\n\n" + buildInquiryMessage(data, true),
      },
    }),
  });
  if (!response.ok || (await response.text()).trim() !== "OK") {
    throw new Error("Email delivery unconfirmed");
  }
}
