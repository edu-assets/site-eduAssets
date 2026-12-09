import balcaoLarge from "~/shared/assets/photos/balcao-1600.webp";
import balcaoSmall from "~/shared/assets/photos/balcao-960.webp";
import cartLarge from "~/shared/assets/photos/carrinho-notebooks-1600.webp";
import cartSmall from "~/shared/assets/photos/carrinho-notebooks-960.webp";
import { useContent } from "~/shared/content";
import { Photo } from "~/shared/ui/Photo";
import { Section } from "~/shared/ui/Section";
import { Architecture } from "./Architecture";
import { Decisions } from "./Decisions";
import { PanelQuestions } from "./PanelQuestions";

// Challenge → solution → decisions, told with real photographs, the system's own status language and a map of
// what was built.
export function ProjectSection() {
  const { project } = useContent();
  return (
    <Section id="project" title={project.title} lead={project.lead}>
      <div className="mt-14 grid gap-10 md:grid-cols-12 md:items-center md:gap-12">
        <div className="md:col-span-5">
          <h3 className="text-lg font-semibold">{project.challenge.title}</h3>
          <p className="mt-3 text-md text-muted">{project.challenge.text}</p>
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

      <PanelQuestions title={project.challenge.questionsTitle} questions={project.challenge.questions} />

      <div className="mt-20 md:mt-28">
        <Photo
          src={{ small: balcaoSmall, large: balcaoLarge }}
          width={1600}
          height={720}
          sizes="(min-width: 1200px) 1120px, 100vw"
          alt={project.solution.photo.alt}
          caption={project.solution.photo.caption}
        />
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h3 className="text-lg font-semibold">{project.solution.title}</h3>
            <p className="mt-3 text-md text-muted">{project.solution.text}</p>
          </div>
          <Architecture className="lg:col-span-8" title={project.scopeTitle} scope={project.scope} />
        </div>
      </div>

      <Decisions title={project.decisionsTitle} decisions={project.decisions} />
    </Section>
  );
}
