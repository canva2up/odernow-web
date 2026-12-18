import type { Metadata } from "next";
import { gate } from "@/lib/seo";
import { PageHero, SectionHead, CtaBand } from "@/components/Sections";
import { FaqList } from "@/components/FaqList";
import { faqs } from "@/content/faq";

export const metadata: Metadata = gate({ title: "FAQ", description: "Answers about business types, ordering modes, hardware, staff access, outlets, onboarding, pricing, support and availability.", alternates: { canonical: "/faq/" } });

export default function FaqPage() {
  return (
    <>
      <PageHero variant="type" eyebrow="FAQ" title="Questions, answered precisely." lede="If something isn't covered here, ask us. We'll tell you what applies to your business." />
      <section className="section" aria-labelledby="fq-h">
        <div className="container split-faq">
          <SectionHead eyebrow="All questions" title={<span id="fq-h">For merchants.</span>} lede="Business types, ordering modes, hardware, staff access, outlets, onboarding, pricing, support and availability." />
          <FaqList items={faqs} testid="faq-page" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
