import { createHash } from "node:crypto";

const SCRIPT = /<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g;

// Executable inline scripts only: JSON data blocks (ld+json) are not subject to script-src.
export function inlineScripts(html: string): string[] {
  const found: string[] = [];
  for (const match of html.matchAll(SCRIPT)) {
    const attributes = match[1] ?? "";
    const body = match[2] ?? "";
    if (/type=["']?application\/(ld\+)?json/i.test(attributes)) continue;
    if (body.trim() !== "") found.push(body);
  }
  return found;
}

export const sha256 = (value: string): string =>
  `'sha256-${createHash("sha256").update(value, "utf8").digest("base64")}'`;

const GA = "https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com";

export function buildCsp(scriptHashes: string[]): string {
  return [
    "default-src 'self'",
    `script-src 'self' ${scriptHashes.join(" ")} https://*.googletagmanager.com`,
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self'",
    "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com",
    `connect-src 'self' https://docs.eduassets.tech ${GA}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");
}

// Delivered as a <meta> right after the charset (which must stay within the first 1024 bytes). The header CSP in
// public/_headers carries only what a meta tag cannot (frame-ancestors): two policies intersect, so a header
// script-src would block these hashed scripts.
export function injectCsp(html: string): string {
  const hashes = [...new Set(inlineScripts(html).map(sha256))];
  const meta = `<meta http-equiv="Content-Security-Policy" content="${buildCsp(hashes)}"/>`;
  const charset = /<meta charSet="utf-8"\/?>/i.exec(html);
  if (!charset) throw new Error("Cannot inject CSP: no charset meta");
  const end = charset.index + charset[0].length;
  return html.slice(0, end) + meta + html.slice(end);
}
