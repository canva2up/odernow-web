const puppeteer = require("puppeteer-core");
const fs = require("fs");
const axeSrc = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const base = process.argv[2] || "http://localhost:4000";
const routes = ["/", "/about/", "/company/", "/products/", "/products/guest-ordering/", "/products/service-operations/", "/products/merchant-operations/", "/products/billing/", "/products/digital-storefronts/", "/products/multi-outlet/", "/products/printing-hardware/", "/products/insights/", "/solutions/", "/solutions/restaurants/", "/solutions/cafes-bakeries/", "/solutions/quick-service/", "/solutions/cloud-kitchens/", "/solutions/hotels/", "/solutions/multi-outlet/", "/solutions/takeaway-delivery/", "/pricing/", "/getting-started/", "/resources/", "/faq/", "/trust/", "/contact/", "/support/", "/legal/privacy/", "/legal/terms/", "/legal/legal-notice/", "/legal/cookies/", "/legal/contact/", "/legal/cancellations-refunds/", "/legal/delivery/", "/legal/review-drafts/", "/checkout/", "/quote/", "/404.html"];

(async () => {
  const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const summary = {};
  for (const w of [1440, 390]) {
    for (const r of routes) {
      const page = await browser.newPage();
      await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
      await page.setViewport({ width: w, height: 900 });
      await page.goto(base + r, { waitUntil: "networkidle0" });
      await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } window.scrollTo(0, 0); });
      await new Promise((r) => setTimeout(r, 400));
      await page.addScriptTag({ content: axeSrc });
      const res = await page.evaluate(async () => {
        const out = await window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] } });
        return out.violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, sample: v.nodes.map((n) => n.target.join(" ") + " :: " + (n.failureSummary || "").split("\n").slice(1, 2).join("")) }));
      });
      for (const v of res) {
        const k = `${v.id} [${v.impact}]`;
        summary[k] = summary[k] || { count: 0, pages: new Set(), sample: v.sample };
        summary[k].count += v.n; summary[k].pages.add(`${r}@${w}`);
      }
      await page.close();
    }
  }
  for (const [k, v] of Object.entries(summary)) {
    console.log(`\n${k} nodes=${v.count} pages=${v.pages.size}`);
    console.log("  e.g. " + [...v.pages].slice(0, 4).join(", "));
    [...new Set(v.sample.map(s=>s.replace(/:nth-child\(\d+\)/g,"").slice(0,200)))].forEach((s) => console.log("   - " + s.slice(0, 220)));
  }
  console.log("\nTOTAL rule types:", Object.keys(summary).length);
  await browser.close();
})();
