/**
 * Decorative pale-blue "glass panes", drawn in SVG. Purely visual (aria-hidden), no external assets.
 * `variant` only changes the arrangement so repeated uses do not look identical.
 */
export function GlassShapes({ variant = "hero", className = "" }: { variant?: "hero" | "band" | "side"; className?: string }) {
  const id = `glass-${variant}`;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 600 420"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute ${variant === "band" ? "[mask-image:linear-gradient(to_right,black_55%,transparent_100%)]" : "[mask-image:linear-gradient(to_bottom,black_50%,transparent_100%)]"} ${className}`}
    >
      <defs>
        <linearGradient id={`${id}-a`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#9db9ff" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id={`${id}-b`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#6f9bff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#dce8ff" stopOpacity="0.25" />
        </linearGradient>
        <linearGradient id={`${id}-c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f5cff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#8fb0ff" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      {variant === "hero" ? (
        <>
          <polygon points="330,10 560,150 560,420 330,300" fill={`url(#${id}-b)`} stroke="#ffffff" strokeOpacity="0.9" strokeWidth="2" />
          <polygon points="240,120 430,60 430,330 240,400" fill={`url(#${id}-a)`} stroke="#c6d6ff" strokeWidth="1.5" />
          <polygon points="430,60 560,150 560,420 430,330" fill={`url(#${id}-c)`} stroke="#ffffff" strokeOpacity="0.8" strokeWidth="1.5" />
        </>
      ) : null}
      {variant === "band" ? (
        <>
          <path d="M0 420 C120 250 260 130 430 40 L430 420 Z" fill={`url(#${id}-b)`} />
          <path d="M0 420 C150 300 280 200 430 120 L430 420 Z" fill={`url(#${id}-a)`} opacity="0.75" />
          <path d="M0 420 C170 340 300 270 430 210 L430 420 Z" fill={`url(#${id}-c)`} opacity="0.7" />
        </>
      ) : null}
      {variant === "side" ? (
        <>
          <polygon points="0,40 150,0 150,380 0,420" fill={`url(#${id}-b)`} stroke="#ffffff" strokeOpacity="0.9" strokeWidth="2" />
          <polygon points="110,120 230,90 230,360 110,400" fill={`url(#${id}-a)`} stroke="#c6d6ff" strokeWidth="1.5" />
        </>
      ) : null}
    </svg>
  );
}
