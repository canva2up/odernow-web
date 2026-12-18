import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { gate } from "@/lib/seo";
import { getGuide, guides } from "@/content/guides";
import { anchor } from "@/content/legalDrafts";
import { CtaBand } from "@/components/Sections";

export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = getGuide((await params).slug);
  return g ? gate({ title: g.title, description: g.summary, alternates: { canonical: `/resources/guides/${g.slug}/` } }) : {};
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const others = guides.filter((x) => x.slug !== g.slug).slice(0, 3);
  return (
    <>
      <article className="section guide-article" data-testid="guide-article">
        <div className="container guide-layout">
          <header className="guide-head">
            <nav aria-label="Breadcrumb" className="crumbs"><ol><li><Link href="/resources/">Resources</Link></li><li><Link href="/resources/#guides">Guides</Link></li><li aria-current="page">{g.title}</li></ol></nav>
            <p className="eyebrow">Guide · {g.topic} · {g.minutes} min read</p>
            <h1 className="page-title guide-title">{g.title}</h1>
            <p className="lede">{g.summary}</p>
          </header>

          <aside className="guide-aside">
            <nav aria-label="In this guide" className="legal-toc-box">
              <p className="eyebrow">In this guide</p>
              <ol className="legal-toc">{g.sections.map((s) => <li key={s.h}><a className="link-btn" href={`#${anchor(s.h)}`}>{s.h}</a></li>)}</ol>
            </nav>
          </aside>

          <div className="guide-body">
            <section className="guide-before" aria-labelledby="before-h">
              <h2 id="before-h" className="h4">Before you start</h2>
              <ul>{g.before.map((b) => <li key={b}>{b}</li>)}</ul>
            </section>
            {g.sections.map((s) => (
              <section key={s.h} aria-labelledby={anchor(s.h)} className="guide-section">
                <h2 id={anchor(s.h)}>{s.h}</h2>
                {s.p?.map((p) => <p key={p}>{p}</p>)}
                {s.steps && <ol className="guide-steps">{s.steps.map((x) => <li key={x}>{x}</li>)}</ol>}
                {s.tip && <p className="guide-tip"><b>Tip</b> {s.tip}</p>}
              </section>
            ))}
            <section className="limits guide-limits" aria-labelledby="limits-h">
              <div><p className="eyebrow eyebrow-brass">Good to know</p><h2 id="limits-h">Limits of this guide.</h2></div>
              <ul>{g.limits.map((l) => <li key={l}>{l}</li>)}</ul>
            </section>
            <section aria-labelledby="rel-h" className="guide-related">
              <h2 id="rel-h" className="h4">Related</h2>
              <ul>{g.related.map((r) => <li key={r.href}><Link className="link-btn" href={r.href}>{r.label} →</Link></li>)}</ul>
            </section>
          </div>
        </div>
      </article>

      <section className="section section-paper2" aria-labelledby="more-h">
        <div className="container">
          <h2 id="more-h" className="h3" style={{ marginBottom: "var(--s8)" }}>More guides</h2>
          <ul className="guide-cards">
            {others.map((o) => (
              <li key={o.slug}><Link href={`/resources/guides/${o.slug}/`} className="guide-card"><small>{o.topic} · {o.minutes} min</small><b>{o.title}</b><span>{o.summary}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
