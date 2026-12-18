"use client";
import { useEffect, useRef, useState } from "react";
import { marqueeWords } from "@/content/site";

export function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = [...marqueeWords, ...marqueeWords];
  return (
    <div ref={ref} className="marquee" data-paused={paused || !visible} data-testid="editorial-marquee">
      <p className="sr-only">Designed for {marqueeWords.join(", ")}.</p>
      <div className="marquee-track" aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} className="marquee-item">
            {w}<i className="marquee-dot" />
          </span>
        ))}
      </div>
      <button className="marquee-toggle" onClick={() => setPaused((p) => !p)} aria-pressed={paused} data-testid="marquee-toggle">
        {paused ? "Play" : "Pause"}<span className="sr-only"> moving text</span>
      </button>
    </div>
  );
}
