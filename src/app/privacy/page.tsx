import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: `How ${siteConfig.name} collects and uses information submitted through the project inquiry form.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="container-x max-w-3xl py-16 md:py-24">
      <h1 className="text-3xl font-bold text-white sm:text-4xl">Privacy Notice</h1>
      <p className="mt-3 text-sm text-muted">
        This is a plain-language summary of how this website handles information. It is not legal advice. The site owner should
        review it with a qualified professional and adapt it to their location and circumstances.
      </p>

      <div className="mt-10 space-y-8 text-[0.98rem] leading-relaxed text-slate-300">
        <section>
          <h2 className="text-xl font-semibold text-white">What we collect</h2>
          <p className="mt-2">When you submit the project inquiry form we collect the details you enter:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-violet-400">
            <li>Name and email address (required)</li>
            <li>Phone / WhatsApp number, business name and existing website address (optional)</li>
            <li>Project type, requirements, and optionally budget range and timeline</li>
            <li>The time you submitted the form and your acknowledgement of this notice</li>
          </ul>
          <p className="mt-2">
            To limit spam, the server also stores a one-way hash of your network address. It is used only to count recent submissions and
            cannot be turned back into your address.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">How we use it</h2>
          <p className="mt-2">
            We use your details only to review your inquiry, respond to you and discuss a possible project. We do not sell your information.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">Where it is stored</h2>
          <p className="mt-2">
            Submitted inquiries are stored in a database hosted by Supabase. The website itself is hosted on Vercel. These providers process
            data on our behalf to run the service. Inquiries are not publicly readable.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">WhatsApp and email</h2>
          <p className="mt-2">
            If you choose “Continue on WhatsApp” or an email link, your message is handled by WhatsApp or your email provider under their
            own terms and privacy policies. Those messages are not stored by this website, and nothing is sent until you press Send.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">Cookies and analytics</h2>
          <p className="mt-2">This website does not use analytics or advertising trackers.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">Your choices</h2>
          <p className="mt-2">
            You can ask us to access, correct or delete the information you submitted
            {siteConfig.contact.email ? (
              <>
                {" "}by emailing{" "}
                <a className="text-violet-300 underline underline-offset-2" href={`mailto:${siteConfig.contact.email}`}>
                  {siteConfig.contact.email}
                </a>
              </>
            ) : (
              <> using the contact options on the website</>
            )}
            . Retention periods and any additional rights depend on where you live and should be confirmed by the site owner.
          </p>
        </section>
      </div>

      <p className="mt-12">
        <Link href="/" className="text-sm text-violet-300 hover:text-violet-200">← Back to home</Link>
      </p>
    </article>
  );
}
