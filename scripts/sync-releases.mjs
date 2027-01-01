// Sync new GitHub Releases from Valen-Team repositories into release/ (EN + ZH fallback) before build.
// Existing hand-edited release files are preserved untouched; offline or rate-limited runs exit cleanly.
import {createHash} from 'node:crypto';
import {existsSync, mkdirSync, readdirSync, writeFileSync} from 'node:fs';
import {join, resolve} from 'node:path';

const root = resolve(import.meta.dirname, '..');
const enDir = join(root, 'release');
const zhDir = join(root, 'i18n/zh-Hans/docusaurus-plugin-content-blog-release');

const SOURCES = [
  {repo: 'Valen-Team/valen-skydive', product: 'Valen Skydive', tag: 'valen-skydive', slugPrefix: 'valen-skydive'},
  {repo: 'Valen-Team/Roller', product: 'Roller', tag: 'roller', slugPrefix: 'roller', registry: v => `https://pypi.org/project/roller-agent/${v}/`},
  {repo: 'Valen-Team/Valen', product: 'Valen', tag: 'valen', slugPrefix: 'valen'},
  {repo: 'Valen-Team/valen-sdk-python', product: 'Python SDK', tag: 'python-sdk', slugPrefix: 'python-sdk', registry: v => `https://pypi.org/project/valen-sdk/${v}/`},
  {repo: 'Valen-Team/valen-sdk-js', product: 'JavaScript SDK', tag: 'javascript-sdk', slugPrefix: 'javascript-sdk', registry: v => `https://www.npmjs.com/package/@valen-team/sdk/v/${v}`},
];

const existingSlugs = dir =>
  new Set(
    (existsSync(dir) ? readdirSync(dir) : [])
      .filter(f => f.endsWith('.md'))
      // Releases before the rename already have edited pages under the old slug.
      .map(f => f.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.md$/, '').replace(/^open-skydive-/, 'valen-skydive-')),
  );

function sanitizeMdx(body) {
  return (body || '')
    .replace(/\r\n/g, '\n')
    .replace(/<(?=[A-Za-z/!])/g, '&lt;')
    .replace(/\{/g, '&#123;')
    .replace(/\}/g, '&#125;')
    .trim();
}

function summaryFrom(body, product, version) {
  const line = (body || '')
    .split('\n')
    .map(l => l.trim())
    .find(l => l && !l.startsWith('#') && !l.startsWith('|') && !l.startsWith('```'));
  if (!line) return `${product} ${version} release notes.`;
  return line.replace(/^[-*]\s+/, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*`]/g, '').slice(0, 220);
}

const headers = {'User-Agent': 'valen-team-website-sync', Accept: 'application/vnd.github+json'};
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

mkdirSync(enDir, {recursive: true});
mkdirSync(zhDir, {recursive: true});
const haveEn = existingSlugs(enDir);
const haveZh = existingSlugs(zhDir);
let added = 0;

async function syncPreview(release) {
  const asset = release?.assets.find(file => file.name === 'open-skydive.html');
  if (!asset) return;
  const dir = join(root, '.cache/skydive-preview');
  try {
    const response = await fetch(asset.browser_download_url, {signal: AbortSignal.timeout(20000)});
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const html = Buffer.from(await response.arrayBuffer());
    if (`sha256:${createHash('sha256').update(html).digest('hex')}` !== asset.digest) throw new Error('preview checksum mismatch');
    mkdirSync(dir, {recursive: true});
    writeFileSync(join(dir, `${release.tag_name.replace(/^v/, '')}.html`), html);
  } catch (err) {
    console.warn(`[sync-releases] skip Valen Skydive preview: ${err.message}`);
  }
}

for (const source of SOURCES) {
  let releases;
  try {
    const res = await fetch(`https://api.github.com/repos/${source.repo}/releases?per_page=15`, {
      headers,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.warn(`[sync-releases] skip ${source.repo}: HTTP ${res.status}`);
      continue;
    }
    releases = await res.json();
  } catch (err) {
    console.warn(`[sync-releases] skip ${source.repo}: ${err.message}`);
    continue;
  }

  if (source.tag === 'valen-skydive') {
    await syncPreview(releases.filter(r => !r.draft && !r.prerelease && /^v?\d+\.\d+\.\d+$/.test(r.tag_name))
      .sort((a, b) => b.published_at.localeCompare(a.published_at))[0]);
  }
  for (const rel of releases) {
    if (rel.draft || rel.prerelease || !rel.tag_name) continue;
    const version = rel.tag_name.replace(/^v/, '');
    if (!/^\d+\.\d+/.test(version)) continue;
    const slug = `${source.slugPrefix}-${version}`;
    const dateIso = rel.published_at || rel.created_at;
    const datePrefix = dateIso.slice(0, 10);
    const title = rel.name?.trim() || `${source.product} ${version}`;
    const description = summaryFrom(rel.body, source.product, version);
    const body = sanitizeMdx(rel.body) || `See [GitHub Release ${rel.tag_name}](${rel.html_url}).`;
    const registryLine = source.registry ? `registry: ${source.registry(version)}\n` : '';
    const content = `---\nslug: ${slug}\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\ndate: ${dateIso}\ntags: [${source.tag}]\nproduct: ${source.product}\nversion: ${JSON.stringify(version)}\ngithub: ${rel.html_url}\n${registryLine}---\n\n${body}\n`;
    const filename = `${datePrefix}-${slug}.md`;

    if (!haveEn.has(slug)) {
      writeFileSync(join(enDir, filename), content);
      haveEn.add(slug);
      added++;
    }
    if (!haveZh.has(slug)) {
      writeFileSync(join(zhDir, filename), content);
      haveZh.add(slug);
    }
  }
}

console.log(`[sync-releases] synced ${added} new release(s).`);
