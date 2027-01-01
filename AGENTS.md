# Valen Website (`valen-team.github.io`) Architecture & Maintenance Contract

## 1. Site Role (A2 Architecture)

`valen-team.github.io` hosts independent Valen, Skydive and Roller sites under `/valen/`, `/skydive/` and `/roller/`. The root redirects to Valen.

- This repository owns the product pages, live decision UI, blog, releases, community, JevalKit guides and downloadable examples.
- Enabled products in `docs-sources.json` own their documentation exclusively in the upstream repository. Run `npm run sync:docs` to refresh the read-only mirrors. Never hand-edit pulled product copies.
- Historical product, news and blog paths are mapped in `plugins/cookbook-redirects.cjs`.

## 2. Hard Rules Against Context Drift

1. **Never hardcode latest patch versions or download URLs in prose**:
   - Releases are synced from GitHub Releases (`npm run sync:releases`) and exposed through `useReleases()` / `useLatestRelease()`.
   - Product release links, download tables (`<ValenSkydiveDownloads />`), and recent release lists (`<RecentReleases product="..." limit={3} />`) must read from release data—never hardcode `v0.6.x` / `v0.8.x` across Markdown or TSX.
   - Static links to latest assets use GitHub's `/releases/latest/download/...` URL.
2. **State-based docs, never changelog accretion**:
   - Product overview pages describe the **current state** only. Do not append patch-by-patch bullet histories into `index.md`; release history belongs to `/release/` (and major announcements to `/blog/`).
3. **Single navigation source**:
   - All sidebar hierarchies live only in `src/data/navigation.ts`, which generates both `*-sidebars.ts` and `ModernSidebar`. Never duplicate navigation arrays in components.
   - The brand dropdown switches products. Docs, the product reference, release tag and GitHub link follow the current product.
4. **Tiered bilingual policy**:
   - Portal pages, `/blog/`, product overviews, and Quickstart guides maintain high-quality EN + `zh-Hans`.
   - Fast-changing deep reference pages (CLI flags, benchmarks, test harnesses) in code repos may remain EN-only; Docusaurus falls back cleanly without blocking releases.
