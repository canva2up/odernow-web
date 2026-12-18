import { Reveal } from "./Reveal";

export const printerRows = [
  ["Browser printing", "Any printer the device's operating system can print to", "Verified in software and PDF output", "Layout depends on printer driver and paper settings"],
  ["Thermal 58 / 72 / 80 mm", "Receipt and kitchen roll printers", "Formats verified in software", "Physical acceptance per model not completed"],
  ["A4 / PDF", "Office printers, PDF save", "Verified in software and PDF output", "Not a statutory invoice format"],
  ["USB", "Printer attached to the merchant device", "Planned direct adapter", "Depends on OS and driver"],
  ["Bluetooth", "Portable thermal printers", "Planned direct adapter", "Pairing support varies by device"],
  ["Wi-Fi / Ethernet", "Network printers", "Planned direct adapter", "Requires local network configuration"],
  ["Cloud-to-local", "Routing from cloud to a local printer", "Planned", "Not available for live use"],
];

export function PrinterGuide() {
  return (
    <Reveal className="compare-wrap">
      <div className="table-scroll" role="region" tabIndex={0} aria-label="Printer compatibility guidance">
        <table className="compat" data-testid="printer-guide">
          <caption className="sr-only">Printer compatibility pathways and their status</caption>
          <thead><tr><th scope="col">Pathway</th><th scope="col">Typical hardware</th><th scope="col">Status</th><th scope="col">Limitations</th></tr></thead>
          <tbody>{printerRows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td></tr>)}</tbody>
        </table>
      </div>
    </Reveal>
  );
}

export const guides = [
  { t: "Preparing for onboarding", steps: ["List your outlets and their ordering modes", "Gather your current menu with variants and add-ons", "Note your staff roles and who needs access where", "Photograph key dishes in good, natural light"] },
  { t: "Setting up your menu well", steps: ["Group items into clear categories", "Use variants for sizes, modifiers for add-ons", "Write short, appetising descriptions", "Mark items unavailable rather than deleting them"] },
  { t: "Getting your kitchen ready", steps: ["Choose a browser-capable screen for the kitchen display", "Decide which stations see which items", "List your printers by model and connection", "Run a practice service before going live"] },
];
