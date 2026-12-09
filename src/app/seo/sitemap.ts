// Imported by scripts/postbuild.ts (outside Vite): relative imports only.
import { PAGES } from "../../shared/config/pages";

const SITE_URL = "https://eduassets.tech";
const LANG = { "pt-br": "pt-BR", en: "en" } as const;

export function buildSitemap(): string {
  const urls = PAGES.map((page) => {
    const variants = PAGES.filter((other) => other.key === page.key);
    const links = variants
      .map((other) => `    <xhtml:link rel="alternate" hreflang="${LANG[other.locale]}" href="${SITE_URL}${other.path}"/>`)
      .join("\n");
    return `  <url>\n    <loc>${SITE_URL}${page.path}</loc>\n${links}\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
}
