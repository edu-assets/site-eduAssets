import type { MetaDescriptor } from "react-router";
import { PAGES, type Locale, type PageKey } from "~/shared/config/pages";
import { SITE_NAME, SITE_URL } from "~/shared/config/site";
import { HTML_LANG } from "~/shared/i18n/locale";

interface PageMeta {
  key: PageKey | "404";
  locale: Locale;
  title: string;
  description: string;
  jsonLd?: Record<string, unknown>;
}

const absolute = (path: string) => new URL(path, SITE_URL).href;
const ogLocale = (locale: Locale) => HTML_LANG[locale].replace("-", "_");

export function buildMeta({ key, locale, title, description, jsonLd }: PageMeta): MetaDescriptor[] {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const image = absolute("/og-image.webp");
  const imageAlt = locale === "pt-br"
    ? "eduAssets — controle de empréstimos e estoque escolar"
    : "eduAssets — school equipment loan and inventory management";
  const variants = key === "404" ? [] : PAGES.filter((page) => page.key === key);
  const canonical = variants.find((page) => page.locale === locale)?.path;

  const tags: MetaDescriptor[] = [
    { title: fullTitle },
    { name: "description", content: description },
    { name: "robots", content: key === "404" ? "noindex,follow" : "index,follow" },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:image", content: image },
    { property: "og:image:alt", content: imageAlt },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:type", content: "image/webp" },
    { property: "og:locale", content: ogLocale(locale) },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: imageAlt },
  ];
  if (canonical) {
    tags.push({ tagName: "link", rel: "canonical", href: absolute(canonical) });
    tags.push({ property: "og:url", content: absolute(canonical) });
  }
  if (variants.length > 1) {
    for (const page of variants) {
      tags.push({ tagName: "link", rel: "alternate", hrefLang: HTML_LANG[page.locale], href: absolute(page.path) });
      if (page.locale !== locale) tags.push({ property: "og:locale:alternate", content: ogLocale(page.locale) });
    }
    const fallback = variants.find((page) => page.locale === "pt-br");
    if (fallback) tags.push({ tagName: "link", rel: "alternate", hrefLang: "x-default", href: absolute(fallback.path) });
  }
  if (jsonLd) tags.push({ "script:ld+json": jsonLd });
  return tags;
}
