import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { legalPages } from "@/content/site";
import { gate } from "@/lib/seo";
import reference from "@/content/legalReference.json";
import { anchor } from "@/content/legalDrafts";

type Block = { t: string; x: string };
const docs = reference as { slug: string; title: string; sourceUrl: string; retrievedOn: string; blocks: Block[] }[];

// Preview links to published pages point at their reference copies; other links are unchanged.
const mapHref = (h: string) => { const m = h.match(/^\/([a-z-]+)\.html$/); return m ? `/legal/${m[1]}/` : h; };
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\n)/g);
  return <>{parts.map((p, i) => {
    if (p === "\n") return <br key={i} />;
    const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return p;
    const href = mapHref(m[2]);
    return href.startsWith("/") ? <Link key={i} className="link-btn" href={href}>{m[1]}</Link> : <a key={i} className="link-btn" href={href}>{m[1]}</a>;
  })}</>;
}

export const dynamicParams = false;
export function generateStaticParams() {
  return legalPages.map((l) => ({ slug: l.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = legalPages.find((x) => x.slug === slug);
  return gate({ title: l?.label ?? "Legal", alternates: { canonical: `/legal/${slug}/` } });
}

// Reference copies of the published documents, for review only. Text is reproduced verbatim; no clause is edited.
export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = legalPages.find((x) => x.slug === slug);
  if (!l) notFound();
  const doc = docs.find((x) => x.slug === slug);
  const i = legalPages.indexOf(l);
  const prev = legalPages[i - 1];
  const nextDoc = legalPages[i + 1];
  const heads = doc?.blocks.filter((b) => b.t === "h2") ?? [];
  return (
    <section className="section">
      <div className="container legal-layout">
        <nav className="legal-nav" aria-label="Policies">
          <p className="eyebrow">Policies</p>
          <ul>{legalPages.filter((p) => p.footer).map((p) => <li key={p.slug}><Link href={`/legal/${p.slug}/`} aria-current={p.slug === slug ? "page" : undefined}>{p.label}</Link></li>)}</ul>
        </nav>
        <article className="legal-doc" data-testid="legal-doc">
          <nav aria-label="Breadcrumb" className="crumbs"><ol><li><Link href="/legal/">Legal</Link></li><li aria-current="page">{l.label}</li></ol></nav>
          {doc ? (
            <>
              <p className="notice legal-banner" data-testid="legal-reference-banner">Reference copy of the published document at <a className="link-btn" href={doc.sourceUrl}>{doc.sourceUrl.replace("https://", "")}</a>, retrieved on {doc.retrievedOn} for review. The published page remains authoritative, and this preview doesn&apos;t replace it.</p>
              {doc.blocks.map((b, i) => {
                const C = b.t === "h1" ? "h1" : b.t === "h2" ? "h2" : b.t === "h3" ? "h3" : b.t === "address" ? "address" : "p";
                const node = <C key={i} id={b.t === "h2" ? anchor(b.x) : undefined} className={b.t === "h1" ? "page-title legal-title" : b.t === "li" ? "legal-li" : undefined}><Inline text={b.x} /></C>;
                // Contents list goes right after the title, so long notices can be scanned on phones.
                return b.t === "h1" && heads.length > 2 ? [node, <nav key="toc" aria-label="On this page" className="legal-toc-box"><p className="eyebrow">On this page</p><ol className="legal-toc">{heads.map((h) => <li key={h.x}><a className="link-btn" href={`#${anchor(h.x)}`}>{h.x}</a></li>)}</ol></nav>] : node;
              })}
              <nav aria-label="More policies" className="legal-pager">
                {prev ? <Link href={`/legal/${prev.slug}/`} data-testid="legal-prev"><small>Previous</small>{prev.label}</Link> : <span />}
                {nextDoc && <Link href={`/legal/${nextDoc.slug}/`} data-testid="legal-next"><small>Next</small>{nextDoc.label}</Link>}
              </nav>
            </>
          ) : (
            <>
              <h1 className="page-title legal-title">{l.label}</h1>
              <div className="legal-review" data-testid="legal-review">
                <span className="tag-illustrative" style={{ width: "fit-content" }}>Review-only layout · held</span>
                <p>No approved {l.label.toLowerCase()} exists yet. This layout stays empty until approved content is supplied.</p>
                <Link className="link-btn" href="/">Back to home</Link>
              </div>
            </>
          )}
        </article>
      </div>
    </section>
  );
}
