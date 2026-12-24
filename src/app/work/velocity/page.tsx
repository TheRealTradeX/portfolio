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
  "I was the sole engineer at Velocity Funds. Here’s how I connected payments to trader accounts and fixed a launch-day outage in the live dashboards.";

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
    "Velocity Funds Command Center with account totals, revenue, payout reviews, risk flags and service health on synthetic data",
  ),
  dashboard: shot(
    "trader-dashboard",
    797,
    "Velocity Funds dashboard showing the trader’s balance, profit and loss, active accounts, trades and recent risk activity",
  ),
  account: shot(
    "account-detail",
    795,
    "Evaluation objectives, progress toward a profit target, balance above the drawdown floor and a monthly calendar",
  ),
  retention: shot(
    "retention-intelligence",
    790,
    "Retention Intelligence ranking synthetic accounts by risk and showing the signals behind each score",
  ),
  intelligence: shot(
    "velocity-intelligence",
    792,
    "Velocity Intelligence reviewing my own trades, with a pattern analysis and market outlook",
  ),
  pulse: shot(
    "vi-pulse",
    787,
    "VI Pulse scores for psychology, plan adherence, risk management, execution and consistency with AI commentary",
  ),
};

export default function VelocityCaseStudy() {
  return (
    <CaseStudy next={{ href: "/work/rivyx", name: "RIVYX" }}>
      <Intro
        title="Velocity Funds"
        lede="I founded Velocity Funds to offer futures evaluations to retail traders. As the sole engineer, I was responsible for everything from the first payment to the payout review, including what happened when a system failed in between."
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

      <Section id="problem" title="What had to agree">
        <p>
          A trader could pay for an evaluation and still have no account if the next step
          failed. Even after the account opened, the balance on the dashboard
          had to match the balance the risk service used.
        </p>
        <p>
          Those gaps are hard to spot across separate vendor portals and spreadsheets.
          Before reviewing a payout, I needed to know which account the payment
          opened, whether the trader had met the objectives and how current the
          balance was.
        </p>
      </Section>

      <Section id="built" title="Two views of one account">
        <p>
          I designed the data model, integrated the payment and trading systems and ran
          the services in production. I also handled production incidents.
        </p>
        <p>
          I gave traders a dashboard with their live balance, objectives and warnings when
          they were close to breaking a rule. I used the same records in the
          operations console to check payments, manage accounts and risk, review
          payouts and trace privileged actions.
        </p>
      </Section>

      <ShotPair
        items={[
          {
            image: images.dashboard,
            title: "Trader dashboard",
            caption:
              "Traders could check their balance, open trades, performance and rule activity together. Anonymized data.",
          },
          {
            image: images.account,
            title: "Account detail",
            caption:
              "The trader could see how much room remained above the drawdown floor and which objectives were still open. Anonymized data.",
          },
        ]}
      />

      <Shot image={images.retention} title="Retention Intelligence">
        The console ranked accounts for follow-up and showed the signals behind each
        ranking. Synthetic data.
      </Shot>

      <Section id="architecture" title="Decisions behind the platform">
        <Note title="Handling duplicate webhooks">
          <p>
            A provider could deliver the same webhook twice. I stored each event under a
            hash of its raw body so the second delivery did nothing. I normally
            queued the work, with an inline fallback. I also ran scheduled
            checks to find missing events and replay unfinished work.
          </p>
        </Note>
        <Note title="Testing payout decisions in isolation">
          <p>
            I kept payout eligibility, entitlements, affiliate attribution and account
            status in functions that took their inputs directly. The routes
            collected the data. That separation let me test the decisions that
            affected money without making an HTTP request.
          </p>
        </Note>
        <Note title="Keeping the original amount">
          <p>
            I stored each payout in integer cents when I created it and saved the commission
            rate when an affiliate conversion happened. A later rate change
            couldn’t alter what we owed on an earlier conversion.
          </p>
        </Note>
        <Note title="One definition of account status">
          <p>
            I originally calculated account status in five places. They drifted apart. I
            replaced them with one function that returned one of nine possible
            states, expressed as a TypeScript discriminated union. The
            dashboards, background jobs and operations screens all used that
            function.
          </p>
        </Note>
        <Note title="Where the services agreed">
          <p>
            PostgreSQL held the account records so the services could stay stateless. I used
            transactions for changes that had to happen together, row-level
            security for user-facing tables and replication publications for
            live dashboards. Timestamped migrations tracked the schema.
          </p>
        </Note>
      </Section>

      <Flow
        title="How a payment reached the account"
        steps={[
          { name: "Provider event", detail: "A provider sends a payment or platform webhook." },
          { name: "Event record", detail: "A hash of the body identifies repeat deliveries." },
          { name: "Queued processing", detail: "A worker handles the event, with an inline fallback." },
          { name: "Account update", detail: "The account and its permissions change together in one transaction." },
          { name: "Reconciliation", detail: "Scheduled checks find missed events and retry unfinished work." },
        ]}
      />

      <Section id="ai" title="Reviewing trading sessions">
        <p>
          I built Velocity Intelligence so traders could review their own activity inside
          the platform. VI Pulse scored performance, Sentinel monitored risk
          rules and Debrief reviewed sessions. I used OpenAI with 13 versioned
          prompt files, a model router, per-user usage limits and streamed
          responses.
        </p>
      </Section>

      <ShotPair
        items={[
          {
            image: images.intelligence,
            title: "Velocity Intelligence",
            caption:
              "This example reviews my own trading activity.",
          },
          {
            image: images.pulse,
            title: "VI Pulse",
            caption:
              "The score breaks down psychology, plan adherence, risk management, execution and consistency.",
          },
        ]}
      />

      <Section id="failed" title="What failed in production">
        <Note title="Balances froze on launch day">
          <p>
            Payments and trading continued, but the balances on screen stopped moving. I
            checked the replication state and found that the launch migration
            had dropped the PostgreSQL publication the dashboards relied on. I
            restored it with another migration that day.
          </p>
          <p>
            I hadn’t rehearsed that exact migration against the launch schema. I added
            logging to catch schema drift and wrote a launch checklist.
          </p>
        </Note>
        <Note title="Two requests, one promo code">
          <p>
            Two requests could read the same usage count before either updated it. That let
            a code through twice. I moved reservation, confirmation and release
            into atomic SQL functions. I used the same compare-and-set approach
            for recurring billing retries.
          </p>
        </Note>
      </Section>

      <Section id="detail" title="Inside the deployment">
        <Note title="Services and schema">
          <p>
            I split the Turborepo into four workspaces. The web app
            exposed 237 API route handlers. A worker handled background jobs, a realtime service
            consumed the vendor’s market data stream and a shared package held
            common code. The database had 83 tables, 69 active migrations and
            120 row-level security policies. The main branch recorded 878
            commits, including merges.
          </p>
        </Note>
        <Note title="Protecting sensitive records">
          <p>
            Checkout tokenized cards in the browser to keep card details off the server. I
            encrypted tax IDs at rest with AES-256-GCM and versioned keys.
            Internal services verified HMAC tokens with constant-time
            comparison. I used 21 rate limiters on sensitive endpoints and an
            append-only audit log for privileged actions.
          </p>
        </Note>
        <Note title="Background jobs">
          <p>
            I used eight typed BullMQ queues for webhooks, notifications, account syncs and
            resumable email campaigns. Zod checked the payloads. Ten Vercel cron
            jobs and jobs scheduled by the worker handled rollups, replay and
            health checks.
          </p>
        </Note>
        <Note title="Where my tests fell short">
          <p>
            I had 74 test files for the decision logic, but I had little UI coverage, no
            coverage measurement and no CI pipeline. I deployed the web app on
            Vercel and the worker and realtime services on Railway.
          </p>
        </Note>
      </Section>

      <Section id="state" title="Winding down evaluations">
        <p>
          I launched Velocity Funds on May 4, 2026. The platform served 86 registered
          users during its operating period from May through July 2026. It
          handled purchases, evaluations using live market data, payout reviews
          and customer support.
        </p>
        <p>
          I used the existing account controls to turn off new purchases when I wound down
          evaluations in July 2026. Public access ended in August 2026.
        </p>
        <p>
          I repositioned the firm as VELOCITY, a private proprietary quantitative trading
          firm. I’m now building CORE to support its research, from checking
          historical data to reproducing backtests and tracing simulated orders.
        </p>
        <p>
          Testing the payout rules wouldn’t have told me that a database migration could
          freeze the dashboards. If I were launching again, I’d rehearse the
          exact production migrations on staging with synthetic data, expand UI
          coverage and require tests to pass before merging. I took those
          lessons into RIVYX and ResolveOS.
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <a className="link" href="/work/core">Read the CORE case study <span aria-hidden="true">→</span></a>
          <VelocityWebsite />
          <a className="link" href="/work/velocityfunds-site">See how I built the original launch site <span aria-hidden="true">→</span></a>
        </div>
      </Section>
    </CaseStudy>
  );
}
