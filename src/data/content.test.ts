import { describe, expect, it } from "vitest";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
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
  });

  it("publishes the approved public resume byte for byte", () => {
    const pdf = readFileSync("public/resume.pdf");
    expect(pdf.toString("ascii", 0, 5)).toBe("%PDF-");
    expect(createHash("sha256").update(pdf).digest("hex")).toBe(
      "2e387d454d371d50c8389c678242f4949926a51d262189d1cc415c6d9cc21a45",
    );
  });

  it("only ships the reviewed CORE empty-state captures", () => {
    const allowed = {
      "market-import.webp": "19a36fdf1b1dd4befee649e94118b2362d978dd79449529f17b7a8803fc516dd",
      "research-board.webp": "fc835f5f0d94d7c791c3f7bc183cff5c486c1b100e285ed513ca9657048c337f",
      "study-setup.webp": "870cfc88a35afa878833fdf7e797ec68f0e22b248064415515a0d3a4f83c668d",
    };
    const directory = join("public", "work", "core");
    expect(readdirSync(directory).sort()).toEqual(Object.keys(allowed));
    for (const [name, digest] of Object.entries(allowed)) {
      const bytes = readFileSync(join(directory, name));
      expect(createHash("sha256").update(bytes).digest("hex"), name).toBe(digest);
    }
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
