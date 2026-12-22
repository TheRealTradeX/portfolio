import {
  CaseStudy,
  Flow,
  Intro,
  Note,
  Section,
  Shot,
  ShotPair,
} from "@/components/product";
import { VelocityWebsite } from "@/components/ProjectEntry";
import type { VisualAsset } from "@/types/content";
import { pageMetadata } from "@/lib/metadata";

const description =
  "How I built and operated Velocity Funds’ retail futures evaluation platform before the firm pivoted to private quantitative research and trading as VELOCITY.";

export const metadata = pageMetadata({
  title: "Velocity Funds",
  description,
  path: "/work/velocity",
});

const shot = (name: string, height: number, alt: string): VisualAsset => ({
  src: `/work/velocity/${name}.webp`,
  alt,
  width: 1600,
  height,
});

const images = {
  commandCenter: shot(
    "command-center",
    775,
    "Velocity admin Command Center showing revenue, trader accounts, pending payouts, risk flags, platform health, a daily operations brief, and recent accounts, populated with synthetic data",
  ),
  dashboard: shot(
    "trader-dashboard",
    797,
    "Velocity trader dashboard with total balance, net profit and loss, a portfolio performance chart, active account summary, live trades, and recent risk activity",
  ),
  account: shot(
    "account-detail",
    795,
    "Velocity trader account detail showing trading objectives with drawdown and profit target progress, balance against the floor, a performance score, and a monthly calendar",
  ),
  retention: shot(
    "retention-intelligence",
    790,
    "Velocity Retention Intelligence screen with trader health scores, behavioral signals, at-risk rankings, and a signal breakdown, populated with synthetic data",
  ),
  intelligence: shot(
    "velocity-intelligence",
    792,
    "Velocity Intelligence analysis view with pattern analysis of the author's own trading, market outlook panels, and live insight cards",
  ),
  pulse: shot(
    "vi-pulse",
    787,
    "VI Pulse performance scoring screen with a pulse score, sub-scores for psychology, plan adherence, risk management, execution, and consistency, and AI commentary",
  ),
};

export default function VelocityCaseStudy() {
  return (
    <CaseStudy next={{ href: "/work/rivyx", name: "RIVYX" }}>
      <Intro
        title="Velocity Funds"
        lede="Velocity Funds began as a retail-facing proprietary trading firm offering futures evaluations. I designed, built and operated the production platform that connected signup, payments, trader accounts, live market data, risk controls and payouts."
        facts={[
          { label: "Role", value: "Founder, system architect, and sole engineer" },
          {
            label: "Built with",
            value: "Next.js, TypeScript, PostgreSQL, Supabase, Redis, BullMQ",
          },
          { label: "Registered users", value: "86 during the operating period" },
          {
            label: "State",
            value:
              "Launched May 4, 2026. Operated through July 2026. Public access ended in August 2026.",
          },
        ]}
      />

      <Shot image={images.commandCenter} title="Admin Command Center" priority>
        One operating view of revenue, accounts, risk, payouts, and the
        day&apos;s priorities. Synthetic data.
      </Shot>

      <Section id="problem" title="The problem">
        <p>
          A successful checkout had to create the right trading account.
          A balance update had to reach the trader and the risk service.
          A payout review depended on both systems agreeing on account state.
        </p>
        <p>
          On disconnected vendor portals and spreadsheets, every gap becomes
          operational risk, such as a paid customer without an account, a
          breached account still trading, or a payout reviewed against stale
          numbers.
        </p>
      </Section>

      <Section id="built" title="What I built">
        <p>
          I designed, built, deployed, and operated the platform as its only
          engineer, from the product definition and data model through the
          payment and trading integrations, risk logic, internal tooling, and
          incident response.
        </p>
        <p>
          Traders got a dashboard built around the evaluation, with live
          balance, the objectives governing the account, and clear signals
          when a rule was at risk. Operators worked from an internal console
          over the same data, with account operations, payment status, payout
          review, risk administration, and the audit trail behind privileged
          actions.
        </p>
      </Section>

      <ShotPair
        items={[
          {
            image: images.dashboard,
            title: "Trader dashboard",
            caption:
              "Balance, performance, live trades, and rule activity. Anonymized data.",
          },
          {
            image: images.account,
            title: "Account detail",
            caption:
              "Objectives, drawdown floors, and qualification progress. Anonymized data.",
          },
        ]}
      />

      <Shot image={images.retention} title="Retention Intelligence">
        Behavioral telemetry turned into a ranked worklist for operators.
        Synthetic data.
      </Shot>

      <Section id="architecture" title="Architecture decisions">
        <Note title="Webhooks as an idempotent ledger">
          <p>
            Every webhook lands in an events table keyed by a content hash of
            the raw body, so a duplicate delivery becomes a no-op. Processing
            runs off the request path, with an inline fallback and replay
            sweeps. I used reconciliation sweeps to find missed events.
          </p>
        </Note>
        <Note title="Pure decision kernels">
          <p>
            Payout eligibility, entitlements, affiliate attribution, and
            lifecycle state are deterministic functions, kept apart from the
            routes that gather their data. The most consequential logic became
            the most tested and the easiest to reason about.
          </p>
        </Note>
        <Note title="Money frozen at write time">
          <p>
            Payouts store amounts in integer cents at creation, and affiliate
            commission rates are snapshotted at conversion. Changing a
            configuration later cannot rewrite what was decided.
          </p>
        </Note>
        <Note title="One lifecycle definition">
          <p>
            Account state was first computed inline at five render sites, and
            they drifted. It became a nine-variant discriminated union with a
            single derivation function, shared by dashboards, jobs, and
            operator screens.
          </p>
        </Note>
        <Note title="PostgreSQL as the system spine">
          <p>
            The schema lives in timestamped migrations, with row-level security
            on user-facing tables, transactions around state transitions, and
            realtime publications for live dashboards. Services stay stateless,
            and Postgres holds the truth.
          </p>
        </Note>
      </Section>

      <Flow
        title="The payment event path"
        steps={[
          { name: "Provider event", detail: "A payment or platform webhook arrives." },
          { name: "Durable receipt", detail: "Keyed by content hash, so redelivery is a no-op." },
          { name: "Queued processing", detail: "Off the request path, with an inline fallback." },
          { name: "State transition", detail: "Account and entitlement updates in one transaction." },
          { name: "Reconciliation", detail: "Replay and health sweeps catch anything missed." },
        ]}
      />

      <Section id="ai" title="Applied AI">
        <p>
          Velocity Intelligence put LLM analysis of real trading activity
          inside the product. VI Pulse scored performance, Sentinel watched
          risk rules, and Debrief reviewed sessions, running on OpenAI with 13
          versioned prompt files, a model router, per-user usage caps, and
          streaming responses.
        </p>
      </Section>

      <ShotPair
        items={[
          {
            image: images.intelligence,
            title: "Velocity Intelligence",
            caption:
              "AI trade analysis over real account data, here reviewing my own trading.",
          },
          {
            image: images.pulse,
            title: "VI Pulse",
            caption:
              "Versioned-prompt scoring across psychology, adherence, risk, and consistency.",
          },
        ]}
      />

      <Section id="failed" title="What failed in production">
        <Note title="Launch day broke realtime">
          <p>
            The launch-day schema cutover dropped the logical-replication
            publication that live dashboards depended on, so balances froze
            while money and trading kept moving. The exact migration path had
            never been rehearsed against the launch baseline. I diagnosed it
            from replication state, restored it the same day by migration, and
            added schema-drift logging and a launch checklist runbook.
          </p>
        </Note>
        <Note title="The promo-code race">
          <p>
            A read-then-write usage counter let a promotion code be redeemed
            twice under concurrency. The fix was a set of atomic reserve,
            commit, and release SQL functions, and the same compare-and-set
            pattern now guards recurring-billing retries.
          </p>
        </Note>
      </Section>

      <Section id="detail" title="Technical detail">
        <Note title="Shape and scale">
          <p>
            The platform is a four-workspace Turborepo monorepo with a web
            application, a worker service, a realtime service consuming the
            vendor&apos;s market-data stream, and a shared package. The web
            application exposes 237 API route handlers, and the schema spans
            83 tables under 69 active migrations with 120 row-level-security
            policies. The main branch holds 878 commits, merges included.
          </p>
        </Note>
        <Note title="Security">
          <p>
            Card data never touches the server, because checkout uses
            client-side tokenization. Tax IDs are encrypted at rest with
            AES-256-GCM under versioned keys. Internal service calls verify an
            HMAC token with constant-time comparison, 21 rate limiters cover
            sensitive endpoints, and an append-only audit log records
            privileged actions.
          </p>
        </Note>
        <Note title="Background work">
          <p>
            Eight typed BullMQ queues with Zod payload schemas carry webhook
            processing, notifications, account syncs, and resumable email
            campaigns. Ten Vercel cron jobs and worker-scheduled jobs handle
            rollups, replay sweeps, and health checks.
          </p>
        </Note>
        <Note title="Testing and known gaps">
          <p>
            74 test files exercise the pure decision functions. The web
            application deployed on Vercel, and the worker and realtime
            services on Railway. The gaps were no CI pipeline, no coverage
            measurement, and lightly tested UI surfaces.
          </p>
        </Note>
      </Section>

      <Section id="state" title="Operating history and transition">
        <p>
          Velocity Funds launched on May 4, 2026. Through July 2026, the
          platform supported 86 registered users, real purchases, evaluations
          on live market data, payout reviews and customer support.
        </p>
        <p>
          I wound down the retail evaluation business in July 2026, disabling
          new purchases through the platform’s existing account lifecycle
          controls. Public access ended in August 2026.
        </p>
        <p>
          The firm subsequently pivoted to VELOCITY, a private proprietary
          quantitative trading firm. My engineering focus shifted from operating
          a customer-facing trading platform to developing CORE, the infrastructure
          for historical market data, reproducible research, backtesting and simulation.
        </p>
        <p>
          Looking back, I would add CI with the tests as a merge gate, extend
          coverage beyond the decision kernels, and build a synthetic-data
          staging environment that rehearses exact production migrations,
          which is what the launch-day incident called for. RIVYX and ResolveOS
          both start from that list.
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <a className="link" href="/work/core">Read the CORE case study <span aria-hidden="true">→</span></a>
          <VelocityWebsite />
          <a className="link" href="/work/velocityfunds-site">See the original launch site and CRM integration <span aria-hidden="true">→</span></a>
        </div>
      </Section>
    </CaseStudy>
  );
}
