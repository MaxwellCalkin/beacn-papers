# the beacn papers

A small, growing archive of papers on the values of [beacn.space](https://beacn.space) — a platform for collective visions of a positive future.

Built with [Astro](https://astro.build), deployed to GitHub Pages.

---

## What's here

Papers live as plain markdown files in `src/content/papers/`. Each paper has frontmatter describing it (title, abstract, paper number, whether to feature it on the homepage), then the body in markdown.

The homepage shows:
- A **Featured** section (papers with `featured: true`)
- A full **Archive** of all non-draft papers, sorted by `weight`

The current archive: Volume I, papers I.01 through I.13.

---

## Adding a new paper

Drop a new markdown file in `src/content/papers/`. Use this frontmatter template:

```yaml
---
title: 'A <em>Title</em> With Emphasis'
subtitle: 'A short subtitle in italics.'
abstract: 'One-paragraph abstract. This shows up in cards and OG previews.'
paperNumber: 'I.14'
series: 'Volume I'
date: 2026-06-01
featured: false       # set to true to surface on the homepage
weight: 140           # lower = appears earlier
tags: ['tag-a', 'tag-b']
author: 'Maxwell Calkin'
draft: false          # set to true to hide
---

Your markdown body here. `<em>` tags in titles render as italics.
```

That's it. Re-running `npm run dev` will pick it up automatically.

---

## Running locally

```bash
npm install
npm run dev
```

Open <http://localhost:4321/beacn-papers/>.

To build a production bundle:

```bash
npm run build
npm run preview
```

---

## Deploying

The repository ships with a GitHub Actions workflow at `.github/workflows/deploy.yml` that builds and publishes to GitHub Pages on every push to `main`.

To enable:

1. Push the repo to `github.com/MaxwellCalkin/beacn-papers` (or fork/rename to taste).
2. Repository **Settings → Pages → Source**: select **GitHub Actions**.
3. Push to `main`. The workflow builds and publishes.

The deployed URL will be `https://maxwellcalkin.github.io/beacn-papers/`.

### Using a different repo name or a custom domain

The site URL is configured in `astro.config.mjs`:

```js
export default defineConfig({
  site: 'https://maxwellcalkin.github.io',
  base: '/beacn-papers',
});
```

- For a custom domain, set `site` to your domain and `base: '/'`. Add a `CNAME` file under `public/` containing your domain.
- For a user site (e.g. `maxwellcalkin.github.io` repo name), set `base: '/'`.

---

## Project layout

```
beacn-papers/
├── astro.config.mjs           # site URL + base path
├── package.json
├── public/
│   └── favicon.svg            # beacon mark
├── src/
│   ├── components/
│   │   ├── BeaconMark.astro   # inline beacon SVG
│   │   ├── SiteHeader.astro
│   │   └── SiteFooter.astro
│   ├── content/
│   │   └── papers/            # the papers themselves (markdown)
│   ├── content.config.ts      # collection schema
│   ├── layouts/
│   │   ├── Base.astro         # html shell, header, footer
│   │   └── Paper.astro        # paper title, abstract, body, nav
│   ├── pages/
│   │   ├── index.astro        # homepage (hero, featured, archive)
│   │   ├── about.astro
│   │   └── papers/
│   │       └── [...slug].astro  # dynamic paper route
│   └── styles/
│       └── global.css         # full theme & typography
└── .github/workflows/deploy.yml
```

---

## Design notes

The site is intentionally typographic. The fonts are:

- **Fraunces** — display, variable, expressive serif. Used for paper titles and section headings.
- **Newsreader** — body, designed for screens. Used for prose.
- **JetBrains Mono** — metadata and labels.

The palette is a deep warm ink (`#0c0a08`) with parchment text (`#f1e7d0`) and a single beacon-amber accent (`#f5b651`). A faint grain overlay and a vignette give the page a paper-like tactility. Featured papers carry a soft glow on the homepage; the body of each paper opens with a drop cap.

---

## License

Papers in `src/content/papers/` are © 2026 Maxwell Calkin, all rights reserved unless otherwise noted.

Site code (everything outside `src/content/`) is released under the MIT license.
