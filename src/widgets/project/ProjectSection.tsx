import balcaoLarge from "~/shared/assets/photos/balcao-1600.webp";
import balcaoSmall from "~/shared/assets/photos/balcao-960.webp";
import cartLarge from "~/shared/assets/photos/carrinho-notebooks-1600.webp";
import cartSmall from "~/shared/assets/photos/carrinho-notebooks-960.webp";
import { useContent } from "~/shared/content";
import { Photo } from "~/shared/ui/Photo";
import { Section } from "~/shared/ui/Section";

// Challenge → solution → decisions, told once with real photographs.
export function ProjectSection() {
  const { project } = useContent();
  return (
    <Section id="project" title={project.title} lead={project.lead}>
      <div className="mt-14 grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <h3 className="text-lg font-semibold">{project.challenge.title}</h3>
          <p className="mt-3 text-muted">{project.challenge.text}</p>
          <div className="mt-8 rounded-lg border border-soft-line bg-soft p-5 md:p-6">
            <p className="text-sm font-semibold">{project.challenge.questionsTitle}</p>
            <ul className="mt-3">
              {project.challenge.questions.map((question) => (
                <li key={question} className="flex gap-3 border-t border-soft-line py-3 text-sm first:border-t-0">
                  <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-brand-ink" />
                  {question}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Photo
          className="md:col-span-7"
          src={{ small: cartSmall, large: cartLarge }}
          width={1600}
          height={720}
          alt={project.challenge.photo.alt}
          caption={project.challenge.photo.caption}
        />
      </div>

      <div className="mt-20 md:mt-28">
        <Photo
          src={{ small: balcaoSmall, large: balcaoLarge }}
          width={1600}
          height={720}
          sizes="(min-width: 1200px) 1120px, 100vw"
          alt={project.solution.photo.alt}
          caption={project.solution.photo.caption}
        />
        <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <h3 className="text-lg font-semibold">{project.solution.title}</h3>
            <p className="mt-3 text-muted">{project.solution.text}</p>
          </div>
          <div className="md:col-span-8">
            <h4 className="font-mono text-xs font-medium tracking-label text-muted uppercase">{project.scopeTitle}</h4>
            <dl className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {project.scope.map((item) => (
                <div key={item.title} className="border-t border-line pt-4">
                  <dt className="font-mono text-xs font-medium tracking-label text-brand-ink uppercase">{item.title}</dt>
                  <dd className="mt-2 text-sm">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="mt-20 md:mt-28">
        <h3 className="text-lg font-semibold">{project.decisionsTitle}</h3>
        <div className="mt-6 grid gap-x-12 md:grid-cols-2">
          {project.decisions.map((decision) => (
            <article key={decision.title} className="border-t border-line py-6">
              <h4 className="font-semibold">{decision.title}</h4>
              <p className="mt-2 text-sm text-muted">{decision.text}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
