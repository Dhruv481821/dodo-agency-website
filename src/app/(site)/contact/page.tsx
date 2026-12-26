import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Icon, type IconName } from "@/components/Icon";
import { ScopeEstimator } from "@/components/ScopeEstimator";
import { WhatsAppActions } from "@/components/WhatsAppActions";
import { siteConfig } from "@/config/site";
import { estimate } from "@/config/pricing";
import { videoPacks, videoQuantity } from "@/config/videos";
import { videoStyles } from "@/config/video-styles";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a project with ${siteConfig.name}. Send your project details directly to the studio.`,
  alternates: { canonical: "/contact" },
};

const reassurance: readonly { icon: IconName; title: string; text: string }[] = [
  { icon: "bolt", title: "I reply as soon as I can", text: "No automatic replies or fixed response times." },
  { icon: "users", title: "Direct communication", text: "You talk directly to me throughout your project." },
  { icon: "lock", title: "No commitment", text: "Sending an inquiry only starts a conversation." },
];

export default async function ContactPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { plan, extras, service, style, pack } = await searchParams;
  const quote = typeof plan === "string" ? estimate(plan, typeof extras === "string" ? extras.split(",") : []) : null;
  const video = !quote && service === "animated-video";
  const selectedStyle = videoStyles.find(item => item.id === style);
  const selectedPack = videoPacks.find(item => item.id === pack);
  const brief = video ? [
    selectedPack && `Video package: ${selectedPack.name} (${videoQuantity(selectedPack.videoCount)}${selectedPack.monthly ? " per month" : ""}, ${selectedPack.duration}, from ${selectedPack.price}${selectedPack.monthly ? "/month" : ""})`,
    selectedStyle && `Visual reference: ${selectedStyle.name} (${selectedStyle.category})`,
  ].filter(Boolean).join("\n") : quote?.summary;
  return (
    <>
      <section className="contact-layout">
        <div className="container-x grid gap-10 pb-14 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-12 lg:pb-20">
          <div className="min-w-0 lg:col-span-5">
            <p className="eyebrow reveal">Contact</p>
            <h1 className="display reveal mt-5 text-[clamp(2.5rem,5.6vw,4.2rem)]" style={{ "--d": "60ms" } as React.CSSProperties}>
              Let’s <span className="accent">talk.</span>
            </h1>
            <p className="lede reveal mt-6" style={{ "--d": "120ms" } as React.CSSProperties}>
              {video ? "Tell me about your audience, video length and preferred style. Include a reference link if you have one." : "Tell me what you’d like to build. Send your inquiry here and I’ll reply by email."}
            </p>
            <a href="#inquiry" className="contact-jump btn btn-primary mt-5">Go to inquiry form ↓</a>
            <div className="reveal mt-8 space-y-5" style={{ "--d": "180ms" } as React.CSSProperties}>
              <WhatsAppActions />
              <Image src="/dodo-phone.webp" alt="" width={1254} height={1254} unoptimized />
              {quote ? <Link className="btn btn-ghost" href="/#pricing">Change package</Link> : !video && <ScopeEstimator />}
            </div>
          </div>

          <div id="inquiry" className="min-w-0 scroll-mt-24 lg:col-span-7">
            <div className="card reveal p-5 sm:p-8" style={{ "--d": "140ms" } as React.CSSProperties}>
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-xl font-bold tracking-tight">Project inquiry</h2>
                <p className="text-xs text-muted">
                  <span aria-hidden="true" className="text-accent">
                    *{" "}
                  </span>
                  Required
                </p>
              </div>
              <div className="mt-6">
                <ContactForm key={video ? "video-" + brief : brief} initialType={video ? "animated-video" : quote?.plan.type} initialDetails={brief} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="What to expect" className="container-x pb-16 sm:pb-20">
        <ul className="grid gap-6 border-t border-line pt-10 sm:grid-cols-3">
          {reassurance.map((item) => (
            <li key={item.title} className="flex gap-4">
              <span className="icon-tile">
                <Icon name={item.icon} className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-semibold text-fg">{item.title}</span>
                <span className="mt-0.5 block text-sm text-muted">{item.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
