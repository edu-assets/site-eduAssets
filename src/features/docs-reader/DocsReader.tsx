import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useLocale } from "~/shared/i18n/locale";
import { ui } from "~/shared/i18n/ui";
import { Icon } from "~/shared/ui/Icon";
import { DOC_ICONS } from "./icons";
import { loadDoc, normalize, snippet, sourceFileUrl, TECHNICAL_FILES, type DocEntry, type Heading } from "./docs";

type Status = { kind: "loading" | "error" | "copied" | "copyFailed" } | null;
type Result = { doc: DocEntry; text: string };

interface DocsReaderProps {
  title: string;
  docs: DocEntry[];
  file: string;
  onSelect: (file: string) => void;
  onClose: () => void;
}

// The guides in a native modal dialog: a list of documents, the rendered guide with its own outline, and a search
// across every guide. Loaded only when a guide is first opened, so marked and DOMPurify stay out of the page bundle.
export default function DocsReader({ title, docs, file, onSelect, onClose }: DocsReaderProps) {
  const t = ui[useLocale()].docs;
  const dialog = useRef<HTMLDialogElement>(null);
  const article = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<Status>({ kind: "loading" });
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[] | null>(null);
  const current = docs.find((doc) => doc.file === file) ?? docs[0]!;

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
  }, []);

  useEffect(() => {
    let live = true;
    setStatus({ kind: "loading" });
    setHeadings([]);
    article.current?.replaceChildren();
    loadDoc(current.file, docs, t.copy).then(
      (loaded) => {
        if (!live || !article.current) return;
        article.current.replaceChildren(loaded.fragment.cloneNode(true));
        article.current.scrollTop = 0;
        setHeadings(loaded.headings);
        setStatus(null);
      },
      () => live && setStatus({ kind: "error" }),
    );
    return () => {
      live = false;
    };
  }, [current.file, docs, t.copy]);

  useEffect(() => {
    const term = normalize(query.trim());
    if (!term) {
      setResults(null);
      return;
    }
    let live = true;
    setResults([]);
    void Promise.all(docs.map((doc) => loadDoc(doc.file, docs, t.copy).then((loaded) => ({ doc, loaded }), () => null))).then((entries) => {
      if (!live) return;
      setResults(
        entries.flatMap((entry) => {
          if (!entry) return [];
          const index = normalize(entry.loaded.markdown).indexOf(term);
          const titleMatch = normalize(entry.doc.title).includes(term);
          if (index < 0 && !titleMatch) return [];
          return [{ doc: entry.doc, text: index < 0 ? "" : snippet(entry.loaded.markdown, index) }];
        }),
      );
    });
    return () => {
      live = false;
    };
  }, [query, docs, t.copy]);

  const onArticleClick = (event: MouseEvent) => {
    const target = event.target as Element;
    const link = target.closest<HTMLAnchorElement>("[data-doc-link]");
    if (link) {
      event.preventDefault();
      onSelect(link.dataset.docLink ?? "");
      return;
    }
    const copy = target.closest("[data-copy-code]");
    if (copy) {
      const code = copy.closest("pre")?.querySelector("code")?.textContent ?? "";
      navigator.clipboard.writeText(code).then(
        () => setStatus({ kind: "copied" }),
        () => setStatus({ kind: "copyFailed" }),
      );
    }
  };

  useEffect(() => {
    if (status?.kind !== "copied") return;
    const timer = window.setTimeout(() => setStatus(null), 1800);
    return () => window.clearTimeout(timer);
  }, [status]);

  const choose = (next: string) => {
    setQuery("");
    onSelect(next);
  };

  const statusText = status && { loading: t.loading, error: t.loadError, copied: t.copied, copyFailed: t.copyFailed }[status.kind];
  const category = TECHNICAL_FILES.has(current.file) ? t.technical : t.general;
  const searching = results !== null;

  return (
    <dialog
      ref={dialog}
      aria-labelledby="docs-reader-title"
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && dialog.current?.close()}
      className="docs-dialog m-auto flex-col overflow-hidden rounded-xl border border-line bg-page text-ink shadow-lg open:flex"
    >
      <header className="flex items-center gap-4 border-b border-line px-5 py-3 md:px-6">
        <h2 id="docs-reader-title" className="font-semibold">{title}</h2>
        <div className="relative ml-auto w-full max-w-sm">
          <Icon name="search" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
          <label className="sr-only" htmlFor="docs-reader-search">{t.search}</label>
          <input
            id="docs-reader-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.searchPlaceholder}
            autoComplete="off"
            className="h-10 w-full rounded-md border border-line bg-surface pr-3 pl-9 text-sm placeholder:text-muted focus:border-brand"
          />
        </div>
        <button
          type="button"
          autoFocus
          onClick={() => dialog.current?.close()}
          aria-label={t.close}
          title={t.close}
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-md text-muted transition-colors duration-400 ease-soft hover:text-ink"
        >
          <Icon name="close" className="size-5" />
        </button>
      </header>

      <div className="flex min-h-0 flex-1">
        <nav aria-label={t.contents} className="hidden w-64 shrink-0 overflow-y-auto border-r border-line p-3 lg:block">
          <ul className="grid gap-0.5">
            {docs.map((doc) => (
              <li key={doc.file}>
                <button
                  type="button"
                  onClick={() => choose(doc.file)}
                  aria-current={doc.file === current.file ? "page" : undefined}
                  data-current={doc.file === current.file || undefined}
                  className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-sm text-muted transition-colors duration-400 ease-soft hover:text-ink data-current:bg-soft data-current:text-brand-ink"
                >
                  <Icon name={DOC_ICONS[doc.icon] ?? "file"} className="size-4 shrink-0" />
                  {doc.title}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <section aria-labelledby="docs-reader-document" className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-wrap items-end gap-3 border-b border-line px-5 py-4 md:px-8">
            <div className="min-w-0">
              <p className="font-mono text-xs text-brand-ink">{category}</p>
              <h3 id="docs-reader-document" className="mt-1 text-lg font-semibold">{current.title}</h3>
            </div>
            <label className="sr-only" htmlFor="docs-reader-select">{t.contents}</label>
            <select
              id="docs-reader-select"
              value={current.file}
              onChange={(event) => choose(event.target.value)}
              className="h-10 w-full rounded-md border border-line bg-surface px-3 text-sm lg:hidden"
            >
              {docs.map((doc) => (
                <option key={doc.file} value={doc.file}>{doc.title}</option>
              ))}
            </select>
            <a href={sourceFileUrl(current.file)} target="_blank" rel="noopener noreferrer" className="ml-auto inline-flex items-center gap-1.5 text-sm text-brand-ink hover:underline">
              <Icon name="external" className="size-4" />
              {t.source}
            </a>
          </div>

          {searching ? (
            <div role="region" aria-label={t.search} className="flex-1 overflow-y-auto px-5 py-4 md:px-8">
              {results.length === 0 ? (
                <p className="text-sm text-muted">{t.noResults}</p>
              ) : (
                <ul className="grid gap-2">
                  {results.map(({ doc, text }) => (
                    <li key={doc.file}>
                      <button type="button" onClick={() => choose(doc.file)} className="w-full rounded-md border border-line p-4 text-left transition-colors duration-400 ease-soft hover:border-brand">
                        <span className="block font-semibold">{doc.title}</span>
                        {text && <span className="mt-1 block text-sm text-muted">{text}</span>}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : null}

          <p role="status" aria-live="polite" className={`px-5 pt-4 text-sm md:px-8 ${status?.kind === "error" || status?.kind === "copyFailed" ? "text-bad" : "text-muted"} ${statusText ? "" : "sr-only"}`}>
            {statusText}
          </p>
          <article ref={article} tabIndex={0} onClick={onArticleClick} hidden={searching} className="doc-prose min-h-0 flex-1 overflow-y-auto px-5 pb-10 md:px-8" />
          <footer className="flex items-center gap-2 border-t border-line px-5 py-2.5 text-xs text-muted md:px-8">
            {t.source}
            <code className="font-mono text-ink">{current.file}</code>
          </footer>
        </section>

        {headings.length > 0 && !searching && (
          <nav aria-label={t.toc} className="hidden w-56 shrink-0 overflow-y-auto border-l border-line p-4 xl:block">
            <p className="font-mono text-xs text-muted">{t.toc}</p>
            <ul className="mt-3 grid gap-1.5 text-sm">
              {headings.map((heading) => (
                <li key={heading.id} className={heading.level === 3 ? "pl-3" : ""}>
                  <a
                    href={`#${heading.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      article.current?.querySelector(`#${CSS.escape(heading.id)}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className="text-muted transition-colors duration-400 ease-soft hover:text-brand-ink"
                  >
                    {heading.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </dialog>
  );
}
