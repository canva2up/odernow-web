import type { Metadata } from "next";
import { gate } from "@/lib/seo";
import { notFound } from "next/navigation";
import Link from "next/link";
import { solutions, getSolution } from "@/content/solutions";
import { PageHero, SectionHead, CtaBand, RelatedProducts } from "@/components/Sections";
import { Demo } from "@/components/demos/Demo";
import { Reveal, MaskReveal } from "@/components/Reveal";
import { srcSet } from "@/lib/img";
import { FaqList } from "@/components/FaqList";
import { solutionDepth } from "@/content/solutionDepth";

export const dynamicParams = false;
export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getSolution((await params).slug);
  return s ? gate({ title: s.name, description: s.intro, alternates: { canonical: `/solutions/${s.slug}/` } }) : {};
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  const darkDemo = s.demo === "kds";
  const depth = solutionDepth[s.slug];

  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} lede={s.intro} image={s.image} imageAlt={s.imageAlt} variant={s.layout}>
        <Link className="btn btn-primary btn-lg" href="/getting-started/" data-testid="solution-get-started">Get Started</Link>
        <Link className="btn btn-outline btn-lg" href="/pricing/" data-testid="solution-pricing">See pricing</Link>
      </PageHero>

      <section className="section section-paper2" aria-labelledby="day-h" data-testid="solution-day">
        <div className="container">
          <SectionHead align="split" eyebrow="A day of service" title={<span id="day-h">How it plays out, hour by hour.</span>} lede={`A representative story at ${s.example.name}, a ${s.example.kind.toLowerCase()}.`} />
          <ol className="day">
            {s.story.map((d, i) => (
              <Reveal as="li" key={d.time} delay={i * 0.08} className="day-item">
                <span className="day-time">{d.time}</span>
                <div><b>{d.title}</b><p>{d.text}</p></div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="ben-h">
        <div className="container">
          <SectionHead eyebrow={`Why it fits ${s.name.toLowerCase()}`} title={<span id="ben-h">What changes for your team.</span>} />
          <div className="benefits">
            {s.benefits.map((b, i) => <Reveal key={b.title} delay={i * 0.08} className="benefit"><h3>{b.title}</h3><p>{b.text}</p></Reveal>)}
          </div>
        </div>
      </section>

      <section className={`section ${darkDemo ? "section-ink" : "section-paper2"}`} aria-labelledby="sdemo-h">
        <div className="container">
          <SectionHead light={darkDemo} align="split" eyebrow="Demonstration" title={<span id="sdemo-h">See the workflow.</span>} lede="Illustrative interface with fictional data. Not a screenshot of the live product." />
          <Reveal><Demo id={s.demo} /></Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="mods-h">
        <div className="container sol-mods">
          <div style={{ display: "grid", gap: "var(--s6)" }}>
            <Reveal className="example" >
              <small>{s.example.kind}</small>
              <b>{s.example.name}</b>
              <p>{s.example.line}</p>
              <p className="small">A fictional business created for illustration. Not a customer.</p>
            </Reveal>
            <MaskReveal className="ph-media"><img src={s.image} srcSet={srcSet(s.image)} sizes="(min-width: 900px) 35vw, 100vw" alt={s.imageAlt} width={1264} height={848} loading="lazy" /></MaskReveal>
            <p className="notice">{s.note}</p>
          </div>
          <div>
            <SectionHead eyebrow="Products used" title={<span id="mods-h">The parts of OderNow in this story.</span>} />
            <RelatedProducts slugs={s.products} />
          </div>
        </div>
      </section>

      {depth && (
        <section className="section section-paper2" aria-labelledby="sprep-h">
          <div className="container split-faq">
            <Reveal className="prep">
              <p className="eyebrow">Before you start</p>
              <h2 id="sprep-h" className="h4">What to prepare</h2>
              <ul data-testid="solution-prepare">{depth.prepare.map((x) => <li key={x}>{x}</li>)}</ul>
              <Link className="link-btn" href="/getting-started/">How getting started works →</Link>
            </Reveal>
            <div>
              <SectionHead eyebrow="Questions" title={`Asked by ${s.name.toLowerCase()}.`} />
              <FaqList items={depth.faqs} testid="solution-faq" />
            </div>
          </div>
        </section>
      )}

      <CtaBand title={`Let's talk about your ${s.name.toLowerCase().replace("businesses", "business")}.`} text="Start with a plan online, or talk to us if you need several outlets or a tailored setup." secondary={{ label: "Talk to sales", href: "/contact/" }} />
    </>
  );
}
