import type { Metadata } from "next";
import { site } from "@/content/site";
import { approvedRoutes } from "@/content/routes";

// Per-route publication gate: a page is indexable only if indexing is enabled globally AND
// its canonical path is explicitly approved. Everything else stays noindex.
export const isIndexable = (path: string) => site.allowIndexing && approvedRoutes.includes(path);

export function gate(m: Metadata): Metadata {
  const path = String(m.alternates?.canonical ?? "/");
  const title = typeof m.title === "string" ? `${m.title} · OderNow` : "OderNow · Hospitality, connected.";
  return {
    ...m,
    robots: isIndexable(path) ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: { type: "website", siteName: "OderNow", locale: "en_IN", title, description: m.description ?? site.description, url: path, images: [{ url: "/og/odernow-og.jpg", width: 1200, height: 630, alt: "A guest ordering from her phone at a restaurant table" }] },
    twitter: { card: "summary_large_image", title, description: m.description ?? site.description, images: ["/og/odernow-og.jpg"] },
  };
}
