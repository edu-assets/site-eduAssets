import { describe, expect, it } from "vitest";
import { buildCsp, injectCsp, inlineScripts, sha256 } from "./csp";

describe("csp", () => {
  const html = '<html><head><meta charSet="utf-8"/><script>run()</script><script type="application/ld+json">{}</script><script src="/a.js"></script></head></html>';

  it("hashes executable inline scripts only", () => {
    expect(inlineScripts(html)).toEqual(["run()"]);
  });

  it("injects the policy right after the charset", () => {
    const out = injectCsp(html);
    expect(out).toContain(`<meta charSet="utf-8"/><meta http-equiv="Content-Security-Policy" content="${buildCsp([sha256("run()")])}"/>`);
  });

  it("never allows unsafe inline scripts", () => {
    expect(buildCsp([])).not.toMatch(/script-src[^;]*unsafe-inline/);
  });
});
