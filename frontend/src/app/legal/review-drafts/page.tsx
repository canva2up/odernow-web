import type { Metadata } from "next";
import Link from "next/link";
import { gate } from "@/lib/seo";
import { draftMeta, legalDrafts } from "@/content/legalDrafts";

export const metadata: Metadata = gate({ title: "Commercial policy templates", description: "Review-only templates awaiting approved commercial policy text.", alternates: { canonical: "/legal/review-drafts/" } });

export default function ReviewDrafts() {
  return (
    <section className="section">
      <div className="container">
        <nav aria-label="Breadcrumb" className="crumbs"><ol><li><Link href="/legal/">Legal</Link></li><li aria-current="page">Review templates</li></ol></nav>
        <h1 className="page-title" style={{ marginBottom: "var(--s8)" }}>Commercial policies, awaiting approved text.</h1>
        <p className="notice legal-banner">Review only. These templates set out the structure each commercial policy needs. They contain no legal terms, can&apos;t be accepted, and are left out of the public build. The six published documents on odernow.io remain in force and unchanged.</p>
        <div className="legal-drafts">
          {legalDrafts.map((d) => (
            <Link key={d.slug} href={`/legal/review-drafts/${d.slug}/`} className="legal-review legal-draft-card" data-testid={`draft-${d.slug}`}>
              <span className="tag-illustrative" style={{ width: "fit-content" }}>{draftMeta.status} · {draftMeta.version}</span>
              <h2 className="h3">{d.title}</h2>
              <p className="muted">{d.purpose}</p>
              <span className="link-btn" aria-hidden="true">Open template →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
