import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { posts } from "@/config/posts";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Notes",
  description: `Engineering notes and architecture write-ups from ${siteConfig.name}.`,
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Engineering notes"
        title={
          <>
            Notes from <span className="accent">real builds.</span>
          </>
        }
        description="Short technical write-ups on architecture, local AI inference, security defaults, and shipping software cleanly."
      />
      <section aria-label="Articles" className="container-x py-12 sm:py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <article key={post.slug} className="card card-lift relative flex flex-col p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                {post.publishedAt} · {post.readTime}
              </p>
              <h2 className="h3 mt-3 text-[1.2rem]">
                <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{post.summary}</p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                {post.tags.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                Read note <Icon name="arrow" className="h-3.5 w-3.5" />
              </span>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
