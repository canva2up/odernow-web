"use client";
import { useMemo, useState } from "react";
import { faqCats, faqs, type FaqCat } from "@/content/faq";
import { FaqList } from "./FaqList";

export function FaqExplorer() {
  const [cat, setCat] = useState<FaqCat | "All">("All");
  const [q, setQ] = useState("");
  const items = useMemo(() => {
    const t = q.trim().toLowerCase();
    return faqs.filter((f) => (cat === "All" || f.cat === cat) && (!t || `${f.q} ${f.a}`.toLowerCase().includes(t)));
  }, [cat, q]);
  return (
    <div className="faq-explorer" data-testid="faq-explorer">
      <div className="faq-tools">
        <label className="field faq-search">
          <span>Search questions</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="For example: printer, renewal, pickup" data-testid="faq-search" />
        </label>
        <div className="faq-cats" role="group" aria-label="Filter by category">
          {(["All", ...faqCats] as const).map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} data-testid={`faq-cat-${c.toLowerCase().replace(/[^a-z]+/g, "-")}`}>{c}</button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{items.length} questions shown</p>
      {items.length ? <FaqList key={`${cat}-${q}`} items={items} testid="faq-page" anchored /> : <p className="muted" data-testid="faq-empty">No questions match. Try another word, or <a className="link-btn" href="/contact/">ask us directly</a>.</p>}
    </div>
  );
}
