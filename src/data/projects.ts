import type { Project } from "@/types/content";

export const core = {
  slug: "core",
  name: "CORE",
  summary: "I’m building a research workstation for Velocity. It records where historical data came from, versions each experiment and preserves the inputs behind a backtest.",
  state: "In development. Replay uses synthetic inputs. Live orders are unavailable.",
};

export const velocity = {
  slug: "velocity",
  name: "Velocity Funds",
  summary: "I built and operated the platform for a futures evaluation business. I connected checkout, account provisioning, realtime market data and payout review across a web application and background services.",
  state: "Operated May to July 2026. Public access ended in August.",
};

export const supportingProjects: Project[] = [
  {
    slug: "rivyx",
    name: "RIVYX",
    summary: "White-label infrastructure for trading firms, with an isolated stack for each firm and a common interface for trading integrations.",
    state: "Demo on fictional data",
  },
  {
    slug: "resolveos",
    name: "ResolveOS",
    summary: "A recovery CRM for commercial finance. Database permissions govern access to accounts, payments and follow-up work.",
    state: "Production CRM with staging extensions",
  },
  {
    slug: "plate",
    name: "PLATE",
    summary: "An iOS meal planner that balances a household’s budget and pantry inventory with a deterministic planning engine.",
    state: "Unreleased",
  },
];

export const launchSite = {
  slug: "velocityfunds-site",
  name: "Velocity Funds launch site",
  summary: "The archived product story and lead capture system for the 2026 evaluation platform.",
  state: "Historical marketing site",
};

export const projects: Project[] = [core, velocity, ...supportingProjects, launchSite];
