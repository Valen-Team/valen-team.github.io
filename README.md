# Valen website

Website and documentation for Valen, JevalKit, Roller and Open Skydive: [valen-team.github.io](https://valen-team.github.io/).

## Local development

Requires Node.js 22+ and npm.

```bash
npm ci
npm start
```

## Build

```bash
npm run build
npm run serve
```

## Cookbook maintenance

Complete tutorials live in `cookbook/` and the matching Chinese docs-plugin locale directory. Executable code/data live only in `static/cookbook/code/`. MDX imports those files through the built-in Webpack asset/source rule, without another loader dependency. `python3 scripts/check-cookbook.py --bundle` checks policies and real-execution source hashes, then creates the deterministic download ZIP. Build and links are checked by Pages CI.

Immutable real-model outputs, failed attempts, runtime integrity and benchmark records are under `static/cookbook/validation/`; `static/cookbook/versions.json` is the shared version/scope manifest. Update recorded hashes only after real execution of changed code. Never use synthetic checks to mark real-model validation passed.

## Technical blogs

The `/blogs/` section is independent of news (`blog/`) and releases. Add a dated post in
`blogs/YYYY-MM-DD-<slug>.mdx` and the matching translation in
`i18n/zh-Hans/docusaurus-plugin-content-blog-blogs/`. Give both files the same explicit
`slug`, author keys and tag keys. Set a localized title, description and cover image.
Register new topics in both `tags.yml` files with matching permalinks. Place
`{/* truncate */}` after the introduction. Search, feeds, topic listings and Markdown
exports are generated on build. Keep the key result in prose so it survives without JavaScript.

Run `node scripts/draw-duplex.mjs` to regenerate the five Skydive figures in both languages.
The static evidence index in `static/blogs/open-skydive-duplex/research-evidence.json` records
the client build and sources for the figures. The interactive timeline uses separate Open Skydive
trials, identified by revision and record in `src/components/blogs/DuplexTimeline.tsx`.

## Releases

Each release under `/release/` is one Markdown file per locale, `release/YYYY-MM-DD-<product>-<version>.md` and the same name under `i18n/zh-Hans/docusaurus-plugin-content-blog-release/`. Copy the newest file of the same product and change `slug`, `title`, `description`, `date` (the GitHub publish date), `version`, `github`, `registry` and the notes, which come only from the published release notes and changelog. The product is the post's single tag (`release/tags.yml`); the index, current versions, sidebar, product pages, feeds, search and llms.txt pick the file up on the next build.

## Documentation ownership

The website is the sole user-facing documentation maintenance source. Edit `docs/` and its Chinese locale directly: six groups cover getting started, run and deploy, fine-tune and evaluate, concepts, reference and resources. Cookbook owns complete executable applications, including domain fine-tuning. The Roller handbook is a separate docs section: edit `roller/` and `i18n/zh-Hans/docusaurus-plugin-content-docs-roller/current/`, and keep its navigation in `rollerGroups` (`src/components/modern/shared.tsx`) and `roller-sidebars.ts` in step. Open Skydive is also a separate docs section: edit `open-skydive/` and `i18n/zh-Hans/docusaurus-plugin-content-docs-open-skydive/current/`, and keep `openSkydiveGroups` and `open-skydive-sidebars.ts` in step. Protocol pages own fields; concepts own semantics; training/evaluation pages own methods and references. Code-adjacent implementation notes remain in code repositories.

`scripts/sync-docs.mjs` is retired and refuses to restore upstream prose. `content-sources.json` is historical provenance only. Migration records are kept with delivery evidence and the code repository migration README.
