import type { Metadata } from "next";
import Link from "next/link";
import { gate } from "@/lib/seo";
import { PageHero, SectionHead, CtaBand } from "@/components/Sections";
import { FaqExplorer } from "@/components/FaqExplorer";

export const metadata: Metadata = gate({ title: "FAQ", description: "Answers about getting started, ordering, staff and kitchen, plans and renewal, payment and activation, security and data, and hardware and support.", alternates: { canonical: "/faq/" } });

export default function FaqPage() {
  return (
    <>
      <PageHero variant="type" eyebrow="FAQ" title="Questions, answered precisely." lede="If something isn't covered here, ask us. We'll tell you what applies to your business." />
      <section className="section" aria-labelledby="fq-h">
        <div className="container split-faq">
          <SectionHead eyebrow="All questions" title={<span id="fq-h">For merchants, and for guests.</span>} lede={<>Search, or filter by topic. Guests with a question about an order should contact the business they ordered from. Need help with an account? Go to <Link className="link-btn" href="/support/">Support</Link>.</>} />
          <FaqExplorer />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
