import type { Metadata } from "next";
import { LegalPage, legalListClass, type LegalSection, type LegalSummary } from "@/components/LegalPage";
import { siteConfig } from "@/config/site";
import { buildMailtoUrl } from "@/lib/contact-links";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: `How ${siteConfig.name} collects, uses, stores and protects information submitted through the project inquiry form.`,
  alternates: { canonical: "/privacy" },
};

const UPDATED = "10 October 2026";

const summary: readonly LegalSummary[] = [
  { icon: "user", title: "Information collected", text: "Only what you enter in the inquiry form, plus a hashed network marker used against spam.", sectionId: "collect" },
  { icon: "shield", title: "How it is used", text: "To reply, discuss your project and prepare a proposal. Not sold or used for advertising.", sectionId: "use" },
  { icon: "users", title: "Who processes it", text: "Supabase stores inquiries and Vercel hosts the site. No analytics or ad trackers.", sectionId: "processors" },
  { icon: "lock", title: "How it is protected", text: "Server-side validation, restricted database access and HTTPS. No certification is claimed.", sectionId: "security" },
  { icon: "clock", title: "Retention", text: "Kept as long as needed and removed by hand when no longer needed or when you ask.", sectionId: "retention" },
  { icon: "mail", title: "Your rights", text: "You can ask what is held about you and request correction or deletion.", sectionId: "rights" },
];

export default function PrivacyPage() {
  const email = siteConfig.contact.email;
  const privacyMailto = buildMailtoUrl(email, "Privacy request");
  const securityMailto = buildMailtoUrl(email, "Security report");

  const contact = privacyMailto ? (
    <a className="link-u font-semibold text-fg" href={privacyMailto}>
      {email}
    </a>
  ) : (
    <>the inquiry form on this website</>
  );

  const sections: LegalSection[] = [
    {
      id: "who",
      title: "Who this notice covers",
      body: (
        <>
          <p>
            This notice explains how <strong>{siteConfig.name}</strong>, an independent web development studio
            {siteConfig.ownerName ? <> run by {siteConfig.ownerName}</> : null}, handles information submitted through this website.
            This site does not name a registered company or business address. Questions and requests go to {contact}.
          </p>
        </>
      ),
    },
    {
      id: "collect",
      title: "What the inquiry form collects",
      body: (
        <>
          <ul className={legalListClass}>
            <li>
              <strong>Required:</strong> your name, email address, project type, project details, and your acknowledgement of this
              notice.
            </li>
            <li>
              <strong>Optional:</strong> phone or WhatsApp number, business name, current website address, budget range and desired
              timeline.
            </li>
            <li>
              <strong>Added automatically:</strong> the time of submission and a status marker the studio uses to track the inquiry.
            </li>
            <li>
              <strong>For spam prevention:</strong> a one-way hash of your network (IP) address, created with a secret key and used only
              to count recent submissions. The IP address itself is not stored in the database, and the hash cannot be turned back into
              it.
            </li>
          </ul>
          <p>Please do not put passwords, identity numbers or payment details in the form.</p>
        </>
      ),
    },
    {
      id: "use",
      title: "Why it is collected and how it is used",
      body: (
        <>
          <p>
            Your details are used to reply to you, discuss your project, prepare a custom proposal and keep a record of that
            conversation. They are not sold, not used for advertising, and not shared except with the service providers listed below.
            You submit the form voluntarily and confirm the acknowledgement checkbox before it is sent.
          </p>
        </>
      ),
    },
    {
      id: "processors",
      title: "Who processes it",
      body: (
        <>
          <ul className={legalListClass}>
            <li>
              <strong>Supabase</strong> hosts the database that stores inquiries. The project is hosted in the Mumbai (India) region.
            </li>
            <li>
              <strong>Vercel</strong> hosts the website and may process standard request data, such as IP address, browser type and
              requested pages, in server logs to deliver and secure the site.
            </li>
            <li>
              <strong>WhatsApp or your email provider</strong>, only if you choose to contact the studio that way. Their own terms and
              privacy policies apply, and those messages are not stored by this website.
            </li>
          </ul>
          <p>No analytics provider, advertising network or social-media tracker is used.</p>
        </>
      ),
    },
    {
      id: "cookies",
      title: "Cookies and tracking",
      body: (
        <p>
          This website does not set cookies and does not use analytics, advertising or tracking scripts, so there is no cookie banner.
          Fonts are bundled with the site and served from it rather than from a third-party font service. If this ever changes, this
          notice will be updated first.
        </p>
      ),
    },
    {
      id: "retention",
      title: "How long it is kept",
      body: (
        <p>
          Inquiries are kept for as long as needed to respond and, if a project goes ahead, to keep a record of it. There is currently no
          automatic deletion: records are removed by hand when they are no longer needed or when you ask. To request deletion, contact{" "}
          {contact}.
        </p>
      ),
    },
    {
      id: "rights",
      title: "Your rights",
      body: (
        <>
          <p>
            Depending on where you live — for example under India&rsquo;s Digital Personal Data Protection Act, 2023, or the GDPR in the
            EU and UK — you may have the right to know what information is held about you, to have it corrected or erased, to withdraw
            your consent, and to complain to the relevant authority.
          </p>
          <p>
            To use any of these rights, contact {contact}. This is a general summary, not legal advice, and the exact rights that apply
            depend on your location.
          </p>
        </>
      ),
    },
    {
      id: "security",
      title: "How it is protected",
      body: (
        <>
          <ul className={legalListClass}>
            <li>The database key lives only on the server and is never sent to your browser.</li>
            <li>
              Access to the stored inquiries is restricted so that website visitors cannot read, list or change them.
            </li>
            <li>
              The server validates and size-limits every submission, rate-limits repeated attempts and uses a hidden spam trap.
            </li>
            <li>Error messages shown to you do not reveal technical details, and server logs do not contain the content of inquiries.</li>
            <li>The website is served over HTTPS.</li>
          </ul>
          <p>
            No security certification, independent audit or compliance guarantee is claimed, and no system can be perfectly secure.
            {securityMailto ? (
              <>
                {" "}
                To report a security problem, email{" "}
                <a className="link-u font-semibold text-fg" href={securityMailto}>
                  {email}
                </a>{" "}
                with the subject &ldquo;Security report&rdquo;.
              </>
            ) : null}
          </p>
        </>
      ),
    },
    {
      id: "changes",
      title: "Changes to this notice",
      body: (
        <p>
          If how information is handled changes, this page is updated and the date at the top changes with it. The current version is
          the one that applies.
        </p>
      ),
    },
  ];

  return (
    <LegalPage
      eyebrow="Privacy"
      title={
        <>
          Your privacy <span className="accent">matters.</span>
        </>
      }
      updated={UPDATED}
      helpAbout="privacy notice"
      intro={
        <p>
          A plain-language account of what this website collects through its inquiry form, why, where it is stored and how you can
          have it removed. It describes what the site actually does today.
        </p>
      }
      summary={summary}
      sections={sections}
    />
  );
}
