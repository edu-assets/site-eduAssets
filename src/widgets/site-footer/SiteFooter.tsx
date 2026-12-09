import { ConsentPreferencesButton } from "~/features/cookie-consent/CookieConsent";
import { pagePath } from "~/shared/config/pages";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from "~/shared/config/site";
import { useContent } from "~/shared/content";
import { useLocale } from "~/shared/i18n/locale";
import { ui } from "~/shared/i18n/ui";
import { Icon, type IconName } from "~/shared/ui/Icon";
import { Wordmark } from "~/shared/ui/Wordmark";

const LINK = "transition-colors duration-400 ease-soft hover:text-band-text";

export function SiteFooter() {
  const locale = useLocale();
  const t = ui[locale];
  const { footer } = useContent();
  const social: { icon: IconName; href: string; label: string; external: boolean }[] = [
    { icon: "github", href: GITHUB_URL, label: "GitHub", external: true },
    { icon: "linkedin", href: LINKEDIN_URL, label: "LinkedIn", external: true },
    { icon: "email", href: `mailto:${CONTACT_EMAIL}`, label: t.email, external: false },
  ];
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
        </ul>
        <ul className="flex gap-2">
          {social.map((item) => (
            <li key={item.icon}>
              <a
                href={item.href}
                aria-label={item.label}
                title={item.label}
                className="inline-flex size-10 items-center justify-center rounded-full border border-band-line transition-colors duration-400 ease-soft hover:border-band-text hover:text-band-text"
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <Icon name={item.icon} className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
