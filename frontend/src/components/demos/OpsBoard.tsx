"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ease } from "../Reveal";

type Stage = 0 | 1 | 2;
interface Ticket { id: string; where: string; items: string[]; note?: string; mins: number; stage: Stage; source: string }

const seed: Ticket[] = [
  { id: "t1", where: "T7", items: ["1 × Ghee roast prawns", "2 × Kokum spritz"], note: "No onion", mins: 2, stage: 0, source: "QR" },
  { id: "t2", where: "P-214", items: ["2 × Paneer tikka roll", "1 × Lime soda"], mins: 6, stage: 1, source: "Pickup" },
  { id: "t3", where: "T3", items: ["2 × Appam", "1 × Vegetable stew"], mins: 11, stage: 1, source: "Waiter" },
  { id: "t4", where: "R304", items: ["1 × Masala dosa", "1 × Filter coffee"], mins: 14, stage: 2, source: "Room" },
];
const cols = ["New", "Preparing", "Ready"];
const roles = ["Guest", "Waiter", "Kitchen", "Cashier", "Owner"];

export function OpsBoard() {
  const [tickets, setTickets] = useState(seed);
  const [log, setLog] = useState<string[]>([]);
  const [role, setRole] = useState(2);

  const bump = (t: Ticket) => {
    if (t.stage < 2) {
      setTickets((all) => all.map((x) => (x.id === t.id ? { ...x, stage: (x.stage + 1) as Stage } : x)));
      setRole(2);
      setLog((l) => [`${t.where} moved to ${cols[t.stage + 1]}`, ...l].slice(0, 3));
    } else {
      setTickets((all) => all.filter((x) => x.id !== t.id));
      setRole(1);
      setLog((l) => [`${t.where} served · added to running bill`, ...l].slice(0, 3));
      setTimeout(() => setRole(3), 700);
    }
  };

  return (
    <div className="ops" data-testid="ops-board">
      <div className="ops-roles" aria-label="Who is acting">
        {roles.map((r, i) => <span key={r} data-on={i === role}>{r}</span>)}
      </div>
      <div className="ops-board">
        {cols.map((c, ci) => (
          <div key={c} className="ops-col" data-col={ci}>
            <p className="ops-col-head">{c}<span>{tickets.filter((t) => t.stage === ci).length}</span></p>
            <AnimatePresence initial={false}>
              {tickets.filter((t) => t.stage === ci).map((t) => (
                <motion.article key={t.id} layout className="ticket" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.35, ease }}>
                  <header><b>{t.where}</b><span>{t.source} · {t.mins} min</span></header>
                  <ul>{t.items.map((i) => <li key={i}>{i}</li>)}</ul>
                  {t.note && <p className="ticket-note">{t.note}</p>}
                  <button className="ticket-bump" onClick={() => bump(t)} data-testid={`kds-bump-${t.id}`}>
                    {t.stage === 0 ? "Start preparing" : t.stage === 1 ? "Mark ready" : "Mark served"}
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        ))}
      </div>
      <div className="ops-foot">
        <p aria-live="polite" className="ops-log">{log[0] ?? "Move a ticket to see the order travel between roles."}</p>
        <button className="btn btn-ghost-light" onClick={() => { setTickets(seed); setLog([]); setRole(2); }} data-testid="kds-reset">Reset demo</button>
      </div>
    </div>
  );
}
