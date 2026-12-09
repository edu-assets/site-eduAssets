import { describe, expect, it } from "vitest";
import { PAGES } from "./pages";

// URLs prerendered by the former Astro site (build of release 1.8.0), minus /articles/ (removed: it had no articles).
const ASTRO_URLS = ["/", "/en/", "/en/cookies-policy/", "/en/privacy-policy/", "/politica-de-cookies/", "/politica-de-privacidade/"];

describe("public URLs", () => {
  it("match the former site exactly, with the trailing slash", () => {
    expect(PAGES.map((page) => page.path).sort()).toEqual([...ASTRO_URLS].sort());
  });

  it("exist in both languages for every page", () => {
    for (const key of new Set(PAGES.map((page) => page.key))) {
      expect(PAGES.filter((page) => page.key === key).map((page) => page.locale).sort()).toEqual(["en", "pt-br"]);
    }
  });
});
