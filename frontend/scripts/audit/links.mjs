// Internal link + anchor check over the static export. Usage: node scripts/audit/links.mjs out
import fs from "node:fs";
import path from "node:path";

const root = process.argv[2] || "out";
const pages = [];
const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (f !== "_next") walk(p); } else if (f.endsWith(".html")) pages.push(p); } };
walk(root);
const ids = new Map();
const html = new Map();
for (const p of pages) { const s = fs.readFileSync(p, "utf8"); html.set(p, s); ids.set(p, new Set([...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))); }
const resolve = (href) => { const clean = href.split("#")[0].split("?")[0]; if (!clean) return null; const f = clean.endsWith("/") ? path.join(root, clean, "index.html") : path.join(root, clean); return f; };
let broken = 0, checked = 0, noindexMissing = 0;
for (const [p, s] of html) {
  if (!/<meta name="robots" content="noindex, nofollow"/.test(s)) { noindexMissing++; console.log("indexable?", p); }
  for (const [, href] of s.matchAll(/<a[^>]+href="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(href)) continue;
    checked++;
    const [base, hash] = href.split("#");
    const target = base ? resolve(base) : p;
    if (!target || !fs.existsSync(target)) { broken++; console.log("BROKEN", p, "->", href); continue; }
    if (hash && !ids.get(target)?.has(hash)) { broken++; console.log("MISSING ANCHOR", p, "->", href); }
  }
}
const external = new Set();
for (const s of html.values()) for (const [, u] of s.matchAll(/(?:src|href)="(https?:\/\/[^"/]+)/g)) external.add(u);
console.log(`pages=${pages.length} internal-links=${checked} broken=${broken} pages-without-noindex=${noindexMissing}`);
console.log("external origins linked:", [...external].join(", "));
