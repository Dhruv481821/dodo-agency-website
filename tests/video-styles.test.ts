import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { videoStyles, styleImage } from "@/config/video-styles";
import { videoPacks } from "@/config/videos";

describe("animation catalog", () => {
  it("has 99 distinct styles in 15 categories, each with a local reference", () => {
    expect(videoStyles).toHaveLength(99);
    expect(new Set(videoStyles.map(style => style.id)).size).toBe(99);
    expect(new Set(videoStyles.map(style => style.category)).size).toBe(15);
    for (const { id } of videoStyles) {
      expect(existsSync(path.join(process.cwd(), "public", styleImage(id))), id).toBe(true);
    }
  });

  it("uses unique package IDs for inquiries", () => {
    expect(new Set(videoPacks.map(pack => pack.id)).size).toBe(videoPacks.length);
  });

  it("offers multi-video monthly packages and keeps cinematic pricing per shot", () => {
    const monthly = videoPacks.filter(pack => pack.monthly);
    expect(monthly.length).toBeGreaterThan(1);
    for (const pack of monthly) {
      expect(pack.videoCount).toBeGreaterThan(1);
      expect(pack.name).not.toMatch(/3D|cinematic/i);
    }
    expect(videoPacks.find(pack => pack.id === "cinematic")).toMatchObject({
      monthly: false, price: "₹35,000", videoCount: 1,
    });
  });
});
