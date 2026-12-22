import type { Project } from "@/types/content";

export const core = {
  slug: "core",
  name: "CORE",
  summary: "I’m building CORE, the research infrastructure for VELOCITY, a private proprietary quantitative trading firm. It preserves the data, assumptions and configuration behind each backtest so experiments can be reproduced and reviewed.",
  state: "In development. Replay uses synthetic inputs. Live orders are unavailable.",
};

export const velocity = {
  slug: "velocity",
  name: "Velocity Funds",
  summary: "Velocity Funds began as a retail-facing proprietary trading firm offering futures evaluations. I built and operated its production platform, connecting payments, account provisioning, real-time market data and payout review.",
  transition: "The firm later pivoted to quantitative research and proprietary trading as VELOCITY.",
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
  summary: "The original 2026 website and lead capture system for Velocity Funds’ retail futures evaluations.",
  state: "Historical marketing site",
};

export const projects: Project[] = [core, velocity, ...supportingProjects, launchSite];
