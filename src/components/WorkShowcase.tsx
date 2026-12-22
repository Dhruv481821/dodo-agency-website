"use client";

import { useState } from "react";
import { ProjectRow } from "@/components/ProjectRow";
import { projectCategories, type Project, type ProjectCategory } from "@/config/projects";

export function WorkShowcase({ projects }: { projects: readonly Project[] }) {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");

  const filtered = active === "All" ? projects : projects.filter((project) => project.category === active);

  return (
    <section aria-label="Projects" className="container-x py-12 sm:py-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {projectCategories.map((category) => {
            const count =
              category === "All" ? projects.length : projects.filter((project) => project.category === category).length;
            const selected = active === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(category)}
                className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${
                  selected
                    ? "border-navy bg-navy text-white"
                    : "border-line-strong bg-white text-fg/80 hover:border-accent hover:text-accent"
                }`}
              >
                <span>{category}</span>
                <span className={`text-xs ${selected ? "text-white/75" : "text-muted"}`}>{count}</span>
              </button>
            );
          })}
        </div>
        <p className="text-sm text-muted">
          Showing <strong className="font-semibold text-fg">{filtered.length}</strong> of {projects.length} projects
        </p>
      </div>

      <div className="space-y-6">
        {filtered.map((project, index) => (
          <ProjectRow key={project.slug} project={project} flip={index % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
