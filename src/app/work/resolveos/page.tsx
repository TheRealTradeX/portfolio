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
  "I built ResolveOS to track commercial accounts and payments. I explain how I protect records from conflicting edits and test new workflows on staging.";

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
    "ResolveOS staging console with approval queues, unmatched deposits, client responses and daily collections on fictional data",
  ),
  home: desktop(
    "home",
    "ResolveOS staging home with expected and collected payments, open offers and monthly progress on fictional data",
  ),
  homePhone: phone(
    "phone-home",
    "ResolveOS Home on a phone, with the daily briefing and a button to start the work queue",
  ),
  workspace: desktop(
    "account-workspace",
    "Account history, priority, payments and servicing terms for a fictional business",
  ),
  offers: desktop(
    "offer-desk",
    "Offer Desk grouping offers by status from draft through client review and counteroffers",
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
    "Staging ledger showing simulated payments, deposit matching and client remittances",
  ),
  ask: desktop(
    "ask",
    "Ask ResolveOS listing overdue follow-ups by account, client and due date with the source records below",
    1426,
  ),
};

export default function ResolveOSCaseStudy() {
  return (
    <CaseStudy next={{ href: "/work/plate", name: "PLATE" }}>
      <Intro
        title="ResolveOS"
        lede="In commercial finance, I’ve managed portfolios and reconciled payments. Following up on an overdue account means knowing what was promised, what was paid and who approved the terms. I built ResolveOS to put that history in one place."
        facts={[
          { label: "Role", value: "Founder and engineer" },
          { label: "Company", value: "Velocity Labs" },
          {
            label: "Built with",
            value: "Next.js, React, TanStack Query, PostgreSQL, Supabase",
          },
          {
            label: "State",
            value: "The original CRM is in production. New workflows are on staging or in demos.",
          },
        ]}
      />

      <Shot image={images.commandCenter} title="Command Center" priority>
        Managers can see which approvals, settlements, client responses and unmatched
        payments need attention. All screenshots show the staging build with
        fictional data.
      </Shot>

      <Section id="problem" title="Reconstructing an agreement">
        <p>
          A spreadsheet might have the balance, an email might have the client’s terms and
          the collector might be the only person who knows when to follow up.
          With hundreds of accounts in progress, it’s easy to lose the thread.
        </p>
        <p>
          That can mean missing a payment, overlooking a follow-up or sending an offer the
          client never authorized. I wanted someone opening the account to be
          able to reconstruct the agreement.
        </p>
      </Section>

      <Section id="built" title="From the queue to the client">
        <p>
          I built different views around the same account record. On staging, collectors
          work through a prioritized queue. In the demo, managers review
          exceptions in the Command Center and clients respond to offers in
          their portal. Each decision becomes part of the history the reports
          use.
        </p>
      </Section>

      <ShotWithPhone image={images.home} phone={images.homePhone} title="Home">
        Collectors can check the day’s queue, expected payments and portfolio health.
        The phone view stacks the same information in one column.
      </ShotWithPhone>

      <Shot image={images.workspace} title="Account Workspace">
        Servicing terms, previous activity and logged payments for one account.
      </Shot>

      <ShotWithPhone
        image={images.offers}
        phone={images.portal}
        title="Offer Desk and Client Portal"
      >
        A collector drafts the offer. A manager checks it against client rules, then the
        client can accept, counter or decline.
      </ShotWithPhone>

      <Shot image={images.reports} title="Reports">
        The summary compares monthly collections and breaks them down by client. The
        interface flags figures that use demo data.
      </Shot>

      <Shot image={images.ledger} title="Ledger and remittance">
        Operators can match deposits to payments and track what’s owed to clients. The
        processor and bank feed are simulated on staging.
      </Shot>

      <Section id="architecture" title="Protecting the record">
        <Note title="Two people editing one offer">
          <p>
            Members can read the rows they’re authorized to see. Every change goes through a
            named database command that checks the person’s permissions and the
            version they saw on screen. If someone else has already changed the
            record, the update stops. Otherwise the change and its audit event
            commit together.
          </p>
        </Note>
        <Note title="Keeping demo data out of production">
          <p>
            I put offers, settlements, the client portal and simulated payments in a
            separate demo schema. Only staging builds include the adapter that
            connects those screens to the schema. CI scans the production bundle
            for it. That lets me test the whole sequence before connecting it to
            production records.
          </p>
        </Note>
        <Note title="Rehearsing database releases">
          <p>
            I tie each database release to a specific commit. The tooling lets me rehearse
            the change and reverse it if needed.
          </p>
        </Note>
      </Section>

      <Flow
        title="How an edit reaches the database"
        steps={[
          {
            name: "Browser",
            detail: "Sends the command ID and the version the person saw.",
          },
          {
            name: "Public wrapper",
            detail: "Runs under the member’s identity.",
          },
          {
            name: "Private command",
            detail: "Checks permissions and the version before making the change.",
          },
          {
            name: "Tables and event log",
            detail: "Saves the update and its audit event together.",
          },
        ]}
      >
        Members can’t write directly to the tables.
      </Flow>

      <Section id="ai" title="How ResolveOS answers questions">
        <p>
          Ask ResolveOS can tell a collector which accounts are overdue for follow-up. On
          staging, I compute that answer and the account briefs directly from
          records the person can read. I show the sources alongside the answer.
        </p>
        <p>
          AI capabilities are in development. I’ve built a separate layer to explain the
          results. The model gets only the facts it needs and has no tools.
          Requests have storage disabled. The code checks each number and
          citation, and people retain approval over consequential actions. This
          layer is gated and has not yet run against a live model.
        </p>
      </Section>

      <Shot image={images.ask} title="Ask ResolveOS">
        The list comes from a query on authorized records. The sources appear
        underneath. No model generated this answer.
      </Shot>

      <Section id="challenges" title="Working with changing records">
        <Note title="Importing inconsistent spreadsheets">
          <p>
            I mapped 32 variations in spreadsheet headers to 13 fields. The importer also
            standardizes dates and amounts before it writes to the database.
          </p>
        </Note>
        <Note title="Protecting an unfinished draft">
          <p>
            Rejecting a stale update solves only half the problem. A collector can still
            lose a draft if the screen refreshes mid-edit. I keep the draft in
            place and flag the change. Visible queues refresh every few seconds,
            pause in hidden tabs and wait longer between attempts after a
            failure.
          </p>
        </Note>
      </Section>

      <Section id="state" title="What’s in production">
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
                "Ask ResolveOS and account briefs use deterministic logic on staging. Model explanations remain gated and haven’t run live.",
            },
            {
              label: "Roadmap",
              detail:
                "Model explanations grounded in records, an Account Copilot, narrated briefings, reasons for queue priorities, draft messages, actions that require approval, a debtor portal, document handling and a real payment processor.",
            },
          ]}
        />
        <p>
          Before I move more workflows into production, I need to verify that I can
          restore a backup, bring the releases back into sync and replace each
          demo data source with the real system of record.
        </p>
        <p>
          The CRM has 15 tables, 26 write commands and 20 reads. CI runs 681 unit tests.
        </p>
      </Section>
    </CaseStudy>
  );
}
