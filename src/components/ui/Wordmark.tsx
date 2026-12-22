import { siteConfig } from "@/config/site";

/** Geometric Dodo emblem paired with the studio wordmark. */
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="64" height="64" rx="16" fill="#0a1124" />
      <path d="M12 36L19 32L17 40L10 42Z" fill="#1f5cff" />
      <path d="M18 44C18 30 28 24 38 28C43 30 46 35 44 41C42 46 35 49 24 49H18V44Z" fill="#ffffff" />
      <circle cx="35" cy="21" r="8.5" fill="#ffffff" />
      <path d="M41.5 16.5L53 19.5C54.2 21.5 52.5 24.5 48.5 24.2L41.5 22.5Z" fill="#1f5cff" />
      <circle cx="37.5" cy="19.5" r="2" fill="#0a1124" />
    </svg>
  );
}

/** Brand lockup: bespoke Dodo mark + configured studio name + electric-blue flourish. */
export function Wordmark({ className = "text-[1.45rem]" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-extrabold leading-none tracking-[-0.045em] text-fg ${className}`}>
      <LogoMark className="h-[1.35em] w-[1.35em] shrink-0 rounded-[0.34em] shadow-sm" />
      <span className="inline-flex items-baseline gap-[0.1em]">
        {siteConfig.name}
        <span aria-hidden="true" className="inline-block h-[0.24em] w-[0.24em] rounded-full bg-accent" />
      </span>
    </span>
  );
}
