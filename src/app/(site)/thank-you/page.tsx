import type { Metadata } from "next";
import { ThankYou } from "@/components/ThankYou";
import { whatsappLinks } from "@/components/WhatsAppActions";

/** Not indexable and not in the sitemap: it only makes sense right after a confirmed submission. */
export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return <ThankYou chatUrl={whatsappLinks.chat()} callUrl={whatsappLinks.call()} />;
}
