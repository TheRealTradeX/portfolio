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
  "I’m designing RIVYX with an isolated stack per firm. Here’s how I weigh the deployment cost and test provisioning with a simulated provider.";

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
    "RIVYX demo accounts ranked by risk, with each account’s equity, drawdown floor and remaining cushion",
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
    "RIVYX demo account showing a trailing drawdown breach, objectives, balance and equity",
  ),
  traderPayouts: desktop(
    "trader-payouts",
    "Payout request form with the cap, waiting period and eligibility checks for a demo trader",
  ),
  adminPayouts: desktop(
    "admin-payouts",
    "Firm console listing demo payout requests by trader and status alongside totals and denial rate",
  ),
  diagnostics: desktop(
    "diagnostics",
    "RIVYX Diagnostics showing usage and the detail hash for each billing period",
    1040,
  ),
};

export default function RivyxCaseStudy() {
  return (
    <CaseStudy next={{ href: "/work/resolveos", name: "ResolveOS" }}>
      <Intro
        title="RIVYX"
        lede="At Velocity Funds, I had one firm’s rules to think about. With RIVYX, I’m rebuilding the trader portal and operations console so a firm can use its own programs, vendors and branding without sharing a database with another firm."
        facts={[
          { label: "Role", value: "Founder and engineer" },
          { label: "Company", value: "Velocity Labs" },
          {
            label: "Built with",
            value: "Next.js, TypeScript, PostgreSQL, Supabase, Turborepo",
          },
          { label: "State", value: "In development. No customers yet." },
        ]}
      />

      <Shot image={images.risk} title="Account Risk" priority>
        I rank accounts by how close they are to their drawdown floor, using the trading
        ledger and program rules. All the screens here come from the real app
        running locally for Northwind Futures, a fictional firm.
      </Shot>

      <Section id="problem" title="What carries over between firms">
        <p>
          A firm selling futures evaluations needs to know whether a trader paid, which
          account they received, how much risk they can take and whether they
          qualify for a payout.
        </p>
        <p>
          Running Velocity Funds showed me where those answers could get out of sync. I
          wanted to keep the checks I’d built there and give each firm room to
          set its own rules.
        </p>
      </Section>

      <Section id="built" title="What a firm can configure">
        <p>
          I moved the brand, programs, rules, modules and vendors into a versioned
          settings document. Traders can check their accounts, objectives and
          payout requirements in the portal. Operators can review traders,
          orders, payouts and risk in the console, with an append-only log of
          their actions.
        </p>
      </Section>

      <ShotWithPhone
        image={images.dashboard}
        phone={images.dashboardPhone}
        title="Trader dashboard"
      >
        The same account, performance and trade views fit on a phone, with navigation
        along the bottom.
      </ShotWithPhone>

      <Shot image={images.account} title="Account detail">
        This demo account fell below its trailing drawdown floor. The trader can see the
        breach alongside the objectives and performance score.
      </Shot>

      <ShotPair
        items={[
          {
            image: images.traderPayouts,
            title: "Trader payouts",
            caption:
              "The portal explains each requirement using the trader’s ledger.",
          },
          {
            image: images.adminPayouts,
            title: "Firm payouts",
            caption: "Operators can review a request, approve it and record a manual payout in the demo.",
          },
        ]}
      />

      <Section id="architecture" title="Engineering tradeoffs">
        <Note title="A separate deployment for every firm">
          <p>
            I designed RIVYX around a separate database, deployment and set of secrets for
            each firm. A query would only need to work with one firm’s records,
            reducing the risk of a missing filter exposing another firm’s data.
            That would also let me migrate one firm independently. The tradeoff
            is that each release would need to reach every deployment.
          </p>
        </Note>
        <Note title="Where account data comes from">
          <p>
            A trader opens the firm’s chosen trading platform in a separate tab. I designed
            RIVYX to read account and risk data directly from the engine through
            an adapter. That keeps the source of those numbers independent of
            the interface the trader opens.
          </p>
        </Note>
        <Note title="Confirming an account">
          <p>
            One lesson from Velocity Funds was to check what the engine actually recorded. A
            provisioning response tells me whether the request is automated or
            needs manual work. RIVYX waits to confirm the account until it can
            read it back from the engine.
          </p>
        </Note>
        <Note title="Recalculating usage">
          <p>
            I calculate billable usage from an append-only history of account status
            changes. For each period I return a SHA-256 hash of the ordered
            detail. I can recompute the total and check whether the underlying
            entries changed.
          </p>
        </Note>
        <Note title="Testing the checks themselves">
          <p>
            I give CI examples of branding and migration mistakes that it has to reject. If
            one slips through, the build fails. CI also rebuilds the database
            from scratch and checks whether the generated types still match.
          </p>
        </Note>
      </Section>

      <Shot image={images.diagnostics} title="Diagnostics">
        I can inspect a firm’s usage and compare the detail hash for each period.
      </Shot>

      <Section id="challenges" title="Reworking the original code">
        <Note title="Separating the brand from the code">
          <p>
            I started with the Velocity Funds platform and recorded the source of each
            commit I brought over. I pulled firm-specific branding out of the
            code and added a CI check to catch it if it came back.
          </p>
        </Note>
        <Note title="Testing without a live engine">
          <p>
            A simulated provider implements the same interface as the trading connector.
            Shared contract tests let me work through the account workflow
            locally. I still need to finish the production connector and verify
            it against a live engine.
          </p>
        </Note>
      </Section>

      <Section id="state" title="Where RIVYX stands">
        <StateTable
          rows={[
            {
              label: "Demo",
              detail:
                "Firm settings, the trader portal, the firm console and read-only risk monitoring work with fictional data. The trading adapter uses a simulated provider.",
            },
            {
              label: "In progress",
              detail: "I’m still building the live trading connector.",
            },
            {
              label: "Simulated only",
              detail: "Payments use a simulated provider. The payout integration is a stub.",
            },
            {
              label: "Planned",
              detail:
                "A background worker, live risk enforcement, payment processing and AI tools for traders and operators.",
            },
          ]}
        />
        <p>
          RIVYX has no customers. I haven’t started working with a design partner yet.
        </p>
        <p>
          The repository has 11 workspaces and 433 tests across 55 files. The database has
          19 tables and 29 row-level security policies.
        </p>
      </Section>
    </CaseStudy>
  );
}
