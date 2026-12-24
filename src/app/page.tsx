import Link from "next/link";
import { CoreResearchFigure } from "@/components/CoreResearchFigure";
import { ProfessionalBackground } from "@/components/ProfessionalBackground";
import { SelectedWork } from "@/components/ProjectEntry";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SkipLink } from "@/components/SkipLink";
import { siteConfig } from "@/data/site";
import styles from "@/components/Portfolio.module.css";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  worksFor: { "@type": "Organization", name: siteConfig.company },
  url: siteConfig.url,
  sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
  knowsAbout: ["Software engineering", "Market data", "Backtesting", "Payments", "Python", "TypeScript"],
};

export default function HomePage() {
  return (
    <>
      <SkipLink />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <SiteNav />
      <main id="main" className="wrap">
        <header className={styles.hero}>
          <div>
            <h1>Software engineering for financial systems <span>and quantitative research</span></h1>
            <p>I’m Jefrey Peralta, a software engineer and founder of Velocity Labs. I built and ran the futures evaluation platform at Velocity Funds. Now I’m developing CORE in Python and TypeScript while studying computer science.</p>
            <div className={styles.actions}>
              <Link href="/work/core">Read the CORE case study <span aria-hidden="true">↗</span></Link>
              <a href={siteConfig.links.github}>GitHub <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <CoreResearchFigure />
        </header>
        <SelectedWork />
        <ProfessionalBackground />
      </main>
      <SiteFooter />
    </>
  );
}
