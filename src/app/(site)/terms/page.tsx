import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, legalListClass, type LegalSection, type LegalSummary } from "@/components/LegalPage";
import { siteConfig } from "@/config/site";
import { buildMailtoUrl } from "@/lib/contact-links";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms for using the ${siteConfig.name} website and a general outline of how projects are scoped, quoted and delivered.`,
  alternates: { canonical: "/terms" },
};

const UPDATED = "10 October 2026";

const summary: readonly LegalSummary[] = [
  { icon: "file", title: "Proposals and quotes", text: "Pricing is by custom quotation. A project starts only after you accept a written proposal.", sectionId: "proposals" },
  { icon: "layers", title: "Scope and changes", text: "Scope is what the accepted proposal lists. Anything outside it is quoted separately.", sectionId: "scope" },
  { icon: "clock", title: "Payments", text: "Prices and the payment schedule are stated in the proposal.", sectionId: "payments" },
  { icon: "pen", title: "Revisions", text: "The proposal states how many revision rounds are included.", sectionId: "revisions" },
  { icon: "shield", title: "Ownership", text: "Your content stays yours. Ownership of the finished work is set out in the proposal.", sectionId: "ownership" },
  { icon: "alert", title: "Liability", text: "No uninterrupted or error-free operation can be guaranteed. Limits apply as the law allows.", sectionId: "liability" },
];

export default function TermsPage() {
  const email = siteConfig.contact.email;
  const mailto = buildMailtoUrl(email, "Question about the terms");
  const contact = mailto ? (
    <a className="link-u font-semibold text-fg" href={mailto}>
      {email}
    </a>
  ) : (
    <>the inquiry form on this website</>
  );

  const sections: LegalSection[] = [
    {
      id: "about",
      title: "About these terms",
      body: (
        <p>
          These terms cover your use of this website and describe, in general, how <strong>{siteConfig.name}</strong> works with clients.
          Each project is governed by its own written proposal or agreement, which takes priority over this page if the two differ. This
          is general information, not legal advice. This site does not name a registered company or business address.
        </p>
      ),
    },
    {
      id: "site",
      title: "Using the website",
      body: (
        <p>
          Please use the site and its inquiry form honestly. Do not submit false or abusive content, try to disrupt or gain unauthorised
          access to the site, or use automated tools to flood the form. Submissions that look like spam may be discarded.
        </p>
      ),
    },
    {
      id: "own-work",
      title: "The studio’s own projects",
      body: (
        <p>
          Projects shown under Selected Work are the studio&rsquo;s own and are shown for illustration. They are not client
          commissions, and no client results are claimed. Descriptions reflect each project at the time of writing and may change. Names
          and trademarks of third parties belong to their owners.
        </p>
      ),
    },
    {
      id: "proposals",
      title: "Inquiries, proposals and quotations",
      body: (
        <>
          <p>
            Submitting an inquiry does not create a contract or an obligation for either side, and no response time is guaranteed.
            Pricing is by custom quotation: a proposal sets out the scope, deliverables, timeline and price for your project.
          </p>
          <p>A project begins only once you have accepted a written proposal.</p>
        </>
      ),
    },
    {
      id: "scope",
      title: "Scope and changes",
      body: (
        <p>
          The scope of a project is what its accepted proposal lists. Requests outside it are discussed and quoted separately. Timelines
          depend on timely feedback and on content being supplied when needed.
        </p>
      ),
    },
    {
      id: "payments",
      title: "Payments",
      body: (
        <p>
          Prices, currency, the payment schedule and due dates are stated in the proposal. Third-party costs such as domain names,
          hosting, paid tools or stock assets are separate unless the proposal says otherwise.
        </p>
      ),
    },
    {
      id: "revisions",
      title: "Revisions and feedback",
      body: (
        <p>
          The proposal states how many rounds of revisions are included and how additional changes are handled. Consolidated, timely
          feedback keeps a project on schedule.
        </p>
      ),
    },
    {
      id: "deliverables",
      title: "Deliverables and handover",
      body: (
        <p>
          Deliverables are the items listed in the proposal. When the project is complete you receive the handover described there, such
          as access, source code and documentation as agreed.
        </p>
      ),
    },
    {
      id: "ownership",
      title: "Ownership and licences",
      body: (
        <ul className={legalListClass}>
          <li>Content you provide — text, images, logos, data — remains yours, and you confirm you have the right to use it.</li>
          <li>Ownership or licensing of the finished work, and when it transfers to you, is set out in the proposal.</li>
          <li>Third-party and open-source components stay under their own licences.</li>
          <li>Whether a finished project may be shown in the studio&rsquo;s portfolio is agreed in the proposal.</li>
        </ul>
      ),
    },
    {
      id: "cancellation",
      title: "Cancellation",
      body: (
        <p>
          Either side may end a project. How that works — including payment for work already done and the return of materials — is set
          out in the proposal.
        </p>
      ),
    },
    {
      id: "support",
      title: "Maintenance and support",
      body: <p>Ongoing maintenance is optional and is agreed separately, either as part of the proposal or in its own agreement.</p>,
    },
    {
      id: "liability",
      title: "Limits of liability",
      body: (
        <p>
          Websites depend on third-party services — hosting, domains, browsers, APIs — that are outside the studio&rsquo;s control, so
          uninterrupted or error-free operation cannot be guaranteed. To the extent the law allows, the studio is not liable for indirect
          or consequential loss, such as lost profit. Nothing in these terms limits liability that cannot be limited by law.
        </p>
      ),
    },
    {
      id: "law",
      title: "Governing law",
      body: <p>The law and courts that apply to a project are stated in its written agreement.</p>,
    },
    {
      id: "changes",
      title: "Changes, privacy and contact",
      body: (
        <>
          <p>
            These terms may be updated; the date at the top shows the latest revision. For how inquiry information is handled, see the{" "}
            <Link href="/privacy" className="link-u font-semibold text-fg">
              privacy notice
            </Link>
            . Questions about these terms: {contact}.
          </p>
        </>
      ),
    },
  ];

  return (
    <LegalPage
      eyebrow="Terms"
      title={
        <>
          Terms of <span className="accent">use.</span>
        </>
      }
      updated={UPDATED}
      helpAbout="terms"
      intro={
        <p>
          The basics of using this website, and a general outline of how a project is scoped, quoted and delivered. The specifics of
          any project live in its written proposal.
        </p>
      }
      summary={summary}
      sections={sections}
    />
  );
}
