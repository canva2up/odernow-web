"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Icon } from "../Icon";
import { StageScreen, stages } from "./StageScreens";
import { ease } from "../Reveal";

const STEP_MS = 3400;

export function Hero() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(true);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!reduce) setPlaying(true);
  }, [reduce]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    // Also pause while the browser tab is hidden.
    const vis = () => { if (document.hidden) setInView(false); else setInView(el.getBoundingClientRect().bottom > 0); };
    document.addEventListener("visibilitychange", vis);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", vis); };
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;
    const t = setTimeout(() => {
      if (active >= stages.length - 1) setPlaying(false);
      else setActive((a) => a + 1);
    }, active === 0 ? STEP_MS + 900 : STEP_MS);
    return () => clearTimeout(t);
  }, [playing, inView, active]);

  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 90]);
  const photoScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.04, 1.14]);

  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 });
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  const select = (i: number) => { setPlaying(false); setActive(i); };
  const replay = () => { setActive(0); setPlaying(true); };
  const s = stages[active];

  return (
    <section ref={root} className="hero" aria-labelledby="hero-title" data-testid="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="dot" /> Hospitality technology platform · India</p>
          <h1 id="hero-title" className="display hero-title">
            <span className="line"><span>Hospitality,</span></span>
            <span className="line"><span><em>connected.</em></span></span>
          </h1>
          <p className="hero-lede line-fade">Bring guest ordering, restaurant operations and business management together in one connected platform, built for the way hospitality actually works.</p>
          <div className="hero-actions line-fade">
            <Link href="/getting-started/" className="btn btn-primary btn-lg" data-testid="hero-get-started">Get Started <Icon name="arrow" size={18} /></Link>
            <Link href="/products/" className="btn btn-outline btn-lg" data-testid="hero-explore-products">Explore Products</Link>
          </div>
        </div>

        <div className="hero-visual" onPointerMove={onMove} onPointerLeave={onLeave}>
          <m.div className="hero-photo" style={{ y: photoY }}>
            <m.img src="/assets/images/hero-guest.webp" srcSet="/assets/images/hero-guest-320.webp 320w, /assets/images/hero-guest-640.webp 640w, /assets/images/hero-guest.webp 848w" sizes="(min-width: 900px) 34vw, 86vw" alt="A guest at a warm, contemporary restaurant browsing a merchant-branded menu on her phone" width={848} height={1264} style={{ scale: photoScale }} fetchPriority="high" />
            <span className="hero-photo-caption">Guest · Table 7</span>
          </m.div>
          <m.div className="hero-device" style={{ rotateX: rx, rotateY: ry }} initial={reduce ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.55, ease }}>
            <div className="device-chrome">
              <span className="device-dots"><i /><i /><i /></span>
              <span className="device-title">{s.surface}</span>
              <span className="tag-illustrative">Illustrative</span>
            </div>
            <div className="device-body" aria-live={playing ? "off" : "polite"}>
              <AnimatePresence initial={false}>
                <m.div key={s.id} className="device-screen" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10, position: "absolute" }} transition={{ duration: 0.45, ease }}>
                  <StageScreen id={s.id} />
                </m.div>
              </AnimatePresence>
            </div>
          </m.div>
          <svg className="hero-thread" viewBox="0 0 400 300" aria-hidden="true">
            <path d="M10 280 C 120 260, 160 120, 390 30" />
          </svg>
        </div>
      </div>

      <div className="container">
        <div className="stage-rail" data-testid="hero-stage-rail">
          <div className="stage-rail-head">
            <p className="stage-rail-label">The service loop <span className="muted">· select a stage</span></p>
            <button className="stage-control" onClick={playing ? () => setPlaying(false) : replay} data-testid="hero-stage-playpause">
              {playing ? <><PauseIcon /> Pause</> : <><ReplayIcon /> Replay</>}
            </button>
          </div>
          <ol className="stage-list" role="tablist" aria-label="Connected workflow stages" aria-orientation="horizontal">
            {stages.map((st, i) => (
              <li key={st.id} role="presentation">
                <button
                  role="tab"
                  aria-selected={i === active}
                  aria-controls="stage-detail"
                  className="stage-btn"
                  data-state={i < active ? "done" : i === active ? "active" : "next"}
                  onClick={() => select(i)}
                  onKeyDown={(e) => {
                    const tabs = e.currentTarget.closest('[role="tablist"]')?.querySelectorAll<HTMLElement>('[role="tab"]');
                    const move = (n: number) => { e.preventDefault(); select(n); tabs?.[n]?.focus(); };
                    if (e.key === "ArrowRight" || e.key === "ArrowDown") move((i + 1) % stages.length);
                    if (e.key === "ArrowLeft" || e.key === "ArrowUp") move((i - 1 + stages.length) % stages.length);
                    if (e.key === "Home") move(0);
                    if (e.key === "End") move(stages.length - 1);
                  }}
                  data-testid={`hero-stage-${st.id}`}
                >
                  <span className="stage-num">0{i + 1}</span>
                  <span className="stage-name">{st.label}</span>
                  <span className="stage-progress" aria-hidden="true">
                    <span style={{ animationDuration: `${i === 0 ? STEP_MS + 900 : STEP_MS}ms` }} data-run={i === active && playing && inView} />
                  </span>
                  <span className="stage-mobile-text">{st.text}</span>
                </button>
              </li>
            ))}
          </ol>
          <div id="stage-detail" className="stage-detail" role="tabpanel" aria-live={playing ? "off" : "polite"} data-testid="hero-stage-detail">
            <p className="stage-detail-title">{s.title}</p>
            <p className="stage-detail-text">{s.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const PauseIcon = () => <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 2h2v8H3zM7 2h2v8H7z" fill="currentColor" /></svg>;
const ReplayIcon = () => <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6a4 4 0 1 0 1.2-2.8M2 1.5V4h2.5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>;
