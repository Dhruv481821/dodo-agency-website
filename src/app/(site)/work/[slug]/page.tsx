import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeviceFrame } from "@/components/DeviceFrame";
import { Icon } from "@/components/Icon";
import { whatsappLinks } from "@/components/WhatsAppActions";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { primaryCta } from "@/config/navigation";
import { projects } from "@/config/projects";
import { siteConfig } from "@/config/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: `${project.title} — ${project.summary} Built by ${siteConfig.name}.`,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function ProjectCaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const prev = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;
  const whatsapp = whatsappLinks.chat(`Hi, I saw ${project.title} on ${siteConfig.name} and would like to discuss a project.`);

  return (
    <>
      <section className="page-bg border-b border-line">
        <div className="container-x pb-12 pt-12 sm:pt-16">
          <Link href="/work" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
            <span aria-hidden="true">←</span> All projects
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="eyebrow">
                {project.index} · {project.category} · {project.status}
              </p>
              <h1 className="display mt-4 text-[clamp(2.3rem,5vw,3.8rem)]">{project.title}</h1>
              <p className="mt-2 text-sm font-semibold text-accent">{project.kind}</p>
              <p className="lede mt-5">{project.pitch}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <ButtonLink href={project.liveUrl} external icon="external" arrow={false}>
                    Live preview
                  </ButtonLink>
                ) : null}
                {project.repoUrl ? (
                  <ButtonLink href={project.repoUrl} external variant="ghost" icon="external" arrow={false}>
                    View source on GitHub
                  </ButtonLink>
                ) : null}
                <ButtonLink href={primaryCta.href} variant={project.repoUrl || project.liveUrl ? "ghost" : "primary"}>
                  Build something similar
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[1.35rem] border border-line bg-tint p-4 sm:p-6">
                <DeviceFrame image={project.image} variant="laptop" priority sizes="(min-width: 1024px) 580px, 100vw" />
              </div>
              <p className="mt-3 flex items-center gap-2 text-xs font-medium text-muted">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                {project.imageNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Engineering highlights</p>
            <h2 className="h2 mt-3 text-[1.7rem]">What was built</h2>
            <ul className="mt-6 space-y-4 text-[0.98rem] text-fg/90">
              {project.facts.map((fact) => (
                <li key={fact} className="card flex items-start gap-3.5 p-4">
                  <span className="icon-tile !h-8 !w-8 !rounded-lg">
                    <Icon name="check" className="h-4 w-4" />
                  </span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="card p-6">
              <p className="eyebrow">Architecture</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{project.architecture}</p>
            </div>

            <div className="card p-6">
              <p className="eyebrow">Technology stack</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="container-x mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          {prev ? (
            <Link href={`/work/${prev.slug}`} className="text-sm font-semibold text-fg hover:text-accent">
              ← {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/work/${next.slug}`} className="text-sm font-semibold text-fg hover:text-accent">
              {next.title} →
            </Link>
          ) : null}
        </div>
      </section>

      <CtaBand
        eyebrow="Start a project"
        title={
          <>
            Need a similar <span className="accent">build?</span>
          </>
        }
        description="Share your requirements and I will reply with questions or a written proposal."
      >
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
        {whatsapp ? (
          <ButtonLink href={whatsapp} external variant="ghost" icon="whatsapp" arrow={false}>
            Chat on WhatsApp
          </ButtonLink>
        ) : null}
      </CtaBand>
    </>
  );
}
