import type { ReactNode } from "react";
import { GlassShapes } from "@/components/ui/GlassShapes";

/** The pale "glass" call-to-action card that closes most pages. */
export function CtaBand({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  /** Buttons. */
  children: ReactNode;
}) {
  return (
    <section aria-label={eyebrow} className="container-x pb-14 sm:pb-20">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-tint">
        <GlassShapes variant="band" className="inset-y-0 left-0 hidden h-full w-[38%] opacity-90 md:block" />
        <div className="relative grid items-center gap-8 px-6 py-10 sm:px-10 md:grid-cols-[38%_1fr] md:py-12">
          <div aria-hidden="true" className="hidden md:block" />
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-md">
              <p className="eyebrow">{eyebrow}</p>
              <h2 className="h2 mt-4">{title}</h2>
              {description ? <p className="mt-3 text-[0.97rem] text-muted">{description}</p> : null}
            </div>
            <div className="flex flex-wrap items-center gap-3">{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
