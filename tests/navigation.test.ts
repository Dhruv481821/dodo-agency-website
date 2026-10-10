import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { homeSectionIds, indexableRoutes, navItems, primaryCta } from "@/config/navigation";

const root = path.resolve(__dirname, "..");
const appDir = path.join(root, "src", "app");

const srcFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? srcFiles(full) : /\.(tsx?|css)$/.test(entry.name) ? [full] : [];
  });

/** Route -> page file (pages live in the `(site)` route group, which does not appear in URLs). */
function pageFileFor(route: string): string {
  const segment = route === "/" ? "" : route.replace(/^\//, "");
  return path.join(appDir, "(site)", segment, "page.tsx");
}

describe("navigation", () => {
  const sources = srcFiles(path.join(root, "src")).map((file) => ({ file, text: readFileSync(file, "utf8") }));
  const allText = sources.map((s) => s.text).join("\n");

  it("every nav and CTA link points at a real route or a rendered home section", () => {
    for (const item of [...navItems, primaryCta]) {
      if (item.href.startsWith("/#")) {
        const id = item.href.slice(2);
        expect(homeSectionIds as readonly string[], `${item.label} -> ${item.href}`).toContain(id);
        expect(allText, `no element renders id="${id}"`).toMatch(new RegExp(`id="${id}"`));
      } else {
        expect(existsSync(pageFileFor(item.href)), `${item.label} -> ${item.href}`).toBe(true);
      }
    }
  });

  it("every literal internal link in the source resolves to a route or home section", () => {
    const links = [...allText.matchAll(/href=["'](\/[^"'#?]*)(#[a-z-]+)?["']/g)].map((m) => ({ path: m[1], hash: m[2] }));
    expect(links.length).toBeGreaterThan(5);
    const routes = new Set(["/", "/work", "/contact", "/thank-you", "/privacy", "/terms"]);
    for (const link of links) {
      expect(routes.has(link.path), `unknown route ${link.path}`).toBe(true);
      expect(existsSync(pageFileFor(link.path)), `missing page for ${link.path}`).toBe(true);
      if (link.path === "/" && link.hash) {
        expect(homeSectionIds as readonly string[]).toContain(link.hash.slice(1));
      }
    }
  });

  it("every indexable route has a page file", () => {
    for (const route of indexableRoutes) {
      expect(existsSync(pageFileFor(route)), route).toBe(true);
    }
  });

  it("has no Services section, link or component", () => {
    expect(navItems.map((item) => item.label.toLowerCase())).not.toContain("services");
    expect(allText).not.toMatch(/\/#services|id="services"|href="#services"/);
    expect(existsSync(path.join(root, "src", "components", "Services.tsx"))).toBe(false);
  });
});
