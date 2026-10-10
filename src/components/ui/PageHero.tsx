import type { ReactNode } from "react";
import { GlassShapes } from "@/components/ui/GlassShapes";

/** Title block shared by Work, Contact and the legal pages. */
export function PageHero({
  eyebrow,
  title,
  description,
  decorated = true,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  decorated?: boolean;
}) {
  return (
    <header className="page-bg relative overflow-hidden">
      {decorated ? <GlassShapes variant="hero" className="-right-16 -top-10 hidden h-[130%] w-[46rem] opacity-80 lg:block" /> : null}
      <div className="container-x relative pb-12 pt-14 sm:pb-16 sm:pt-20">
        <p className="eyebrow reveal">{eyebrow}</p>
        <h1 className="display reveal mt-5 max-w-[16ch] text-[clamp(2.6rem,6.4vw,4.6rem)]" style={{ "--d": "60ms" } as React.CSSProperties}>
          {title}
        </h1>
        {description ? (
          <div className="lede reveal mt-6" style={{ "--d": "120ms" } as React.CSSProperties}>
            {description}
          </div>
        ) : null}
      </div>
    </header>
  );
}
