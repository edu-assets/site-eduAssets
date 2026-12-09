import type { IconName } from "~/shared/ui/Icon";

// Content icon names (kept from the old Material set) mapped to the site's own icons. Lives apart from the reader
// so the docs list can use it without pulling the reader into the page bundle.
export const DOC_ICONS: Record<string, IconName> = {
  description: "file", menu_book: "book", architecture: "layers", database: "database",
  code: "code", cloud: "cloud", history: "history", route: "route",
};
