import Link from "next/link";
import styles from "./Portfolio.module.css";

const roles = [
  ["Velocity Labs", "Founder and Software Engineer", "Since 2025"],
  ["Pfizer via Extern", "AI & Document Intelligence Extern", "2026"],
  ["Advanced Recovery Group", "Account Manager", "From 2024"],
  ["Nova Resolutions Group", "Software Engineer and Operations Lead", "2021–2023"],
  ["Leverage Companies", "Lead Acquisition Manager and Salesforce Administrator/Developer", "2019–2021"],
];

export function ProfessionalBackground({ about = false }: { about?: boolean }) {
  return (
    <section className={styles.background}>
      <div>
        <h2>Experience and education</h2>
        <p>I’m studying computer science at Western Governors University and plan to pursue a master’s degree. My long-term goal is to work in quantitative development.</p>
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
