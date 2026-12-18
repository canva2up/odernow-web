"use client";
import { useEffect, useState } from "react";
import { PRICE_BOOK_VERSION } from "@/lib/commerce/engine";
import { allIds, groups, type Decision } from "./approvalData";

type Choice = "approve" | "change" | "hold";
type Marks = Record<string, { c?: Choice; n?: string }>;
const KEY = `odn-approval-${PRICE_BOOK_VERSION}`;
const choices: { v: Choice; label: string }[] = [{ v: "approve", label: "Approve" }, { v: "change", label: "Change" }, { v: "hold", label: "Hold" }];

function Row({ r, m, onChange }: { r: Decision; m: Marks[string] | undefined; onChange: (v: Marks[string]) => void }) {
  return (
    <tr data-choice={m?.c ?? "open"} data-testid={`ap-row-${r.id}`}>
      <th scope="row">{r.item}</th>
      <td>{r.proposal}{r.note && <small>{r.note}</small>}</td>
      <td className="ap-choose">
        <div role="radiogroup" aria-label={`Decision for ${r.item}`} className="ap-choices">
          {choices.map((c) => (
            <label key={c.v} data-on={m?.c === c.v}>
              <input type="radio" name={r.id} checked={m?.c === c.v} onChange={() => onChange({ ...m, c: c.v })} data-testid={`ap-${r.id}-${c.v}`} />
              {c.label}
            </label>
          ))}
        </div>
        <input className="ap-note" aria-label={`Note for ${r.item}`} placeholder="Note" value={m?.n ?? ""} onChange={(e) => onChange({ ...m, n: e.target.value })} data-testid={`ap-${r.id}-note`} />
        {m?.c && <button type="button" className="link-btn ap-undo" onClick={() => onChange({ ...m, c: undefined })} data-testid={`ap-${r.id}-clear`}>Mark as open</button>}
      </td>
    </tr>
  );
}

export function ApprovalSheet() {
  const [marks, setMarks] = useState<Marks>({});
  const [ready, setReady] = useState(false);
  const [today, setToday] = useState("");

  useEffect(() => {
    try { setMarks(JSON.parse(localStorage.getItem(KEY) ?? "{}") as Marks); } catch { /* start empty */ }
    setToday(new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }));
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(KEY, JSON.stringify(marks)); } catch { /* storage unavailable */ }
  }, [ready, marks]);

  const count = (c: Choice) => allIds.filter((id) => marks[id]?.c === c).length;
  const open = allIds.length - count("approve") - count("change") - count("hold");
  const reset = () => { if (window.confirm("Clear all decisions and notes on this sheet?")) setMarks({}); };

  return (
    <div className="ap" data-testid="approval-sheet">
      <div className="ap-bar">
        <dl className="ap-tally" aria-live="polite" data-testid="ap-tally">
          <div><dt>Approved</dt><dd>{count("approve")}</dd></div>
          <div><dt>Change</dt><dd>{count("change")}</dd></div>
          <div><dt>Hold</dt><dd>{count("hold")}</dd></div>
          <div><dt>Open</dt><dd>{open}</dd></div>
        </dl>
        <div className="ap-actions">
          <button type="button" className="btn btn-primary" onClick={() => window.print()} data-testid="ap-print">Print or save PDF</button>
          <button type="button" className="btn btn-outline" onClick={reset} data-testid="ap-reset">Clear decisions</button>
        </div>
      </div>

      {groups.map((g) => (
        <section key={g.id} className="ap-group" aria-labelledby={`ap-${g.id}`}>
          <h2 id={`ap-${g.id}`} className="ap-h">{g.title}</h2>
          {g.intro && <p className="fine">{g.intro}</p>}
          <div className="table-scroll" role="region" aria-labelledby={`ap-${g.id}`} tabIndex={0}>
            <table className="compare ap-table">
              <thead><tr><th scope="col">Item</th><th scope="col">Proposal</th><th scope="col">Decision</th></tr></thead>
              <tbody>{g.rows.map((r) => <Row key={r.id} r={r} m={marks[r.id]} onChange={(v) => setMarks((x) => ({ ...x, [r.id]: v }))} />)}</tbody>
            </table>
          </div>
        </section>
      ))}

      <footer className="ap-sign">
        <p><span>Reviewed by</span><span className="ap-line" /></p>
        <p><span>Date</span><span className="ap-line">{today}</span></p>
        <p className="fine">Price book {PRICE_BOOK_VERSION}. Decisions are saved only in this browser and are not an approval record until signed. This sheet is not a price approval, policy or launch authorisation.</p>
      </footer>
    </div>
  );
}
