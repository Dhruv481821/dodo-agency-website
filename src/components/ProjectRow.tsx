import { DeviceFrame } from "@/components/DeviceFrame";
import { ImageLightbox } from "@/components/ImageLightbox";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { Project } from "@/config/projects";

/** Full project entry for /work: real screenshot with provenance caption, verified facts, stack, optional source link. */
export function ProjectRow({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <article id={project.slug} className="project-entry scroll-mt-24 overflow-hidden p-4 sm:p-6 lg:p-8">
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className={`min-w-0 lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
          <div className="project-screen rounded-[1.25rem] bg-tint p-4 sm:p-6">
            <ImageLightbox image={project.image} caption={`${project.title} · ${project.imageNote}`}>
              <DeviceFrame image={project.image} sizes="(min-width: 1024px) 640px, 100vw" />
            </ImageLightbox>
          </div>
          <p className="mt-3 flex items-center gap-2 text-xs font-medium text-muted">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            {project.imageNote}
          </p>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <p className="eyebrow">
            {project.index} · {project.status}
          </p>
          <h2 className="h2 mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">{project.title}</h2>
          <p className="mt-1 text-sm font-medium text-accent">{project.kind}</p>
          <p className="mt-4 text-[0.97rem] text-muted">{project.pitch}</p>
          <ul className="mt-5 space-y-2.5 text-sm text-fg/90">
            {project.facts.slice(0, 3).map((fact) => (
              <li key={fact} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{fact}</span>
              </li>
            ))}
          </ul>
          <ul aria-label="Technology" className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li key={item} className="tag">
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={`/work/${project.slug}`}>Case study</ButtonLink>
            {project.liveUrl ? (
              <ButtonLink href={project.liveUrl} external variant="ghost" arrow={false} icon="external">
                Live preview
              </ButtonLink>
            ) : null}
            {project.repoUrl ? (
              <ButtonLink href={project.repoUrl} external variant="ghost" arrow={false} icon="external">
                GitHub
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
