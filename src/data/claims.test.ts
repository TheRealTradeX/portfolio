import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import config from "../../next.config";
import { core, projects, velocity } from "./projects";

/**
 * Publication rules enforced against the source of every page. These encode
 * Product Owner decisions, so a failure here means the copy has to change.
 */
const root = join(process.cwd(), "src");

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    // These frozen resume sources are routed to the supplied PDF below.
    if (path === join(root, "app", "resume", "page.tsx") ||
        path === join(root, "data", "experience.ts") ||
        path === join(root, "data", "skills.ts")) return [];
    return /\.(ts|tsx)$/.test(name) && !/\.test\./.test(name) ? [path] : [];
  });
}

const files = sourceFiles(root).map((path) => ({
  path,
  text: readFileSync(path, "utf8"),
}));

const page = (route: string) =>
  readFileSync(join(root, "app", route, "page.tsx"), "utf8");

function matches(pattern: RegExp) {
  return files.filter((file) => pattern.test(file.text)).map((file) => file.path);
}

describe("site-wide publication rules", () => {
  it("preserves the headline and distinguishes current work from career plans", () => {
    expect(page("").replace(/<\/?span>/g, "")).toContain(
      "Software engineering for financial systems and quantitative research",
    );
    const background = readFileSync(join(root, "components", "ProfessionalBackground.tsx"), "utf8");
    expect(background).toContain("long-term goal of specializing in quantitative development");
    expect(background).toContain("Co-founder & Operations Lead");
    expect(background).toContain("Lead Acquisition Manager & Salesforce Administrator");
  });

  it("never describes coding tools", () => {
    expect(
      matches(/coding agents?|AI-assisted (development|engineering)|AI-powered development/i),
    ).toEqual([]);
    // Case-sensitive: "Account Copilot" is a ResolveOS feature, not a coding tool.
    expect(matches(/Claude|Codex|GitHub Copilot|ChatGPT/)).toEqual([]);
  });

  it("carries no product claims the evidence contradicts", () => {
    expect(
      matches(/AI-native|private beta|running privately|run privately|Forward Deployed/i),
    ).toEqual([]);
  });

  it("carries no degree claim the resume does not support", () => {
    expect(matches(/Berkeley|B\.B\.A/)).toEqual([]);
  });

  it("publishes no text from test fixtures", () => {
    expect(matches(/fixture-model|verify before acting|Fixture Organization/i)).toEqual([]);
  });

  it("names no retailer or trading vendor from the product repositories", () => {
    expect(matches(/\bAldi\b|\bKroger\b|Walmart|Rithmic|R\|Trader/)).toEqual([]);
  });

  it("uses no em dashes in published copy", () => {
    expect(matches(/—/)).toEqual([]);
  });
});

describe("ResolveOS", () => {
  const study = page("work/resolveos");

  it("is never tied to an employer or to job-based framing", () => {
    expect(study).not.toMatch(
      /Advanced Recovery|\bARG\b|embedded|used daily|every working day|first customer|parity|cutover/i,
    );
  });

  it("keeps employer history independent of ResolveOS", () => {
    expect(readFileSync(join(root, "components", "ProfessionalBackground.tsx"), "utf8")).not.toMatch(/ResolveOS/);
  });

  it("states no release date, estimate, or countdown", () => {
    expect(study).not.toMatch(/\bQ[1-4]\b|coming soon|launch(es|ing)? in|release date/i);
    const state = projects.find((p) => p.slug === "resolveos")?.state ?? "";
    expect(state).not.toMatch(/20\d\d/);
  });

  it("keeps the AI positioning and says it is in development", () => {
    expect(study).toMatch(/AI capabilities are in development/);
    expect(study).toMatch(/has not yet run\s+against a live model/);
  });

  it("separates production, staging, demo, and roadmap", () => {
    for (const label of ["In production", "Works on staging", "Staging demo", "Roadmap"]) {
      expect(study).toContain(label);
    }
  });
});

describe("product status", () => {
  it("redirects the archived HTML resume to the approved public PDF", async () => {
    expect(await config.redirects?.()).toContainEqual({
      source: "/resume", destination: "/resume.pdf", permanent: false,
    });
  });

  it("states the limits of research and synthetic execution", () => {
    const study = page("work/core");
    expect(core.state).toContain("Live orders are unavailable.");
    expect(study).toContain("Replay on genuine tick data is disabled.");
    expect(study).toContain("retained synthetic inputs");
    expect(study).toContain("no live order path");
    expect(study).toContain("statistical validation remain pending");
    expect(matches(/Quantitative Developer|proven alpha|profitable strategy/i)).toEqual([]);
  });

  it("keeps the public CORE study independent of the private application", () => {
    const study = page("work/core");
    const entry = readFileSync(join(root, "components", "ProjectEntry.tsx"), "utf8");
    expect(study).toContain("<CoreWorkstation />");
    expect(entry).toContain("isolated demo workspace");
    expect(study + entry).not.toMatch(/localhost|127\.0\.0\.1|NEXT_PUBLIC_CORE|\bM?NQ\b|<iframe/i);
  });

  it("RIVYX says it has no customers and names no vendor", () => {
    const study = page("work/rivyx");
    expect(study).toMatch(/no customers/);
    expect(study).not.toMatch(/Sentinel|fake provider/i);
    expect(study).toContain("simulated provider");
  });

  it("PLATE says it has not been released", () => {
    expect(page("work/plate")).toMatch(/has not been released/);
  });

  it("distinguishes the former retail platform from VELOCITY’s research", () => {
    expect(velocity.summary).toContain("retail-facing proprietary trading firm offering futures evaluations");
    expect(velocity.transition).toContain("as VELOCITY");
    expect(core.summary).toContain("VELOCITY, a private proprietary quantitative trading firm");
    expect(page("about")).toContain("VELOCITY’s proprietary quantitative research infrastructure");
    expect(page("work/velocityfunds-site")).toContain("Archived design");
    expect(page("work/rivyx")).toContain("the Velocity Funds platform");
  });

  it("Velocity Funds keeps launch, operation, and end of access as separate events", () => {
    const study = page("work/velocity");
    expect(study).toContain("May 4, 2026");
    expect(study).toContain("July 2026");
    expect(study).toContain("August 2026");
    expect(study).toMatch(/86 registered\s+users during its operating period from May through July 2026/);
    expect(study).toContain("237 API route handlers");
    expect(study).toMatch(/83\s+tables/);
  });
});
