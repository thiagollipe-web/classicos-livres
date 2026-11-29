import type { MetadataRoute } from "next";
import { withBase } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Clássicos Livres",
    short_name: "Clássicos",
    description: "Leia ou ouça os grandes clássicos em domínio público. Grátis, para sempre.",
    lang: "pt-BR",
    start_url: withBase("/"),
    display: "standalone",
    orientation: "portrait",
    background_color: "#FAF6EE",
    theme_color: "#0E5A4A",
    icons: [
      { src: withBase("/icons/icon-192.png"), sizes: "192x192", type: "image/png" },
      { src: withBase("/icons/icon-512.png"), sizes: "512x512", type: "image/png" },
      { src: withBase("/icons/maskable-512.png"), sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
