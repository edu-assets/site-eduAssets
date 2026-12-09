import { useLocation } from "react-router";
import type { Locale } from "~/shared/config/pages";

export const HTML_LANG: Record<Locale, string> = { "pt-br": "pt-BR", en: "en" };

export function localeFromPath(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "pt-br";
}

export function useLocale(): Locale {
  return localeFromPath(useLocation().pathname);
}
