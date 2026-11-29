import fs from "node:fs";
import path from "path";
import { VitePWA } from 'vite-plugin-pwa';
import { defineConfig, loadEnv, type Plugin, type ResolvedConfig } from "vite";
import { DEPLOY_BASE } from "./base";
import { PROJECTS } from "./data/projects";
import { renderRoot } from "./prerender";

const SITE = "https://problembuddy.com";

/**
 * Markers around the prerendered tree. They let the per-study pages swap the
 * whole `#root` body without parsing HTML, and they are the only reason the
 * home markup can be reused nine times without a fragile `</div>` search.
 */
const ROOT_BLOCK = /<div id="root"><!-- app-root -->[\s\S]*?<!-- \/app-root --><\/div>/;

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/**
 * Put the real page inside `#root` at build time — the home page, and one real
 * file per study at `/launchpad/work/<id>/`, each with that study's title,
 * description and canonical URL. A client-rendered SPA ships an empty div,
 * which leaves text extractors, reader modes and non-JS crawlers with a title
 * and nothing else; the dossier lives behind client state, so without this it
 * is unreachable to a fetcher.
 */
const prerenderRoutes = (): Plugin => {
  let config: ResolvedConfig;

  return {
    name: "prerender-routes",
    apply: "build",
    configResolved(resolved) {
      config = resolved;
    },
    transformIndexHtml: {
      order: "post",
      handler(html) {
        return html.replace(
          '<div id="root"></div>',
          `<div id="root"><!-- app-root -->${renderRoot()}<!-- /app-root --></div>`,
        );
      },
    },
    closeBundle() {
      const distDir = path.resolve(config.root, config.build.outDir);
      const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
      const studyRoutes = PROJECTS.map((project) => ({
        project,
        route: `${config.base}work/${project.id}/`,
      }));

      let bytes = 0;

      for (const { project, route } of studyRoutes) {
        const url = `${SITE}${route}`;
        const title = `${project.title} — a case study · Riwader Nabhan N A`;
        const description = project.tagline;

        const html = template
          .replace(ROOT_BLOCK, () => `<div id="root">${renderRoot(project.id)}</div>`)
          .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
            () => `<meta name="description" content="${escapeHtml(description)}" />`,
          )
          .replace(
            /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
            () => `<link rel="canonical" href="${url}" />`,
          )
          .replace(
            /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
            () => `<meta property="og:title" content="${escapeHtml(title)}" />`,
          )
          .replace(
            /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
            () => `<meta property="og:description" content="${escapeHtml(description)}" />`,
          )
          .replace(
            /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
            () => `<meta property="og:url" content="${url}" />`,
          )
          .replace(
            /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
            () => `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
          )
          .replace(
            /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
            () => `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
          );

        const dir = path.join(distDir, "work", project.id);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), html);
        bytes += Buffer.byteLength(html);
      }

      // One canonical list of the pages that actually exist, generated from the
      // same array that produced them. `robots.txt` in `public/` points here.
      const today = new Date().toISOString().slice(0, 10);
      const urls = [
        `<url><loc>${SITE}/</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>`,
        ...studyRoutes.map(
          ({ route }) =>
            `<url><loc>${SITE}${route}</loc><lastmod>${today}</lastmod><priority>0.8</priority></url>`,
        ),
      ];
      fs.writeFileSync(
        path.join(distDir, "sitemap.xml"),
        [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...urls,
          "</urlset>",
          "",
        ].join("\n"),
      );

      config.logger.info(
        `prerendered ${studyRoutes.length + 1} routes (home + ${studyRoutes.length} studies, ${(bytes / 1024).toFixed(0)} kB total) and sitemap.xml`,
      );
    },
  };
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");
  return {
    base: DEPLOY_BASE,
    define: {
      "process.env.API_KEY": JSON.stringify(env.GEMINI_API_KEY),
      "process.env.GEMINI_API_KEY": JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "."),
      },
    },
    plugins: [
      prerenderRoutes(),
      VitePWA({
        registerType: "autoUpdate",
        injectRegister:"auto",
        includeAssets: [
          "robots.txt",
          "favicon.png",
          "apple-touch-icon.webp",
          "pwa-192x192.webp",
          "pwa-512x512.webp",
        ],
        manifest: {
          name: "Problembuddy — Portfolio",
          short_name: "Problembuddy",
          start_url: "/",
          scope: "/",
          display: "standalone",
          background_color: "#FAF6EF",
          theme_color: "#FAF6EF",
          icons: [
            {
              src: "/launchpad/pwa-192x192.webp?v=2025081804",
              sizes: "192x192",
              type: "image/webp",
            },
            {
              src: "/launchpad/pwa-512x512.webp?v=2025081804",
              sizes: "512x512",
              type: "image/webp",
            },
            {
              src: "/launchpad/pwa-512x512.webp?v=2025081804",
              sizes: "512x512",
              type: "image/webp",
              purpose: "any maskable",
            },
          ],
        },
        workbox: {
          clientsClaim:true,
          skipWaiting:true,
          cleanupOutdatedCaches: true,
          // The nine study pages are full HTML copies (~the whole home markup
          // plus a dossier each) and duplicate one shared JS/CSS bundle. They
          // are served from the static server, not the cache: precaching them
          // would add megabytes to first install for pages read once.
          globIgnores: ["work/**"],
          // Navigations to a study URL must reach the network, or the SW's
          // fallback would answer every deep link with the home markup.
          navigateFallbackDenylist: [/\/work\//],
        },
      }),
    ],
  };
});
