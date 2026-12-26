"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { budgetOptions, projectTypeOptions, timelineOptions } from "@/config/inquiry-options";
import { emailDeliveryEnabled, sendProjectEmail } from "@/lib/emailjs";
import { siteConfig } from "@/config/site";
import { buildInquiryMessage, buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact-links";
import { firstFieldErrors, inquirySchema, type InquiryFormValues } from "@/lib/inquiry-schema";


const emptyValues: InquiryFormValues = {
  name: "",
  email: "",
  phone: "",
  businessName: "",
  projectType: "",
  requirements: "",
  budget: "",
  timeline: "",
  existingWebsite: "",
  privacyAccepted: false,
  faxNumber: "",
};

export function ContactForm({ initialType = "", initialDetails = "" }: { initialType?: InquiryFormValues["projectType"]; initialDetails?: string }) {
  const [delivery, setDelivery] = useState<"idle" | "sending" | "sent">("idle");
  const busy = useRef(false);
  const [values, setValues] = useState<InquiryFormValues>({ ...emptyValues, projectType: initialType, requirements: initialDetails });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [draft, setDraft] = useState<{ body: string; destination: string; url: string; manual: boolean } | null>(null);
  const whatsapp = buildWhatsAppUrl(siteConfig.contact.whatsappNumber);
  const email = buildMailtoUrl(siteConfig.contact.email);

  function update<K extends keyof InquiryFormValues>(key: K, value: InquiryFormValues[K]) {
    setDraft(null);
    setValues((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: "" }));
  }

  function focusFirstError(fieldErrors: Record<string, string>) {
    const failing = Object.keys(fieldErrors).filter((key) => fieldErrors[key]);
    // Optional fields live in a collapsed <details>; open it if any of them has an error.
    for (const key of failing) document.getElementById(`field-${key}`)?.closest("details")?.setAttribute("open", "");
    if (failing[0]) document.getElementById(`field-${failing[0]}`)?.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    setDraft(null);
    const parsed = inquirySchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors = firstFieldErrors(parsed.error);
      setErrors(fieldErrors);
      setFormError("Check the highlighted fields and try again.");
      focusFirstError(fieldErrors);
      return;
    }
    setErrors({});
    setFormError("");
    const button = (event.nativeEvent as SubmitEvent).submitter;
    const action = button?.getAttribute("value");
    if (emailDeliveryEnabled && action !== "email" && action !== "whatsapp") {
      busy.current = true;
      setDelivery("sending");
      try {
        await sendProjectEmail(parsed.data);
        setValues(emptyValues);
        setDelivery("sent");
        requestAnimationFrame(() => document.getElementById("delivery-confirmation")?.focus());
      } catch {
        setDelivery("idle");
        setFormError("We couldn’t confirm delivery. Your details are still here. Try again or use WhatsApp or email below.");
      } finally {
        busy.current = false;
      }
      return;
    }
    const useEmail = action === "email" || !whatsapp;
    const body = buildInquiryMessage(parsed.data, true);
    const destination = useEmail ? "email" : "WhatsApp";
    const base = useEmail ? email : whatsapp;
    const url = useEmail
      ? buildMailtoUrl(siteConfig.contact.email, "Website project inquiry", body)
      : buildWhatsAppUrl(siteConfig.contact.whatsappNumber, body);
    if (!url || !base) return;

    // Some mail clients truncate long links. Offer the complete text for copying instead.
    const manual = url.length > 1900;
    setDraft({ body, destination, url: manual ? base : url, manual });
    if (manual) return;
    if (useEmail) window.location.href = url;
    else window.open(url, "_blank", "noopener,noreferrer");
  }

  if (delivery === "sent") {
    return (
      <div id="delivery-confirmation" role="status" tabIndex={-1} className="rounded-3xl bg-tint p-6">
        <Icon name="check" className="mb-4 size-8 text-accent" />
        <h3 className="h3">Inquiry sent.</h3>
        <p className="mt-3 text-muted">Thanks for sharing your project. I’ll reply to the email address you provided.</p>
        <button className="btn btn-ghost mt-6" onClick={() => setDelivery("idle")}>Start another inquiry</button>
      </div>
    );
  }

  const describedBy = (key: string) => (errors[key] ? `error-${key}` : undefined);

  return (
    <form onSubmit={onSubmit} noValidate aria-describedby={formError ? "form-error" : undefined}>
      <fieldset disabled={delivery === "sending"} className="min-w-0">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Your name" id="name" error={errors.name} required>
            <input
              id="field-name"
              className="field-input"
              type="text"
              autoComplete="name"
              maxLength={100}
              placeholder="John Doe"
              value={values.name}
              onChange={(e) => update("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={describedBy("name")}
              required
            />
          </Field>
          <Field label="Email address" id="email" error={errors.email} required>
            <input
              id="field-email"
              className="field-input"
              type="email"
              autoComplete="email"
              inputMode="email"
              maxLength={254}
              placeholder="you@example.com"
              value={values.email}
              onChange={(e) => update("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={describedBy("email")}
              required
            />
          </Field>
          <Field label="Project type" id="projectType" error={errors.projectType} required>
            <select
              id="field-projectType"
              className="field-input"
              value={values.projectType}
              onChange={(e) => update("projectType", e.target.value)}
              aria-invalid={Boolean(errors.projectType)}
              aria-describedby={describedBy("projectType")}
              required
            >
              <option value="">Select a type</option>
              {projectTypeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Project timeline (optional)" id="timeline" error={errors.timeline}>
            <select
              id="field-timeline"
              className="field-input"
              value={values.timeline}
              onChange={(e) => update("timeline", e.target.value)}
              aria-invalid={Boolean(errors.timeline)}
              aria-describedby={describedBy("timeline")}
            >
              <option value="">Select timeline</option>
              {timelineOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="mt-5">
          <Field label="What do you want to build?" id="requirements" error={errors.requirements} required>
            <textarea
              id="field-requirements"
              className="field-input min-h-36 resize-y"
              maxLength={3000}
              value={values.requirements}
              onChange={(e) => update("requirements", e.target.value)}
              aria-invalid={Boolean(errors.requirements)}
              aria-describedby={describedBy("requirements")}
              placeholder={values.projectType === "animated-video"
                ? "Share your message, preferred length, deadline and any reference videos."
                : "Describe your project: pages, features, goals and anything else that helps."}
              required
            />
            <p className="mt-1 text-right text-xs text-muted">{values.requirements.length} / 3000</p>
          </Field>
        </div>

        <details className="mt-3 rounded-2xl border border-line bg-tint/60 px-4 py-1 open:pb-4">
          <summary className="cursor-pointer py-3 text-sm font-semibold text-fg">More details (optional)</summary>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Phone / WhatsApp" id="phone" error={errors.phone}>
              <input
                id="field-phone"
                className="field-input"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                maxLength={30}
                placeholder="Include country code"
                value={values.phone}
                onChange={(e) => update("phone", e.target.value)}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={describedBy("phone")}
              />
            </Field>
            <Field label="Business name" id="businessName" error={errors.businessName}>
              <input
                id="field-businessName"
                className="field-input"
                type="text"
                autoComplete="organization"
                maxLength={120}
                value={values.businessName}
                onChange={(e) => update("businessName", e.target.value)}
                aria-invalid={Boolean(errors.businessName)}
                aria-describedby={describedBy("businessName")}
              />
            </Field>
            <Field label="Existing website" id="existingWebsite" error={errors.existingWebsite}>
              <input
                id="field-existingWebsite"
                className="field-input"
                type="text"
                inputMode="url"
                autoComplete="url"
                maxLength={300}
                placeholder="example.com"
                value={values.existingWebsite}
                onChange={(e) => update("existingWebsite", e.target.value)}
                aria-invalid={Boolean(errors.existingWebsite)}
                aria-describedby={describedBy("existingWebsite")}
              />
            </Field>
            <Field label="Budget range" id="budget" error={errors.budget}>
              <select
                id="field-budget"
                className="field-input"
                value={values.budget}
                onChange={(e) => update("budget", e.target.value)}
                aria-invalid={Boolean(errors.budget)}
                aria-describedby={describedBy("budget")}
              >
                <option value="">Prefer not to say</option>
                {budgetOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        </details>

        {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="field-faxNumber">Leave this field empty</label>
          <input
            id="field-faxNumber"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.faxNumber}
            onChange={(e) => update("faxNumber", e.target.value)}
          />
        </div>

        <div className="mt-5">
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted">
            <input
              id="field-privacyAccepted"
              type="checkbox"
              className="mt-0.5 h-5 w-5 shrink-0 accent-accent"
              checked={values.privacyAccepted}
              onChange={(e) => update("privacyAccepted", e.target.checked)}
              aria-invalid={Boolean(errors.privacyAccepted)}
              aria-describedby={describedBy("privacyAccepted")}
            />
            <span>
              I have read the{" "}
              <Link href="/privacy" className="link-u font-semibold text-fg">
                privacy notice
              </Link>{" "}
              and agree to share my details with Dodo and the selected delivery service so I can receive a reply.
              <span aria-hidden="true" className="text-accent">
                {" "}
                *
              </span>
            </span>
          </label>
          {errors.privacyAccepted ? (
            <p id="error-privacyAccepted" className="field-error">
              {errors.privacyAccepted}
            </p>
          ) : null}
        </div>

        <div aria-live="polite" className="mt-5">
          {formError ? (
            <p id="form-error" role="alert" className="flex items-start gap-3 rounded-xl border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-fg">
              <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
              <span>{formError}</span>
            </p>
          ) : null}
        </div>

        {emailDeliveryEnabled && (
          <button type="submit" value="send" className="btn btn-primary mt-5 w-full" aria-busy={delivery === "sending"}>
            {delivery === "sending" ? "Sending…" : "Send inquiry"} <Icon name="arrow" />
          </button>
        )}
        <p className="mt-4 text-sm leading-relaxed text-muted">
          {emailDeliveryEnabled ? "Send inquiry emails me directly. " : ""}
          Prefer your own app? Open a draft below and press Send there.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {whatsapp && (
            <button type="submit" value="whatsapp" className="btn btn-ghost grow">
              <Icon name="whatsapp" /> Open WhatsApp
            </button>
          )}
          {email && (
            <button type="submit" value="email" className="btn btn-ghost grow">
              <Icon name="mail" /> Open email
            </button>
          )}
          {!emailDeliveryEnabled && !email && !whatsapp && <p role="alert">Contact options are currently unavailable.</p>}
        </div>
        {draft && (
          <div className="mt-4 rounded-2xl bg-tint p-4 text-sm">
            <p role="status">
              {draft.manual ? "Your draft is too long for a link. Copy it below and paste it into your app." :
                "Your draft is ready. If your app didn’t open, copy the message below."}
            </p>
            <textarea readOnly aria-label="Project inquiry draft" className="field-input my-3" rows={5}
              value={draft.body} onFocus={e => e.target.select()} />
            <a href={draft.url} className="link-u font-semibold" target="_blank" rel="noopener noreferrer">
              Open {draft.destination} ↗
            </a>
          </div>
        )}
      </fieldset>
    </form>
  );
}

function Field({
  label,
  id,
  error,
  required,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={`field-${id}`} className="field-label">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-accent">
            {" "}
            *
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={`error-${id}`} className="field-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
