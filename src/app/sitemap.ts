import type { MetadataRoute } from "next";
import { catalog } from "@/data/catalog";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://classicoslivres.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/biblioteca", "/sobre"].map((p) => ({ url: `${BASE}${p}` }));
  return [...pages, ...catalog.map((b) => ({ url: `${BASE}/obra/${b.slug}` }))];
}
