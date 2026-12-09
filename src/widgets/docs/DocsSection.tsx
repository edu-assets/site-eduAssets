import { lazy, Suspense, useMemo, useState } from "react";
import { DOC_ICONS } from "~/features/docs-reader/icons";
import { README_URL } from "~/shared/config/site";
import { useContent } from "~/shared/content";
import { useLocale } from "~/shared/i18n/locale";
import { ui } from "~/shared/i18n/ui";
import { Icon } from "~/shared/ui/Icon";
import { Section } from "~/shared/ui/Section";

const DocsReader = lazy(() => import("~/features/docs-reader/DocsReader"));

// Four columns of guides; each opens in the reader dialog, which is downloaded on the first click.
export function DocsSection() {
  const { docs } = useContent();
  const t = ui[useLocale()].docs;
  const [file, setFile] = useState<string | null>(null);
  const all = useMemo(() => docs.groups.flatMap((group) => group.items), [docs]);

  return (
    <Section id="docs" title={docs.title} lead={docs.lead}>
      <div data-stagger className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {docs.groups.map((group) => (
          <section key={group.title} aria-label={group.title}>
            <h3 className="border-b border-line pb-3 text-sm font-semibold">{group.title}</h3>
            <ul className="mt-2 grid">
              {group.items.map((doc) => (
                <li key={doc.file}>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={`${t.readDoc}: ${doc.title}`}
                    onClick={() => setFile(doc.file)}
                    className="group flex w-full items-center gap-3 rounded-md py-2.5 text-left text-sm text-muted transition-colors duration-400 ease-soft hover:text-ink"
                  >
                    <Icon name={DOC_ICONS[doc.icon] ?? "file"} className="size-4.5 shrink-0 text-brand-ink" />
                    <span className="flex-1">{doc.title}</span>
                    <Icon name="arrowRight" className="size-4 shrink-0 opacity-0 transition duration-400 ease-soft group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-visible:opacity-100" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-10 text-sm text-muted">
        {t.openDocs}:{" "}
        <a href={README_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-ink underline underline-offset-4">
          GitHub
        </a>
      </p>
      {file && (
        <Suspense fallback={null}>
          <DocsReader title={docs.title} docs={all} file={file} onSelect={setFile} onClose={() => setFile(null)} />
        </Suspense>
      )}
    </Section>
  );
}
