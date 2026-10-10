import Link from "next/link";

/** Answers are deliberately non-committal: no fixed timelines, payment terms or support are promised here. */
export const faqs = [
  {
    question: "How much does a website cost?",
    answer:
      "There is no price list. Every project is quoted individually once your requirements are clear. The budget range in the contact form is optional and only helps shape a realistic proposal.",
  },
  {
    question: "How long does a project take?",
    answer:
      "It depends on scope, content and how quickly feedback arrives. No fixed turnaround is promised; the timeline for your project is set out in its proposal.",
  },
  {
    question: "How do payments work?",
    answer:
      "Payment terms are agreed in the written proposal before any work begins. Sending an inquiry does not commit you to anything or charge you anything.",
  },
  {
    question: "Who owns the website and source code?",
    answer:
      "Ownership, licensing and handover, including source code, are set out in your proposal. Content you provide stays yours, and third-party or open-source components keep their own licences. See the Terms for the general approach.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Ongoing maintenance is optional and only provided if agreed. What it covers, and what it costs, is set out separately in writing.",
  },
  {
    question: "How is my project information handled?",
    answer:
      "The contact form saves what you submit to a private database, used only to reply and prepare a proposal. The thank-you page appears only after the server confirms your inquiry was saved. The privacy notice has the details.",
  },
] as const;

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section bg-tint/60">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-4">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title" className="h2 mt-4">
            Questions, answered plainly.
          </h2>
          <p className="mt-4 text-muted">
            More questions?{" "}
            <Link href="/contact" className="link-u font-semibold text-accent">
              Let&rsquo;s talk
            </Link>
            .
          </p>
        </div>
        <div className="faq min-w-0 lg:col-span-8">
          <div className="card px-5 sm:px-7">
            {faqs.map((item) => (
              <details key={item.question} className="last:border-b-0">
                <summary className="flex items-center justify-between gap-6 py-5 text-left text-[1.02rem] font-semibold text-fg">
                  {item.question}
                  <span aria-hidden="true" className="faq-icon relative ml-2 block h-3.5 w-3.5 shrink-0 text-accent" />
                </summary>
                <p className="max-w-[40rem] pb-6 pr-8 text-[0.95rem] text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
