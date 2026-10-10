import { siteConfig } from "@/config/site";

/** The brand name comes from configuration; the blue dot is the only fixed flourish. */
export function Wordmark({ className = "text-[1.6rem]" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-[0.12em] font-extrabold leading-none tracking-[-0.05em] text-fg ${className}`}>
      {siteConfig.name}
      <span aria-hidden="true" className="inline-block h-[0.26em] w-[0.26em] rounded-full bg-accent" />
    </span>
  );
}
