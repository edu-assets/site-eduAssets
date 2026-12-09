import { useReveal } from "~/shared/lib/useReveal";
import { AccessSection } from "~/widgets/access/AccessSection";
import { ClosingSection } from "~/widgets/closing/ClosingSection";
import { DocsSection } from "~/widgets/docs/DocsSection";
import { FeaturesSection } from "~/widgets/features/FeaturesSection";
import { FlowSection } from "~/widgets/flow/FlowSection";
import { Hero } from "~/widgets/hero/Hero";
import { ProjectSection } from "~/widgets/project/ProjectSection";
import { RfidSection } from "~/widgets/rfid/RfidSection";
import { SiteFooter } from "~/widgets/site-footer/SiteFooter";
import { SiteHeader } from "~/widgets/site-header/SiteHeader";
import { TechSection } from "~/widgets/tech/TechSection";

// Ground rhythm: page → page → band (flow) → page (features) → page-alt (access) → page (RFID) → band (stack) →
// page (docs) → band (closing + footer).
export function HomePage() {
  useReveal();
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <ProjectSection />
        <FlowSection />
        <FeaturesSection />
        <AccessSection />
        <RfidSection />
        <TechSection />
        <DocsSection />
        <ClosingSection />
      </main>
      <SiteFooter />
    </>
  );
}
