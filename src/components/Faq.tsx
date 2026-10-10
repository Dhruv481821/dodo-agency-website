import { Icon } from "@/components/Icon";
import { SectionHeading } from "@/components/SectionHeading";

const faqs = [
  {
    question: "How is pricing decided?",
    answer:
      "Every project is quoted individually after we understand your requirements. There is no fixed price list, so tell us about your goals in the inquiry form and we will discuss options with you.",
  },
  {
    question: "What happens after I submit the inquiry form?",
    answer:
      "If the form shows a success message, your inquiry was saved. We review it and reply using the email or phone number you provided. If you see an error, your inquiry was not saved — please try again or contact us on WhatsApp or by email.",
  },
  {
    question: "Can I contact you on WhatsApp or email instead?",
    answer:
      "Yes. The contact section offers WhatsApp and email options when they are available. Messages sent that way go through those services directly and are not stored by this website.",
  },
  {
    question: "Do you work with businesses in my industry?",
    answer:
      "We build for businesses across many industries. The concept projects on this page show a range of styles, and each real project is designed around your own brand and audience.",
  },
  {
    question: "Will my website work on phones and tablets?",
    answer: "Yes. Every site is designed to be responsive, so it works across phone, tablet and desktop screens.",
  },
  {
    question: "Can you redesign or improve my existing website?",
    answer:
      "Yes. Share your current website address in the inquiry form and describe what you would like to improve — design, performance, content structure or all of them.",
  },
  {
    question: "Do you offer maintenance after launch?",
    answer:
      "Yes, maintenance and support are available as an ongoing service. Select “Maintenance & support” in the form to discuss what you need.",
  },
  {
    question: "Who owns the website, and who handles hosting?",
    answer:
      "Ownership, hosting and handover details are discussed and agreed before a project begins, so everyone is clear from the start.",
  },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="container-x max-w-3xl">
        <SectionHeading id="faq-title" eyebrow="FAQ" title="Frequently asked questions" />
        <div className="faq space-y-3">
          {faqs.map((item) => (
            <details key={item.question} className="card scroll-reveal group !transform-none px-5 py-1">
              <summary className="flex items-center justify-between gap-4 rounded-lg py-4 text-left text-base font-semibold text-white">
                {item.question}
                <Icon name="chevron" className="faq-chevron h-5 w-5 shrink-0 text-violet-300" />
              </summary>
              <p className="pb-5 pr-8 text-[0.95rem] leading-relaxed text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
