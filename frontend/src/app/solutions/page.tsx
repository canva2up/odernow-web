import type { Metadata } from "next";
import { gate } from "@/lib/seo";
import Link from "next/link";
import { PageHero, SectionHead, CtaBand } from "@/components/Sections";
import { SolutionsShowcase } from "@/components/home/SolutionsShowcase";
import { Reveal } from "@/components/Reveal";
import { solutions } from "@/content/solutions";

export const metadata: Metadata = gate({ title: "Solutions", description: "OderNow for restaurants, cafés and bakeries, quick service, cloud kitchens, hotels and resorts, multi-outlet and takeaway businesses.", alternates: { canonical: "/solutions/" } });

export default function SolutionsPage() {
  return (
    <>
      <PageHero variant="overlay" image="/assets/images/qsr.webp" imageAlt="A busy food court counter passing a tray to a guest" eyebrow="Solutions" title="Built around how your kind of hospitality runs." lede="The same connected platform tells a different story in a café, a cloud kitchen or a resort. Find yours.">
        <Link className="btn btn-brass btn-lg" href="/getting-started/">Get Started</Link>
        <a className="btn btn-outline btn-lg" href="#types">Browse business types</a>
      </PageHero>

      <section id="types" className="section" aria-labelledby="types-h">
        <div className="container">
          <SectionHead align="split" eyebrow="By business type" title={<span id="types-h">Seven operational stories.</span>} lede="Each one uses representative, fictional examples so you can picture it in your own business." />
          <SolutionsShowcase />
        </div>
      </section>

      <section className="section section-paper2" aria-labelledby="cmp-h">
        <div className="container">
          <SectionHead eyebrow="At a glance" title={<span id="cmp-h">What matters most, by type.</span>} />
          <Reveal className="compare-wrap">
            <div className="table-scroll" role="region" tabIndex={0} aria-label="Business types compared">
              <table className="compare">
                <caption>Focus areas are typical, not fixed. We confirm your setup during consultation.</caption>
                <thead><tr><th scope="col">Business type</th><th scope="col">Typical focus</th><th scope="col">Be aware</th></tr></thead>
                <tbody>
                  {solutions.map((s) => (
                    <tr key={s.slug}><th scope="row"><Link className="link-btn" href={`/solutions/${s.slug}/`}>{s.name}</Link></th><td>{s.benefits.map((b) => b.title).join(" · ")}</td><td>{s.note}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
