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

// Challenge → solution → decisions. Each part opens the same way (rule, heading, one paragraph) and its evidence
// follows underneath, so the page reads top to bottom instead of across loose columns.
export function ProjectSection() {
  const { project } = useContent();
  return (
    <Section id="project" title={project.title} lead={project.lead}>
      <div className="mt-14 border-t border-line pt-10">
        <h3 className="text-lg font-semibold">{project.challenge.title}</h3>
        <p className="mt-3 max-w-measure text-md text-muted">{project.challenge.text}</p>
        <div data-reveal className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
          <Photo
            className="lg:col-span-7"
            src={{ small: cartSmall, large: cartLarge }}
            width={1600}
            height={720}
            alt={project.challenge.photo.alt}
            caption={project.challenge.photo.caption}
          />
          <PanelQuestions className="lg:col-span-5" title={project.challenge.questionsTitle} questions={project.challenge.questions} />
        </div>
      </div>

      <div className="mt-20 border-t border-line pt-10 md:mt-28">
        <h3 className="text-lg font-semibold">{project.solution.title}</h3>
        <p className="mt-3 max-w-measure text-md text-muted">{project.solution.text}</p>
        <Photo
          className="mt-8"
          src={{ small: balcaoSmall, large: balcaoLarge }}
          width={1600}
          height={720}
          sizes="(min-width: 1200px) 1120px, 100vw"
          alt={project.solution.photo.alt}
        />
        <Architecture className="mt-12" title={project.scopeTitle} scope={project.scope} />
      </div>

      <Decisions title={project.decisionsTitle} decisions={project.decisions} />
    </Section>
  );
}
