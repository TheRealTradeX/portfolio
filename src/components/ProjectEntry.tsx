import Image from "next/image";
import Link from "next/link";
import { core, launchSite, supportingProjects, velocity } from "@/data/projects";
import { siteConfig } from "@/data/site";
import type { Project } from "@/types/content";
import styles from "./Portfolio.module.css";

export function VelocityWebsite({ inline = false }: { inline?: boolean }) {
  return (
    <a
      className="link"
      href={siteConfig.links.velocity}
      target="_blank"
      rel="noopener noreferrer"
    >
      {inline ? "VELOCITY" : "Official VELOCITY website"}<span aria-hidden="true">&nbsp;↗</span>
      <span className="sr-only">{inline ? " official website" : ""} (opens in a new tab)</span>
    </a>
  );
}

export function CoreWorkstation() {
  return (
    <figure className={styles.workstation}>
      <a className="frame-link block cursor-zoom-in" href="/work/core/research-board.webp" data-zoom>
        <Image
          src="/work/core/research-board.webp"
          alt="CORE research board with an empty file explorer, experiment list and controls for saving inputs"
          width={1360}
          height={810}
          unoptimized
        />
      </a>
      <figcaption>
        CORE research board. An isolated demo workspace with no instrument or experiments loaded.
      </figcaption>
    </figure>
  );
}

function ProjectEntry({ project }: { project: Project }) {
  return (
    <li>
      <Link className={styles.entry} href={`/work/${project.slug}`}>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <span>{project.state}</span>
        <span aria-hidden="true">↗</span>
      </Link>
    </li>
  );
}

export function SelectedWork({ index = false }: { index?: boolean }) {
  return (
    <>
      <section className={styles.lead}>
        <div>
          <h2>{core.name}</h2>
          <p>{core.summary}</p>
          <div className={styles.workstationLinks}>
            <Link className={styles.read} href="/work/core">Explore the workstation <span aria-hidden="true">→</span></Link>
            <VelocityWebsite />
          </div>
        </div>
        <dl>
          <div><dt>Market data</dt><dd>Source records and coverage checks for historical observations.</dd></div>
          <div><dt>Backtesting</dt><dd>Versioned configurations, trading costs and chronological holdouts.</dd></div>
          <div><dt>Simulation</dt><dd>{core.state}</dd></div>
        </dl>
        <CoreWorkstation />
      </section>
      <section className={styles.spread}>
        <div>
          <h2>{velocity.name}</h2>
          <p>{velocity.summary}</p>
          <p>{velocity.transition}</p>
          <p className={styles.state}>{velocity.state}</p>
          <dl className={styles.numbers}>
            <div><dt>Registrations during operation</dt><dd>86</dd></div>
            <div><dt>API route handlers</dt><dd>237</dd></div>
          </dl>
          <Link className={styles.read} href="/work/velocity">Read the production case study <span aria-hidden="true">→</span></Link>
        </div>
        <figure>
          <a href="/work/velocity/command-center.webp" className="frame-link block cursor-zoom-in" data-zoom>
            <Image src="/work/velocity/command-center.webp" width={1600} height={775}
              sizes="(min-width: 1100px) 54vw, 90vw"
              alt="Velocity Funds operations console with account activity, payout reviews and service health using synthetic data" />
          </a>
          <figcaption>Operations console, 2026. Synthetic data.</figcaption>
        </figure>
      </section>
      <section className={styles.more}>
        <h2>More engineering work</h2>
        <ul>
          {supportingProjects.map((project) => <ProjectEntry project={project} key={project.slug} />)}
          {index && <ProjectEntry project={launchSite} />}
        </ul>
        {!index && <Link className={styles.read} href="/work">All work <span aria-hidden="true">→</span></Link>}
      </section>
    </>
  );
}
