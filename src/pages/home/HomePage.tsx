import { FlowSection } from "~/widgets/flow/FlowSection";
import { Hero } from "~/widgets/hero/Hero";
import { ProjectSection } from "~/widgets/project/ProjectSection";
import { SiteFooter } from "~/widgets/site-footer/SiteFooter";
import { SiteHeader } from "~/widgets/site-header/SiteHeader";

export function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <ProjectSection />
        <FlowSection />
      </main>
      <SiteFooter />
    </>
  );
}
