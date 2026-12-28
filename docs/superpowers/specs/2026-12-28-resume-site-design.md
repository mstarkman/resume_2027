# Resume site design

## Intent

A personal resume site at <https://resume-2027.markstarkman.com>. The content is kept as YAML, built to static HTML with 11ty, and styled with Tailwind. A downloadable `Mark Starkman Resume.pdf` is built from the same data. Each push to `main` deploys to Coolify, the same way lantern deploys.

## Goals

- One data file to edit: `src/_data/resume.yaml`, seeded from the current PDF resume (all three pages).
- A plain, mostly black-and-white design with lantern's indigo-600 (`oklch(51.1% 0.262 276.966)`) as the only accent. The page prints cleanly, and the PDF comes from the print view.
- Email and phone are hidden by default. A "Show contact info" click reveals them, along with the PDF download link (the PDF contains them).
- Search engines and crawlers are told to stay away: `robots.txt` disallows everything, plus `<meta name="robots">` and an `X-Robots-Tag` header.
- Every command lives in the `justfile`, and the README is short.

## Non-goals

- No CMS, analytics, blog or multiple pages.
- No real protection against a scraper that runs JavaScript. Click-to-reveal stops casual harvesting only.

## Constraints

- The GitHub repo is public, so email and phone never appear in it. They come from the `RESUME_EMAIL` and `RESUME_PHONE` environment variables: Coolify build variables in production, an ignored `.env` file locally.
- Deploys work like lantern: a CI job calls Coolify's Deploy Webhook with the `COOLIFY_WEBHOOK` and `COOLIFY_TOKEN` secrets after CI passes, and skips if `main` has moved on. Coolify has no push webhook of its own.

## Approaches (PDF generation)

- **Docker build (chosen):** a Playwright stage builds the site and prints the PDF, then a small nginx image serves `_site/`. The PDF can't go stale, at the cost of slower builds.
- GitHub Actions plus a registry: more moving parts, and different from lantern.
- Local `just pdf` with the file committed: goes stale.

## How it works

- **11ty 3** reads `src/_data/resume.yaml` (a YAML data extension is registered in the config) and `src/_data/contact.js` (from env). One Nunjucks page, `src/index.njk`.
- **Tailwind v4** via `@tailwindcss/cli` builds `src/css/site.css` into `_site/css/site.css`, with print styles using the `print:` variant.
- **Contact obfuscation:** at build time, email and phone are reversed and base64-encoded into `data-*` attributes. A small inline script decodes them on click and renders `mailto:` and `tel:` links plus the PDF link. If the env vars are missing, the contact block is left out entirely.
- **PDF:** `scripts/pdf.mjs` serves `_site/`, opens it in Playwright Chromium, clicks reveal, prints to Letter size with print CSS, and writes `_site/Mark Starkman Resume.pdf`.
- **Docker:** stage 1 is `mcr.microsoft.com/playwright` (Node): `npm ci`, build, PDF. Stage 2 is `nginx:alpine` with `_site/` and an `nginx.conf` that adds the `X-Robots-Tag` header. Port 80, health check on `/`.
- **CI** (`.github/workflows/ci.yml`): on PRs and pushes to `main`, `docker build` with dummy contact build args. On a push to `main` the `deploy` job runs after that passes and is a copy of lantern's.
- **Coolify:** a new Dockerfile app on the existing server, with domain `resume-2027.markstarkman.com`, the build variables `RESUME_EMAIL` and `RESUME_PHONE`, and auto-deploy turned off.
- **Tooling:** `mise.toml` pins Node 24. `.gitignore` re-includes `justfile` and `mise.toml`.

## Left to the builder

The exact Tailwind layout, the justfile recipe names, and the README wording.
