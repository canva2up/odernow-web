import Link from "next/link";
import { preload } from "react-dom";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { srcSet } from "@/lib/img";
import { products } from "@/content/products";
import { statusLabel, statusTone, type CapabilityKey } from "@/content/availability";

export function SectionHead({ eyebrow, title, lede, align = "left", light = false }: { eyebrow: string; title: React.ReactNode; lede?: React.ReactNode; align?: "left" | "split"; light?: boolean }) {
  return (
    <Reveal className={`section-head ${align === "split" ? "section-head-split" : ""} ${light ? "on-dark" : ""}`}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="h2">{title}</h2>
      </div>
      {lede && <p className="lede">{lede}</p>}
    </Reveal>
  );
}

export function Status({ k }: { k: CapabilityKey }) {
  return <span className="status" data-tone={statusTone(k)}>{statusLabel(k)}</span>;
}

export function CtaBand({ title = "Better hospitality starts with a more connected business.", text = "Tell us how your business runs. We'll show you how OderNow could fit, and what's available for you today.", primary = "Get Started", secondary = { label: "Explore Products", href: "/products/" } }: { title?: string; text?: string; primary?: string; secondary?: { label: string; href: string } }) {
  return (
    <section className="cta-band" aria-labelledby="cta-title" data-testid="cta-band">
      <div className="container cta-inner">
        <Reveal>
          <p className="eyebrow eyebrow-brass">Assisted onboarding</p>
          <h2 id="cta-title" className="cta-title">{title}</h2>
        </Reveal>
        <Reveal delay={0.1} className="cta-side">
          <p>{text}</p>
          <div className="cta-actions">
            <Link className="btn btn-brass btn-lg" href="/getting-started/" data-testid="cta-get-started">{primary} <Icon name="arrow" size={18} /></Link>
            <Link className="btn btn-outline-light btn-lg" href={secondary.href} data-testid="cta-secondary">{secondary.label}</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function RelatedProducts({ slugs }: { slugs: string[] }) {
  const list = slugs.map((s) => products.find((p) => p.slug === s)).filter(Boolean);
  return (
    <ul className="related">
      {list.map((p, i) => p && (
        <li key={p.slug}>
          <Link href={`/products/${p.slug}/`} className="related-link" data-testid={`related-${p.slug}`}>
            <span className="related-num">0{i + 1}</span>
            <span className="related-text"><small>{p.eyebrow}</small><b>{p.name}</b><span>{p.intro}</span></span>
            <Icon name="arrow" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function PageHero({ eyebrow, title, lede, image, imageAlt, variant = "split", children }: { eyebrow: string; title: string; lede: string; image?: string; imageAlt?: string; variant?: "split" | "overlay" | "stacked" | "type"; children?: React.ReactNode }) {
  const sizes = variant === "overlay" ? "(max-width: 640px) 640px, 100vw" : "(min-width: 900px) 45vw, 640px";
  if (image && variant !== "type") preload(image, { as: "image", imageSrcSet: srcSet(image), imageSizes: sizes, fetchPriority: "high" });
  return (
    <section className={`page-hero ph-${variant}`} data-testid="page-hero">
      {variant === "overlay" && image && <img className="ph-bg" src={image} srcSet={srcSet(image)} sizes={sizes} alt={imageAlt ?? ""} width={1264} height={848} fetchPriority="high" />}
      <div className="container ph-grid">
        <div className="ph-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="page-title"><span className="line"><span>{title}</span></span></h1>
          <p className="lede line-fade">{lede}</p>
          {children && <div className="ph-actions line-fade">{children}</div>}
        </div>
        {image && variant !== "overlay" && variant !== "type" && (
          <div className="ph-media">
            <img src={image} srcSet={srcSet(image)} sizes={sizes} alt={imageAlt ?? ""} width={1264} height={848} fetchPriority="high" />
          </div>
        )}
      </div>
    </section>
  );
}
