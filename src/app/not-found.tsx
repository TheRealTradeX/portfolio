import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { SkipLink } from "@/components/SkipLink";
import { SiteFooter } from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <>
      <SkipLink />
      <SiteNav />
      <main id="main" className="wrap py-32">
        <h1 className="mb-6 text-4xl">Page not found</h1>
        <Link className="link" href="/">Back to the homepage</Link>
      </main>
      <SiteFooter />
    </>
  );
}
