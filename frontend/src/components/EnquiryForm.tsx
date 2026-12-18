"use client";
import { useEffect, useState } from "react";

type Field = "business" | "type" | "outlets" | "region" | "name" | "email" | "phone";
type Values = Record<Field, string> & { interests: string[]; method: string; consent: boolean };
const empty: Values = { business: "", type: "", outlets: "", region: "", name: "", email: "", phone: "", interests: [], method: "email", consent: false };
const synthetic: Values = { business: "TEST Saffron & Salt (synthetic)", type: "Restaurant", outlets: "2–5", region: "India", name: "Synthetic Tester", email: "synthetic.tester@example.com", phone: "+91 00000 00000", interests: ["Guest ordering", "Kitchen display"], method: "email", consent: true };
const interestsList = ["Guest ordering", "Kitchen display", "Billing and printing", "Merchant workspace", "Multi-outlet", "Room service"];

const kinds = {
  prospect: { label: "New business enquiry", intro: "Tell us about your business and what you'd like to explore." },
  support: { label: "Merchant support", intro: "Existing merchants: describe your business so support can find you. Never include passwords." },
  partner: { label: "Partnership enquiry", intro: "Hardware, integration or channel partners: tell us what you have in mind." },
} as const;
export type EnquiryKind = keyof typeof kinds;

function validate(v: Values): Partial<Record<Field | "consent" | "interests", string>> {
  const e: Partial<Record<Field | "consent" | "interests", string>> = {};
  if (v.business.trim().length < 2) e.business = "Enter your business name.";
  if (!v.type) e.type = "Choose a business type.";
  if (!v.outlets) e.outlets = "Choose the number of outlets.";
  if (!v.region.trim()) e.region = "Enter your country or region.";
  if (v.name.trim().length < 2) e.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = "Enter a valid email address, like name@business.com.";
  if (v.method === "phone" && v.phone.replace(/\D/g, "").length < 8) e.phone = "Enter a phone number, or choose email.";
  if (!v.consent) e.consent = "Please confirm you've read the privacy information.";
  return e;
}

export function EnquiryForm({ showKinds = false }: { showKinds?: boolean }) {
  const [kind, setKind] = useState<EnquiryKind>("prospect");
  const [v, setV] = useState<Values>(empty);
  const [touched, setTouched] = useState<Partial<Record<string, boolean>>>({});
  const [state, setState] = useState<"idle" | "loading" | "error" | "done">("idle");
  const [simulateError, setSimulateError] = useState(false);
  // Links such as /contact/?type=support open the matching enquiry type.
  useEffect(() => {
    if (!showKinds) return;
    const t = new URLSearchParams(window.location.search).get("type");
    if (t && t in kinds) setKind(t as EnquiryKind);
  }, [showKinds]);
  const errors = validate(v);
  const show = (f: string) => (touched[f] || state !== "idle") && errors[f as Field];

  const set = (f: keyof Values, val: string | boolean | string[]) => setV((s) => ({ ...s, [f]: val }));
  const blur = (f: string) => setTouched((t) => ({ ...t, [f]: true }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(Object.fromEntries(Object.keys(empty).map((k) => [k, true])));
    if (Object.keys(errors).length) { setState("idle"); document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus(); return; }
    setState("loading");
    // Demonstration only: nothing leaves the browser and nothing is stored.
    setTimeout(() => setState(simulateError ? "error" : "done"), 1400);
  };

  if (state === "done") {
    return (
      <div className="form-done" role="status" tabIndex={-1} ref={(el) => { el?.focus({ preventScroll: false }); }} data-testid="enquiry-synthetic-complete">
        <p className="eyebrow">Synthetic completion</p>
        <h3 className="h3">Demonstration finished. Nothing was sent.</h3>
        <p>This preview has no submission endpoint. Your details were not transmitted, stored or received by anyone. Once an approved enquiry destination is connected, this screen will confirm real delivery.</p>
        <button className="btn btn-outline" onClick={() => { setV(empty); setTouched({}); setState("idle"); }} data-testid="enquiry-reset">Start again</button>
      </div>
    );
  }

  const disabled = state === "loading";
  const F = ({ f, label, type = "text", auto, req = true }: { f: Field; label: string; type?: string; auto?: string; req?: boolean }) => (
    <div className="field" data-invalid={!!show(f)} data-valid={touched[f] && !errors[f] && !!v[f]}>
      <label htmlFor={`f-${f}`}>{label}{req && <span aria-hidden="true"> *</span>}</label>
      <input id={`f-${f}`} type={type} value={v[f]} autoComplete={auto} disabled={disabled} aria-invalid={!!show(f)} aria-describedby={show(f) ? `e-${f}` : undefined}
        onChange={(e) => set(f, e.target.value)} onBlur={() => blur(f)} data-testid={`enquiry-${f}`} />
      {show(f) && <p className="field-error" id={`e-${f}`}>{errors[f]}</p>}
    </div>
  );

  return (
    <form className="enquiry" onSubmit={submit} noValidate data-testid="enquiry-form">
      <div className="form-banner" role="note">
        <b>Design demonstration.</b> This form is not connected. Use synthetic details only; nothing is sent or saved.
        <button type="button" className="link-btn" onClick={() => { setV(synthetic); setTouched({}); }} data-testid="enquiry-fill-synthetic">Fill with synthetic data</button>
      </div>

      {showKinds && (
        <fieldset className="kinds">
          <legend className="sr-only">Enquiry type</legend>
          {(Object.keys(kinds) as EnquiryKind[]).map((k) => (
            <label key={k} className="kind" data-checked={kind === k}>
              <input type="radio" name="kind" checked={kind === k} onChange={() => setKind(k)} data-testid={`enquiry-kind-${k}`} />
              {kinds[k].label}
            </label>
          ))}
        </fieldset>
      )}
      <p className="muted">{kinds[kind].intro}</p>

      <div className="form-grid">
        {F({ f: "business", label: "Business name", auto: "organization" })}
        <div className="field" data-invalid={!!show("type")}>
          <label htmlFor="f-type">Business type<span aria-hidden="true"> *</span></label>
          <select id="f-type" value={v.type} disabled={disabled} aria-invalid={!!show("type")} aria-describedby={show("type") ? "e-type" : undefined} onChange={(e) => set("type", e.target.value)} onBlur={() => blur("type")} data-testid="enquiry-type">
            <option value="">Select…</option>
            {["Restaurant", "Café or bakery", "Quick service or food court", "Cloud kitchen", "Hotel or resort", "Restaurant group", "Other"].map((o) => <option key={o}>{o}</option>)}
          </select>
          {show("type") && <p className="field-error" id="e-type">{errors.type}</p>}
        </div>
        <div className="field" data-invalid={!!show("outlets")}>
          <label htmlFor="f-outlets">Number of outlets<span aria-hidden="true"> *</span></label>
          <select id="f-outlets" value={v.outlets} disabled={disabled} aria-invalid={!!show("outlets")} aria-describedby={show("outlets") ? "e-outlets" : undefined} onChange={(e) => set("outlets", e.target.value)} onBlur={() => blur("outlets")} data-testid="enquiry-outlets">
            <option value="">Select…</option>
            {["1", "2–5", "6–20", "More than 20"].map((o) => <option key={o}>{o}</option>)}
          </select>
          {show("outlets") && <p className="field-error" id="e-outlets">{errors.outlets}</p>}
        </div>
        {F({ f: "region", label: "Country or region", auto: "country-name" })}
        {F({ f: "name", label: "Your name", auto: "name" })}
        {F({ f: "email", label: "Work email", type: "email", auto: "email" })}
        {F({ f: "phone", label: "Phone", type: "tel", auto: "tel", req: v.method === "phone" })}
        <fieldset className="field">
          <legend>Preferred contact method</legend>
          <div className="radios">
            {["email", "phone"].map((m) => (
              <label key={m}><input type="radio" name="method" checked={v.method === m} disabled={disabled} onChange={() => set("method", m)} data-testid={`enquiry-method-${m}`} /> {m === "email" ? "Email" : "Phone"}</label>
            ))}
          </div>
        </fieldset>
      </div>

      <fieldset className="interests">
        <legend>Areas of interest</legend>
        <div className="chips">
          {interestsList.map((i) => {
            const on = v.interests.includes(i);
            return (
              <label key={i} className="chip" data-on={on}>
                <input type="checkbox" checked={on} disabled={disabled} onChange={() => set("interests", on ? v.interests.filter((x) => x !== i) : [...v.interests, i])} />
                {i}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="field consent" data-invalid={!!show("consent")}>
        <label className="check">
          <input type="checkbox" checked={v.consent} disabled={disabled} aria-invalid={!!show("consent")} aria-describedby="privacy-info" onChange={(e) => set("consent", e.target.checked)} data-testid="enquiry-consent" />
          <span>I understand how my details would be used to respond to this enquiry.</span>
        </label>
        <p id="privacy-info" className="small muted">In the live version, details are used only to respond to your enquiry, as described in the approved Privacy notice. This preview sends nothing.</p>
        {show("consent") && <p className="field-error">{errors.consent}</p>}
      </div>

      {state === "error" && (
        <div className="form-error" role="alert" data-testid="enquiry-error-demo">
          <b>Error demonstration.</b> This is how a failed delivery would be shown. Nothing was sent. <button type="button" className="link-btn" onClick={() => setState("idle")}>Dismiss</button>
        </div>
      )}

      <div className="form-actions">
        <button type="submit" className="btn btn-primary btn-lg" disabled={disabled} data-testid="enquiry-form-submit-button">
          {disabled ? <><span className="spinner" aria-hidden="true" /> Demonstrating…</> : "Run demonstration"}
        </button>
        <label className="check small">
          <input type="checkbox" checked={simulateError} onChange={(e) => setSimulateError(e.target.checked)} data-testid="enquiry-simulate-error" />
          <span>Show error state</span>
        </label>
      </div>
    </form>
  );
}
