import portrait from "~/shared/assets/photos/thiago-profile.webp";
import { APP_URL, CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, PORTFOLIO_URL } from "~/shared/config/site";
import { useContent } from "~/shared/content";
import { useLocale } from "~/shared/i18n/locale";
import { ui } from "~/shared/i18n/ui";
import { ButtonLink } from "~/shared/ui/Button";
import { Icon, type IconName } from "~/shared/ui/Icon";

const LINK = "inline-flex size-10 items-center justify-center rounded-full border border-band-line text-band-muted transition-colors duration-400 ease-soft hover:border-band-text hover:text-band-text";

// The last call to open the system and the person behind it, on one ink-blue band that runs into the footer.
export function ClosingSection() {
  const { cta, profile } = useContent();
  const t = ui[useLocale()];
  const social: { icon: IconName; href: string; label: string; external: boolean }[] = [
    { icon: "github", href: profile.github, label: "GitHub", external: true },
    { icon: "linkedin", href: LINKEDIN_URL, label: "LinkedIn", external: true },
    { icon: "email", href: `mailto:${CONTACT_EMAIL}`, label: t.email, external: false },
  ];
  return (
    <section id="profile" aria-labelledby="cta-title" className="band bg-band py-20 text-band-text md:py-28">
      <div className="mx-auto grid w-full max-w-wide gap-12 px-5 md:px-8 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-7">
          <h2 id="cta-title" className="text-2xl font-semibold tracking-tight">{cta.title}</h2>
          <p className="mt-5 max-w-xl text-md text-band-muted">{cta.text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={APP_URL} external trailing="arrowRight">{cta.primary}</ButtonLink>
            <ButtonLink href={GITHUB_URL} external variant="on-band" icon="github">{cta.secondary}</ButtonLink>
          </div>
        </div>

        <article aria-labelledby="profile-title" className="rounded-xl border border-band-line bg-band-raised p-6 md:p-8 lg:col-span-5">
          <h3 id="profile-title" className="font-mono text-xs tracking-label text-band-accent uppercase">{profile.title}</h3>
          <div className="mt-5 flex items-center gap-4">
            <img src={portrait} width={480} height={480} alt={profile.photoAlt} loading="lazy" decoding="async" className="size-16 shrink-0 rounded-full object-cover" />
            <div>
              <p className="text-lg font-semibold">{profile.name}</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-band-muted">
                <Icon name="mapPin" className="size-4" />
                {profile.location}
              </p>
            </div>
          </div>
          <p className="mt-5 text-sm text-band-muted">{profile.role}</p>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {social.map((item) => (
              <a
                key={item.icon}
                href={item.href}
                aria-label={item.label}
                title={item.label}
                className={LINK}
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <Icon name={item.icon} className="size-4" />
              </a>
            ))}
            <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" className="ml-2 inline-flex items-center gap-1.5 text-sm font-medium text-band-accent hover:underline">
              {t.portfolio}
              <Icon name="external" className="size-4" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
