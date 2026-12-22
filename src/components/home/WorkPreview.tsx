"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { projects } from "@/config/projects";

const selected = projects.filter(project => project.featured);
const last = selected.length - 1;

// Horizontal position, vertical offset, perspective, yaw, roll, scale, opacity.
const poses = [
  [-35, -48, 85, -32, -6, .95, 0],
  [2, -50, 85, -22, -3, 1, 1],
  [36, -46, 75, 29, 4, .83, 1],
  [60, -39, 60, 33, 6, .59, 1],
  [76, -35, 60, 42, 7, .38, 0],
];
const compact = [
  [-65, -50, 140, -20, -5, .9, 0],
  [0, -50, 140, -12, -2, 1, 1],
  [19, -46, 75, 29, 4, .83, 1],
  [37, -39, 60, 33, 6, .59, 1],
  [55, -35, 60, 42, 7, .38, 0],
];

function paint(cards: HTMLElement[], position: number, width: number, mobile: boolean) {
  const frames = mobile ? compact : poses;
  cards.forEach((card, i) => {
    const slot = (i - position + selected.length + 1) % selected.length - 1;
    if (slot >= 3) {
      card.style.opacity = "0";
      return;
    }
    const start = Math.floor(slot) + 1;
    const t = slot + 1 - start;
    const [x, y, perspective, yaw, roll, scale, opacity] = frames[start].map(
      (value, k) => value + (frames[start + 1][k] - value) * t
    );
    card.style.transform = `translate3d(${width * x / 100}px,${y}%,0) perspective(${perspective}vw) rotateY(${yaw}deg) rotateZ(${roll}deg) scale(${scale})`;
    card.style.opacity = String(opacity);
    card.style.zIndex = String(5 - start);
    card.style.setProperty("--title-opacity", String(Math.min(1, Math.max(0, slot))));
  });
}

export function WorkPreview() {
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLElement>(null);
  const gallery = useRef<HTMLDivElement>(null);
  const seek = useRef<(value: number, direct?: boolean) => void>(() => {});
  const drag = useRef({ start: 0, active: false, moved: false });
  const [scrollable, setScrollable] = useState(false);
  useEffect(() => {
    const section = track.current!;
    const inner = gallery.current!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const stage = inner.querySelector<HTMLElement>(".stage")!;
    const cards = Array.from(stage.querySelectorAll<HTMLElement>(".panel"));
    const mobile = matchMedia("(max-aspect-ratio:6/5), (max-width:700px)");
    let frame = 0, previous = 0, position = 0, target = 0, width = stage.clientWidth;
    function animate(now: number) {
      const dt = previous ? Math.min(50, now - previous) : 16;
      previous = now;
      position += (target - position) * (1 - Math.exp(-dt / 82));
      if (Math.abs(position - target) < .002) position = target;
      paint(cards, position, width, mobile.matches);
      frame = position === target ? 0 : requestAnimationFrame(animate);
      if (!frame) previous = 0;
    }
    seek.current = (value, direct = false) => {
      // Keep the nearest copy of the active card when looping in either direction.
      target = (value + selected.length) % selected.length;
      position += Math.round((target - position) / selected.length) * selected.length;
      if (direct || !motion.matches) position = target;
      if (!frame) frame = requestAnimationFrame(animate);
    };
    function sync() {
      if (drag.current.active) return;
      const range = section.offsetHeight - inner.offsetHeight;
      if (range <= 0) return;
      const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / range));
      const value = progress * last;
      const fraction = value % 1;
      // Hold each project briefly, then ease continuously into the next one.
      const t = Math.max(0, Math.min(1, (fraction - .16) / .68));
      const next = Math.floor(value) + t * t * (3 - 2 * t);
      if (Math.abs(next - target) > .00001) seek.current(next, Math.abs(next - target) > 2);
      setIndex(Math.round(value));
    }
    function resize() {
      width = stage.clientWidth;
      setScrollable(motion.matches && inner.offsetHeight <= window.innerHeight + 1);
      sync();
      paint(cards, position, width, mobile.matches);
    }
    const observer = new ResizeObserver(resize);
    observer.observe(inner);
    observer.observe(section);
    motion.addEventListener("change", resize);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", sync, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", sync);
      motion.removeEventListener("change", resize);
    };
  }, []);
  const current = selected[index];
  function move(step: number) {
    const next = (index + step + selected.length) % selected.length;
    const section = track.current!;
    const range = section.offsetHeight - gallery.current!.offsetHeight;
    if (range > 0) {
      const top = window.scrollY + section.getBoundingClientRect().top + next / last * range;
      window.scrollTo({ top, behavior: "instant" });
    }
    seek.current(index + step);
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
          if (!drag.current.active || !e.isPrimary) return;
          const delta = e.clientX - drag.current.start;
          drag.current.moved ||= Math.abs(delta) > 6;
          const travel = Math.max(130, e.currentTarget.clientWidth * .32);
          const value = index - Math.max(-1, Math.min(1, delta / travel));
          seek.current(value, true);
        }}
        onPointerUp={e => {
          if (!drag.current.active || !e.isPrimary) return;
          const delta = e.clientX - drag.current.start;
          if (drag.current.active && Math.abs(delta) > 38) move(delta < 0 ? 1 : -1);
          else seek.current(index);
          drag.current.active = false;
        }}
        onPointerCancel={() => {
          seek.current(index);
          drag.current.active = false;
        }}
      >
        {selected.map((project, i) => {
          const slot = (i - index + selected.length) % selected.length;
          return (
            <Link key={project.slug} className="panel" data-slot={slot}
              inert={slot > 2}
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
