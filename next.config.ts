import type { NextConfig } from "next";

// Deploy estático no GitHub Pages (https://thiagollipe-web.github.io/classicos-livres):
// `output: "export"` gera HTML estático em out/, e `basePath` prefixa rotas e assets.
// Por isso cacheComponents/partialPrefetching ficam desligados: não combinam com export.
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/classicos-livres",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
