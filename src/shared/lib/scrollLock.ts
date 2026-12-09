let locks = 0;

// Locks page scroll on <html>, not <body>: html carries overflow-x: clip, so hiding body overflow would turn
// body into its own scroll container, break the sticky header and jump the page.
export function lockScroll(): void {
  if (locks++ === 0) document.documentElement.style.overflow = "hidden";
}

export function unlockScroll(): void {
  if (locks > 0 && --locks === 0) document.documentElement.style.overflow = "";
}
