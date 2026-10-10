import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/Icon";
import { whatsappLinks } from "@/components/WhatsAppActions";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/config/site";
import { buildMailtoUrl } from "@/lib/contact-links";

export interface LegalSection {
  readonly id: string;
  readonly title: string;
  readonly body: ReactNode;
}

export interface LegalSummary {
  readonly icon: IconName;
  readonly title: string;
  readonly text: string;
  /** Must match the `id` of one of the sections. */
  readonly sectionId: string;
}

/** Shared layout for Privacy and Terms: hero, summary cards, full text with contents list, help band. */
export function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  summary,
  sections,
  helpAbout,
}: {
  eyebrow: string;
  title: ReactNode;
  updated: string;
  intro: ReactNode;
  summary: readonly LegalSummary[];
  sections: readonly LegalSection[];
  helpAbout: string;
}) {
  const chat = whatsappLinks.chat();
  const mailto = buildMailtoUrl(siteConfig.contact.email, `Question about the ${helpAbout}`);
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={intro} />

      <section aria-label="Summary" className="container-x py-10 sm:py-14">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {summary.map((item, index) => (
            <li key={item.title}>
              <Link href={`#${item.sectionId}`} className="card card-lift flex h-full gap-4 p-5">
                <span className="icon-tile">
                  <Icon name={item.icon} className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-xs font-bold tracking-widest text-accent">{String(index + 1).padStart(2, "0")}</span>
                  <span className="mt-0.5 block font-semibold text-fg">{item.title}</span>
                  <span className="mt-1.5 block text-sm text-muted">{item.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <article className="container-x pb-14 sm:pb-20">
        <p className="text-sm text-muted">Last updated {updated}</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <nav aria-label="On this page" className="lg:col-span-3">
            <div className="lg:sticky lg:top-24">
              <p className="eyebrow">On this page</p>
              <ol className="mt-4 space-y-2.5 text-sm text-muted">
                {sections.map((section, index) => (
                  <li key={section.id} className="flex gap-3">
                    <span className="text-xs font-bold text-accent">{String(index + 1).padStart(2, "0")}</span>
                    <a href={`#${section.id}`} className="transition-colors hover:text-accent">
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="min-w-0 text-[0.98rem] leading-relaxed text-muted lg:col-span-8 lg:col-start-5 [&_strong]:font-semibold [&_strong]:text-fg">
            {sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className="scroll-mt-24 border-t border-line py-8 first:border-t-0 first:pt-0"
              >
                <h2 id={`${section.id}-title`} className="text-2xl font-bold tracking-tight text-fg">
                  <span className="mr-3 text-sm font-bold text-accent">{String(index + 1).padStart(2, "0")}</span>
                  {section.title}
                </h2>
                <div className="mt-4 space-y-4">{section.body}</div>
              </section>
            ))}
          </div>
        </div>
      </article>

      <CtaBand eyebrow="Have a question?" title={<>I&rsquo;m here to <span className="accent">help.</span></>} description={`Questions about this ${helpAbout}? Get in touch and I will reply as soon as I can.`}>
        {chat ? (
          <ButtonLink href={chat} external icon="whatsapp">
            Chat on WhatsApp
          </ButtonLink>
        ) : null}
        {mailto ? (
          <ButtonLink href={mailto} variant="ghost" icon="mail" arrow={false}>
            Email
          </ButtonLink>
        ) : null}
        {!chat && !mailto ? <ButtonLink href="/contact">Use the contact form</ButtonLink> : null}
      </CtaBand>
    </>
  );
}

export const legalListClass =
  "list-none space-y-2.5 [&>li]:relative [&>li]:pl-5 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:top-[0.7em] [&>li]:before:h-1.5 [&>li]:before:w-1.5 [&>li]:before:rounded-full [&>li]:before:bg-accent [&>li]:before:content-['']";
