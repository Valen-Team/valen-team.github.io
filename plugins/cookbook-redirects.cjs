// Static aliases for renamed Cookbook files and merged /news/ + /blogs/ channels.
const {mkdirSync, writeFileSync} = require('node:fs');
const {join} = require('node:path');

const LEGACY_NEWS_SLUGS = [
  'introducing-valen',
  'valen-multimodal',
  'valen-deployment',
  'jevalkit-leaderboard',
  'valen-decision-1.5',
  'roller-technical-report',
  'valen-decision-1.5-technical-report',
  'introducing-open-skydive',
];
const LEGACY_BLOGS_SLUGS = ['open-skydive-duplex'];

function writeRedirect(outDir, fromRel, target, zh) {
  const dir = join(outDir, fromRel);
  mkdirSync(dir, {recursive: true});
  writeFileSync(
    join(dir, 'index.html'),
    `<!doctype html><html lang="${zh ? 'zh-CN' : 'en'}"><head><meta charset="utf-8"><title>Moved</title><meta http-equiv="refresh" content="0;url=${target}"><link rel="canonical" href="https://valen-team.github.io${target}"></head><body><a href="${target}">Continue to ${target}</a></body></html>`,
  );
}

module.exports = function cookbookRedirects(context) {
  const zh = context.i18n.currentLocale === 'zh-Hans';
  const prefix = zh ? '/zh-Hans' : '';
  return {
    name: 'cookbook-filename-redirects',
    configureWebpack() {
      return {module: {rules: [{resourceQuery: /cookbook-source/, type: 'asset/source'}]}};
    },
    async postBuild({outDir}) {
      for (const [oldName, nextName] of [['api_quickstart', 'api-quickstart'], ['local_inference', 'local-inference']]) {
        for (const suffix of ['', '_zh']) {
          const target = `${suffix ? '/zh-Hans' : prefix}/cookbook/${nextName}/`;
          writeRedirect(outDir, join('cookbook', oldName + suffix), target, Boolean(suffix || zh));
        }
      }
      for (const legacy of ['news', 'blogs']) {
        writeRedirect(outDir, legacy, `${prefix}/blog/`, zh);
        writeRedirect(outDir, join(legacy, 'tags'), `${prefix}/blog/tags/`, zh);
      }
      for (const slug of LEGACY_NEWS_SLUGS) {
        writeRedirect(outDir, join('news', slug), `${prefix}/blog/${slug}/`, zh);
      }
      for (const slug of LEGACY_BLOGS_SLUGS) {
        writeRedirect(outDir, join('blogs', slug), `${prefix}/blog/${slug}/`, zh);
      }
      for (const sub of [
        '',
        'demo',
        'start/packaging',
        'start/quickstart',
        'start/models-and-privacy',
        'start/mcp',
        'reference/performance',
        'reference/benchmark',
        'reference/testing',
        'reference/observations',
      ]) {
        const fromRel = sub ? join('open-skydive', sub) : 'open-skydive';
        const target = sub ? `${prefix}/valen-skydive/${sub}/` : `${prefix}/valen-skydive/`;
        writeRedirect(outDir, fromRel, target, zh);
      }
    },
  };
};
