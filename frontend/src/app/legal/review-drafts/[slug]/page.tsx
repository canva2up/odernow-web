import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { gate } from "@/lib/seo";
import { anchor, draftMeta, getDraft, legalDrafts } from "@/content/legalDrafts";

export const dynamicParams = false;
export function generateStaticParams() {
  return legalDrafts.map((d) => ({ slug: d.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = getDraft((await params).slug);
  return d ? gate({ title: `${d.title} (template)`, description: d.purpose, alternates: { canonical: `/legal/review-drafts/${d.slug}/` } }) : {};
}

export default async function DraftPage({ params }: { params: Promise<{ slug: string }> }) {
  const d = getDraft((await params).slug);
  if (!d) notFound();
  return (
    <section className="section">
      <div className="container legal-layout">
        <nav className="legal-nav" aria-label="Review templates">
          <p className="eyebrow">Review templates</p>
          <ul>{legalDrafts.map((x) => <li key={x.slug}><Link href={`/legal/review-drafts/${x.slug}/`} aria-current={x.slug === d.slug ? "page" : undefined}>{x.title}</Link></li>)}</ul>
        </nav>
        <article className="legal-doc" data-testid="legal-draft">
          <nav aria-label="Breadcrumb" className="crumbs"><ol><li><Link href="/legal/">Legal</Link></li><li><Link href="/legal/review-drafts/">Review templates</Link></li><li aria-current="page">{d.title}</li></ol></nav>
          <h1 className="page-title legal-title">{d.title}</h1>
          <p className="notice legal-banner" data-testid="draft-banner">Template for review. It contains no legal terms and can&apos;t be accepted. Approved text is supplied through legal review before anything is published.</p>
          <dl className="legal-meta" data-testid="draft-meta">
            <div><dt>Status</dt><dd>{draftMeta.status}</dd></div>
            <div><dt>Version</dt><dd>{draftMeta.version}</dd></div>
            <div><dt>Effective date</dt><dd>{draftMeta.effective}</dd></div>
            <div><dt>Text owner</dt><dd>{draftMeta.owner}</dd></div>
            <div><dt>Applies to</dt><dd>{d.audience}</dd></div>
          </dl>
          <p>{d.purpose}</p>
          <h2 id="contents">Contents</h2>
          <ol className="legal-toc">{d.outline.map((s) => <li key={s}><a className="link-btn" href={`#${anchor(s)}`}>{s}</a></li>)}</ol>
          {d.outline.map((s, i) => (
            <section key={s} aria-labelledby={anchor(s)} className="legal-section">
              <h2 id={anchor(s)}>{i + 1}. {s}</h2>
              <p className="legal-pending">Approved text pending.</p>
            </section>
          ))}
          <h2 id="related">Related templates</h2>
          <ul className="legal-related">{d.related.map((r) => { const x = getDraft(r)!; return <li key={r}><Link className="link-btn" href={`/legal/review-drafts/${r}/`}>{x.title}</Link></li>; })}</ul>
        </article>
      </div>
    </section>
  );
}
