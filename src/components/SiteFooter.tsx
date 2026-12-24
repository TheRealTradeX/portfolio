import { siteConfig } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="wrap" id="contact" tabIndex={-1}>
      <div className="contact-line">
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email} <span aria-hidden="true">↗</span></a>
        <div className="foot-links">
          <a href={siteConfig.links.github}>GitHub</a>
          <a href={siteConfig.links.linkedin}>LinkedIn</a>
          <a href={siteConfig.links.resume}>Resume</a>
        </div>
      </div>
      <div className="signature">
        <span>© {new Date().getFullYear()} Jefrey Peralta</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
