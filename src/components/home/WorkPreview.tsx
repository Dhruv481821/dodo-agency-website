import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/config/projects";

export function WorkPreview() {
  return (
    <section id="work" aria-labelledby="work-title" className="section bg-white">
      <div className="container-x">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="work-title" className="h2 mt-4">
              My own projects, built to show how I work.
            </h2>
          </div>
          <Link href="/work" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
            View all projects <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">These are the studio&rsquo;s own projects, not client commissions.</p>
      </div>
    </section>
  );
}
