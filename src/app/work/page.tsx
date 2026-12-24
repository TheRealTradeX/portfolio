import { SelectedWork } from "@/components/ProjectEntry";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SkipLink } from "@/components/SkipLink";
import { pageMetadata } from "@/lib/metadata";
import styles from "@/components/Portfolio.module.css";

export const metadata = pageMetadata({
  title: "Work",
  description: "I built a futures evaluation platform and now develop research tools for VELOCITY. Here’s how I handled the engineering decisions behind these and other projects.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <SkipLink />
      <SiteNav current="/work" />
      <main id="main" className="wrap">
        <h1 className={styles.title}>Engineering work</h1>
        <SelectedWork index />
      </main>
      <SiteFooter />
    </>
  );
}
