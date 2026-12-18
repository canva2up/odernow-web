import type { Metadata } from "next";
import { gate } from "@/lib/seo";
import { ApprovalSheet } from "@/components/commercial/ApprovalSheet";

export const metadata: Metadata = gate({ title: "Founder approval sheet", description: "Review-only summary of proposed prices and offers.", alternates: { canonical: "/approval/" } });

// Private review page: not linked from navigation, footer or sitemap, and never indexed.
export default function ApprovalPage() {
  return (
    <section className="section ap-page">
      <div className="container">
        <p className="eyebrow">Founder review · private</p>
        <h1 className="page-title ap-title">Price and offer approval sheet.</h1>
        <p className="notice ap-banner" data-testid="approval-banner">
          Everything the preview shows for sale, in one place. Mark each item Approve, Change or Hold and add a note, then print it (about two landscape A4 sheets) or save it as a PDF. Internal sales offers, quotas and targets are deliberately left out.
        </p>
        <ApprovalSheet />
      </div>
    </section>
  );
}
