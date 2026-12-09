import { describe, expect, it } from "vitest";
import { analyticsCookieNames, CONSENT_STORAGE_KEY, cookieDomains, readConsent, sanitizePageLocation, writeConsent } from "./consent";

function memory() {
  const data = new Map<string, string>();
  return { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => void data.set(key, value) };
}

describe("analytics consent", () => {
  it("round-trips a stored choice", () => {
    const storage = memory();
    writeConsent("granted", storage, new Date("2026-12-09T00:00:00Z"));
    expect(readConsent(storage)).toBe("granted");
  });

  it("asks again when the consent version changes", () => {
    const storage = memory();
    storage.setItem(CONSENT_STORAGE_KEY, JSON.stringify({ v: 0, choice: "granted", at: "" }));
    expect(readConsent(storage)).toBeNull();
  });

  it("never sends hash values to Analytics", () => {
    expect(sanitizePageLocation("https://eduassets.tech/en/#token=abc")).toBe("https://eduassets.tech/en/");
    expect(sanitizePageLocation("https://eduassets.tech/#docs")).toBe("https://eduassets.tech/#docs");
  });

  it("finds GA cookies and their domains", () => {
    expect(analyticsCookieNames("_ga=1; theme=x; _ga_ABC=2")).toEqual(["_ga", "_ga_ABC"]);
    expect(cookieDomains("www.eduassets.tech")).toEqual(["www.eduassets.tech", "eduassets.tech"]);
  });
});
