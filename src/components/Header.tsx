"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Wordmark } from "@/components/ui/Wordmark";
import { navItems, primaryCta } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);
  if (pathname === "/") {
    return (
      <header className="portrait-nav">
        <Link href="/" aria-label="Dodo Agency home">dodo</Link>
        <nav aria-label="Primary">
          <a href="#work">Work</a>
          <Link href="/demos">Demos</Link>
          <Link href="/videos">Videos</Link>
          <Link href="/about">About</Link>
          <Link href={primaryCta.href}>Contact ↗</Link>
        </nav>
      </header>
    );
  }
  /** Only real routes get an active state; `/#section` links are in-page jumps. */
  const isActive = (href: string) => !href.includes("#") && (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="studio-nav sticky top-0 z-50">
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <Link href="/" onClick={close} aria-label={`${siteConfig.name} home`}>
          <Wordmark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`relative py-1 text-sm font-medium transition-colors hover:text-accent ${isActive(item.href) ? "text-fg after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-accent" : "text-fg/80"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <ButtonLink href={primaryCta.href} className="hidden !min-h-10 !px-5 !text-[0.85rem] sm:inline-flex">
            {primaryCta.label}
          </ButtonLink>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-white text-fg lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="border-t border-line bg-white lg:hidden">
        <div className="container-x flex flex-col py-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              aria-current={isActive(item.href) ? "page" : undefined}
              className="flex items-center justify-between border-b border-line py-4 text-lg font-semibold text-fg"
            >
              {item.label}
              <Icon name="arrow" className="h-4 w-4 text-muted" />
            </Link>
          ))}
          <ButtonLink href={primaryCta.href} onClick={close} className="my-5">
            {primaryCta.label}
          </ButtonLink>
        </div>
      </nav>
    </header>
  );
}
