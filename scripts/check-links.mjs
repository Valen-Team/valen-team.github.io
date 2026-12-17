import {readdirSync, readFileSync, existsSync} from 'node:fs';
import {join, resolve, relative} from 'node:path';

const root = resolve(import.meta.dirname, '../build');
if (!existsSync(root)) throw new Error('Run npm run build first.');
const walk = dir => readdirSync(dir,{withFileTypes:true}).flatMap(e => e.isDirectory() ? walk(join(dir,e.name)) : e.name.endsWith('.html') ? [join(dir,e.name)] : []);
const pages = walk(root);
const content = new Map(pages.map(p => [p,readFileSync(p,'utf8')]));
const errors = new Set(); let checked = 0;
// Search results and the Markdown copy action create these links only after hydration.
for (const {path} of JSON.parse(readFileSync(join(root, 'search-index.json'), 'utf8'))) {
  if (!/^\/(?:zh-Hans\/)?(?:blogs|news|release)\//.test(path)) continue;
  for (const target of [`${path}index.html`, `${path.replace(/\/$/, '')}.md`]) {
    checked++;
    if (!existsSync(join(root, target))) errors.add(`search-index.json → missing ${target}`);
  }
}
for (const [file,html] of content) {
  const current = 'https://valen-team.github.io/' + relative(root,file).replace(/index\.html$/,'');
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const href = match[1].replace(/&amp;/g, '&');
    if (/^(mailto:|tel:|data:|javascript:)/.test(href) || href === '#') continue;
    const target = new URL(href,current);
    if (target.origin !== 'https://valen-team.github.io') continue;
    const path = decodeURIComponent(target.pathname);
    // Error pages advertise virtual localized 404 URLs (Docusaurus metadata, and the header's language switch before hydration).
    if (file.endsWith('404.html') && /^\/(?:zh-Hans\/)?404(?:\.html)?\/?$/.test(path)) continue;
    let destination = join(root,path);
    if (path.endsWith('/')) destination = join(destination,'index.html');
    if (!existsSync(destination) && existsSync(join(destination,'index.html'))) destination = join(destination,'index.html');
    checked++;
    if (!existsSync(destination)) {errors.add(`${relative(root,file)} → missing ${href}`); continue;}
    if (target.hash && destination.endsWith('.html')) {
      const id = decodeURIComponent(target.hash.slice(1)).replace(/&/g,'&amp;').replace(/"/g,'&quot;');
      if (!content.get(destination)?.includes(`id="${id}"`)) errors.add(`${relative(root,file)} → missing anchor ${href}`);
    }
  }
}
if (errors.size) {console.error([...errors].join('\n')); process.exitCode=1;}
else console.log(`Verified ${checked} internal links and assets across ${pages.length} HTML pages. No broken targets or anchors.`);
