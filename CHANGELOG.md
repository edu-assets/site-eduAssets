# Changelog — eduAssets site

## 1.10.0 — Project minor release status — 2026-12-16

- Synchronized the site release status and package metadata with the project's official 1.10.0 release (teacher accounts that record loans in their own name, return times counted in school lessons, extending a loan's time, other people's loans shown without names, and mobile fixes, recorded in the central bilingual changelog).

## 1.9.0 — Project minor release status — 2026-12-16

- Synchronized the site release status and package metadata with the project's official 1.9.0 release (new app interface, expired-schedule resolution, record editing, per-item partial returns, and a bilingual quick guide, recorded in the central bilingual changelog).
- Header: PT/EN codes next to the language flags.

## 1.8.0 — Project minor release status — 2026-11-24

- Synchronized the site release status and package metadata with the project's official 1.8.0 release (deleting an in-progress loan registered by mistake from the Returns detail panel, with its units returned to stock; editors within 24 hours, administrators at any time; recorded in the central bilingual changelog).

## 1.7.2 — Project patch status — 2026-11-24

- Synchronized the site release status and package metadata with the project's official 1.7.2 interface correction release (the scheduling window keeps its title when the page is auto-translated, and mobile layout fixes for the Home summary card and the Controle records header, recorded in the central bilingual changelog).

## 1.7.1 — Project patch status — 2026-11-23

- Synchronized the site release status and package metadata with the project's official 1.7.1 interface release (the loan form no longer has an "Expected return" field; future dates and unit shortages open a single scheduling window with start and expected-return fields, recorded in the central bilingual changelog).

## 1.7.0 — Project minor release status — 2026-11-23

- Synchronized the site release status and package metadata with the project's official 1.7.0 release (equipment scheduling: future checkouts become reservations by time window, a scheduling offer when units are short now but fit the total, "In progress" and "Schedules" tabs in Returns with pickup confirmation that records the actual time, and deletion of no-show schedules, recorded in the central bilingual changelog).

## 1.6.2 — Project patch status — 2026-11-18

- Synchronized the site release status and package metadata with the project's official 1.6.2 interface release (visual-kit avatars in the user menu, authorship lines hidden when no author is recorded, and a wider, more structured Records window, recorded in the central bilingual changelog).

## 1.6.1 — Project patch status — 2026-11-18

- Rebuilt the site favicon set (ICO, PNG and a theme-aware SVG) with the project's new small-size icon: bolder shapes and a double outline (white halo and navy edge) for legibility on light and dark tab strips. Synchronized the release status with the project's official 1.6.1 interface release.

## 1.6.0 — Project minor release status — 2026-11-18

- Synchronized the site release status and package metadata with the project's official 1.6.0 interface release (Home "Operations now" summary computed from already-loaded data, quick actions and usage tip pinned to the bottom, compact 2×2 mobile layout, recorded in the central bilingual changelog).

## 1.5.3 — Project patch status — 2026-11-17

- Synchronized the site release status and package metadata with the project's official 1.5.3 interface release (themed inline form messages replacing the browser bubble, size-stable loading buttons, dark-theme and line-break fixes across panels, recorded in the central bilingual changelog).

## 1.5.2 — Project patch status — 2026-11-13

- Synchronized the site release status and package metadata with the project's official 1.5.2 correction release (push notification activation fixes and VAPID key-pair validation, de-duplicated toasts, single-scroll Cadastros edit view, and mobile layout fixes for loans, returns, dashboard and controle cards, recorded in the central bilingual changelog).

## 1.5.1 — Project patch status — 2026-11-13

- Synchronized the site release status and package metadata with the project's official 1.5.1 patch release (frontend guest-mode clarity, stock badges, localized dates and accessibility fixes recorded in the central bilingual changelog).

## 1.5.0 — Project minor release status — 2026-11-13

- Synchronized the site release status (hero, footer, README) and package metadata with the project's official 1.5.0 release: paginated loan history with filters, panel addresses, session expiry warning, catalog editing and password and notification accessibility improvements, recorded in the central bilingual changelog.

## 1.4.0 — Project minor release status — 2026-11-13

- Synchronized the site release status (hero, footer, README) and package metadata with the project's official 1.4.0 release: record authorship (who registered, edited, returned or resolved each record), user management with administrator safeguards and interface refinements, recorded in the central bilingual changelog.

## 1.2.0 — Project minor release status — 2026-11-12

- Synchronized the site release status (hero, footer, README) and package metadata with the project's official 1.2.0 release: self-service email password recovery, automatic API deployment after CI and HTTP 5xx alerting, recorded in the central bilingual changelog.
- Updated vulnerable transitive dependencies reported by `npm audit` (`undici`, `zod`, `fast-xml-parser`, `fast-uri`); `npm audit` now reports 0 vulnerabilities.

## 1.1.0 — Project minor release status — 2026-11-12

- Synchronized the site release status (hero, footer, README) and package metadata with the project's official 1.1.0 release: administrator password reset, network-resilient logout and continuous-operation tooling, recorded in the central bilingual changelog.
- The `security.txt` validity is now checked by the API repository's scheduled `Uptime` workflow, which alerts 30 days before `Expires`.

## 1.0.2 — Project patch status — 2026-11-12

- Synchronized the site package metadata with the project's official 1.0.2 patch release (frontend interface fixes recorded in the central bilingual changelog).
- Published `/.well-known/security.txt` (RFC 9116) with the vulnerability-disclosure contact, served as `text/plain` via Cloudflare Pages headers.

## 1.0.1 — Project patch status — 2026-10-28

- Synchronized the site release status and package metadata with the project's official 1.0.1 patch release. The site's 1.0.0 visual/content work remains unchanged; backend security fixes and production deployment evidence are recorded in the central bilingual changelog.

## 1.0.0 — Official release — 2026-10-28

- Clarified the project challenge and solution with stronger headings and adjacent icons; updated the database label to “Banco de dados”.
- Kept navigation labels on one line and shortened the author link to “Autor”.
- Rebuilt the technology stack cards with locally served technology logos in a shared SVG sprite.
- Grouped documentation links by purpose and balanced the responsive grids, centering incomplete rows where necessary.
- Added an optimized profile portrait, placed social links below the location, removed the repeated profile heading, and sized the profile card to its content.
- Updated the Portuguese and English site status to identify version 1.0 as official.

This entry records the site changes included in the 1.0 publication; it does not describe external hosting or service-health checks.
