import Link from "next/link";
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
            <p>At <Link className="link" href="/work/velocity">Velocity Funds</Link>, those questions applied to payments, account balances and payouts. As the sole engineer, I ran the services and handled the incidents myself.</p>
            <p>Now I’m building <Link className="link" href="/work/core">CORE</Link>, the research workstation for Velocity’s proprietary trading work. I’m interested in what makes an experiment reproducible, especially when market data arrives late or contains gaps.</p>
          </div>
        </header>
        <ProfessionalBackground about />
      </main>
      <SiteFooter />
    </>
  );
}
