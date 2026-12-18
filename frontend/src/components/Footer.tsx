import Link from "next/link";
import { footerGroups, legalPages, integrations, site } from "@/content/site";
import { Wordmark } from "./Logo";

export function Footer() {
  return (
    <footer className="site-footer" data-testid="site-footer">
      <div className="container">
        <div className="footer-intro">
          <div>
            <Wordmark className="wordmark-light" />
            <p className="footer-lede">A connected digital commerce and operations platform for hospitality businesses. Built in India, designed for hospitality everywhere.</p>
          </div>
          <div className="footer-cta">
            <p>Ready to talk about your business?</p>
            <Link className="btn btn-brass" href="/getting-started/" data-testid="footer-get-started">Get Started</Link>
          </div>
        </div>

        <div className="footer-groups">
          {footerGroups.map((g) => (
            <nav key={g.title} className="footer-group" aria-label={`${g.title} links`}>
              <h2 className="footer-title">{g.title}</h2>
              <ul>
                {g.links.map((l) => (
                  <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
          <nav className="footer-group" aria-label="Legal links">
            <h2 className="footer-title"><Link href="/legal/" data-testid="footer-legal-hub">Legal</Link></h2>
            <ul>
              {legalPages.filter((l) => l.footer).map((l) => (
                <li key={l.slug}><Link href={`/legal/${l.slug}/`}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="footer-giant" aria-hidden="true">{site.tagline}</p>

        <div className="footer-base">
          <p>© {new Date().getFullYear()} OderNow. Legal entity details are shown here once approved.</p>
          {integrations.socialLinks.length > 0 && (
            <ul className="footer-social">
              {integrations.socialLinks.map((s) => <li key={s.href}><a href={s.href} rel="noopener noreferrer">{s.label}</a></li>)}
            </ul>
          )}
          <p>Interfaces shown on this site are illustrative and use fictional data.</p>
        </div>
      </div>
    </footer>
  );
}
