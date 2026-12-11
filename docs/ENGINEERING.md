# eduassets-site — Engineering notes

Public landing page and integrated documentation reader for eduAssets. This repository is independent from the application at [edu-assets/app-eduassets](https://github.com/edu-assets/app-eduassets): it does not share application code, state, components, or translation files.

## Domains

| Domain | Role |
|---|---|
| `eduassets.tech` | This site (landing page and legal pages). `www` redirects to the apex. |
| `app.eduassets.tech` | Interactive application, Guest Mode by default; served with `X-Robots-Tag: noindex`. |
| `api.eduassets.tech` | Backend API; this site does not call it. |
| `docs.eduassets.tech` | Public Markdown source fetched by the site reader. |

The site does not call the application API. The documentation reader fetches public Markdown from `https://docs.eduassets.tech`, which the CSP allows in `connect-src` (`scripts/csp.ts`). The frontend and backend CORS policies do not use this site as an API client.

## Stack

React 19, React Router in framework mode, Vite, strict TypeScript and Tailwind CSS v4. `react-router.config.ts` sets `ssr: false` and prerenders every public URL to `<path>/index.html`, so the host serves plain static files. React hydrates the page for the interactive parts: theme, language, tabs, menu, consent, video controls and the documentation reader.

## Structure

The source follows Feature-Sliced layers. A layer imports only from the layers below it; `src/architecture.test.ts` enforces this.

```text
src/
  app/            root layout, routes, SEO (meta, JSON-LD, sitemap), global styles
  pages/          home, legal pages, 404
  widgets/        page sections: hero, project, flow, features, access, rfid, tech, docs, closing, header, footer
  features/       docs-reader, cookie-consent, theme-toggle, language-switch
  shared/
    config/       site URLs and the list of public pages
    content/      typed PT-BR/EN copy (types.ts, pt-br.ts, en.ts)
    i18n/         interface strings
    ui/           Button, Icon, Section, Window, Photo, Wordmark
    lib/          hooks: reveal, count-up, reduced motion, scroll lock
    styles/       tokens.css (generated), semantic.css, tech-logos.css
    assets/       screenshots, photos, videos
scripts/
  postbuild.ts            404 page, CSP injection, sitemap
  csp.ts                  inline-script hashes and the CSP string
  sync-tokens.mjs         copies the app's design tokens
  light-screenshots.py    derives light-theme screenshots
tests/
  e2e/site.spec.ts        Playwright: routes, CSP, consent, axe, behavior, layout shift
  serve-static.mjs        static server used by preview and e2e
```

Features do not import other features. Landing copy follows the app's UI guidelines: descriptive titles, no marketing superlatives, no invented numbers, and no decorative cards.

## Design tokens and styles

`src/shared/styles/tokens.css` is generated from the app's `variables.css`:

```bash
npm run sync:tokens                       # expects the app repository next to this repo
node scripts/sync-tokens.mjs <path>       # or pass the file explicitly
```

`semantic.css` maps the tokens to the roles the site uses (page, band, brand, ink, window chrome) for both themes, and Tailwind reads them through `@theme`. `src/design-tokens.test.ts` rejects raw colors, arbitrary Tailwind values, numeric z-index and inline styles in components, so every color and size comes from a token.

The theme is chosen before first paint by `public/theme-init.js`, which also sets `data-motion` on `<html>`. Entrance and scroll-reveal animations run only while that flag is present and the visitor has not asked for reduced motion; if the page has not hydrated after four seconds, the script removes the flag so content never stays hidden.

Header links on the home page do not use the browser's smooth scroll (it ran through every section in between). `features/section-nav` drops the ink band from the header with the section's step and name, jumps under it, and lifts the band with the section's title 2rem below the header; a 2px brand line under the current item follows the section being read. Reduced motion gets an instant jump; the address gets the `#id` and the heading takes focus. Two other motions that were compared are kept in [NAV_MOTIONS.md](NAV_MOTIONS.md).

## i18n

The site has static PT-BR (`/`) and English (`/en/`) routes, plus the privacy and cookie policies in both languages. `src/shared/config/pages.ts` lists every public URL; the same list drives the prerender, the sitemap and the e2e route tests. A new language needs a content file typed by `LandingContent` and its own entries in that list.

## Build and security headers

`npm run build` prerenders the routes, then `scripts/postbuild.ts`:

- turns the prerendered `/404` into `404.html` and removes the SPA fallback, so unknown URLs get a real 404;
- hashes every executable inline script and injects a CSP `<meta>` without `unsafe-inline` for scripts;
- writes `sitemap.xml`.

`public/_headers` adds the headers a meta tag cannot carry (`frame-ancestors`, HSTS, `X-Frame-Options`, cache rules) and the `www` redirect. `wrangler.jsonc` deploys `build/client` as Worker static assets, with `404.html` as the not-found page and automatic trailing slashes.

## Documentation reader

`src/widgets/docs/DocsSection.tsx` renders the bilingual catalog; card titles and file paths live in `src/shared/content/{pt-br,en}.ts`. The reader in `src/features/docs-reader` is loaded on demand with `React.lazy`. `docs.ts` fetches canonical files from `DOCS_BASE_URL` (`https://docs.eduassets.tech/docs`), shares in-flight requests and cached documents, renders with Marked and sanitizes with DOMPurify into a DOM fragment (no `innerHTML`). `TECHNICAL_FILES` controls which internal Markdown links stay inside the reader. The native `<dialog>` provides search, a table of contents and copy buttons for code, and is keyboard-operable.

The canonical Markdown remains in `edu-assets/docs-eduassets`; this site does not own another copy. If a document fails to load, the reader reports the error rather than displaying unsanitized content.

## Landing content

Copy lives in `src/shared/content/{pt-br,en}.ts`, typed by `types.ts`; sections only render it. Numbers shown on the page come from the system in use and are not estimates.

### Screenshots

Captures live in `src/shared/assets/screenshots/` in two versions: the dark original (`<name>.webp`) and a light version (`<name>-light.webp`). The page renders both and shows the one that matches the theme. After replacing a dark capture, regenerate the light versions:

```bash
pip install numpy pillow
python scripts/light-screenshots.py
```

Captures of real system data are taken locally or in Guest Mode, and must not expose personal data beyond the sample accounts.

### Media accessibility standard

Every informative screenshot and video is rendered in a semantic `<figure>` with a concise and specific `alt` on each image (or `aria-label` on the video element) and a visible, localized `<figcaption>`. Informative photos also require a specific image `alt` and localized visible caption. The alt describes the visual information needed to understand the asset; the caption provides its context in the page. Do not repeat the caption verbatim as the alt or add labels to decorative imagery. Keep media metadata in both `pt-br.ts` and `en.ts`; new screenshots must include `label`, `alt`, and `caption` in both locales.

The hero video is silent, loops, and starts on its own unless the visitor prefers reduced motion; a visible button pauses and resumes it. The RFID clip is silent and starts only when the visitor presses play. Neither has audio, so no speech captions are needed.

## Tests

```bash
npm run typecheck
npm test            # architecture, design tokens, CSP, pages, consent
npm run build
npm run test:e2e    # starts the preview server on :4173 unless one is running
```

The static server caches compressed responses in memory; restart it after a new build before running e2e tests locally.
