import type { Metadata } from "next";
import { LegalPage, legalListClass, type LegalSection, type LegalSummary } from "@/components/LegalPage";
import { siteConfig } from "@/config/site";
import { buildMailtoUrl } from "@/lib/contact-links";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: `How ${siteConfig.name} collects, uses, stores and protects information submitted through the project inquiry form.`,
  alternates: { canonical: "/privacy" },
};

const UPDATED = "22 December 2026";

const summary: readonly LegalSummary[] = [
  { icon: "user", title: "Information collected", text: "Send inquiry shares the details you enter with the studio through EmailJS.", sectionId: "collect" },
  { icon: "shield", title: "How it is used", text: "To reply, discuss your project and prepare a proposal. Not sold or used for advertising.", sectionId: "use" },
  { icon: "users", title: "Who processes it", text: "Vercel hosts the site. EmailJS delivers form submissions. You can also choose a messaging app.", sectionId: "processors" },
  { icon: "lock", title: "How it is protected", text: "The site uses HTTPS and does not save form drafts.", sectionId: "security" },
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
          </ul>
          <p>When you click Send inquiry, your browser sends the form details to EmailJS for delivery to the studio inbox. You do not need to open another app.</p>
          <p>Alternatively, opening a draft passes the details to WhatsApp or your email app through a link. The link may appear in browser history. The studio receives your message only after you send it.</p>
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
            You choose whether to send the inquiry directly or open a draft.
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
              <strong>Vercel</strong> hosts the website and may process standard request data, such as IP address, browser type and
              requested pages, in server logs to deliver and secure the site.
            </li>
            <li>
              <strong>EmailJS</strong> processes direct inquiries and may retain delivery history. The studio receives the message in Gmail.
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
            <li>The form does not save a copy of your inquiry in a Dodo database.</li>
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
