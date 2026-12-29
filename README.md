# Resume

Mark Starkman's resume, at <https://resume.markstarkman.com>. One YAML file becomes a static page and a downloadable PDF, built with [Eleventy](https://www.11ty.dev), [Tailwind CSS](https://tailwindcss.com) and [Playwright](https://playwright.dev).

## Getting started

You need [just](https://just.systems) and Node 24 (`mise install`).

```sh
just setup   # install dependencies and create .env
just dev     # http://localhost:8080
```

Run `just` to see every command. `just dev` doesn't build the PDF; use `just pdf` for that.

## Editing

- **Content:** `src/_data/resume.yaml`
- **Layout:** `src/index.njk`, which the PDF also uses through Tailwind's `print:` classes
- **Colors, font and page margins:** `src/css/site.css`
- **Favicon:** `src/icons/`. The `.ico` and `.png` are exported from `favicon.svg`, so replace all three together.
- **Email and phone:** `RESUME_EMAIL` and `RESUME_PHONE`, in `.env` locally and as build variables in Coolify. This repo is public, so never commit them.

## Domains

`markstarkman.com` and `www.markstarkman.com` redirect here. `nginx.conf` does the redirect, and both domains must also be listed on the app in Coolify, with DNS pointing at the server.

## Privacy

Email, phone and the PDF link are encoded in the HTML and appear when a visitor clicks. `robots.txt` and response headers ask all crawlers to stay away, and `nginx.conf` refuses known AI crawlers. This stops casual scraping, not a determined scraper.

## Previews

Each pull request gets its own copy of the site at `https://<PR number>.resume.markstarkman.com`, with a fake email and phone. Coolify's GitHub App builds it, posts the link on the PR, and removes it when the PR closes.

## Deployment

Pushing to `main` deploys: once the build passes, `.github/workflows/ci.yml` calls Coolify, which builds the `Dockerfile`. The job needs two repository secrets:

- `COOLIFY_WEBHOOK`: the app's Deploy Webhook URL, from its **Webhooks** page in Coolify
- `COOLIFY_TOKEN`: a Coolify API token with only the `deploy` permission

Keep the app's auto deploy off in Coolify. Otherwise each push to `main` also deploys without waiting for the build to pass.
