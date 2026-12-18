"use client";
import { useId, useState } from "react";
import type { Faq } from "@/content/faq";

export function FaqList({ items, testid = "faq" }: { items: Faq[]; testid?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <div className="faq" data-testid={testid}>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="faq-item" data-open={isOpen}>
            <h3>
              <button aria-expanded={isOpen} aria-controls={`${id}-${i}`} id={`${id}-b${i}`} onClick={() => setOpen(isOpen ? null : i)} data-testid={`${testid}-q-${i}`}>
                <span className="faq-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="faq-q">{f.q}</span>
                <span className="plus" aria-hidden="true" />
              </button>
            </h3>
            <div id={`${id}-${i}`} role="region" aria-labelledby={`${id}-b${i}`} className="faq-a" data-open={isOpen}>
              <div><p>{f.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
