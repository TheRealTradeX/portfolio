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
  description: "I’m Jefrey Peralta, a software engineer, founder and computer science student. My path from operations to building financial software started with Salesforce.",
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
            <p>I’m Jefrey Peralta, a software engineer and the founder of Velocity Labs. I’m based in New Jersey and have been involved in financial markets since 2018.</p>
            <p>My path into software started in operations. At Leverage Companies, I built Salesforce workflows to route leads to the acquisitions team. Later, as a co-founder of Nova Resolutions Group, I built dashboards to track real estate transactions. Running a business meant working with the tools I built and seeing where they fell short.</p>
            <p>With <Link className="link" href="/work/velocity">Velocity Funds</Link>, I brought those two parts of my life together. I founded the firm to offer futures evaluations to retail traders and built the platform as its only engineer. That meant writing the code, running the services and figuring out what went wrong when balances froze on launch day.</p>
            <p>I wound down the evaluation business in July 2026 and repositioned the firm as <VelocityWebsite inline />, a private proprietary quantitative trading firm. My focus shifted from running evaluations to building the tools I needed to study markets systematically.</p>
            <p>That’s where <Link className="link" href="/work/core">CORE</Link> comes in. I’m building VELOCITY’s proprietary quantitative research infrastructure to test ideas against historical data and understand how much the results depend on the assumptions I make.</p>
          </div>
        </header>
        <ProfessionalBackground about />
      </main>
      <SiteFooter />
    </>
  );
}
