import { CaseStudy, Intro, Note, Section, ShotPair, StateTable } from "@/components/product";
import { CoreResearchFigure } from "@/components/CoreResearchFigure";
import { CoreWorkstation, VelocityWebsite } from "@/components/ProjectEntry";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "CORE · Quantitative research infrastructure",
  description: "I’m building CORE for VELOCITY. Here’s how I check historical data, reproduce a backtest and trace a simulated order using synthetic inputs.",
  path: "/work/core",
});

export default function CoreCaseStudy() {
  return (
    <CaseStudy next={{ href: "/work/velocity", name: "Velocity Funds" }}>
      <Intro
        title="CORE"
        lede="Trading gave me ideas about how markets behave. I wanted a way to test those ideas systematically and see how much the answer depended on my assumptions. That’s why I’m building CORE, VELOCITY’s proprietary quantitative research infrastructure, in Python and TypeScript."
        facts={[
          { label: "Role", value: "Founder and software engineer" },
          {
            label: "Project",
            value: <>Quantitative research infrastructure for <VelocityWebsite inline /></>,
          },
          { label: "Built with", value: "Python, FastAPI, TypeScript, Next.js and SQLite" },
          { label: "State", value: "In development for internal research. Live orders are unavailable." },
        ]}
      />

      <div className="mt-12">
        <CoreWorkstation />
      </div>

      <Section id="data" title="Checking the historical record">
        <p>
          If I change the fees in a backtest, I expect the result to change. A gap in the
          data can change it too. Files and records from a historical provider
          go through the same checks in CORE. It records the source, verifies
          the contract and checks the timestamps against the period I want to
          study.
        </p>
        <p>
          I didn’t want the validity of a study to depend on whether I noticed a warning.
          CORE blocks a study that crosses a gap. I can inspect the missing
          interval before I choose a sample.
        </p>
      </Section>

      <Section id="testing" title="Reproducing a backtest">
        <Note title="Keeping the version I tested">
          <p>
            Editing a saved configuration creates a new version. Each run points back to the
            dataset and the version it used. I can change a setting today and
            still recover the exact inputs behind yesterday’s result.
          </p>
        </Note>
        <Note title="Reusing a holdout">
          <p>
            I reserve a later period for evaluation and include fees and slippage in the
            backtest. Before drawing conclusions, I check the sample size and
            how often I’ve used that holdout. Each time I revise an idea based
            on the same period, I’m learning what works for those particular
            dates.
          </p>
        </Note>
      </Section>

      <ShotPair
        items={[
          {
            image: {
              src: "/work/core/market-import.webp",
              width: 1360,
              height: 810,
              alt: "Empty market data import dialog with fields for contract, source, interval and provenance",
            },
            title: "Market data import",
            caption: "This is where I record the source and contract. The form is empty.",
          },
          {
            image: {
              src: "/work/core/study-setup.webp",
              width: 1360,
              height: 810,
              alt: "Backtesting setup in CORE awaiting a saved strategy version",
            },
            title: "Study setup",
            caption: "I need to save a version before I can run a backtest. This workspace has none.",
          },
        ]}
      />

      <Section id="simulation" title="Tracing a simulated order">
        <p>
          I use retained synthetic inputs to step through an order one event at a time. I
          can stop at a simulated fill and work backward to the order and the
          observation behind it.
        </p>
        <p>
          I record simulated fills in their own ledger. That keeps the simulation separate
          from the financial records.
        </p>
      </Section>

      <div className="mx-auto mt-12 max-w-4xl">
        <CoreResearchFigure />
      </div>

      <Section id="state" title="Where CORE stands">
        <p>
          CORE is in development for internal research at VELOCITY. My priority is
          reproducing studies and tracing each step in a simulation before
          adding more integrations.
        </p>
        <StateTable rows={[
          { label: "Working", detail: "CORE validates historical data, versions experiments and runs chronological backtests with costs." },
          { label: "Synthetic simulation", detail: "I can simulate one contract over a saved sequence of synthetic inputs or step through it one event at a time." },
          { label: "Data access", detail: "Selecting historical data requires eligibility checks and separate approval. Replay on genuine tick data is disabled." },
          { label: "Still ahead", detail: "Paper trading connectivity and statistical validation remain pending. CORE has no live order path." },
        ]} />
      </Section>
    </CaseStudy>
  );
}
