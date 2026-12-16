# eduassets-site

Landing page and integrated documentation reader for [eduAssets](https://github.com/edu-assets/app-eduassets), published at
`eduassets.tech`. The interactive system lives in a separate repository at `app.eduassets.tech`.

**Release status:** official version 1.10.0. See the [changelog](CHANGELOG.md) for the changes included in this release. The site follows the project version; a change to the site alone does not bump it.

React 19, React Router in framework mode with static prerender, Vite, TypeScript and Tailwind CSS v4. Every public URL is prerendered to static HTML and served as static assets by a Cloudflare Worker (`wrangler.jsonc`).

```bash
npm ci
npm run dev         # development server
npm run typecheck   # route types and tsc
npm test            # unit tests (Vitest)
npm run build       # prerender, CSP hashes and sitemap into build/client
npm run preview     # serve build/client at http://localhost:4173
npm run test:e2e    # Playwright against the preview server
```

See [docs/ENGINEERING.md](docs/ENGINEERING.md) for structure and decisions, and [docs/SEO.md](docs/SEO.md) for indexing and publishing.
