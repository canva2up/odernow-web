"use client";
import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";

const H = 120;
const buildPath = (w: number) => {
  const a = w / 6, b = w / 2, c = (5 * w) / 6, k = w / 9, m = H / 2;
  return `M${a} ${m} C ${a + k} ${m - 46}, ${b - k} ${m + 46}, ${b} ${m} C ${b + k} ${m - 46}, ${c - k} ${m + 46}, ${c} ${m}`;
};

const stations = [
  { id: "guest", role: "Guest's phone", title: "Order placed", text: "Table 7 orders ghee roast prawns with a no-onion note." },
  { id: "kitchen", role: "Kitchen screen", title: "Ticket prepared", text: "The same order arrives on the kitchen display, note intact." },
  { id: "owner", role: "Owner's reports", title: "Counted in the day", text: "Once served and billed, it shows up in today's operational report." },
];
const kdsStates = ["New", "Preparing", "Ready"];

export function OrderJourney() {
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [p, setP] = useState(reduce ? 1 : 0);
  const [dot, setDot] = useState({ x: 0, y: H / 2 });
  const [width, setWidth] = useState(1200);
  const band = useRef<HTMLDivElement>(null);
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const on = () => setDesktop(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const el = band.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.max(300, e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = pathRef.current;
    if (!el || !desktop) return;
    const pt = el.getPointAtLength(el.getTotalLength() * p);
    setDot({ x: pt.x, y: pt.y });
  }, [p, width, desktop]);

  const { scrollYProgress } = useScroll({ target: root, offset: ["start 0.8", "end 0.75"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  useMotionValueEvent(smooth, "change", (v) => {
    if (reduce) return;
    setP(Math.min(1, Math.max(0, v)));
  });

  useEffect(() => {
    if (reduce) setP(1);
  }, [reduce]);

  const active = p >= 0.92 ? 2 : p >= 0.42 ? 1 : 0;
  const kds = p < 0.5 ? 0 : p < 0.7 ? 1 : 2;
  const orders = active === 2 ? 48 : 47;

  return (
    <div ref={root} className="journey" data-testid="order-journey">
      <div className="journey-head">
        <p className="eyebrow">Follow one order</p>
        <p className="h3">From a guest's phone to the kitchen to the owner's reports, without being typed twice.</p>
        <span className="tag-illustrative">Illustrative · fictional data</span>
      </div>

      <div className="journey-track">
        <div className="journey-band" ref={band} aria-hidden="true">
          <svg className="journey-svg" viewBox={`0 0 ${width} ${H}`}>
            <path d={buildPath(width)} className="journey-base" />
            <path ref={pathRef} d={buildPath(width)} className="journey-line" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
          </svg>
          {desktop && <span className="journey-dot" style={{ left: dot.x, top: dot.y }} />}
        </div>
        <span className="journey-vline" aria-hidden="true"><i style={{ transform: `scaleY(${p})` }} /></span>

        <ol className="journey-stations">
          {stations.map((s, i) => (
            <li key={s.id} className="station" data-on={i <= active} data-current={i === active} data-testid={`journey-station-${s.id}`}>
              <span className="station-node" aria-hidden="true">{i + 1}</span>
              <div className="station-card">
                <p className="station-role">{s.role}</p>
                <div className="station-ui" aria-hidden="true">
                  {s.id === "guest" && (
                    <div className="sj-phone">
                      <p><b>Saffron &amp; Salt</b><small>Table 7</small></p>
                      <p className="sj-item"><span>Ghee roast prawns</span><span>₹480</span></p>
                      <p className="sj-note">Note: no onion</p>
                      <p className="sj-btn">Order placed · 19:02</p>
                    </div>
                  )}
                  {s.id === "kitchen" && (
                    <div className="sj-kds">
                      <p><b>T7</b><span>{kdsStates[kds]}</span></p>
                      <p>1 × Ghee roast prawns</p>
                      <p className="sj-note">No onion</p>
                      <span className="sj-bar"><i style={{ width: `${((kds + 1) / 3) * 100}%` }} /></span>
                    </div>
                  )}
                  {s.id === "owner" && (
                    <div className="sj-rep">
                      <p className="sj-kpi"><small>Orders today</small><b>{orders}</b></p>
                      <p className="sj-item"><span>Ghee roast prawns</span><span>{active === 2 ? 15 : 14}</span></p>
                      <p className="sj-item"><span>Appam &amp; stew</span><span>11</span></p>
                    </div>
                  )}
                </div>
                <h3 className="h4">{s.title}</h3>
                <p className="station-text">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
