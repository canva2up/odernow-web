"use client";
import { m, useReducedMotion } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0, y = 28, className, as = "div" }: {
  children: React.ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "section" | "header";
}) {
  const reduce = useReducedMotion();
  const M = m[as];
  return (
    <M
      data-reveal
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </M>
  );
}

// Clipped media reveal: the wrapper is observed, the inner image unmasks.
export function MaskReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <m.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
      <m.div
        data-reveal
        className="mask-inner"
        variants={reduce ? undefined : { hidden: { clipPath: "inset(12% 8% 12% 8% round 28px)", scale: 1.06 }, show: { clipPath: "inset(0% 0% 0% 0% round 0px)", scale: 1 } }}
        transition={{ duration: 1.1, ease }}
      >
        {children}
      </m.div>
    </m.div>
  );
}
