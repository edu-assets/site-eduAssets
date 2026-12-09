import { pagePath } from "~/shared/config/pages";
import { ButtonLink } from "~/shared/ui/Button";
import { SiteHeader } from "~/widgets/site-header/SiteHeader";

// The host serves this prerendered page (build/client/404.html) for every unknown URL, in Portuguese.
export function NotFoundPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto flex w-full max-w-narrow flex-col items-start px-5 py-24 md:py-32">
        <p aria-hidden="true" className="font-mono text-display font-medium text-brand-ink">404</p>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight">Página não encontrada</h1>
        <p className="mt-3 text-muted">O endereço pode estar incorreto ou o conteúdo pode ter sido movido.</p>
        <ButtonLink href={pagePath("home", "pt-br")} className="mt-8">
          Voltar à página inicial
        </ButtonLink>
      </main>
    </>
  );
}
