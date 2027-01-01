import {readdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join, relative, resolve} from 'node:path';

const root = resolve(import.meta.dirname, '..');
const entries = [];
const sources = JSON.parse(readFileSync(join(root, 'docs-sources.json'))).products.filter(p => p.enabled);
sources.push({id: 'cookbook', enTarget: '.product-docs/cookbook', zhTarget: 'i18n/zh-Hans/docusaurus-plugin-content-docs-cookbook/current'});
sources.push({id: 'jevalkit', enTarget: 'docs', zhTarget: 'i18n/zh-Hans/docusaurus-plugin-content-docs/current'});
function walk(dir) {
  return readdirSync(dir, {withFileTypes: true}).flatMap(e => e.isDirectory() ? walk(join(dir, e.name)) : /\.mdx?$/.test(e.name) ? [join(dir,e.name)] : []);
}
function field(frontmatter, name) {
  const value = frontmatter.match(new RegExp(`^${name}:\\s*(.+)$`, 'm'))?.[1]?.trim();
  if (!value) return '';
  try {return JSON.parse(value);} catch {return value.replace(/^['"]|['"]$/g, '');}
}
for (const locale of ['en', 'zh-Hans']) {
  const prefix = locale === 'en' ? '' : '/zh-Hans';
  for (const {id, enTarget, zhTarget} of sources) {
    const type = id === 'jevalkit' ? 'docs' : id === 'cookbook' ? 'valen/cookbook' : `${id}/docs`;
    const dir = join(root, locale === 'en' ? enTarget : zhTarget);
    for (const file of walk(dir)) {
      const raw = readFileSync(file, 'utf8');
      const [, fm, body] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) || ['', '', raw];
      const name = relative(dir, file).replace(/\.mdx?$/, '');
      const slug = field(fm, 'slug');
      const title = field(fm, 'title') || body.match(/^# (.+)$/m)?.[1] || name;
      const path = `${prefix}/${type}/${(slug || name).replace(/^\/|\/$/g, '')}/`.replace(/\/+/g, '/');
      const section = {valen:'Valen', cookbook:'Cookbook', skydive:'Skydive', roller:'Roller', jevalkit:'JevalKit'}[id];
      const text = body.replace(/^import .*$/gm,'').replace(/<[^>]*>/g,' ').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/[#*`|]/g,' ').replace(/\s+/g,' ').trim();
      entries.push({title, path, locale, section, text});
    }
  }
  // Every blog instance sets post slugs explicitly, without the filename's date prefix.
  for (const [route, dir, section] of [
    ['blog', 'blog', locale === 'en' ? 'Blog' : '博客'],
    ['release', 'release', locale === 'en' ? 'Releases' : '发布'],
  ]) {
    for (const file of walk(join(root, locale === 'en' ? dir : `i18n/zh-Hans/docusaurus-plugin-content-blog${dir === 'blog' ? '' : `-${dir}`}`))) {
      const [, fm, body] = readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
      if (field(fm, 'draft') || field(fm, 'unlisted')) continue;
      const text = [field(fm, 'description'), body.replace(/^import .*$/gm,'').replace(/\{\/\*\s*truncate\s*\*\/\}/g,'').replace(/<[^>]*>/g,' ').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/[#*`|!]/g,' ').replace(/\s+/g,' ').trim()].filter(Boolean).join(' ');
      entries.push({title: field(fm, 'title'), path: `${prefix}/${route}/${field(fm, 'slug')}/`, locale, section, text});
    }
  }

}
writeFileSync(join(root,'static/search-index.json'), JSON.stringify(entries));
console.log(`Generated local search index: ${entries.length} pages, 2 languages.`);
