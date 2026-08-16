import path from "path";
import { fileURLToPath } from "url";
import { writeFile } from "node:fs/promises";
import { loadEnv, type Plugin } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Placeholder used when no VITE_SITE_URL is set. Replace with the store's real
 * domain — ideally by setting the VITE_SITE_URL environment variable in Vercel
 * (Settings → Environment Variables) so it is the single source of truth.
 */
const DEFAULT_SITE_URL = "https://manish-cycle-store.vercel.app";

/**
 * SEO plugin:
 *  - substitutes the __SITE_URL__ token in index.html (canonical, og:, twitter:, JSON-LD)
 *  - generates sitemap.xml and robots.txt into the build output directory
 */
function seoFiles(siteUrl: string): Plugin {
  let outDir = "dist";
  return {
    name: "seo-files",
    configResolved(config) {
      outDir = config.build.outDir;
    },
    transformIndexHtml: {
      order: "post",
      handler(html) {
        return html.split("__SITE_URL__").join(siteUrl);
      },
    },
    async closeBundle() {
      const base = `${siteUrl}/`;
      const today = new Date().toISOString().slice(0, 10);
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${base}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
      const robots = `User-agent: *
Allow: /

Sitemap: ${base}sitemap.xml
`;
      await writeFile(path.join(outDir, "sitemap.xml"), sitemap);
      await writeFile(path.join(outDir, "robots.txt"), robots);
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteUrl = (env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, "");
  return {
    plugins: [react(), tailwindcss(), viteSingleFile(), seoFiles(siteUrl)],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
  };
});
