"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { projects } from "@/config/projects";

const selected = projects.filter(project => project.featured);
const last = selected.length - 1;

export function WorkPreview() {
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLElement>(null);
  const gallery = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false);
  useEffect(() => {
    const section = track.current!;
    const inner = gallery.current!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const resize = () => setScrollable(motion.matches && inner.offsetHeight <= window.innerHeight + 1);
    const observer = new ResizeObserver(() => { resize(); sync(); });
    observer.observe(inner);
    motion.addEventListener("change", resize);
    window.addEventListener("resize", resize);
    let frame = 0;
    function update() {
      frame = 0;
      const range = section.offsetHeight - inner.offsetHeight;
      if (range <= 0) return;
      const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / range));
      setIndex(Math.round(progress * last));
    }
    const sync = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", sync, { passive: true });
    observer.observe(section);
    return () => {
      observer.disconnect();

      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", sync);
      motion.removeEventListener("change", resize);
    };
  }, []);
  const drag = useRef({ start: 0, active: false, moved: false });
  const current = selected[index];
  function move(step: number) {
    const next = (index + step + selected.length) % selected.length;
    const section = track.current!;
    const range = section.offsetHeight - gallery.current!.offsetHeight;
    if (range > 0) {
      const top = window.scrollY + section.getBoundingClientRect().top + next / last * range;
      window.scrollTo({ top, behavior: "instant" });
    }
    setIndex(next);
  }
  return (
    <section id="work" ref={track} aria-labelledby="work-title" className="work-track"
      data-scroll={scrollable} style={{ "--steps": last } as CSSProperties}>
      <div className="gallery" ref={gallery}>
      <aside><a href="#main">DODO AGENCY</a><Link href="/work" aria-label="All projects">☰</Link></aside>
      <div className="gallery-top">
        <h2 id="work-title">Selected work<sup> (0{selected.length})</sup></h2>
        <Link href="/contact">Hire me ↗</Link>
      </div>
      <div className="stage"
        onKeyDown={e => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onPointerDown={e => {
          if (!e.isPrimary || e.button !== 0) return;
          drag.current = { start: e.clientX, active: true, moved: false };
          (e.target as HTMLElement).setPointerCapture(e.pointerId);
        }}
        onPointerMove={e => {
          if (!drag.current.active) return;
          const delta = e.clientX - drag.current.start;
          drag.current.moved = Math.abs(delta) > 6;
          e.currentTarget.style.setProperty("--drag", Math.max(-100, Math.min(100, delta)) + "px");
        }}
        onPointerUp={e => {
          const delta = e.clientX - drag.current.start;
          if (drag.current.active && Math.abs(delta) > 38) move(delta < 0 ? 1 : -1);
          drag.current.active = false;
          e.currentTarget.style.removeProperty("--drag");
        }}
        onPointerCancel={e => {
          drag.current.active = false;
          e.currentTarget.style.removeProperty("--drag");
        }}
      >
        {selected.map((project, i) => {
          const slot = (i - index + selected.length) % selected.length;
          return (
            <Link key={project.slug} className="panel" data-slot={slot}
              inert={slot > 2} data-previous={slot === last}
              href={`/work/${project.slug}`} draggable={false}
              onClick={e => {
                if (e.detail && drag.current.moved) e.preventDefault();
                else if (slot) {
                  e.preventDefault();
                  move(slot);
                }
              }}
              aria-label={`${slot ? "Show" : "Open"} ${project.title}`}>
              <Image {...project.image} alt={project.image.alt} unoptimized draggable={false}/>
              <span className="panel-title">{project.title}</span>
            </Link>
          );
        })}
      </div>
      <div className="gallery-bottom">
        <div aria-live="polite">
          <span>0{index + 1} / 0{selected.length}</span>
          <Link href={`/work/${current.slug}`}>{current.title} <span>— {current.kind}</span> ↗</Link>
        </div>
        <Link href="/work">All {projects.length} projects ↗</Link>
        <button aria-label="Previous project" onClick={() => move(-1)}>←</button>
        <button aria-label="Next project" onClick={() => move(1)}>→</button>
      </div>
      </div>
    </section>
  );
}
