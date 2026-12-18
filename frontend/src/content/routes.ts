import { products } from "./products";
import { solutions } from "./solutions";
import { legalPages } from "./site";

// Full candidate inventory. Every route is "proposed" until engineering approves it.
export const candidateRoutes: { path: string; status: "existing-preserve" | "proposed" | "review-only" }[] = [
  { path: "/", status: "existing-preserve" },
  ...["/about/", "/company/", "/products/", "/solutions/", "/pricing/", "/getting-started/", "/resources/", "/faq/", "/trust/", "/contact/", "/support/"].map((path) => ({ path, status: "proposed" as const })),
  ...products.map((p) => ({ path: `/products/${p.slug}/`, status: "proposed" as const })),
  ...solutions.map((s) => ({ path: `/solutions/${s.slug}/`, status: "proposed" as const })),
  ...legalPages.map((l) => ({ path: `/legal/${l.slug}/`, status: "review-only" as const })),
  { path: "/legal/review-drafts/", status: "review-only" },
  { path: "/checkout/", status: "review-only" },
  { path: "/quote/", status: "review-only" },
  { path: "/approval/", status: "review-only" },
];

// Engineering adds paths here once approved for publication and sitemap exposure.
export const approvedRoutes: string[] = [];
