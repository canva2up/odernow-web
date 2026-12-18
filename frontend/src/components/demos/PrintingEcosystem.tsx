"use client";
import { useState } from "react";
import { statusLabel, statusTone, type CapabilityKey } from "@/content/availability";

const pathways: { name: string; text: string; key: CapabilityKey }[] = [
  { name: "Browser printing", text: "Print dialog from the merchant browser.", key: "browserPrinting" },
  { name: "USB", text: "Printer attached to the merchant device.", key: "hardwareAdapters" },
  { name: "Bluetooth", text: "Paired portable thermal printers.", key: "hardwareAdapters" },
  { name: "Wi-Fi / Ethernet", text: "Printers on the local network.", key: "hardwareAdapters" },
  { name: "Cloud-to-local", text: "Documents routed from cloud to a local printer.", key: "cloudToLocalPrinting" },
  { name: "Automatic kitchen printing", text: "KOTs printed as orders arrive.", key: "autoKitchenPrinting" },
];

type Doc = "kot" | "bill" | "receipt";
const widths = { "58": 200, "72": 236, "80": 260, A4: 330 } as const;
type W = keyof typeof widths;

export function PrintingEcosystem() {
  const [doc, setDoc] = useState<Doc>("kot");
  const [w, setW] = useState<W>("80");
  return (
    <div className="print" data-testid="printing-ecosystem">
      <div className="print-diagram">
        <ol className="print-chain" aria-label="How a document reaches a printer">
          <li><b>Cloud platform</b><span>Prepares a print-ready document</span></li>
          <li><b>Merchant device</b><span>Browser on a phone, tablet or computer</span></li>
          <li><b>Connection pathway</b><span>Depends on printer, OS and transport</span></li>
          <li><b>Printer</b><span>Thermal roll or A4</span></li>
        </ol>
        <ul className="print-paths">
          {pathways.map((p) => (
            <li key={p.name}>
              <span><b>{p.name}</b><small>{p.text}</small></span>
              <em data-tone={statusTone(p.key)}>{statusLabel(p.key)}</em>
            </li>
          ))}
        </ul>
        <p className="print-disclaimer">Printing software and PDF output have been verified; that is not physical acceptance of any printer. OderNow does not guarantee every printer will work.</p>
      </div>

      <div className="print-preview">
        <div className="print-controls">
          <div role="radiogroup" aria-label="Document type">
            {([["kot", "Kitchen ticket"], ["bill", "Running bill"], ["receipt", "Customer receipt"]] as const).map(([k, l]) => (
              <button key={k} role="radio" aria-checked={doc === k} onClick={() => setDoc(k)} data-testid={`print-doc-${k}`}>{l}</button>
            ))}
          </div>
          <div role="radiogroup" aria-label="Paper format">
            {(Object.keys(widths) as W[]).map((k) => (
              <button key={k} role="radio" aria-checked={w === k} onClick={() => setW(k)} data-testid={`print-width-${k}`}>{k === "A4" ? "A4/PDF" : `${k} mm`}</button>
            ))}
          </div>
        </div>
        <div className="paper-wrap">
          <div className="paper" style={{ width: widths[w] }} data-a4={w === "A4"} aria-live="polite">
            {doc === "kot" && (<>
              <p className="p-c"><b>KOT · Kitchen</b></p>
              <p className="p-c">Table 7 · 19:03 · #0412</p>
              <hr />
              <p><b>1</b> Ghee roast prawns</p>
              <p className="p-i">— no onion</p>
              <p><b>2</b> Kokum spritz</p>
              <hr />
              <p className="p-c p-s">No prices or guest details on kitchen tickets</p>
            </>)}
            {doc === "bill" && (<>
              <p className="p-c"><b>Saffron &amp; Salt</b></p>
              <p className="p-c">Running bill · Table 7</p>
              <hr />
              <p className="p-r"><span>Ghee roast prawns</span><span>480</span></p>
              <p className="p-r"><span>Kokum spritz × 2</span><span>360</span></p>
              <hr />
              <p className="p-r"><b>Running total</b><b>840</b></p>
              <p className="p-c p-s">Not a paid receipt</p>
            </>)}
            {doc === "receipt" && (<>
              <p className="p-c"><b>Saffron &amp; Salt</b></p>
              <p className="p-c">Customer receipt · Table 7</p>
              <hr />
              <p className="p-r"><span>Ghee roast prawns</span><span>480</span></p>
              <p className="p-r"><span>Kokum spritz × 2</span><span>360</span></p>
              <hr />
              <p className="p-r"><b>Settled</b><b>840</b></p>
              <p className="p-c p-s">Fictional sample · format illustrative</p>
            </>)}
          </div>
        </div>
      </div>
    </div>
  );
}
