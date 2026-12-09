import type { ReactNode } from "react";
import { ConsentPreferencesButton } from "~/features/cookie-consent/CookieConsent";
import { pagePath, type PageKey } from "~/shared/config/pages";
import { useLocale } from "~/shared/i18n/locale";
import { ui } from "~/shared/i18n/ui";
import { ButtonLink } from "~/shared/ui/Button";
import { SiteFooter } from "~/widgets/site-footer/SiteFooter";
import { SiteHeader } from "~/widgets/site-header/SiteHeader";
import { LEGAL } from "./content";

export function LegalPage({ page }: { page: Exclude<PageKey, "home"> }) {
  const locale = useLocale();
  const doc = LEGAL[locale][page];
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto w-full max-w-narrow px-5 py-16 md:py-24">
        <h1 className="text-2xl font-semibold tracking-tight">{doc.title}</h1>
        <p className="mt-3 font-mono text-xs text-muted">{doc.updated}</p>
        <div className="legal mt-10">{doc.body}</div>
        <p className="mt-10">
          <ConsentPreferencesButton className="text-sm font-semibold text-brand-ink underline underline-offset-4" />
        </p>
        <ButtonLink href={pagePath("home", locale)} className="mt-8">
          {ui[locale].backHome}
        </ButtonLink>
      </main>
      <SiteFooter />
    </>
  );
}

export type LegalDoc = { title: string; description: string; updated: string; body: ReactNode };
