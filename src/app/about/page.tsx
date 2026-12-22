import Link from "next/link";
import { VelocityWebsite } from "@/components/ProjectEntry";
import { ProfessionalBackground } from "@/components/ProfessionalBackground";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SkipLink } from "@/components/SkipLink";
import { pageMetadata } from "@/lib/metadata";
import styles from "@/components/Portfolio.module.css";

export const metadata = pageMetadata({
  title: "About",
  description: "Jefrey Peralta is a software engineer, founder of Velocity Labs and computer science student at Western Governors University.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <SkipLink />
      <SiteNav current="/about" />
      <main id="main" className="wrap">
        <header className={styles.story}>
          <h1 className={styles.title}>About me</h1>
          <div>
            <p>I’m Jefrey Peralta, a software engineer and the founder of Velocity Labs in New Jersey.</p>
            <p>I came to software through operations. I built Salesforce workflows for an acquisitions team and transaction dashboards for a real estate business. The hardest questions usually came down to who could change a record and how someone else could verify it.</p>
            <p>I founded <Link className="link" href="/work/velocity">Velocity Funds</Link> as a retail-facing proprietary trading firm offering futures evaluations. As its sole engineer, I built and operated the systems behind payments, trader accounts, market data, risk controls and payouts. I also handled production incidents myself.</p>
            <p>After winding down the evaluation business in 2026, I repositioned the firm as <VelocityWebsite inline />, a private proprietary quantitative trading firm focused on research and systematic trading technology.</p>
            <p>I’m now developing <Link className="link" href="/work/core">CORE</Link>, VELOCITY’s proprietary quantitative research infrastructure. I’m particularly interested in what makes an experiment reproducible, how market data quality affects a result and how to distinguish a promising idea from one that survives rigorous testing.</p>
          </div>
        </header>
        <ProfessionalBackground about />
      </main>
      <SiteFooter />
    </>
  );
}
