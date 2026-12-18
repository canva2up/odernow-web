import { Reveal } from "../Reveal";
import { matrix, addOns, competitors } from "@/content/commercial";
import { publicOffers, formatINR } from "@/lib/commerce/engine";

export function PlanMatrix() {
  return (
    <Reveal className="compare-wrap">
      <div className="table-scroll" role="region" tabIndex={0} aria-label="Plan feature comparison">
        <table className="compare matrix" data-testid="plan-matrix">
          <caption>Recorded catalog baseline, shown for review. Every row is verified against the live catalog before publication.</caption>
          <thead><tr><th scope="col">Capability</th><th scope="col">Starter</th><th scope="col">Growth</th><th scope="col">Enterprise</th></tr></thead>
          {matrix.map((g) => (
            <tbody key={g.group}>
              <tr className="matrix-group"><th scope="rowgroup" colSpan={4}>{g.group}</th></tr>
              {g.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}{r.note && <small className="matrix-note">{r.note}</small>}</th>
                  {r.cells.map((c, i) => <td key={i} data-pending={c === "Verification pending"}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </Reveal>
  );
}

export function AddOnList() {
  return (
    <div className="factors" data-testid="addons">
      {addOns.map((a) => (
        <Reveal key={a.id} className="factor"><b>{a.title}</b><p>{a.text}</p><p className="addon-price">Priced in your quote</p></Reveal>
      ))}
    </div>
  );
}

export function OfferCards() {
  return (
    <div className="offers" data-testid="offers">
      {publicOffers.map((o) => (
        <Reveal key={o.id} className="offer">
          <span className="tag-illustrative">{o.cohort === "open" ? "Proposed · open cohort in this preview" : "Proposed · opens after the previous cohort"}</span>
          <h3 className="h4">{o.title}</h3>
          <p className="offer-value">{Math.round(o.percent * 100)}% off 12-month software</p>
          <p className="muted small">Up to {formatINR(o.capMinor)}. For new Starter or Growth subscriptions. {o.cohort === "open" ? "Only the open cohort can be redeemed." : "It can't be redeemed until the earlier cohort is full."} Places are counted by our server at launch; no counts are shown.</p>
          {process.env.NEXT_PUBLIC_SITE_MODE !== "public" && o.cohort === "open" && <p className="fine">Preview code: <code>{o.code}</code></p>}
        </Reveal>
      ))}
      <Reveal className="offer offer-dark">
        <span className="tag-illustrative">Standard term saving</span>
        <h3 className="h4">Commit longer, pay less</h3>
        <p className="offer-value">8% for 24 months · 12% for 36 months</p>
        <p className="small">Applied automatically to the term total. It replaces, and never stacks with, a 12-month offer.</p>
      </Reveal>
    </div>
  );
}

export function CompetitorNotes() {
  return (
    <Reveal className="compare-wrap">
      <div className="table-scroll" role="region" tabIndex={0} aria-label="Alternatives, as publicly described">
        <table className="compare" data-testid="competitors">
          <caption>Vendor-reported public information, checked on 18 December 2026. Not independent testing, not equivalent plans and not an endorsement. If something isn&apos;t mentioned, that doesn&apos;t mean the vendor lacks it.</caption>
          <thead><tr><th scope="col">Platform</th><th scope="col">Publicly described focus</th><th scope="col">Price basis</th><th scope="col">Public pricing information</th><th scope="col">Source</th></tr></thead>
          <tbody>
            {competitors.map((c) => (
              <tr key={c.name} data-own={!c.url}><th scope="row">{c.name}</th><td>{c.position}</td><td>{c.basis}</td><td>{c.pricing}</td><td>{c.url ? <a className="link-btn" href={c.url} target="_blank" rel="noopener noreferrer nofollow">Official page<span className="sr-only"> for {c.name} (opens in a new tab)</span></a> : "This page"}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </Reveal>
  );
}
