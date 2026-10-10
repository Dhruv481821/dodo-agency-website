/** Original, simple SVG robot for the 404 page. Decorative: the page text carries the meaning. */
export function Robot404({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 300 360" className={className}>
      <defs>
        <linearGradient id="r404-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e3ebfb" />
        </linearGradient>
        <filter id="r404-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <ellipse cx="150" cy="345" rx="118" ry="11" fill="#cfdcfb" opacity="0.7" />
      {/* legs and feet */}
      <rect x="100" y="282" width="34" height="38" rx="16" fill="url(#r404-body)" stroke="#d3ddf2" strokeWidth="2" />
      <rect x="168" y="282" width="34" height="38" rx="16" fill="url(#r404-body)" stroke="#d3ddf2" strokeWidth="2" />
      <ellipse cx="112" cy="321" rx="36" ry="19" fill="#1f5cff" />
      <ellipse cx="192" cy="321" rx="36" ry="19" fill="#1f5cff" />
      <ellipse cx="104" cy="314" rx="14" ry="6" fill="#7aa6ff" opacity="0.7" />
      <ellipse cx="184" cy="314" rx="14" ry="6" fill="#7aa6ff" opacity="0.7" />
      {/* body */}
      <rect x="92" y="196" width="116" height="104" rx="44" fill="url(#r404-body)" stroke="#d3ddf2" strokeWidth="2.5" />
      <circle cx="150" cy="247" r="15" fill="#eaf1ff" stroke="#1f5cff" strokeWidth="3.5" />
      <circle cx="150" cy="247" r="6.5" fill="#1f5cff" filter="url(#r404-glow)" />
      {/* left arm (resting) */}
      <path d="M96 222 Q70 240 84 276" fill="none" stroke="#d3ddf2" strokeWidth="30" strokeLinecap="round" />
      <path d="M96 222 Q70 240 84 276" fill="none" stroke="#ffffff" strokeWidth="26" strokeLinecap="round" />
      {/* head */}
      <path d="M72 66 Q150 4 228 66" fill="none" stroke="#1f5cff" strokeWidth="9" strokeLinecap="round" />
      <rect x="58" y="44" width="184" height="148" rx="72" fill="url(#r404-body)" stroke="#d3ddf2" strokeWidth="3" />
      <rect x="80" y="72" width="140" height="94" rx="44" fill="#0a1124" />
      <path d="M106 124 q19 -24 38 0" fill="none" stroke="#5b94ff" strokeWidth="8" strokeLinecap="round" filter="url(#r404-glow)" />
      <path d="M156 124 q19 -24 38 0" fill="none" stroke="#5b94ff" strokeWidth="8" strokeLinecap="round" filter="url(#r404-glow)" />
      {/* right arm (hand on chin) */}
      <path d="M204 232 Q244 226 214 184" fill="none" stroke="#d3ddf2" strokeWidth="30" strokeLinecap="round" />
      <path d="M204 232 Q244 226 214 184" fill="none" stroke="#ffffff" strokeWidth="26" strokeLinecap="round" />
      <circle cx="210" cy="178" r="10" fill="#0a1124" />
      {/* headphones */}
      <circle cx="52" cy="118" r="23" fill="#1f5cff" />
      <circle cx="52" cy="118" r="12" fill="#0a1124" stroke="#7aa6ff" strokeWidth="3" />
      <circle cx="248" cy="118" r="23" fill="#1f5cff" />
      <circle cx="248" cy="118" r="12" fill="#0a1124" stroke="#7aa6ff" strokeWidth="3" />
    </svg>
  );
}
