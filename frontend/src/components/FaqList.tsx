"use client";
import { useEffect, useId, useState } from "react";
import type { Faq } from "@/content/faq";

export const faqAnchor = (q: string) => q.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

// `anchored` gives each question a stable id, opens the one in the URL hash and shows a link to it.
export function FaqList({ items, testid = "faq", anchored = false }: { items: Faq[]; testid?: string; anchored?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  useEffect(() => {
    if (!anchored) return;
    const h = decodeURIComponent(window.location.hash.slice(1));
    const i = items.findIndex((f) => faqAnchor(f.q) === h);
    if (i >= 0) { setOpen(i); document.getElementById(h)?.scrollIntoView({ block: "start" }); }
  }, [anchored, items]);
  return (
    <div className="faq" data-testid={testid}>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="faq-item" data-open={isOpen} id={anchored ? faqAnchor(f.q) : undefined}>
            <h3>
              <button aria-expanded={isOpen} aria-controls={`${id}-${i}`} id={`${id}-b${i}`} onClick={() => setOpen(isOpen ? null : i)} data-testid={`${testid}-q-${i}`}>
                <span className="faq-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="faq-q">{f.q}</span>
                <span className="plus" aria-hidden="true" />
              </button>
            </h3>
            <div id={`${id}-${i}`} role="region" aria-labelledby={`${id}-b${i}`} className="faq-a" data-open={isOpen}>
              <div><p>{f.a}</p>{anchored && <a className="faq-link" href={`#${faqAnchor(f.q)}`} data-testid={`${testid}-link-${i}`}>Link to this answer</a>}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
