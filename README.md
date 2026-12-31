# Valen Team website

Organization portal, blog, releases, and aggregated documentation for Valen-Decision, Valen Skydive, Roller, and JevalKit: [valen-team.github.io](https://valen-team.github.io/).

See [AGENTS.md](./AGENTS.md) for architecture boundaries, single-source-of-truth rules, and anti-drift conventions.

## Local development

Requires Node.js 22+ and npm.

```bash
npm ci
npm start
```

## Build & verification

```bash
npm run typecheck
npm run build
npm run check-links
```

## Syncing releases and upstream product docs

- **GitHub Releases**: run `npm run sync:releases` (runs automatically in Pages CI) to pull new public GitHub Releases into `release/`. Product cards, download tables, and recent release lists read directly from this data via `useReleases()` / `ReleaseWidgets`. This also caches the verified Valen Skydive HTML preview. Without a matching bundle the demo page links to the release download.
- **Upstream product docs (A2)**: products enabled in `docs-sources.json` are pulled from their code repositories at build time via `npm run sync:docs` (prefers local sibling checkouts `../<repo>` during local dev; shallow-clones in CI).

## Unified blog (`/blog/`)

All announcements, release deep dives, research notes, and engineering essays live in `blog/` and `i18n/zh-Hans/docusaurus-plugin-content-blog/`.

- Add `blog/YYYY-MM-DD-<slug>.mdx` (or `.md`) and its Chinese counterpart with matching `slug`, `authors`, and `tags` (registered in both `tags.yml` files).
- Place `{/* truncate */}` (or `<!-- truncate -->`) after the opening summary.
- Former `/news/*` and `/blogs/*` URLs redirect to `/blog/*` via `plugins/cookbook-redirects.cjs`.
- Run `node scripts/draw-duplex.mjs` to regenerate the five Skydive duplex figures in both languages.

## Navigation & Cookbook

- **Navigation**: edit `src/data/navigation.ts` only; it generates `sidebars.ts`, `cookbook-sidebars.ts`, `roller-sidebars.ts`, `valen-skydive-sidebars.ts`, and `ModernSidebar`.
- **Cookbook**: tutorials live in `cookbook/` and its `zh-Hans` locale; executable code/data live only in `static/cookbook/code/`. `python3 scripts/check-cookbook.py --bundle` validates hashes and builds the download ZIP.
