import {
  CaseStudy,
  Flow,
  Intro,
  Note,
  Section,
  Shot,
  ShotWithPhone,
  StateTable,
} from "@/components/product";
import type { VisualAsset } from "@/types/content";
import { pageMetadata } from "@/lib/metadata";

const description =
  "A recovery CRM for teams that manage delinquent commercial accounts, covering the work queue, offers, settlements, payments, and client reporting.";

export const metadata = pageMetadata({
  title: "ResolveOS",
  description,
  path: "/work/resolveos",
});

const desktop = (name: string, alt: string, height = 1920): VisualAsset => ({
  src: `/work/resolveos/${name}.webp`,
  alt,
  width: 2880,
  height,
});

const phone = (name: string, alt: string): VisualAsset => ({
  src: `/work/resolveos/${name}.webp`,
  alt,
  width: 1179,
  height: 2556,
});

const images = {
  commandCenter: desktop(
    "command-center",
    "ResolveOS Command Center with a Needs You panel of approvals, settlement work, client responses, and unmatched deposits, beside the day's collections and queues for approvals, allocation, and payment exceptions, using fictional data",
  ),
  home: desktop(
    "home",
    "ResolveOS Home with the daily briefing, collected against expected cash, the offer flow, portfolio health, and the monthly goal, using fictional data",
  ),
  homePhone: phone(
    "phone-home",
    "ResolveOS Home on a phone, with the daily briefing and a button to start the work queue",
  ),
  workspace: desktop(
    "account-workspace",
    "ResolveOS Account Workspace for a fictional business, with last-worked status, account age, priority, logged payments, account details, and servicing terms",
  ),
  offers: desktop(
    "offer-desk",
    "ResolveOS Offer Desk board with columns for draft, admin review, approved, with client, and countered offers, above summary figures for open offers and client acceptance",
  ),
  portal: phone(
    "phone-portal",
    "The ResolveOS Client Portal on a phone, showing recovered amounts for a fictional client",
  ),
  reports: desktop(
    "reports",
    "ResolveOS Reports with a plain-English summary of the year, collection and liquidation figures, monthly collections compared with last year, and collections by client",
  ),
  ledger: desktop(
    "ledger",
    "ResolveOS ledger with a week of payment progress, a table of simulated processor payments, bank deposit matching, and client remittances",
  ),
  ask: desktop(
    "ask",
    "Ask ResolveOS answering which accounts are overdue for follow-up with a table of accounts, clients, and due dates, and a line showing the sources used",
    1426,
  ),
};

export default function ResolveOSCaseStudy() {
  return (
    <CaseStudy next={{ href: "/work/plate", name: "PLATE" }}>
      <Intro
        title="ResolveOS"
        lede="A recovery CRM for teams that manage delinquent commercial accounts. It covers the daily work queue, offers and approvals, settlements, payments, and client reporting."
        facts={[
          { label: "Role", value: "Founder and engineer" },
          { label: "Company", value: "Velocity Labs" },
          {
            label: "Built with",
            value: "Next.js, React, TanStack Query, PostgreSQL, Supabase",
          },
          {
            label: "State",
            value: "Legacy CRM in production. New workflows on staging and in demos.",
          },
        ]}
      />

      <Shot image={images.commandCenter} title="Command Center" priority>
        Staging demo of approvals, settlement, allocation, client responses, and payment
        exceptions on one screen. Every screen on this page is the staging
        build with fictional data.
      </Shot>

      <Section id="problem" title="The problem">
        <p>
          A recovery team works hundreds of accounts at once. Each account
          carries a balance, a payment arrangement, an open negotiation, and a
          client&apos;s rules about what can be offered. That work tends to
          live across spreadsheets, inboxes, and memory, which leaves no
          dependable record of who decided what, or why.
        </p>
        <p>
          The cost shows up as money, through a missed follow-up, a payment
          nobody matched, or an offer sent outside a client&apos;s rules.
        </p>
      </Section>

      <Section id="built" title="What I built">
        <p>
          ResolveOS gives each role its own view of the same records.
          On staging, collectors start from a prioritized queue. In the demo, managers work
          approvals and exceptions from the Command Center, and clients decide
          offers in their own portal. Every step leaves a record that reporting
          can read directly.
        </p>
      </Section>

      <ShotWithPhone image={images.home} phone={images.homePhone} title="Home">
        The day&apos;s briefing, expected cash, portfolio health, and the work
        queue. The same screen reflows to one column on a phone.
      </ShotWithPhone>

      <Shot image={images.workspace} title="Account Workspace">
        The full record for one account, with its terms, activity, and
        payments in one place.
      </Shot>

      <ShotWithPhone
        image={images.offers}
        phone={images.portal}
        title="Offer Desk and Client Portal"
      >
        A collector drafts an offer, a manager approves it against the
        client&apos;s rules, and the client accepts, counters, or declines in
        the portal.
      </ShotWithPhone>

      <Shot image={images.reports} title="Reports">
        A computed summary in plain English, monthly comparisons, and client
        breakdowns. Figures that rely on demo data are labeled in the
        interface.
      </Shot>

      <Shot image={images.ledger} title="Ledger and remittance">
        Daily payment progress, deposit matching, and client remittances. The
        processor and bank feed are simulated on staging.
      </Shot>

      <Section id="architecture" title="Architecture decisions">
        <Note title="Every write is a named command">
          <p>
            Row-level security grants read access only. Changes go through
            named database commands that check the member&apos;s capabilities,
            require the row version the member was looking at, and write an
            audit event in the same transaction. A stale screen cannot
            overwrite newer work, and no change exists without a record of who
            made it.
          </p>
        </Note>
        <Note title="Demo domains stay out of production">
          <p>
            Offers, settlement, the client portal, and simulated payments run
            on a separate demo schema behind a domain interface. The adapter
            exists only in staging builds, and a bundle scan in CI confirms it
            never reaches production. That let me build and test the whole
            workflow end to end before committing the CRM to it.
          </p>
        </Note>
        <Note title="Database changes are releases">
          <p>
            Schema changes ship through release tooling that pins each release
            to a commit, rehearses it first, and can reverse it.
          </p>
        </Note>
      </Section>

      <Flow
        title="The write path"
        steps={[
          {
            name: "Browser",
            detail: "Sends a named command with the expected row version and a command ID.",
          },
          {
            name: "Public wrapper",
            detail: "Runs as the member, so the database knows who is asking.",
          },
          {
            name: "Private command",
            detail: "Checks capabilities and the version, then applies the change.",
          },
          {
            name: "Tables and event log",
            detail: "The change and its audit event commit together.",
          },
        ]}
      >
        Direct table writes are not available to members at any point in this
        path.
      </Flow>

      <Section id="ai" title="Applied AI">
        <p>
          AI capabilities are in development. ResolveOS already answers common
          operational questions and prepares Account briefs from authorized
          records, with sources shown, using deterministic logic. Model-written
          explanations come next, grounded in those same facts, with people
          approving anything consequential.
        </p>
        <p>
          The order of operations is the important part. The answer is computed
          first, reading as the member who asked, so it can never show more
          than that member may see. A model runs only when one is configured,
          and it can only explain facts it was given. It has no tools, requests
          run with storage off, and every citation and number in its response
          is validated. That layer is built and gated, and it has not yet run
          against a live model.
        </p>
      </Section>

      <Shot image={images.ask} title="Ask ResolveOS">
        An answer from authorized records, with the sources listed underneath.
        This answer comes from deterministic logic, with no model involved.
      </Shot>

      <Section id="challenges" title="Challenges">
        <Note title="Messy source data">
          <p>
            Accounts arrive as spreadsheets with inconsistent headers, dates,
            and money formats. The importer maps 32 header variations onto 13
            fields and normalizes values before anything reaches the database.
          </p>
        </Note>
        <Note title="Three audiences on one record">
          <p>
            An offer moves between a collector, a manager, and a client, and
            any of them can act while another is looking at an older screen.
            Open queues refresh every few seconds while visible, stop in hidden
            tabs, and back off after a failure. A refresh never replaces an
            unsaved draft. The member is told the offer changed, and the
            expected version on the command stops a stale submission.
          </p>
        </Note>
      </Section>

      <Section id="state" title="Current state">
        <StateTable
          rows={[
            {
              label: "In production",
              detail:
                "Accounts, the Account Workspace, notes, worklists, opportunities, payment logging, the dashboard, and CSV import.",
            },
            {
              label: "Works on staging",
              detail:
                "Home, the Work Queue, portfolio scopes, member capabilities, the Reports overview, and global search.",
            },
            {
              label: "Staging demo",
              detail:
                "Command Center, Offer Desk, approvals, client rules, Client Portal, settlement, the simulated ledger, and report analytics.",
            },
            {
              label: "AI in development",
              detail:
                "Ask ResolveOS and Account briefs run on staging with deterministic logic. Model-written explanations are gated and have not run live.",
            },
            {
              label: "Roadmap",
              detail:
                "Live grounded explanations, an Account Copilot, narrated briefings, explained prioritization, draft communications, human-approved actions, a debtor portal, document handling, and a real payment processor.",
            },
          ]}
        />
        <p>
          These features will reach production in stages. The work that comes
          first is a proven backup and restore, one reconciled release line,
          and authoritative data domains to replace each demo surface.
        </p>
        <p>
          The CRM schema has 15 tables, 26 write commands, and 20 reads, and
          681 unit tests run in CI.
        </p>
      </Section>
    </CaseStudy>
  );
}
