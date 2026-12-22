"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { primaryCta } from "@/config/navigation";
import "./landing.css";

function Portrait() {
  const face = useRef<HTMLDivElement>(null);
  const near = useRef<SVGGElement>(null);
  const far = useRef<SVGGElement>(null);

  useEffect(() => {
    const portrait = face.current!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0, x = 0, y = 0, tx = 0, ty = 0;
    function animate() {
      x += (tx - x) * .18;
      y += (ty - y) * .18;
      near.current?.setAttribute("transform", `translate(${x * 29} ${y * 16 - x * 6})`);
      far.current?.setAttribute("transform", `translate(${x * 6} ${y * 5 - x * 3})`);
      frame = Math.abs(x - tx) + Math.abs(y - ty) > .001 ? requestAnimationFrame(animate) : 0;
    }
    function look(event?: PointerEvent) {
      const box = portrait.getBoundingClientRect();
      if (box.bottom < 0) return;
      const dx = event ? event.clientX - box.left - box.width * .565 : 0;
      const dy = event ? event.clientY - box.top - box.height * .30 : 0;
      const distance = Math.hypot(dx, dy, box.width * .13);
      tx = motion.matches ? dx / distance : 0;
      ty = motion.matches ? dy / distance : 0;
      if (!frame) frame = requestAnimationFrame(animate);
    }
    const reset = () => look();
    window.addEventListener("pointermove", look);
    document.addEventListener("pointerleave", reset);
    motion.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", look);
      document.removeEventListener("pointerleave", reset);
      motion.removeEventListener("change", reset);
    };
  }, []);

  return (
    <div ref={face} className="portrait" aria-hidden="true">
      <Image src="/dodo.webp" alt="" width={1254} height={1254} unoptimized preload />
      <svg viewBox="0 0 1254 1254">
        <defs>
          <clipPath id="near-eye"><path d="M650 429 Q636 396 657 363 Q673 335 715 332 Q763 326 772 379 Q769 391 732 399 Q682 410 650 429Z" /></clipPath>
          <clipPath id="far-eye"><path d="M454 436 Q447 418 466 401 Q473 400 472 417Z" /></clipPath>
          <radialGradient id="sclera" cx=".46" cy=".52" r=".56">
            <stop stopColor="#fffaf5"/><stop offset=".67" stopColor="#edd9ca"/><stop offset="1" stopColor="#835339"/>
          </radialGradient>
          <radialGradient id="iris">
            <stop offset=".43" stopColor="#1b0903"/><stop offset=".72" stopColor="#894015"/><stop offset="1" stopColor="#170a04"/>
          </radialGradient>
          <linearGradient id="lid" x2="0" y2="1">
            <stop stopColor="#210a01" stopOpacity=".93"/><stop offset=".43" stopColor="#230b02" stopOpacity="0"/>
            <stop offset="1" stopColor="#73340e" stopOpacity=".2"/>
          </linearGradient>
          <g id="pupil">
            <ellipse rx="39" ry="43" fill="url(#iris)"/>
            {Array.from({length: 74}, (_, i) => (
              <path key={i} transform={`rotate(${i * 137})`} d={`M0 22 l2 ${8 + i % 10}`} stroke={i % 2 ? "#ffb357" : "#200800"} opacity=".26"/>
            ))}
            <ellipse rx="21" ry="24" fill="#0b0605"/>
            <ellipse cx="-13" cy="-17" rx="5" ry="3.5" fill="white"/>
            <circle cx="-6" cy="-20" r="1.7" fill="white"/>
          </g>
        </defs>
        <g clipPath="url(#near-eye)">
          <path fill="url(#sclera)" d="M638 329h137v107H638z"/>
          <g ref={near}><use href="#pupil" transform="translate(710 378) rotate(-22)"/></g>
          <path fill="url(#lid)" d="M638 329h137v107H638z"/>
          <ellipse cx="681" cy="365" rx="17" ry="4" transform="rotate(-24 681 365)" fill="white" opacity=".58"/>
        </g>
        <g clipPath="url(#far-eye)">
          <path fill="#e6c8ac" d="M447 398h27v40h-27z"/>
          <g ref={far}><use href="#pupil" transform="translate(463 419) rotate(22) scale(.29 .53)"/></g>
        </g>
      </svg>
    </div>
  );
}

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="dodo-hero">
      <Portrait />
      <div className="hero-copy">
        <h1 id="hero-title">Websites that<br/>feel like<br/>your brand.</h1>
        <p>Custom web design and development by Dhruv Sharma.</p>
        <Link className="project-start" href={primaryCta.href}>{primaryCta.label} <span>↗</span></Link>
      </div>
      <a className="hero-scroll" href="#work"><span>↓</span> Scroll</a>
    </section>
  );
}
