import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { PAGES } from "../../src/shared/config/pages";

const THEMES = ["light", "dark"] as const;

test.describe("routes", () => {
  for (const page of PAGES) {
    test(`${page.path} answers 200 with its own language`, async ({ page: browser, request }) => {
      const response = await request.get(page.path);
      expect(response.status()).toBe(200);
      await browser.goto(page.path);
      await expect(browser.locator("html")).toHaveAttribute("lang", page.locale === "en" ? "en" : "pt-BR");
      await expect(browser.locator("h1")).toHaveCount(1);
    });
  }

  test("unknown paths get a real 404", async ({ request }) => {
    expect((await request.get("/nao-existe/")).status()).toBe(404);
  });

  test("folder URLs without a slash redirect to the slash form", async ({ request }) => {
    const response = await request.get("/en", { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers().location).toBe("/en/");
  });
});

test.describe("security and consent", () => {
  test("every page carries a hash-based CSP without unsafe-inline scripts", async ({ request }) => {
    for (const page of PAGES) {
      const html = await (await request.get(page.path)).text();
      const csp = /http-equiv="Content-Security-Policy" content="([^"]+)"/.exec(html)?.[1] ?? "";
      expect(csp, page.path).toContain("script-src 'self'");
      expect(/script-src[^;]*'unsafe-inline'/.test(csp), page.path).toBe(false);
    }
  });

  test("no Google script loads before consent, and it loads after", async ({ page }) => {
    const google: string[] = [];
    page.on("request", (request) => request.url().includes("googletagmanager") && google.push(request.url()));
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    expect(google).toEqual([]);
    await page.getByRole("button", { name: "Aceitar" }).click();
    await expect.poll(() => google.length).toBeGreaterThan(0);
  });
});

test.describe("accessibility", () => {
  for (const path of ["/", "/en/", "/politica-de-privacidade/"]) {
    for (const theme of THEMES) {
      test(`${path} has no axe violations in ${theme}`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.addInitScript((value) => localStorage.setItem("eduassets-theme", value), theme);
        await page.goto(path);
        await page.waitForLoadState("networkidle");
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
        expect(results.violations.map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(", ")}`)).toEqual([]);
      });
    }
  }
});

test.describe("behavior", () => {
  test("feature tabs follow the arrow keys", async ({ page }) => {
    await page.goto("/");
    const tabs = page.getByRole("tab");
    await tabs.first().focus();
    await page.keyboard.press("ArrowRight");
    await expect(tabs.nth(1)).toBeFocused();
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("End");
    await expect(tabs.last()).toHaveAttribute("aria-selected", "true");
  });

  test("the docs reader opens a guide, closes on Escape and returns focus", async ({ page }) => {
    await page.route("https://docs.eduassets.tech/**", (route) =>
      route.fulfill({ status: 200, contentType: "text/markdown", headers: { "access-control-allow-origin": "*" }, body: "# Guia\n\n## Seção\n\nTexto.\n\n```\ncodigo\n```\n" }),
    );
    await page.goto("/");
    const opener = page.getByRole("button", { name: /Arquitetura$/ });
    await opener.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator(".doc-prose h2")).toHaveText("Seção");
    await expect(dialog.getByRole("button", { name: "Copiar código" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(opener).toBeFocused();
  });

  test("on phones the menu panel fills the screen below the header", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.evaluate(() => scrollTo({ top: 1200, behavior: "instant" }));
    const before = await page.evaluate(() => scrollY);
    // A plain click: Playwright's own click scrolls the sticky button "into view" first, which a tap never does.
    await page.getByRole("button", { name: "Abrir menu" }).evaluate((button: HTMLButtonElement) => button.click());
    const panel = page.locator("#mobile-menu");
    await expect(panel.getByRole("link", { name: "Documentação" })).toBeInViewport();
    const box = await panel.boundingBox();
    expect(box?.height ?? 0).toBeGreaterThan(700);
    expect((await page.locator("body > header").boundingBox())?.y).toBe(0);
    expect(await page.evaluate(() => scrollY)).toBe(before);
    await page.keyboard.press("Escape");
    await expect(panel).toHaveCount(0);
  });

  test("on phones a screenshot opens at full size and closes again", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Ampliar captura" }).first().click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "Fechar captura" }).click();
    await expect(dialog).toHaveCount(0);
  });

  test("the page does not shift while it loads", async ({ page }) => {
    await page.addInitScript(() => {
      (window as unknown as { cls: number }).cls = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) {
          if (!entry.hadRecentInput) (window as unknown as { cls: number }).cls += entry.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
    });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(2500);
    expect(await page.evaluate(() => (window as unknown as { cls: number }).cls)).toBeLessThan(0.02);
  });
});
