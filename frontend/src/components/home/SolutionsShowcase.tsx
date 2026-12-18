"use client";
import Link from "next/link";
import { useState } from "react";
import { solutions } from "@/content/solutions";
import { Icon } from "../Icon";
import { MaskReveal, Reveal } from "../Reveal";
import { srcSet, thumb } from "@/lib/img";

const featured = ["restaurants", "hotels"];

export function SolutionsShowcase() {
  const big = solutions.filter((s) => featured.includes(s.slug));
  const rest = solutions.filter((s) => !featured.includes(s.slug));
  const [hover, setHover] = useState(rest[0].slug);
  const current = rest.find((s) => s.slug === hover) ?? rest[0];

  return (
    <div className="sol" data-testid="solutions-showcase">
      <div className="sol-feature">
        {big.map((s, i) => (
          <Link key={s.slug} href={`/solutions/${s.slug}/`} className={`sol-big sol-big-${i}`} data-testid={`solution-feature-${s.slug}`}>
            <MaskReveal className="sol-big-media"><img src={s.image} srcSet={srcSet(s.image)} sizes="(min-width: 900px) 55vw, 100vw" alt={s.imageAlt} width={1264} height={848} loading="lazy" /></MaskReveal>
            <span className="sol-big-text">
              <small>{s.eyebrow}</small>
              <b>{s.name}</b>
              <span>{s.benefits[0].text}</span>
              <span className="link-arrow">See the {s.name.toLowerCase()} story <Icon name="arrow" size={16} /></span>
            </span>
          </Link>
        ))}
      </div>

      <div className="sol-index">
        <Reveal className="sol-index-media" >
          <div className="sol-index-frame" aria-hidden="true">
            {rest.map((s) => (
              <img key={s.slug} src={s.image} srcSet={srcSet(s.image)} sizes="40vw" alt="" data-on={s.slug === current.slug} width={1264} height={848} loading="lazy" />
            ))}
            <span className="sol-index-cap">{current.example.name} · {current.example.kind}</span>
          </div>
        </Reveal>
        <ol className="sol-rows">
          {rest.map((s, i) => (
            <li key={s.slug}>
              <Link href={`/solutions/${s.slug}/`} className="sol-row" data-on={s.slug === current.slug}
                onMouseEnter={() => setHover(s.slug)} onFocus={() => setHover(s.slug)} data-testid={`solution-row-${s.slug}`}>
                <span className="sol-row-num">0{i + 3}</span>
                <span className="sol-row-name">{s.name}</span>
                <span className="sol-row-text">{s.intro}</span>
                <img className="sol-row-thumb" src={thumb(s.image)} alt="" width={320} height={214} loading="lazy" />
                <Icon name="arrow" className="sol-row-arrow" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
