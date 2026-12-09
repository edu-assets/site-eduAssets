import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import { describe, expect, it } from "vitest";

// The closed design system (src/app/styles/app.css @theme + shared/styles/semantic.css): components may use only
// its names. Raw palette values live in tokens.css (generated from the app) and third-party logo colors in
// tech-logos.css; nowhere else.
const SRC = resolve(__dirname);
const EXEMPT = new Set(["shared/styles/tokens.css", "shared/styles/tech-logos.css"]);

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return walk(full);
    return /\.(tsx?|css)$/.test(name) && !/\.test\.tsx?$/.test(name) ? [full] : [];
  });
}

const PALETTE = "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black";
const RULES: [string, RegExp, "css" | "tsx" | "all"][] = [
  ["raw color", /#[0-9a-fA-F]{3,8}\b(?![\w-])|\b(?:rgba?|hsla?|oklch)\(/, "css"],
  ["arbitrary Tailwind value", /(?:^|[\s"'`])!?-?[a-z][\w:-]*-\[[^\]]+\]/, "tsx"],
  // String.raw keeps the backslashes: in a plain template literal `\b` is a backspace and `\d` is "d".
  ["default Tailwind palette", new RegExp(String.raw`\b(?:bg|text|border|ring|fill|stroke|from|to|via|outline|decoration|divide|shadow)-(?:${PALETTE})(?:-\d{2,3})?\b`), "tsx"],
  ["numeric z-index", /\bz-\d|z-index:\s*-?\d/, "all"],
  ["inline style", /\bstyle=\{/, "tsx"],
];

describe("design tokens", () => {
  const files = walk(SRC).filter((file) => !EXEMPT.has(relative(SRC, file).split(sep).join("/")));
  const violations: string[] = [];
  for (const file of files) {
    const kind = file.endsWith(".css") ? "css" : "tsx";
    const text = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "));
    text.split("\n").forEach((line, index) => {
      if (/^\s*\/\//.test(line)) return;
      for (const [name, pattern, scope] of RULES) {
        if ((scope === kind || scope === "all") && pattern.test(line)) {
          violations.push(`${relative(SRC, file)}:${index + 1} ${name}: ${line.trim()}`);
        }
      }
    });
  }

  it("uses only design-system names", () => {
    expect(violations).toEqual([]);
  });

  it("checks every source file", () => {
    expect(files.length).toBeGreaterThan(10);
  });
});
