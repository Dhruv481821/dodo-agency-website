import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/config/projects";

export function WorkPreview() {
  const featured = projects.filter((project) => project.featured);

  return (
    <section id="work" aria-labelledby="work-title" className="section bg-white">
      <div className="container-x">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="work-title" className="h2 mt-4">
              Personal &amp; studio projects, built to show how I work.
            </h2>
          </div>
          <Link href="/work" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
            View all {projects.length} projects <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">These are my own builds and studio experiments, not client commissions.</p>
      </div>
    </section>
  );
}
