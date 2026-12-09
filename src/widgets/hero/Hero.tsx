import { APP_URL, GITHUB_URL } from "~/shared/config/site";
import { useContent } from "~/shared/content";
import { HTML_LANG, useLocale } from "~/shared/i18n/locale";
import { useCountUp } from "~/shared/lib/useCountUp";
import { ButtonLink } from "~/shared/ui/Button";
import { HeroVideo } from "./HeroVideo";

function Stat({ value, label, index }: { value: string; label: string; index: number }) {
  const shown = useCountUp(value, HTML_LANG[useLocale()], 350 + index * 120);
  return (
    <div className="relative flex flex-col gap-1 pl-4 sm:pl-5">
      <span aria-hidden="true" className="stat-accent absolute inset-y-0 left-0 w-0.5 rounded-full" />
      <dt className="order-last text-sm text-muted">{label}</dt>
      <dd className="text-xl font-semibold sm:text-2xl tracking-tight tabular-nums">
        <span aria-hidden="true">{shown}</span>
        <span className="sr-only">{value}</span>
      </dd>
    </div>
  );
}

// Leads with proof: the product name, where it runs, and three numbers from real use, over a fading blueprint
// grid. Fills the first viewport (minus the header); on phones the copy and the primary action come first.
export function Hero() {
  const c = useContent();
  const { hero } = c;
  return (
    <section aria-labelledby="hero-title" className="hero relative isolate overflow-hidden">
      <div aria-hidden="true" className="hero-grid absolute inset-0 z-(--z-below)" />
      <div className="mx-auto grid w-full max-w-wide gap-12 px-5 md:grid-cols-12 md:items-center md:gap-8 md:px-8">
        <div className="hero-copy flex flex-col justify-center md:col-span-7 md:pr-8">
          <p className="rise mb-6 flex">
            <span className="inline-flex items-center gap-2 rounded-full border border-soft-line bg-soft px-3 py-1 font-mono text-xs font-medium text-brand-ink">
              <span aria-hidden="true" className="version-dot relative size-1.5 rounded-full bg-brand" />
              {hero.version}
            </span>
          </p>
          <h1 id="hero-title" className="rise rise-2 max-w-2xl text-2xl font-semibold tracking-tight">
            <span className="text-brand-ink">eduAssets</span>, {hero.title}
          </h1>
          <dl className="rise rise-3 mt-10 grid max-w-2xl grid-cols-3 gap-4 sm:gap-8">
            {hero.stats.map((stat, index) => (
              <Stat key={stat.label} value={stat.value} label={stat.label} index={index} />
            ))}
          </dl>
          <div className="rise rise-4 mt-10 flex flex-wrap gap-3">
            <ButtonLink href={APP_URL} external trailing="arrowRight">
              {hero.primary}
            </ButtonLink>
            <ButtonLink href={GITHUB_URL} external variant="secondary" icon="github">
              {hero.secondary}
            </ButtonLink>
          </div>
          <p className="rise rise-4 mt-5 text-sm text-muted">{hero.note}</p>
        </div>
        <div className="rise rise-5 pb-16 md:col-span-5 md:py-12">
          <HeroVideo label={c.project.solution.photo.alt} caption={c.project.solution.photo.caption} />
        </div>
      </div>
    </section>
  );
}
