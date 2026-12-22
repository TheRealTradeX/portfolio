import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import sitemap from "@/app/sitemap";
import { projects } from "./projects";
import { siteConfig } from "./site";
import { navLinks } from "./navigation";

describe("portfolio", () => {
  it("keeps research and operating experience first and the launch site last", () => {
    expect(projects.map(({ slug }) => slug)).toEqual([
      "core", "velocity", "rivyx", "resolveos", "plate", "velocityfunds-site",
    ]);
    for (const project of projects) {
      expect(project.summary.length).toBeGreaterThan(40);
      expect(project.state.length).toBeGreaterThan(8);
    }
  });

  it("provides a real page and canonical sitemap entry for every internal route", () => {
    const entries = sitemap().map(({ url }) => url);
    const paths = ["", ...navLinks.map(({ href }) => href), ...projects.map(({ slug }) => "/work/" + slug)];
    for (const path of paths) {
      expect(existsSync(join("src/app", path, "page.tsx")), path).toBe(true);
      expect(entries).toContain(siteConfig.url + path);
    }
    expect(entries).toHaveLength(paths.length);
  });

  it("uses the professional title and real contact links", () => {
    expect(siteConfig.role).toBe("Software Engineer");
    expect(siteConfig.company).toBe("Velocity Labs");
    expect(siteConfig.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
    expect(siteConfig.links.github).toMatch(/^https:\/\/github\.com\//);
    expect(siteConfig.links.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\//);
    expect(siteConfig.url).toMatch(/^https:\/\//);
    expect(siteConfig.links.velocity).toBe("https://velocityfunds.io");
    expect(siteConfig.links.resume).toBe("/resume.pdf");
    expect(readFileSync("public/resume.pdf").toString("ascii", 0, 5)).toBe("%PDF-");
  });

  it("keeps the recorded captures available at the documented paths", () => {
    const manifest = readFileSync("docs/visual-assets-manifest.md", "utf8");
    const groups = manifest.split(/^## .*?\(`(public\/work\/[^\x60]+)`\)/m);
    expect(groups.length).toBeGreaterThan(1);
    for (let i = 1; i < groups.length; i += 2) {
      const names = [...groups[i + 1].matchAll(/^\| `([\w-]+\.webp)` \| (\d+)×(\d+)/gm)];
      expect(names.length).toBeGreaterThan(0);
      for (const [, name] of names) {
        expect(existsSync(join(groups[i], name)), name).toBe(true);
      }
    }
  });
});
