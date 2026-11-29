import type { MetadataRoute } from "next";
import { catalog } from "@/data/catalog";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/biblioteca/", "/sobre/"].map((p) => ({ url: `${SITE_URL}${p}` }));
  return [...pages, ...catalog.map((b) => ({ url: `${SITE_URL}/obra/${b.slug}/` }))];
}
