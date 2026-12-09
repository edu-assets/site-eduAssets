import DOMPurify from "dompurify";
import { marked } from "marked";
import { DOCS_BASE_URL, DOCS_REPO_URL } from "~/shared/config/site";

export interface DocEntry {
  file: string;
  title: string;
  icon: string;
}
export interface Heading {
  id: string;
  title: string;
  level: number;
}
export interface LoadedDoc {
  markdown: string;
  fragment: DocumentFragment;
  headings: Heading[];
}

export const TECHNICAL_FILES = new Set([
  "ARCHITECTURE.md", "ARQUITETURA.md", "DATA_MODEL.md", "MODELO_DE_DADOS.md",
  "API_REFERENCE.md", "REFERENCIA_API.md", "DEVELOPMENT.md", "DESENVOLVIMENTO.md",
  "DEPLOYMENT.md", "GUIA_IMPLANTACAO.md", "Hosting.md", "Hospedagem.md",
  "OPERATIONS_AND_RECOVERY.md", "OPERACAO_E_RECUPERACAO.md",
]);

export const sourceFileUrl = (file: string) => `${DOCS_REPO_URL}/blob/main/public/docs/${encodeURIComponent(file)}`;
const documentUrl = (file: string) => `${DOCS_BASE_URL}/${encodeURIComponent(file)}`;

export const normalize = (value: string) => value.toLocaleLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const slugify = (value: string) => normalize(value).replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");

const SVG = "http://www.w3.org/2000/svg";
function copyButton(label: string): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "doc-copy";
  button.dataset.copyCode = "";
  button.setAttribute("aria-label", label);
  button.title = label;
  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(SVG, "path");
  path.setAttribute("d", "M9 9h10v11H9zM5 15V4h10");
  svg.append(path);
  button.append(svg);
  return button;
}

const cache = new Map<string, Promise<LoadedDoc>>();

// Fetches a guide from docs.eduassets.tech, renders the Markdown and sanitizes it into a DOM fragment (never an
// HTML string), then numbers its headings, adds copy buttons to code blocks and turns links to other guides into
// in-reader links.
export function loadDoc(file: string, known: DocEntry[], copyLabel: string): Promise<LoadedDoc> {
  const cached = cache.get(file);
  if (cached) return cached;
  const request = (async () => {
    const response = await fetch(documentUrl(file));
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const markdown = await response.text();
    const html = await marked.parse(markdown, { gfm: true, breaks: false });
    const fragment = DOMPurify.sanitize(html, { USE_PROFILES: { html: true }, RETURN_DOM_FRAGMENT: true });
    if (!fragment) throw new Error("Sanitizer returned nothing");

    const headings: Heading[] = [];
    const seen = new Map<string, number>();
    fragment.querySelectorAll<HTMLElement>("h2, h3").forEach((heading) => {
      const title = (heading.textContent ?? "").trim();
      const base = slugify(title) || "section";
      const count = seen.get(base) ?? 0;
      seen.set(base, count + 1);
      heading.id = count ? `${base}-${count}` : base;
      headings.push({ id: heading.id, title, level: Number(heading.tagName.slice(1)) });
    });

    fragment.querySelectorAll("pre").forEach((pre) => pre.prepend(copyButton(copyLabel)));

    fragment.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((anchor) => {
      const href = anchor.getAttribute("href") ?? "";
      if (/^https?:\/\//i.test(href)) {
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
      } else if (/\.md(?:#.*)?$/i.test(href)) {
        const path = href.split(/[?#]/, 1)[0] ?? "";
        const linked = path.split("/").pop() ?? "";
        const doc = known.find((entry) => entry.file.toLowerCase() === linked.toLowerCase());
        if (doc) {
          anchor.dataset.docLink = doc.file;
          anchor.href = "#";
        } else {
          anchor.href = sourceFileUrl(linked || path);
          anchor.target = "_blank";
          anchor.rel = "noopener noreferrer";
        }
      }
    });

    return { markdown, fragment, headings };
  })();
  cache.set(file, request);
  request.catch(() => cache.delete(file));
  return request;
}

export function snippet(text: string, index: number): string {
  const start = Math.max(0, index - 58);
  const end = Math.min(text.length, index + 92);
  return `${start ? "…" : ""}${text.slice(start, end).replace(/\s+/g, " ").trim()}${end < text.length ? "…" : ""}`;
}
