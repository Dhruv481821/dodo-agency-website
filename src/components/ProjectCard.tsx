import Link from "next/link";
import { DeviceFrame } from "@/components/DeviceFrame";
import { Icon } from "@/components/Icon";
import type { Project } from "@/config/projects";

/** Compact project card for the home page. Links to its row on /work (there are no detail pages). */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card card-lift group relative flex h-full flex-col overflow-hidden p-3">
      <DeviceFrame image={project.image} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="!shadow-none" />
      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="h3 text-[1.2rem]">
            <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
              {project.title}
            </Link>
          </h3>
          <Icon name="external" className="mt-1 h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
        </div>
        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          <span className="tag !text-[0.7rem]">{project.category}</span>
          <p className="text-xs font-medium text-accent">{project.status}</p>
        </div>
        <p className="mt-2 text-sm text-muted">{project.summary}</p>
        <p className="mt-auto pt-4 text-xs text-muted">{project.imageNote}</p>
      </div>
    </article>
  );
}
