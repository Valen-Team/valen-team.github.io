# Valen Website (`valen-team.github.io`) Architecture & Maintenance Contract

## 1. Site Role (A2 Architecture)

`valen-team.github.io` is the **Valen Team organization portal and read-only documentation aggregator**, not a hand-copied mirror of product repositories:

- **Owned directly in this repo**:
  - Organization landing page (`src/pages/minimal.tsx`, `ProductStack`, `LiveDecision`, `CommunityProjects`) and `/community/`.
  - Unified `/blog/` (merges former `/news/` and `/blogs/`; categorize via tags such as `release`, `research`, `engineering`, `papers`, `models`, `agents`). Legacy `/news/*` and `/blogs/*` redirects live in `plugins/cookbook-redirects.cjs`.
  - Valen-Decision `docs/` + `cookbook/` until migrated upstream.
- **Owned in product code repositories (migrating via `docs-sources.json`)**:
  - Once a product entry in `docs-sources.json` has `"enabled": true`, its source of truth lives exclusively in that code repository (`Valen-Team/valen-skydive`, `Valen-Team/Roller`, `Valen-Team/JevalKit`) and is pulled at build time via `npm run sync:docs`. Never hand-edit pulled product copies in this repo.

## 2. Hard Rules Against Context Drift

1. **Never hardcode latest patch versions or download URLs in prose**:
   - Releases are synced from GitHub Releases (`npm run sync:releases`) and exposed through `useReleases()` / `useLatestRelease()`.
   - Product cards (`ProductStack.tsx`), download tables (`<ValenSkydiveDownloads />`), and recent release lists (`<RecentReleases product="..." limit={3} />`) must read from release data—never hardcode `v0.6.x` / `v0.8.x` across Markdown or TSX.
   - Static links to latest assets use GitHub's `/releases/latest/download/...` URL.
2. **State-based docs, never changelog accretion**:
   - Product overview pages describe the **current state** only. Do not append patch-by-patch bullet histories into `index.md`; release history belongs to `/release/` (and major announcements to `/blog/`).
3. **Single navigation source**:
   - All sidebar hierarchies live only in `src/data/navigation.ts`, which generates both `*-sidebars.ts` and `ModernSidebar`. Never duplicate navigation arrays in components.
   - Top-level navbar destinations (`Docs`, `Cookbook`, `Blog`, `Releases`, `Community`) stay invariant across routes; product switching uses `ProjectCards`.
4. **Tiered bilingual policy**:
   - Portal pages, `/blog/`, product overviews, and Quickstart guides maintain high-quality EN + `zh-Hans`.
   - Fast-changing deep reference pages (CLI flags, benchmarks, test harnesses) in code repos may remain EN-only; Docusaurus falls back cleanly without blocking releases.
