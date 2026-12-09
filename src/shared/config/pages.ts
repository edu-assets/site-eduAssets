// Loaded by react-router.config.ts before path aliases exist: keep this file free of `~/` imports.
export type Locale = "pt-br" | "en";
export type PageKey = "home" | "privacy" | "cookies";

export interface Page {
  key: PageKey;
  locale: Locale;
  /** Public URL, always with a trailing slash (same URLs as the former Astro site). */
  path: string;
}

export const PAGES: readonly Page[] = [
  { key: "home", locale: "pt-br", path: "/" },
  { key: "privacy", locale: "pt-br", path: "/politica-de-privacidade/" },
  { key: "cookies", locale: "pt-br", path: "/politica-de-cookies/" },
  { key: "home", locale: "en", path: "/en/" },
  { key: "privacy", locale: "en", path: "/en/privacy-policy/" },
  { key: "cookies", locale: "en", path: "/en/cookies-policy/" },
];

export function pagePath(key: PageKey, locale: Locale): string {
  const page = PAGES.find((candidate) => candidate.key === key && candidate.locale === locale);
  if (!page) throw new Error(`No ${key} page for ${locale}`);
  return page.path;
}
