"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { productGroups, solutionLinks } from "@/content/site";
import { Wordmark } from "./Logo";
import { Icon } from "./Icon";
import { SignInDialog } from "./SignInDialog";

type Menu = "products" | "solutions" | null;

export function Header() {
  const [open, setOpen] = useState<Menu>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [signIn, setSignIn] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      if (mobile) {
        setMobile(false);
        triggerRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [mobile]);

  useEffect(() => {
    document.documentElement.classList.toggle("scroll-locked", mobile);
    if (mobile) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [mobile]);

  const toggle = useCallback((m: Menu) => setOpen((cur) => (cur === m ? null : m)), []);
  const solid = scrolled || open !== null || mobile;

  return (
    <>
      <header className="site-header" data-solid={solid} data-testid="site-header">
        <div className="header-inner" ref={navRef}>
          <Link href="/" className="header-logo" aria-label="OderNow home" data-testid="nav-logo-link">
            <Wordmark />
          </Link>

          <nav className="primary-nav" aria-label="Primary">
            <ul>
              <li>
                <button className="nav-link" aria-expanded={open === "products"} aria-controls="mega-products" onClick={() => toggle("products")} data-testid="nav-products-button">
                  Products <Chevron />
                </button>
              </li>
              <li>
                <button className="nav-link" aria-expanded={open === "solutions"} aria-controls="mega-solutions" onClick={() => toggle("solutions")} data-testid="nav-solutions-button">
                  Solutions <Chevron />
                </button>
              </li>
              <li><Link className="nav-link" href="/pricing/" data-testid="nav-pricing-link">Pricing</Link></li>
              <li><Link className="nav-link" href="/resources/" data-testid="nav-resources-link">Resources</Link></li>
              <li><Link className="nav-link" href="/company/" data-testid="nav-company-link">Company</Link></li>
            </ul>
          </nav>

          <div className="header-actions">
            <button className="btn btn-quiet" onClick={() => setSignIn(true)} data-testid="nav-signin-button">Merchant Sign In</button>
            <Link className="btn btn-primary" href="/getting-started/" data-testid="nav-get-started-button">Get Started</Link>
          </div>

          <button ref={triggerRef} className="menu-trigger" aria-expanded={mobile} aria-controls="mobile-nav" onClick={() => setMobile((m) => !m)} data-testid="mobile-menu-trigger">
            <span className="sr-only">{mobile ? "Close menu" : "Open menu"}</span>
            <span className="burger" data-open={mobile} aria-hidden="true"><i /><i /></span>
          </button>

          <MegaPanel id="mega-products" open={open === "products"} label="Products">
            <div className="mega-grid">
              {productGroups.map((g) => (
                <div key={g.title} className="mega-col">
                  <p className="mega-title">{g.title}</p>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it.label}>
                        <Link href={it.href} className="mega-link" data-testid={`mega-${slug(it.label)}`}>
                          <Icon name={it.icon} />
                          <span><b>{it.label}</b><small>{it.desc}</small></span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <Link href="/products/" className="mega-feature" data-testid="mega-products-overview">
                <span className="mega-feature-img" style={{ backgroundImage: "url(/assets/images/kitchen.webp)" }} />
                <span className="mega-feature-text">
                  <small>The connected platform</small>
                  <b>See how guest, kitchen and business connect</b>
                  <span className="link-arrow">Explore all products <Icon name="arrow" size={16} /></span>
                </span>
              </Link>
            </div>
          </MegaPanel>

          <MegaPanel id="mega-solutions" open={open === "solutions"} label="Solutions">
            <div className="mega-grid mega-grid-solutions">
              <ul className="mega-solutions-list">
                {solutionLinks.map((it) => (
                  <li key={it.label}>
                    <Link href={it.href} className="mega-link" data-testid={`mega-solution-${slug(it.label)}`}>
                      <Icon name={it.icon} />
                      <span><b>{it.label}</b><small>{it.desc}</small></span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/solutions/" className="mega-feature" data-testid="mega-solutions-overview">
                <span className="mega-feature-img" style={{ backgroundImage: "url(/assets/images/hotel.webp)" }} />
                <span className="mega-feature-text">
                  <small>By business type</small>
                  <b>A different operational story for every kind of hospitality</b>
                  <span className="link-arrow">All solutions <Icon name="arrow" size={16} /></span>
                </span>
              </Link>
            </div>
          </MegaPanel>
        </div>
      </header>

      <MobileNav open={mobile} onClose={() => { setMobile(false); triggerRef.current?.focus(); }} onSignIn={() => { setMobile(false); setSignIn(true); }} />
      <SignInDialog open={signIn} onClose={() => setSignIn(false)} />
    </>
  );
}

function MegaPanel({ id, open, label, children }: { id: string; open: boolean; label: string; children: React.ReactNode }) {
  return (
    <div id={id} className="mega" data-open={open} role="region" aria-label={`${label} menu`} hidden={!open}>
      <div className="mega-inner">{children}</div>
    </div>
  );
}

function MobileNav({ open, onClose, onSignIn }: { open: boolean; onClose: () => void; onSignIn: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [group, setGroup] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("button, a")?.focus();
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !panel) return;
      const f = Array.from(panel.querySelectorAll<HTMLElement>("a, button")).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", trap);
    return () => document.removeEventListener("keydown", trap);
  }, [open]);

  const groups = [
    { id: "products", label: "Products", items: productGroups.flatMap((g) => g.items.map((i) => ({ ...i, group: g.title }))) },
    { id: "solutions", label: "Solutions", items: solutionLinks.map((i) => ({ ...i, group: "" })) },
  ];

  return (
    <div id="mobile-nav" ref={panelRef} className="mobile-nav" data-open={open} hidden={!open} role="dialog" aria-modal="true" aria-label="Site menu" data-lenis-prevent data-testid="mobile-nav">
      <div className="mobile-nav-top">
        <Wordmark />
        <button className="mobile-close" onClick={onClose} data-testid="mobile-nav-close">Close</button>
      </div>
      <ul className="mobile-groups">
        {groups.map((g) => (
          <li key={g.id}>
            <button className="mobile-group-btn" aria-expanded={group === g.id} onClick={() => setGroup(group === g.id ? null : g.id)} data-testid={`mobile-group-${g.id}`}>
              {g.label}<span className="plus" aria-hidden="true" />
            </button>
            <div className="mobile-sub" data-open={group === g.id}>
              <div>
                <ul>
                  {g.items.map((it, i) => (
                    <li key={it.label + i}>
                      <Link href={it.href} className="mobile-sub-link" tabIndex={group === g.id ? 0 : -1}>
                        <Icon name={it.icon} /><span><b>{it.label}</b><small>{it.desc}</small></span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
        <li><Link href="/pricing/" className="mobile-group-btn">Pricing</Link></li>
        <li><Link href="/resources/" className="mobile-group-btn">Resources</Link></li>
        <li><Link href="/company/" className="mobile-group-btn">Company</Link></li>
        <li><Link href="/contact/" className="mobile-group-btn">Contact</Link></li>
      </ul>
      <div className="mobile-actions">
        <Link href="/getting-started/" className="btn btn-primary btn-lg" data-testid="mobile-get-started">Get Started</Link>
        <button className="btn btn-outline btn-lg" onClick={onSignIn} data-testid="mobile-signin">Merchant Sign In</button>
      </div>
    </div>
  );
}

const Chevron = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className="chev"><path d="M2 4l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
);

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
