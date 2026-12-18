import { products } from "./products";
import { solutions } from "./solutions";
import { legalPages } from "./site";
import { guides } from "./guides";

type Status = "existing-preserve" | "proposed" | "review-only";
const isPublic = process.env.NEXT_PUBLIC_SITE_MODE === "public";

// Full candidate inventory. Every route is "proposed" until engineering approves it.
// Review-only routes are left out of the public build entirely.
export const candidateRoutes: { path: string; status: Status }[] = [
  { path: "/", status: "existing-preserve" },
  ...["/about/", "/company/", "/products/", "/solutions/", "/pricing/", "/getting-started/", "/how-it-works/", "/resources/", "/faq/", "/trust/", "/contact/", "/support/", "/legal/"].map((path) => ({ path, status: "proposed" as const })),
  ...products.map((p) => ({ path: `/products/${p.slug}/`, status: "proposed" as const })),
  ...solutions.map((s) => ({ path: `/solutions/${s.slug}/`, status: "proposed" as const })),
  ...guides.map((g) => ({ path: `/resources/guides/${g.slug}/`, status: "proposed" as const })),
  ...legalPages.map((l) => ({ path: `/legal/${l.slug}/`, status: "review-only" as const })),
  { path: "/checkout/", status: "review-only" },
  { path: "/quote/", status: "review-only" },
  ...(isPublic ? [] : [{ path: "/legal/review-drafts/", status: "review-only" as const }, { path: "/approval/", status: "review-only" as const }]),
];

// Engineering adds paths here once approved for publication and sitemap exposure.
export const approvedRoutes: string[] = [];
