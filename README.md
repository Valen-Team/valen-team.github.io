# Valen Team website

[Valen](https://valen-team.github.io/valen/), [Skydive](https://valen-team.github.io/skydive/) and [Roller](https://valen-team.github.io/roller/) each have a home page, navigation and searchable documentation under their own prefix. The root opens Valen. Each product has its own blog, releases, search results and feeds. Community is shared.

See [AGENTS.md](./AGENTS.md) for architecture boundaries, single-source-of-truth rules, and anti-drift conventions.

## Local development

Requires Node.js 22+ and npm. The full build also uses Python 3 with Pillow and PyAV for the example checks.

```bash
npm ci
npm run sync:docs
npm start
```

## Build & verification

```bash
npm run typecheck
npm run build
npm run check-links
npm run preview:local
```

Open http://127.0.0.1:3030/ for the bilingual build. The local preview forwards submitted Valen questions to the public service.

## Syncing releases and upstream product docs

- **GitHub Releases**: run `npm run sync:releases` (runs automatically in Pages CI) to pull new public GitHub Releases into `release/`. Release links, download tables and recent release lists read directly from this data via `useReleases()` / `ReleaseWidgets`. This also caches the verified Valen Skydive HTML preview. Without a matching bundle the demo page links to the release download.
- Run `npm run sync:docs` after editing the guides in a sibling checkout. To preview the published branches, run `npm run sync:docs -- --remote`. Start and build reuse the synced files. Pages runs a fresh remote sync before each build.

## Product blogs and releases

All announcements, release deep dives, research notes, and engineering essays live in `blog/` and `i18n/zh-Hans/docusaurus-plugin-content-blog/`.

- Add `blog/YYYY-MM-DD-<slug>.mdx` (or `.md`) and its Chinese counterpart with matching `slug`, `product`, `authors`, and `tags` (registered in both `tags.yml` files).
- Set `product` to `Valen`, `Skydive` or `Roller`. The news plugin builds `/<product>/blog/` and `/<product>/release/` with their own tags, RSS and Atom feeds. The team archives keep the original article URLs and the JevalKit announcement.
- Place `{/* truncate */}` (or `<!-- truncate -->`) after the opening summary.
- Former `/news/*` and `/blogs/*` URLs redirect to `/blog/*` via `plugins/cookbook-redirects.cjs`.
- Run `node scripts/draw-duplex.mjs` to regenerate the five Skydive duplex figures in both languages.

## Navigation and sources

- Edit product navigation in `src/data/navigation.ts`. It drives the site sidebar and Docusaurus pagination.
- Edit Valen and Skydive guides in `docs/site/<locale>/` and Roller guides in `docs/site/guides/<locale>/`. Each product repository has `en` and `zh-Hans` directories. The build mirrors the sources listed in `docs-sources.json` into ignored directories.
- Edit the [Valen Cookbook](https://valen-team.github.io/valen/cookbook/) in Valen under `docs/site/<locale>/cookbook/`. It shares the product build with its own sidebar and search index entries.
- This repository owns JevalKit guides in `docs/jevalkit` and the executable examples in `static/cookbook/code`. Run `python3 scripts/check-cookbook.py --bundle` after syncing guides to verify the examples and build the ZIP.
- Keep historical HTML and Markdown links in `plugins/cookbook-redirects.cjs`.
