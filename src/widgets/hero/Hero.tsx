import { APP_URL, GITHUB_URL } from "~/shared/config/site";
import { useContent } from "~/shared/content";
import { HTML_LANG, useLocale } from "~/shared/i18n/locale";
import { useCountUp } from "~/shared/lib/useCountUp";
import { ButtonLink } from "~/shared/ui/Button";
import { HeroLogo } from "./HeroLogo";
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

// Leads with proof: the product name, where it runs, and three numbers from real use, under soft brand
// light. Fills the first viewport (minus the header). On phones the copy column dissolves (`contents`) so
// the video sits right under the title, followed by the numbers and the actions; from md the copy is one
// column beside the video and the `order-*` classes only keep its own children in sequence.
export function Hero() {
  const c = useContent();
  const { hero } = c;
  return (
    <section aria-labelledby="hero-title" className="hero relative isolate overflow-hidden">
      <div aria-hidden="true" className="hero-ground absolute inset-0 z-(--z-below)" />
      <div className="mx-auto grid w-full max-w-wide px-5 pt-8 pb-14 md:grid-cols-12 md:items-center md:gap-8 md:px-8 md:py-0">
        <div className="hero-copy contents md:col-span-7 md:flex md:flex-col md:justify-center md:pr-8">
          <h1 id="hero-title" className="rise order-1 max-w-2xl text-xl font-semibold tracking-tight md:text-2xl">
            <HeroLogo />, {hero.title}
          </h1>
          <dl className="rise rise-2 order-3 mt-8 grid max-w-2xl grid-cols-3 gap-4 sm:gap-8 md:mt-10">
            {hero.stats.map((stat, index) => (
              <Stat key={stat.label} value={stat.value} label={stat.label} index={index} />
            ))}
          </dl>
          <div className="rise rise-3 order-4 mt-8 flex flex-wrap gap-3 md:mt-10">
            <ButtonLink href={APP_URL} external trailing="arrowRight">
              {hero.primary}
            </ButtonLink>
            <ButtonLink href={GITHUB_URL} external variant="secondary" icon="github">
              {hero.secondary}
            </ButtonLink>
          </div>
          <p className="rise rise-4 order-5 mt-5 text-sm text-muted">
            {hero.note}
            <span className="mt-1 block font-mono text-xs font-medium text-brand-ink">{hero.version}</span>
          </p>
        </div>
        <div className="rise rise-5 order-2 mx-auto mt-6 w-full max-w-64 sm:max-w-80 md:col-span-5 md:mx-0 md:mt-0 md:max-w-none md:py-12">
          <HeroVideo label={c.project.solution.photo.alt} caption={c.project.solution.photo.caption} />
        </div>
      </div>
    </section>
  );
}
