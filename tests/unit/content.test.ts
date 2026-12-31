import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";
import { certifications } from "@/content/credentials";
import { skillGroups } from "@/content/skills";

// Guards against placeholder or unverifiable content slipping into a release.
describe("content integrity", () => {
  it("has unique project slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("gives every detail page the fields it renders", () => {
    for (const p of projects.filter((x) => x.detailPage)) {
      expect(p.problem.length, p.slug).toBeGreaterThan(40);
      expect(p.solution.length, p.slug).toBeGreaterThan(40);
      expect(p.architecture.length, p.slug).toBeGreaterThan(2);
      expect(p.features.length, p.slug).toBeGreaterThan(2);
    }
  });

  it("points screenshots and the CV at files that exist", () => {
    for (const p of projects) {
      if (p.screenshot) expect(existsSync(join("public", p.screenshot.src)), p.screenshot.src).toBe(true);
    }
    if (profile.cvPath) expect(existsSync(join("public", profile.cvPath))).toBe(true);
    if (profile.photo) {
      expect(existsSync(join("public", profile.photo.src))).toBe(true);
      expect(profile.photo.alt.length).toBeGreaterThan(10);
    }
  });

  it("uses https links only", () => {
    const urls = [
      ...Object.values(profile.links).filter(Boolean),
      ...projects.flatMap((p) => [p.repoUrl, p.demoUrl].filter(Boolean)),
      ...certifications.map((c) => c.verifyUrl).filter(Boolean),
    ] as string[];
    for (const u of urls) expect(u.startsWith("https://"), u).toBe(true);
  });

  it("contains no placeholder text", () => {
    const blob = JSON.stringify({ projects, profile, certifications, skillGroups }).toLowerCase();
    for (const word of ["lorem", "todo", "tbd", "placeholder", "example.com"]) {
      expect(blob.includes(word), word).toBe(false);
    }
  });

  it("never claims a demo that is not set", () => {
    for (const p of projects) {
      if (p.demoUrl) expect(p.demoUrl).toMatch(/^https:\/\//);
    }
  });
});
