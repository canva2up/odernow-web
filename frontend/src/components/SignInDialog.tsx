"use client";
import { useEffect, useRef, useState } from "react";
import { integrations } from "@/content/site";

const options = [
  { id: "owner", title: "Merchant owner or manager", text: "Your merchant workspace for menus, staff, outlets and reports.", url: integrations.merchantSignInUrl },
  { id: "staff", title: "Staff member", text: "Service, kitchen and cashier views assigned by your business.", url: integrations.staffSignInUrl },
  { id: "recover", title: "I can't access my account", text: "Your business owner or OderNow support helps restore access.", url: null },
];

export function SignInDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [picked, setPicked] = useState<string | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) { setPicked(null); d.showModal(); window.__lenis?.stop(); }
    if (!open && d.open) d.close();
  }, [open]);

  const choice = options.find((o) => o.id === picked);

  return (
    <dialog ref={ref} className="dialog" onClose={() => { window.__lenis?.start(); onClose(); }} aria-labelledby="signin-title" data-testid="signin-dialog">
      <div className="dialog-head">
        <p className="eyebrow">Merchant Sign In</p>
        <button className="dialog-close" onClick={onClose} aria-label="Close sign in" data-testid="signin-close">×</button>
      </div>
      <h2 id="signin-title" className="h3">Who is signing in?</h2>
      <p className="muted small">This corporate preview never asks for passwords. Choose a path to see where it leads.</p>
      <ul className="choice-list">
        {options.map((o) => (
          <li key={o.id}>
            <button className="choice" aria-pressed={picked === o.id} onClick={() => setPicked(o.id)} data-testid={`signin-option-${o.id}`}>
              <b>{o.title}</b><span>{o.text}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="dialog-foot" aria-live="polite" data-testid="signin-result">
        {choice && choice.url && <a className="btn btn-primary" href={choice.url} rel="noopener">Continue to sign in</a>}
        {choice && !choice.url && choice.id !== "recover" && (
          <p className="notice">Preview only: the approved sign-in destination will be connected at integration. No credentials are collected on this website.</p>
        )}
        {choice?.id === "recover" && (
          <p className="notice">Ask your business owner to check your staff access, or contact OderNow merchant support through the <a href="/support/">support page</a>.</p>
        )}
      </div>
    </dialog>
  );
}
