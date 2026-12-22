"use client";

import { useState } from "react";
import type { projectTypeOptions } from "@/config/inquiry-options";
import { Icon } from "@/components/Icon";

const projectScopes = [
  { id: "business-website", label: "Business website", weeks: "1–2 weeks" },
  { id: "web-app", label: "Web app / MVP", weeks: "3–6 weeks" },
  { id: "ecommerce", label: "Online store", weeks: "2–4 weeks" },
  { id: "redesign", label: "Redesign / audit", weeks: "1–2 weeks" },
] as const satisfies readonly { id: (typeof projectTypeOptions)[number]["value"]; label: string; weeks: string }[];

const addons = [
  "Authentication & user accounts",
  "Database & admin dashboard",
  "AI / LLM integration",
  "Custom animations & interactive UI",
  "SEO & analytics setup",
] as const;

export function ScopeEstimator() {
  const [selectedType, setSelectedType] = useState<string>(projectScopes[0].id);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const toggleAddon = (addon: string) => {
    setSelectedAddons((prev) => (prev.includes(addon) ? prev.filter((item) => item !== addon) : [...prev, addon]));
  };

  const currentScope = projectScopes.find((s) => s.id === selectedType) ?? projectScopes[0];

  const applyToForm = () => {
    const summary = `Scope estimator selection:\n- Type: ${currentScope.label} (typical estimate: ${currentScope.weeks})\n- Features: ${
      selectedAddons.length > 0 ? selectedAddons.join(", ") : "Standard core setup"
    }`;

    const detailsEl = document.getElementById("field-requirements") as HTMLTextAreaElement | null;
    const typeEl = document.getElementById("field-projectType") as HTMLSelectElement | null;
    if (typeEl) {
      const selectSetter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value")?.set;
      selectSetter?.call(typeEl, selectedType);
      typeEl.dispatchEvent(new Event("change", { bubbles: true }));
    }
    if (detailsEl) {
      const textareaSetter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
      const notes = detailsEl.value.replace(/^Scope estimator selection:\n- Type: [^\n]*\n- Features: [^\n]*\n*/, "");
      textareaSetter?.call(detailsEl, notes ? summary + "\n\n" + notes : summary);
      detailsEl.dispatchEvent(new Event("input", { bubbles: true }));
      detailsEl.focus();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="card p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="eyebrow">Scope helper</p>
        <span className="tag text-accent">Est. {currentScope.weeks}</span>
      </div>
      <h2 className="mt-3 text-lg font-bold tracking-tight text-fg">Quick project estimator</h2>
      <p className="mt-1 text-xs text-muted">Pick your build type and features to pre-fill the inquiry form.</p>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {projectScopes.map((scope) => {
          const active = selectedType === scope.id;
          return (
            <button
              key={scope.id}
              aria-pressed={active}
              type="button"
              onClick={() => setSelectedType(scope.id)}
              className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                active ? "border-navy bg-navy text-white" : "border-line-strong bg-bg text-fg hover:border-accent"
              }`}
            >
              {scope.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {addons.map((addon) => {
          const active = selectedAddons.includes(addon);
          return (
            <button
              key={addon}
              aria-pressed={active}
              type="button"
              onClick={() => toggleAddon(addon)}
              className={`rounded-full border px-2.5 py-1 text-[0.72rem] font-medium transition-colors ${
                active ? "border-accent bg-tint-2 text-accent" : "border-line text-muted hover:border-line-strong"
              }`}
            >
              {active ? "✓ " : "+ "}
              {addon}
            </button>
          );
        })}
      </div>

      <button type="button" onClick={applyToForm} className="btn btn-ghost mt-4 w-full !min-h-10 !text-xs">
        <Icon name={copied ? "check" : "arrow"} className="h-3.5 w-3.5" />
        {copied ? "Added to inquiry form" : "Use this scope in inquiry form"}
      </button>
    </div>
  );
}
