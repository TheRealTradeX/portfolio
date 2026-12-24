import { CaseStudy, Intro, Note, Section, ShotPair, StateTable } from "@/components/product";
import { CoreResearchFigure } from "@/components/CoreResearchFigure";
import { CoreWorkstation, VelocityWebsite } from "@/components/ProjectEntry";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "CORE · Quantitative research infrastructure",
  description: "CORE is VELOCITY’s proprietary quantitative research infrastructure, in development for historical market data, reproducible backtests and synthetic replay.",
  path: "/work/core",
});

export default function CoreCaseStudy() {
  return (
    <CaseStudy next={{ href: "/work/velocity", name: "Velocity Funds" }}>
      <Intro
        title="CORE"
        lede="I’m building CORE to support VELOCITY’s transition into quantitative research and proprietary trading. When I reopen a backtest, I want to know exactly which observations were available, which assumptions I used and what changed between runs."
        facts={[
          { label: "Role", value: "Founder and software engineer" },
          {
            label: "Project",
            value: <>Quantitative research infrastructure for <VelocityWebsite inline /></>,
          },
          { label: "Built with", value: "Python, FastAPI, TypeScript, Next.js and SQLite" },
          { label: "State", value: "Active research and development. Live orders are unavailable." },
        ]}
      />

      <div className="mt-12">
        <CoreWorkstation />
      </div>

      <Section id="data" title="Where the data came from">
        <p>
          I built a common validation path for historical market data from
          file imports and a historical data provider. The workstation records
          the source and checks timestamps, contract identity and coverage.
        </p>
        <p>
          A missing interval can change a study. CORE flags gaps during import
          and blocks studies that cross missing observations. The operator can
          inspect the affected dataset before choosing a sample.
        </p>
      </Section>

      <Section id="testing" title="Designing a repeatable study">
        <Note title="Keep the version that ran">
          <p>
            Editing a saved configuration creates a new version. A study records
            the input data and configuration that produced it. I can revisit a
            result after changing an assumption and trace it back to the earlier
            version.
          </p>
        </Note>
        <Note title="Preserve the order of observations">
          <p>
            The backtest reserves a later period for evaluation and accounts for
            fees and slippage. I can review the sample size and repeated use of
            the holdout before interpreting a result.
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
            caption: "The form records where each file came from. No file or instrument is selected.",
          },
          {
            image: {
              src: "/work/core/study-setup.webp",
              width: 1360,
              height: 810,
              alt: "Backtesting setup in CORE awaiting a saved strategy version",
            },
            title: "Study setup",
            caption: "The empty workspace shows the prerequisite for a study. A saved version links the inputs to the run.",
          },
        ]}
      />

      <Section id="simulation" title="Testing the order lifecycle">
        <p>
          I use retained synthetic data to exercise modeled orders in a
          controlled sequence. Replay makes each step inspectable, from the
          observation a decision used through the simulated fill and resulting
          account entry.
        </p>
        <p>
          Simulation accounting has its own records. This keeps modeled activity
          separate from the operator’s financial ledger.
        </p>
      </Section>

      <div className="mx-auto mt-12 max-w-4xl">
        <CoreResearchFigure />
      </div>

      <Section id="state" title="Current scope">
        <p>
          CORE is being developed for internal research at VELOCITY. My current
          focus is making historical studies reproducible and simulation behavior
          inspectable before introducing additional trading integrations.
        </p>
        <StateTable rows={[
          { label: "Implemented", detail: "Historical data validation, experiment versioning and chronological studies with costs." },
          { label: "Synthetic simulation", detail: "Single-contract historical runs and interactive replay on retained synthetic inputs." },
          { label: "Restricted access", detail: "Historical data selection requires eligibility checks and separate approval. Replay on genuine tick data is disabled." },
          { label: "Future work", detail: "Paper connectivity and statistical validation remain pending. CORE has no live order path." },
        ]} />
      </Section>
    </CaseStudy>
  );
}
