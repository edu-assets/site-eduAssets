import { APP_URL, GITHUB_URL } from "~/shared/config/site";
import { useContent } from "~/shared/content";
import { ButtonLink } from "~/shared/ui/Button";
import { HeroVideo } from "./HeroVideo";

// Leads with proof: the product name, where it runs, and three numbers from real use. Fills the first viewport
// (minus the header); on phones the copy and the primary action come first and the video follows.
export function Hero() {
  const c = useContent();
  const { hero } = c;
  return (
    <section aria-labelledby="hero-title" className="hero relative isolate">
      <div className="mx-auto grid w-full max-w-wide gap-12 px-5 md:grid-cols-12 md:items-center md:gap-8 md:px-8">
        <div className="hero-copy flex flex-col justify-center md:col-span-7 md:pr-8">
          <h1 id="hero-title" className="max-w-2xl text-2xl font-semibold tracking-tight">
            <span className="text-brand-ink">eduAssets</span>, {hero.title}
          </h1>
          <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-4 sm:gap-6">
            {hero.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1 border-l-2 border-brand pl-3 sm:pl-5">
                <dt className="order-last text-sm text-muted">{stat.label}</dt>
                <dd className="text-xl font-semibold tracking-tight tabular-nums">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={APP_URL} external trailing="arrowRight">
              {hero.primary}
            </ButtonLink>
            <ButtonLink href={GITHUB_URL} external variant="secondary" icon="github">
              {hero.secondary}
            </ButtonLink>
          </div>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
            <span>{hero.note}</span>
            <span className="rounded-sm border border-line px-1.5 py-0.5 font-mono text-xs text-ink">{hero.version}</span>
          </p>
        </div>
        <div className="pb-16 md:col-span-5 md:py-12">
          <HeroVideo label={c.project.solution.photo.alt} caption={c.project.solution.photo.caption} />
        </div>
      </div>
    </section>
  );
}
