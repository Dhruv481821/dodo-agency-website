"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "@/components/Icon";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { wasInquiryConfirmed } from "@/lib/inquiry-flag";

type Check = "checking" | "confirmed" | "none";

const subscribeNothing = () => () => undefined;
const readFlag = (): Check => (wasInquiryConfirmed() ? "confirmed" : "none");

/**
 * Shows the success message ONLY when the contact form recorded a server-confirmed save in this tab.
 * Direct visits, refreshes after the flag expires and blocked storage all get the neutral state.
 */
export function ThankYou({ chatUrl, callUrl }: { chatUrl: string | null; callUrl: string | null }) {
  // Server and hydration render "checking"; the browser then reads the flag from sessionStorage.
  const check = useSyncExternalStore<Check>(subscribeNothing, readFlag, () => "checking");

  if (check === "checking") {
    return <div aria-hidden="true" className="min-h-[60vh]" />;
  }

  if (check === "none") {
    return (
      <section className="page-bg">
        <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
          <h1 className="display text-[clamp(2rem,5vw,3.2rem)]">No inquiry sent yet</h1>
          <p className="lede mt-4">This page appears after an inquiry has been saved. If you meant to get in touch, the contact page is the place.</p>
          <ButtonLink href="/contact" className="mt-8">
            Go to the contact page
          </ButtonLink>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="page-bg relative overflow-hidden">
        <div className="container-x relative flex flex-col items-center pb-12 pt-14 text-center sm:pt-20">
          <span
            aria-hidden="true"
            className="flex h-24 w-24 items-center justify-center rounded-[1.6rem] border border-white bg-gradient-to-br from-white to-tint-2 text-accent shadow-[0_24px_40px_-16px_rgb(31_92_255/0.45)]"
          >
            <Icon name="check" className="h-12 w-12 [stroke-width:2.6]" />
          </span>
          <div role="status" className="mt-8">
            <h1 className="display text-[clamp(2.4rem,6vw,4.2rem)]">
              Thank <span className="accent">you!</span>
            </h1>
            <p className="mt-3 text-xl font-semibold tracking-tight text-fg">Your inquiry has been saved.</p>
            <p className="lede mx-auto mt-3">I&rsquo;ll review it and reply as soon as I can, using the contact details you provided.</p>
          </div>

          <ul className="card mt-10 grid w-full max-w-4xl gap-6 p-6 text-left sm:grid-cols-3">
            <li className="flex gap-4">
              <span className="icon-tile">
                <Icon name="lock" className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-semibold">Saved privately</span>
                <span className="mt-0.5 block text-sm text-muted">Stored in a private database, used only to reply.</span>
              </span>
            </li>
            <li className="flex gap-4">
              <span className="icon-tile">
                <Icon name="clock" className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-semibold">I&rsquo;ll review your request</span>
                <span className="mt-0.5 block text-sm text-muted">I reply as soon as I can.</span>
              </span>
            </li>
            {chatUrl ? (
              <li className="flex gap-4">
                <span className="icon-tile">
                  <Icon name="chat" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-semibold">Need to reach me sooner?</span>
                  <span className="mt-0.5 block text-sm text-muted">You can also message me on WhatsApp.</span>
                </span>
              </li>
            ) : null}
          </ul>

          {chatUrl || callUrl ? (
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {chatUrl ? (
                <ButtonLink href={chatUrl} external icon="whatsapp">
                  Chat on WhatsApp
                </ButtonLink>
              ) : null}
              {callUrl ? (
                <ButtonLink href={callUrl} external variant="ghost" icon="phone">
                  Request a call
                </ButtonLink>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>
      <div className="pt-6">
        <CtaBand eyebrow="Next step" title={<>Let&rsquo;s keep <span className="accent">in touch.</span></>}>
          <ButtonLink href="/">Back to home</ButtonLink>
        </CtaBand>
      </div>
    </>
  );
}
