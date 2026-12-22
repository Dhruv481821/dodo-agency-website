import type { ReactNode } from "react";
import Image from "next/image";

export function CtaBand({ eyebrow, title, description, children }: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section aria-label={eyebrow} className="call-band">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {description && <p className="lede">{description}</p>}
        <div className="flex flex-wrap gap-3">{children}</div>
      </div>
      <Image src="/dodo-phone.webp" width={1254} height={1254} alt="Dodo taking a call on an orange phone" unoptimized />
    </section>
  );
}
