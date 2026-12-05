import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { VitePWA } from "vite-plugin-pwa";
import fs from "fs";
import { PL_TO_NL } from "./src/i18n/paths";
import { ROUTE_SEO, SITE_URL, jsonLdFor, type RouteSeo } from "./src/seo/routes";

const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const seoHead = (path: string, seo: RouteSeo, withAlternates = true) => {
  const url = `${SITE_URL}${path}`;
  return [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" data-rh="true" />`,
    `<link rel="canonical" href="${url}" data-rh="true" />`,
    ...(withAlternates && PL_TO_NL[path] ? [
      `<link rel="alternate" hreflang="pl" href="${url}" data-rh="true" />`,
      `<link rel="alternate" hreflang="nl" href="${SITE_URL}${PL_TO_NL[path]}" data-rh="true" />`,
      `<link rel="alternate" hreflang="x-default" href="${url}" data-rh="true" />`,
    ] : []),
    `<meta property="og:title" content="${esc(seo.title)}" data-rh="true" />`,
    `<meta property="og:description" content="${esc(seo.description)}" data-rh="true" />`,
    `<meta property="og:url" content="${url}" data-rh="true" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" data-rh="true" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" data-rh="true" />`,
    ...jsonLdFor(seo).map((d) => `<script type="application/ld+json" data-rh="true">${JSON.stringify(d).replace(/</g, "\\u003c")}</script>`),
  ].join("\n    ");
};
const SEO_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;

// index.html is also the SPA fallback (admin, auth), so it carries no hreflang; <Seo> adds it at runtime.
// Injects the home page head into index.html (dev + build) and, at build, writes
// dist/<route>/index.html with that route's head so crawlers see it without JS.
const staticSeo = () => ({
  name: "static-seo",
  transformIndexHtml: (html: string) => html.replace(SEO_BLOCK, `<!--seo:start-->${seoHead("/", ROUTE_SEO["/"], false)}<!--seo:end-->`),
  closeBundle() {
    const file = path.resolve(__dirname, "dist/index.html");
    if (!fs.existsSync(file)) return;
    const base = fs.readFileSync(file, "utf8");
    for (const [route, seo] of Object.entries(ROUTE_SEO)) {
      if (route === "/") continue;
      const dir = path.resolve(__dirname, "dist" + route);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "index.html"), base.replace(SEO_BLOCK, `<!--seo:start-->${seoHead(route, seo)}<!--seo:end-->`));
    }
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    staticSeo(),
    mode === "development" && componentTagger(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.ico", "pwa-192x192.png", "pwa-512x512.png"],
      manifest: {
        name: "PhietRec Admin Panel",
        short_name: "PhietRec Admin",
        description: "Panel administracyjny PhietRec Studio",
        theme_color: "#F97316",
        background_color: "#0a0a0a",
        display: "standalone",
        start_url: "/admin",
        scope: "/",
        icons: [
          {
            src: "pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,woff2}"],
        navigateFallback: "index.html",
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/.*supabase\.co\/.*/i,
            handler: "NetworkFirst",
            options: {
              cacheName: "supabase-cache",
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 24,
              },
            },
          },
        ],
      },
    }),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));


