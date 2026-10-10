import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Basic terms for using the ${siteConfig.name} website.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <article className="container-x max-w-3xl py-16 md:py-24">
      <h1 className="text-3xl font-bold text-white sm:text-4xl">Terms of Use</h1>
      <p className="mt-3 text-sm text-muted">
        These are basic website terms, not legal advice. The site owner should have them reviewed by a qualified professional before relying on them.
      </p>

      <div className="mt-10 space-y-8 text-[0.98rem] leading-relaxed text-slate-300">
        <section>
          <h2 className="text-xl font-semibold text-white">About this website</h2>
          <p className="mt-2">
            This website describes the services offered by {siteConfig.name}. Content is provided for general information.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">Concept projects</h2>
          <p className="mt-2">
            Projects shown in the portfolio section are illustrative design concepts. They are not work for real clients.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">Inquiries and quotations</h2>
          <p className="mt-2">
            Submitting an inquiry does not create a contract or guarantee a response time. Pricing is by custom quotation. Any project is
            subject to a separate written agreement covering scope, price, timeline, ownership and hosting.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">Acceptable use</h2>
          <p className="mt-2">
            Please do not misuse the website, including submitting false or abusive content, attempting to disrupt or gain unauthorised
            access to it, or using automated tools to flood the inquiry form.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">Intellectual property</h2>
          <p className="mt-2">
            The design, text and code of this website belong to {siteConfig.name} unless stated otherwise. Please do not copy them without permission.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">Availability and changes</h2>
          <p className="mt-2">
            We try to keep the website available and accurate but cannot guarantee uninterrupted access. We may update the website and these
            terms from time to time.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white">Privacy</h2>
          <p className="mt-2">
            See the <Link href="/privacy" className="text-violet-300 underline underline-offset-2">Privacy Notice</Link> for how inquiry information is handled.
          </p>
        </section>
      </div>

      <p className="mt-12">
        <Link href="/" className="text-sm text-violet-300 hover:text-violet-200">← Back to home</Link>
      </p>
    </article>
  );
}
