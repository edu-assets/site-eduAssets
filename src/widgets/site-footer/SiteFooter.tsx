import { ConsentPreferencesButton } from "~/features/cookie-consent/CookieConsent";
import { pagePath } from "~/shared/config/pages";
import { useContent } from "~/shared/content";
import { useLocale } from "~/shared/i18n/locale";
import { ui } from "~/shared/i18n/ui";
import { Wordmark } from "~/shared/ui/Wordmark";

const LINK = "transition-colors duration-400 ease-soft hover:text-band-text";

// The privacy policy points readers to the email shown here: keep it in the footer.
export function SiteFooter() {
  const locale = useLocale();
  const t = ui[locale];
  const { footer } = useContent();
  return (
    <footer className="band border-t border-band-line bg-band text-band-muted">
      <div className="mx-auto flex w-full max-w-wide flex-col gap-6 px-5 py-10 text-sm md:flex-row md:items-center md:px-8">
        <div className="flex items-center gap-4">
          <Wordmark className="h-5 w-auto" />
          <span className="font-mono text-xs">{footer.status}</span>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 md:ml-auto">
          <li><a className={LINK} href={pagePath("privacy", locale)}>{t.privacy}</a></li>
          <li><a className={LINK} href={pagePath("cookies", locale)}>{t.cookies}</a></li>
          <li><ConsentPreferencesButton className={LINK} /></li>
          <li><a className={LINK} href={`mailto:${footer.contact}`}>{footer.contact}</a></li>
        </ul>
      </div>
    </footer>
  );
}
