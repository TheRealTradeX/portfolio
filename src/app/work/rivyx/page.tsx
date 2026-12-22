import {
  CaseStudy,
  Intro,
  Note,
  Section,
  Shot,
  ShotPair,
  ShotWithPhone,
  StateTable,
} from "@/components/product";
import type { VisualAsset } from "@/types/content";
import { pageMetadata } from "@/lib/metadata";

const description =
  "White-label technology for proprietary trading firms: a branded trader portal and firm console, deployed as one isolated stack per firm.";

export const metadata = pageMetadata({
  title: "RIVYX",
  description,
  path: "/work/rivyx",
});

const desktop = (name: string, alt: string, height = 1920): VisualAsset => ({
  src: `/work/rivyx/${name}.webp`,
  alt,
  width: 2880,
  height,
});

const images = {
  risk: desktop(
    "account-risk",
    "RIVYX Account Risk console ranking live accounts as critical, elevated, watch, or healthy, with balance, equity, drawdown floor, cushion, and objectives, for a fabricated demo firm",
  ),
  dashboard: desktop(
    "trader-dashboard",
    "RIVYX trader dashboard with total balance, net profit and loss, win rate, profit factor, a portfolio performance chart, and active accounts",
  ),
  dashboardPhone: {
    src: "/work/rivyx/phone-dashboard.webp",
    alt: "RIVYX trader dashboard on a phone, with balance and profit cards above a bottom navigation bar",
    width: 1179,
    height: 2556,
  },
  account: desktop(
    "account-detail",
    "RIVYX funded account detail with trading objectives, a breached trailing drawdown, balance and equity against the floor, and a performance score",
  ),
  traderPayouts: desktop(
    "trader-payouts",
    "RIVYX trader payouts screen with a request form, payout cap, cooldown status, and a list of payout requirements computed from the trading ledger",
  ),
  adminPayouts: desktop(
    "admin-payouts",
    "RIVYX firm payouts console with pending requests, total paid out, denial rate, and a table of payout requests by trader and status",
  ),
  diagnostics: desktop(
    "diagnostics",
    "RIVYX Diagnostics with a firm snapshot and platform usage computed by the metering function, including a detail hash for each period",
    1040,
  ),
};

export default function RivyxCaseStudy() {
  return (
    <CaseStudy next={{ href: "/work/resolveos", name: "ResolveOS" }}>
      <Intro
        title="RIVYX"
        lede="White-label technology for proprietary trading firms. Each firm gets a branded trader portal and an operations console, deployed as its own isolated stack."
        facts={[
          { label: "Role", value: "Founder and engineer" },
          { label: "Company", value: "Velocity Labs" },
          {
            label: "Built with",
            value: "Next.js, TypeScript, PostgreSQL, Supabase, Turborepo",
          },
          { label: "State", value: "In development, with no customers yet" },
        ]}
      />

      <Shot image={images.risk} title="Account Risk" priority>
        Demo accounts ranked by distance to their drawdown floor, computed from
        the trading ledger and the program rules. Every screen on this page is
        the real application running locally for Northwind Futures, a
        fabricated demo firm.
      </Shot>

      <Section id="problem" title="The problem">
        <p>
          A proprietary trading firm sells evaluations, tracks live accounts
          against drawdown rules, and pays out funded traders. Each of those
          steps touches money, and they all have to agree on what is true.
        </p>
        <p>
          Operating Velocity Funds showed me how much of that work is common to every
          firm, and how much risk sits in the gaps between vendors.
        </p>
      </Section>

      <Section id="built" title="What I built">
        <p>
          RIVYX takes the payment, risk, and payout systems I ran at Velocity Funds
          and rebuilds them as a product other firms can deploy. The trader
          portal covers accounts, objectives, and payouts. The firm console
          covers traders, orders, payouts, risk, and an append-only activity
          log. A versioned settings document controls each firm&apos;s brand,
          programs, rules, modules, and vendors.
        </p>
      </Section>

      <ShotWithPhone
        image={images.dashboard}
        phone={images.dashboardPhone}
        title="Trader dashboard"
      >
        Balance, performance, active accounts, and live trades. On a phone the
        navigation moves to a bottom bar.
      </ShotWithPhone>

      <Shot image={images.account} title="Account detail">
        Objectives, drawdown floors, and a performance score for one funded
        account. This account has breached its trailing drawdown, and the
        screen says so.
      </Shot>

      <ShotPair
        items={[
          {
            image: images.traderPayouts,
            title: "Trader payouts",
            caption:
              "Each requirement is computed from the ledger and explained to the trader.",
          },
          {
            image: images.adminPayouts,
            title: "Firm payouts",
            caption: "Review, approval, and manual-rail completion for operators.",
          },
        ]}
      />

      <Section id="architecture" title="Architecture decisions">
        <Note title="One stack per firm">
          <p>
            Each firm gets its own database, deployments, and secrets. No table
            has a tenant column, because there are no cross-tenant rows to
            filter. A query in one firm&apos;s stack cannot reach another
            firm&apos;s data, and a firm can be migrated or removed on its own.
            The cost is operational, since every release has to reach every
            stack.
          </p>
        </Note>
        <Note title="Trading interfaces stay outside the platform">
          <p>
            RIVYX never embeds or hosts a trading interface. A firm configures
            external platforms, and the trader opens one in a new tab. Data of
            record and risk read the trading engine directly, so they never
            depend on the platform a trader happens to be looking at.
          </p>
        </Note>
        <Note title="Nothing is done until it is read back">
          <p>
            A provisioning request returns as automated or manual, and the
            caller cannot treat either as complete. Only the platform reading
            the engine&apos;s own view confirms an account. That rule is
            carried over from operating Velocity Funds.
          </p>
        </Note>
        <Note title="Usage that can be recomputed">
          <p>
            Billable usage is derived from an append-only ledger of account
            status events. Each period returns a SHA-256 hash of its ordered
            detail, so the same ledger and period always produce the same
            number.
          </p>
        </Note>
        <Note title="Gates that are proven to fail">
          <p>
            CI runs the brand gate and the migration lint against fixtures that
            must fail, so a gate that stops catching anything breaks the build.
            It also rebuilds the database from zero and checks the generated
            types for drift.
          </p>
        </Note>
      </Section>

      <Shot image={images.diagnostics} title="Diagnostics">
        A firm snapshot and the usage computed by the metering function, with a
        detail hash for each period.
      </Shot>

      <Section id="challenges" title="Challenges">
        <Note title="Turning one firm's system into a product">
          <p>
            The first code came from the Velocity Funds platform, and each ported commit records
            where it came from. Firm-specific branding then had to come out of
            the code, and the brand gate now fails CI if it returns.
          </p>
        </Note>
        <Note title="Building against an engine I cannot run locally">
          <p>
            The trading engine sits behind an adapter with a fake provider and
            a shared contract suite, so the product can be built and tested
            without live access. The production connector is incomplete. Live acceptance is pending.
          </p>
        </Note>
      </Section>

      <Section id="state" title="Current state">
        <StateTable
          rows={[
            {
              label: "Built on demo data",
              detail:
                "Firm configuration, the trader portal, the firm console, read-only risk, and the trading adapter with its fake provider.",
            },
            {
              label: "Partly built",
              detail: "The connector to a live trading engine.",
            },
            {
              label: "Stubbed",
              detail: "Payments use a fake provider, and the payout rail is a stub.",
            },
            {
              label: "Planned",
              detail:
                "The background worker, live risk enforcement, a real payment processor, and AI modules for traders and operators.",
            },
          ]}
        />
        <p>
          RIVYX has no customers, and the first design-partner firm has not
          started.
        </p>
        <p>
          The monorepo has 11 workspaces, 19 tables under 29 row-level-security
          policies, and 433 tests across 55 files.
        </p>
      </Section>
    </CaseStudy>
  );
}
