import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { approvedRoutes } from "@/content/routes";

export const dynamic = "force-static";

// Only routes explicitly approved for publication are listed. Preview builds list none.
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.allowIndexing) return [];
  return approvedRoutes.map((r) => ({ url: `${site.baseUrl}${r}` }));
}
