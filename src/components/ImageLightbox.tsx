"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import type { ProjectImage } from "@/config/projects";

export function ImageLightbox({ image, caption, children }: { image: ProjectImage; caption: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    close.current?.focus();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "Tab") event.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = oldOverflow;
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Inspect ${image.alt}`}
        className="group relative block w-full cursor-zoom-in text-left focus-visible:outline-accent"
      >
        {children}
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-navy/80 px-3 py-1 text-[0.7rem] font-semibold text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
          Click to zoom
        </span>
      </button>

      {open ? createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={caption}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <p className="text-xs font-medium text-muted">{caption}</p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close preview"
                ref={close}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line-strong text-fg hover:border-accent hover:text-accent"
              >
                <Icon name="close" className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-tint p-2 sm:p-4">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="max-h-[78vh] w-full rounded-xl object-contain"
              />
            </div>
          </div>
        </div>,
        document.body,
      ) : null}
    </>
  );
}
