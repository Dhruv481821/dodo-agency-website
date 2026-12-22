import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { projects } from "@/config/projects";

const publicDir = path.resolve(__dirname, "..", "public");

describe("selected work", () => {
  it("shows the verified personal and studio projects, in order", () => {
    expect(projects.map((project) => project.slug)).toEqual([
      "dresher",
      "apex-sundown",
      "bite-and-reel",
      "aether-wallpapers",
      "ultron",
      "personal-portfolio",
      "ssl-monitor",
      "leadhunter",
      "skillforge-ai",
      "internship-tracker",
    ]);
  });

  it("features the six carousel projects in presentation order", () => {
    expect(projects.filter(p => p.featured).map(p => p.slug)).toEqual([
      "dresher", "apex-sundown", "bite-and-reel", "aether-wallpapers", "ultron", "personal-portfolio",
    ]);
  });

  it("links only to the owner's GitHub repositories over https", () => {
    for (const project of projects) {
      // repoUrl is optional: it is omitted rather than guessed when a repository is not verified.
      if (project.repoUrl !== undefined) {
        expect(project.repoUrl).toMatch(/^https:\/\/github\.com\/Dhruv481821\/[A-Za-z0-9._-]+$/);
      }
    }
  });

  it("uses screenshot files that exist and carry an honest provenance note", () => {
    for (const project of projects) {
      expect(existsSync(path.join(publicDir, project.image.src)), project.image.src).toBe(true);
      expect(project.imageNote.toLowerCase()).toContain("screenshot");
      expect(project.image.alt.length).toBeGreaterThan(40);
    }
  });

  it("makes no unverifiable metric, award or client claims", () => {
    const text = JSON.stringify(projects).toLowerCase();
    for (const banned of ["award", "testimonial", "trusted by", "% ", "customers", "revenue", "clients served", "5-star"]) {
      expect(text, `contains "${banned}"`).not.toContain(banned);
    }
  });

  it("gives every project at least three concrete facts and a stack", () => {
    for (const project of projects) {
      expect(project.facts.length).toBeGreaterThanOrEqual(3);
      expect(project.stack.length).toBeGreaterThanOrEqual(3);
    }
  });
});
