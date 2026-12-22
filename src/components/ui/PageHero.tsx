import type { ReactNode } from "react";
import Image from "next/image";
import { projects } from "@/config/projects";

export function PageHero({ eyebrow, title, description, art = "plain" }: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  art?: "studio" | "work" | "notes" | "plain";
}) {
  return (
    <header className="page-heading" data-art={art}>
      <div className="reveal">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display">{title}</h1>
        {description && <div className="lede">{description}</div>}
      </div>
      {art === "work" && (
        <div className="work-fan" aria-hidden="true">
          {projects.slice(0,3).map(({ image }) =>
            <Image key={image.src} {...image} alt="" unoptimized />
          )}
        </div>
      )}
      {(art === "studio" || art === "notes") &&
        <Image className="heading-bird" src={art === "studio" ? "/dodo-studio.webp" : "/dodo.webp"}
          width={1254} height={1254} alt="" unoptimized preload />}
    </header>
  );
}
