import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { legalPages } from "@/content/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return legalPages.map((l) => ({ slug: l.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = legalPages.find((x) => x.slug === slug);
  return { title: l?.label ?? "Legal", robots: { index: false, follow: false } };
}

// Review-only layout. Approved legal text is inserted at integration; nothing is generated here.
export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = legalPages.find((x) => x.slug === slug);
  if (!l) notFound();
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">Legal</p>
        <h1 className="page-title" style={{ marginBottom: "var(--s10)" }}>{l.label}</h1>
        <div className="legal-review" data-testid="legal-review">
          <span className="tag-illustrative" style={{ width: "fit-content" }}>Review-only layout</span>
          <p>The approved {l.label.toLowerCase()} text and URL from the existing OderNow corporate website are inserted here during integration. This preview does not contain or replace any legal document.</p>
          <p className="muted small">Mapping: see docs/ROUTES.md. Existing approved URLs take priority over this route.</p>
          <Link className="link-btn" href="/">Back to home</Link>
        </div>
      </div>
    </section>
  );
}
