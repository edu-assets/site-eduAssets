import { useEffect } from "react";
import { useLocation } from "react-router";
import br from "~/shared/assets/flags/br.svg";
import us from "~/shared/assets/flags/us.svg";
import { PAGES, type Locale } from "~/shared/config/pages";
import { HTML_LANG, localeFromPath } from "~/shared/i18n/locale";
import { ui } from "~/shared/i18n/ui";

const SCROLL_KEY = "eduassets-lang-scroll";
const withSlash = (path: string) => (path.endsWith("/") ? path : `${path}/`);
const OPTIONS: { locale: Locale; flag: string; code: string; name: string }[] = [
  { locale: "pt-br", flag: br, code: "PT", name: "Português (Brasil)" },
  { locale: "en", flag: us, code: "EN", name: "English" },
];

// Both flags with a language code (a flag alone reads as a country, not a language), the current one marked. Each links to the same page in that language (a full page load) and keeps
// the reading position.
export function LanguageSwitch({ size = "md" }: { size?: "md" | "lg" }) {
  const { pathname } = useLocation();
  const locale = localeFromPath(pathname);
  const key = PAGES.find((page) => page.path === withSlash(pathname))?.key ?? "home";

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

  const cell = size === "lg" ? "h-11 gap-2 px-3 text-sm" : "h-7 gap-1.5 px-2 text-xs";
  const flag = size === "lg" ? "size-7" : "size-5";
  return (
    <nav aria-label={ui[locale].language} className="inline-flex gap-0.5 rounded-full border border-line p-0.5 on-band:border-band-line">
      {OPTIONS.map((option) => {
        const current = option.locale === locale;
        const href = PAGES.find((page) => page.key === key && page.locale === option.locale)?.path ?? "/";
        return (
          <a
            key={option.locale}
            href={href}
            hrefLang={HTML_LANG[option.locale]}
            lang={HTML_LANG[option.locale]}
            title={option.name}
            aria-current={current ? "true" : undefined}
            data-current={current || undefined}
            onClick={current ? undefined : remember}
            className={`inline-flex ${cell} items-center rounded-full font-semibold opacity-50 transition duration-400 ease-soft hover:opacity-100 data-current:bg-soft data-current:opacity-100 on-band:data-current:bg-band-raised`}
          >
            <img src={option.flag} alt="" width={20} height={20} className={`${flag} rounded-full`} />
            <span aria-hidden="true">{option.code}</span>
            <span className="sr-only">{option.name}</span>
          </a>
        );
      })}
    </nav>
  );
}
