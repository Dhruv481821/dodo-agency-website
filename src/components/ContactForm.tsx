"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { budgetOptions, projectTypeOptions, timelineOptions } from "@/config/inquiry-options";
import { siteConfig } from "@/config/site";
import { buildInquiryMessage, buildWhatsAppUrl } from "@/lib/contact-links";
import { firstFieldErrors, inquirySchema, type InquiryFormValues } from "@/lib/inquiry-schema";

type Status = "idle" | "submitting" | "saved" | "error";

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

export function ContactForm() {
  const [values, setValues] = useState<InquiryFormValues>(emptyValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState("");
  const [whatsappNote, setWhatsappNote] = useState("");
  const statusRef = useRef<HTMLDivElement>(null);

  const whatsappConfigured = buildWhatsAppUrl(siteConfig.contact.whatsappNumber) !== null;

  function update<K extends keyof InquiryFormValues>(key: K, value: InquiryFormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: "" }));
  }

  function focusFirstError(fieldErrors: Record<string, string>) {
    const first = Object.keys(fieldErrors).find((key) => fieldErrors[key]);
    if (first) document.getElementById(`field-${first}`)?.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    setFormError("");
    setWhatsappNote("");

    const parsed = inquirySchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors = firstFieldErrors(parsed.error);
      setErrors(fieldErrors);
      setStatus("error");
      setFormError("Please fix the highlighted fields and try again.");
      focusFirstError(fieldErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
      } | null;

      if (response.ok && result?.ok === true) {
        setStatus("saved");
        queueMicrotask(() => statusRef.current?.focus());
        return;
      }

      if (result?.fieldErrors) {
        setErrors(result.fieldErrors);
        focusFirstError(result.fieldErrors);
      }
      setStatus("error");
      setFormError(result?.error ?? "We could not save your inquiry. Please try again.");
    } catch {
      setStatus("error");
      setFormError("Network problem — your inquiry was NOT saved. Please check your connection and try again.");
    }
  }

  /** Explicit, separate action: opens WhatsApp with a prefilled draft. The visitor must still press Send there. */
  function continueOnWhatsApp() {
    setWhatsappNote("");
    const parsed = inquirySchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors = firstFieldErrors(parsed.error);
      setErrors(fieldErrors);
      setFormError("Please complete the required fields first so we can prepare your WhatsApp message.");
      setStatus("error");
      focusFirstError(fieldErrors);
      return;
    }
    const url = buildWhatsAppUrl(siteConfig.contact.whatsappNumber, buildInquiryMessage(parsed.data));
    if (!url) {
      setWhatsappNote("WhatsApp is not available right now.");
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
    setWhatsappNote("WhatsApp opened with a draft message. Nothing is sent until you press Send there.");
  }

  function reset() {
    setValues(emptyValues);
    setErrors({});
    setFormError("");
    setWhatsappNote("");
    setStatus("idle");
  }

  if (status === "saved") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-6 outline-none"
      >
        <h3 className="text-xl font-semibold text-white">Your inquiry was saved</h3>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-emerald-100/90">
          Thank you. We have your details and will reply using the contact information you provided.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          {whatsappConfigured ? (
            <button type="button" className="btn-ghost" onClick={continueOnWhatsApp}>
              <Icon name="whatsapp" />
              Also message us on WhatsApp
            </button>
          ) : null}
          <button type="button" className="btn-ghost" onClick={reset}>
            Send another inquiry
          </button>
        </div>
        {whatsappNote ? <p className="mt-3 text-sm text-emerald-100/90">{whatsappNote}</p> : null}
      </div>
    );
  }

  const describedBy = (key: string) => (errors[key] ? `error-${key}` : undefined);

  return (
    <form onSubmit={onSubmit} noValidate aria-describedby={formError ? "form-error" : undefined}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" id="name" error={errors.name} required>
          <input
            id="field-name"
            className="field-input"
            type="text"
            autoComplete="name"
            maxLength={100}
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            required
          />
        </Field>
        <Field label="Email" id="email" error={errors.email} required>
          <input
            id="field-email"
            className="field-input"
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={254}
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            required
          />
        </Field>
        <Field label="Phone / WhatsApp (optional)" id="phone" error={errors.phone}>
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
        <Field label="Business name (optional)" id="businessName" error={errors.businessName}>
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
            <option value="">Select a project type</option>
            {projectTypeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Existing website (optional)" id="existingWebsite" error={errors.existingWebsite}>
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
        <Field label="Budget range (optional)" id="budget" error={errors.budget}>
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
        <Field label="Desired timeline (optional)" id="timeline" error={errors.timeline}>
          <select
            id="field-timeline"
            className="field-input"
            value={values.timeline}
            onChange={(e) => update("timeline", e.target.value)}
            aria-invalid={Boolean(errors.timeline)}
            aria-describedby={describedBy("timeline")}
          >
            <option value="">Not sure yet</option>
            {timelineOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <Field label="Project requirements" id="requirements" error={errors.requirements} required>
          <textarea
            id="field-requirements"
            className="field-input min-h-36 resize-y"
            maxLength={3000}
            value={values.requirements}
            onChange={(e) => update("requirements", e.target.value)}
            aria-invalid={Boolean(errors.requirements)}
            aria-describedby={describedBy("requirements")}
            placeholder="What do you need? Mention pages, features, goals and anything else that helps."
            required
          />
          <p className="mt-1 text-right text-xs text-muted">{values.requirements.length} / 3000</p>
        </Field>
      </div>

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
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-slate-300">
          <input
            id="field-privacyAccepted"
            type="checkbox"
            className="mt-1 h-5 w-5 shrink-0 accent-violet-500"
            checked={values.privacyAccepted}
            onChange={(e) => update("privacyAccepted", e.target.checked)}
            aria-invalid={Boolean(errors.privacyAccepted)}
            aria-describedby={describedBy("privacyAccepted")}
          />
          <span>
            I have read the{" "}
            <Link href="/privacy" className="text-violet-300 underline underline-offset-2 hover:text-violet-200">
              privacy notice
            </Link>{" "}
            and agree that my details are stored so you can respond to my inquiry.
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
          <p id="form-error" role="alert" className="rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">
            {formError}
          </p>
        ) : null}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" className="btn-primary" disabled={status === "submitting"}>
          {status === "submitting" ? "Saving your inquiry…" : "Submit inquiry"}
        </button>
        {whatsappConfigured ? (
          <button type="button" className="btn-ghost" onClick={continueOnWhatsApp}>
            <Icon name="whatsapp" />
            Continue on WhatsApp instead
          </button>
        ) : null}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        “Submit inquiry” saves your details on our server. “Continue on WhatsApp” only opens WhatsApp with a draft message and does
        not save anything here — you must press Send in WhatsApp yourself.
      </p>
      {whatsappNote ? <p className="mt-2 text-sm text-violet-200">{whatsappNote}</p> : null}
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
          <span aria-hidden="true" className="text-violet-300">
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
