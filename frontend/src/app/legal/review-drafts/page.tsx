import type { Metadata } from "next";
import Link from "next/link";
import { gate } from "@/lib/seo";

export const metadata: Metadata = gate({ title: "Commercial policy review drafts", description: "Review-only layouts awaiting approved commercial policy text.", alternates: { canonical: "/legal/review-drafts/" } });

// Layout shells only. No legal text is written here; approved copy is supplied by Central and reviewers.
const drafts = [
  { id: "merchant-service-agreement", title: "Merchant Service Agreement", covers: "Service scope, plan entitlements, service period, acceptable use, data rights and responsibilities." },
  { id: "subscription-terms", title: "Subscription, renewal and cancellation terms", covers: "Upfront term payment, activation, renewal quotes, cancellation, refunds and disputes for merchant subscriptions." },
  { id: "customer-ordering", title: "Guest ordering privacy and terms", covers: "How guests' ordering information is handled for merchants' storefronts." },
  { id: "dpa", title: "Data processing addendum", covers: "Processing on behalf of merchants, where applicable." },
  { id: "acceptable-use", title: "Acceptable use policy", covers: "Permitted and prohibited use of merchant storefronts and the workspace." },
];

export default function ReviewDrafts() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">Legal · review drafts</p>
        <h1 className="page-title" style={{ marginBottom: "var(--s8)" }}>Commercial policies, awaiting approved text.</h1>
        <p className="notice legal-banner">These layouts are placeholders for commercial launch. They contain no legal terms. The six published documents on odernow.io remain in force and unchanged.</p>
        <div className="legal-drafts">
          {drafts.map((d) => (
            <article key={d.id} id={d.id} className="legal-review" data-testid={`draft-${d.id}`}>
              <span className="tag-illustrative" style={{ width: "fit-content" }}>Awaiting approved copy · version pending</span>
              <h2 className="h3">{d.title}</h2>
              <p className="muted">Will cover: {d.covers}</p>
            </article>
          ))}
        </div>
        <p className="fine"><Link className="link-btn" href="/legal/privacy/">Published privacy notice (reference copy)</Link></p>
      </div>
    </section>
  );
}
