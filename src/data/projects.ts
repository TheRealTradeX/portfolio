import type { Project } from "@/types/content";

export const core = {
  slug: "core",
  name: "CORE",
  summary: "When two backtests give me different answers, I want to know why. I’m building CORE for VELOCITY, a private proprietary quantitative trading firm. It lets me trace each run back to the data and assumptions I used.",
  state: "Replay is in development and uses synthetic inputs. Live orders are unavailable.",
};

export const velocity = {
  slug: "velocity",
  name: "Velocity Funds",
  summary: "I founded Velocity Funds as a retail-facing proprietary trading firm offering futures evaluations. As its only engineer, I connected checkout to account setup, live market data, risk checks and payout reviews.",
  transition: "After winding down evaluations, I shifted the firm’s focus to private quantitative research as VELOCITY.",
  state: "Launched May 4, 2026. Operated through July 2026. Public access ended in August 2026.",
};

export const supportingProjects: Project[] = [
  {
    slug: "rivyx",
    name: "RIVYX",
    summary: "I’m building a trader portal and operations console designed to give each firm its own database, rules and branding.",
    state: "Demo on fictional data",
  },
  {
    slug: "resolveos",
    name: "ResolveOS",
    summary: "My work in commercial finance led me to build a CRM for tracking overdue accounts, payments and follow-ups.",
    state: "Production CRM · New workflows on staging",
  },
  {
    slug: "plate",
    name: "PLATE",
    summary: "I’m building an iOS meal planner that works out what a week of dinners costs and what you still need to buy.",
    state: "Unreleased",
  },
];

export const launchSite = {
  slug: "velocityfunds-site",
  name: "Velocity Funds launch site",
  summary: "I built the original site for the 2026 futures evaluations and connected its inquiry form to the platform’s CRM.",
  state: "Historical marketing site",
};

export const projects: Project[] = [core, velocity, ...supportingProjects, launchSite];
