import { useEffect } from "react";
import { useLocation } from "react-router";
import { PAGES } from "~/shared/config/pages";
import { HTML_LANG, localeFromPath } from "~/shared/i18n/locale";
import { ui } from "~/shared/i18n/ui";

const SCROLL_KEY = "eduassets-lang-scroll";
const withSlash = (path: string) => (path.endsWith("/") ? path : `${path}/`);

// Links to the same page in the other language (a full page load) and keeps the reading position.
export function LanguageSwitch({ className = "" }: { className?: string }) {
  const { pathname } = useLocation();
  const locale = localeFromPath(pathname);
  const other = locale === "en" ? "pt-br" : "en";
  const page = PAGES.find((candidate) => candidate.path === withSlash(pathname));
  const target = PAGES.find((candidate) => candidate.key === (page?.key ?? "home") && candidate.locale === other);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(SCROLL_KEY);
      if (!stored) return;
      sessionStorage.removeItem(SCROLL_KEY);
      const ratio = Number(stored);
      if (Number.isFinite(ratio)) window.scrollTo({ top: ratio * document.documentElement.scrollHeight, behavior: "instant" });
    } catch {
      /* storage blocked */
    }
  }, []);

  const remember = () => {
    try {
      sessionStorage.setItem(SCROLL_KEY, String(window.scrollY / document.documentElement.scrollHeight));
    } catch {
      /* storage blocked */
    }
  };

  return (
    <a
      href={target?.path ?? "/"}
      hrefLang={HTML_LANG[other]}
      lang={HTML_LANG[other]}
      onClick={remember}
      title={ui[locale].otherLanguage}
      aria-label={ui[locale].otherLanguage}
      className={`inline-flex h-10 items-center rounded-md px-2.5 font-mono text-xs font-medium uppercase tracking-label transition-colors duration-400 ease-soft ${className}`}
    >
      {other === "en" ? "EN" : "PT"}
    </a>
  );
}
