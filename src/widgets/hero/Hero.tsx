import { APP_URL, GITHUB_URL } from "~/shared/config/site";
import { useContent } from "~/shared/content";
import { ButtonLink } from "~/shared/ui/Button";
import { HeroVideo } from "./HeroVideo";

// Fills the first viewport (minus the header) with the copy vertically centered; on phones the copy and the
// primary action come first and the video follows.
export function Hero() {
  const c = useContent();
  const { hero } = c;
  return (
    <section aria-labelledby="hero-title" className="hero relative isolate">
      <div className="mx-auto grid w-full max-w-wide gap-12 px-5 md:grid-cols-12 md:items-center md:gap-8 md:px-8">
        <div className="hero-copy flex flex-col justify-center md:col-span-7 md:pr-8">
          <h1 id="hero-title" className="text-display font-semibold tracking-tight">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-md text-muted">{hero.lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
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
        <div className="relative pb-16 md:col-span-5 md:py-12">
          {/* The proof panel belongs to the media column, so it scales with the layout instead of the window. */}
          <div aria-hidden="true" className="hero-backdrop absolute inset-x-0 z-(--z-below) hidden rounded-xl border border-soft-line bg-soft md:block" />
          <HeroVideo label={c.project.solution.photo.alt} />
        </div>
      </div>
    </section>
  );
}
