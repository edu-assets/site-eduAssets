import { useEffect, useRef, useState } from "react";
import { pagePath } from "~/shared/config/pages";
import { useLocale } from "~/shared/i18n/locale";
import { ui } from "~/shared/i18n/ui";
import {
  disableAnalytics,
  loadAnalytics,
  OPEN_PREFERENCES_EVENT,
  openConsentPreferences,
  readConsent,
  writeConsent,
  type ConsentChoice,
} from "./consent";

// Compact bar at the bottom edge: it never covers the hero's primary action (the hero centers its copy above it).
export function CookieConsent() {
  const locale = useLocale();
  const t = ui[locale].consent;
  const [open, setOpen] = useState(false);
  const acceptRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (readConsent() === "granted") loadAnalytics();
    setOpen(readConsent() === null);
    const reopen = () => {
      setOpen(true);
      requestAnimationFrame(() => acceptRef.current?.focus());
    };
    window.addEventListener(OPEN_PREFERENCES_EVENT, reopen);
    return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, reopen);
  }, []);

  const choose = (choice: ConsentChoice) => {
    writeConsent(choice);
    if (choice === "granted") loadAnalytics();
    else disableAnalytics();
    setOpen(false);
  };

  if (!open) return null;
  return (
    <div
      role="region"
      aria-labelledby="consent-title"
      className="fixed inset-x-3 bottom-3 z-(--z-consent) rounded-lg border border-line bg-surface p-4 text-sm shadow-lg sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-md"
    >
      <p id="consent-title" className="font-semibold">
        {t.title}
      </p>
      <p className="mt-1 text-xs text-muted">
        {t.text}{" "}
        <a className="text-brand-ink underline underline-offset-2" href={pagePath("cookies", locale)}>
          {t.policy}
        </a>
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="h-9 flex-1 rounded-md border border-line-strong px-3 font-semibold transition-colors duration-400 ease-soft hover:border-ink"
        >
          {t.reject}
        </button>
        <button
          ref={acceptRef}
          type="button"
          onClick={() => choose("granted")}
          className="h-9 flex-1 rounded-md bg-brand px-3 font-semibold text-on-brand transition-colors duration-400 ease-soft hover:bg-brand-hover"
        >
          {t.accept}
        </button>
      </div>
    </div>
  );
}

export function ConsentPreferencesButton({ className = "" }: { className?: string }) {
  const t = ui[useLocale()].consent;
  return (
    <button type="button" onClick={openConsentPreferences} className={className}>
      {t.preferences}
    </button>
  );
}
