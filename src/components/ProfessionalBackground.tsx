import Link from "next/link";
import styles from "./Portfolio.module.css";

const roles = [
  ["Velocity Labs", "Founder & Software Engineer", "Sep 2025 – Present"],
  ["Pfizer (via Extern)", "AI & Document Intelligence Extern", "Aug 2026 – Present"],
  ["Advanced Recovery Group", "Account Manager", "Jan 2024 – Present"],
  ["Nova Resolutions Group", "Co-founder & Operations Lead", "2021 – 2023"],
  ["Leverage Companies", "Lead Acquisition Manager & Salesforce Administrator", "2019 – 2021"],
];

export function ProfessionalBackground({ about = false }: { about?: boolean }) {
  return (
    <section className={styles.background}>
      <div>
        <h2>Experience and education</h2>
        <p>I’m pursuing a B.S. in Computer Science at Western Governors University while building my career as a software engineer. I plan to pursue a master’s degree, with the long-term goal of specializing in quantitative development.</p>
        {!about && <Link href="/about" className={styles.read}>About me <span aria-hidden="true">→</span></Link>}
      </div>
      <dl>
        {roles.map(([company, role, period]) => (
          <div key={company}>
            <dt>{company}</dt>
            <dd>{role}</dd>
            <dd>{period}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
