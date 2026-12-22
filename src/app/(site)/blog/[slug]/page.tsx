import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { primaryCta } from "@/config/navigation";
import { posts } from "@/config/posts";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) return { title: "Note not found" };
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <>
      <article className="page-bg border-b border-line">
        <div className="container-x max-w-3xl py-14 sm:py-20">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
            <span aria-hidden="true">←</span> All notes
          </Link>
          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-accent">
            {post.publishedAt} · {post.readTime}
          </p>
          <h1 className="display mt-3 text-[clamp(2rem,4.5vw,3.1rem)]">{post.title}</h1>
          <p className="lede mt-4">{post.summary}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </article>

      <section className="section bg-white">
        <div className="container-x max-w-3xl space-y-8">
          {post.sections.map((section) => (
            <div key={section.heading} className="card p-6 sm:p-8">
              <h2 className="h3 text-[1.25rem]">{section.heading}</h2>
              <div className="mt-3 space-y-3 text-[0.97rem] leading-relaxed text-muted">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow="Work together"
        title={
          <>
            Have a project <span className="accent">in mind?</span>
          </>
        }
      >
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
      </CtaBand>
    </>
  );
}
