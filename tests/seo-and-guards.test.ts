import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { metadata as thankYouMetadata } from "@/app/(site)/thank-you/page";
import { metadata as notFoundMetadata } from "@/app/not-found";

const root = path.resolve(__dirname, "..");
const srcFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? srcFiles(full) : /\.(tsx?)$/.test(entry.name) ? [full] : [];
  });

describe("sitemap and indexing", () => {
  const urls = sitemap().map((entry) => new URL(entry.url).pathname);

  it("lists the public routes", () => {
    for (const route of ["/", "/work", "/contact", "/privacy", "/terms"]) expect(urls).toContain(route);
  });

  it("keeps /thank-you and the API out of the sitemap", () => {
    expect(urls.some((url) => url.startsWith("/thank-you") || url.startsWith("/api"))).toBe(false);
  });

  it("marks /thank-you and the 404 page noindex", () => {
    expect(thankYouMetadata.robots).toMatchObject({ index: false });
    expect(notFoundMetadata.robots).toMatchObject({ index: false });
  });
});

describe("copy guard (no unverifiable claims in source)", () => {
  const text = srcFiles(path.join(root, "src"))
    .map((file) => readFileSync(file, "utf8"))
    .join("\n")
    .toLowerCase();

  const banned = [
    "24 hours",
    "within 24",
    "100% client",
    "testimonial",
    "real impact",
    "small team",
    "3+ projects",
    "trusted by",
    "award-winning",
    "we may send a confirmation",
    "no third-party sharing",
  ];

  it.each(banned)("does not contain %j", (phrase) => {
    expect(text).not.toContain(phrase);
  });
});
