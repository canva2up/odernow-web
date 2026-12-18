import type { Metadata } from "next";
import Link from "next/link";
import { gate } from "@/lib/seo";
import { legalPages } from "@/content/site";
import reference from "@/content/legalReference.json";

export const metadata: Metadata = gate({ title: "Legal", description: "OderNow's published policies: privacy, terms, cookies, operator contact and grievances, cancellations and refunds, and delivery.", alternates: { canonical: "/legal/" } });

const docs = reference as { slug: string; sourceUrl: string; retrievedOn: string }[];

export default function LegalHub() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">Legal</p>
        <h1 className="page-title" style={{ marginBottom: "var(--s6)" }}>Policies and notices.</h1>
        <p className="lede" style={{ maxWidth: "62ch", marginBottom: "var(--s10)" }}>The documents that currently apply to the OderNow website. Each page here is a reference copy of the published version on odernow.io, which stays authoritative.</p>
        <ul className="legal-hub" data-testid="legal-hub">
          {legalPages.map((l) => {
            const doc = docs.find((d) => d.slug === l.slug);
            return (
              <li key={l.slug}>
                <Link href={`/legal/${l.slug}/`} className="legal-hub-link" data-testid={`legal-hub-${l.slug}`}>
                  <b>{l.label}</b>
                  <small>Published at {l.publicUrl?.replace("https://", "")}{doc ? ` · copy retrieved ${doc.retrievedOn}` : ""}</small>
                </Link>
              </li>
            );
          })}
        </ul>
        {process.env.NEXT_PUBLIC_SITE_MODE !== "public" && <p className="notice" style={{ marginTop: "var(--s10)" }} data-testid="legal-hub-review">Review only: <Link className="link-btn" href="/legal/review-drafts/">commercial policy templates</Link> awaiting approved text. Not part of the public build.</p>}
      </div>
    </section>
  );
}
