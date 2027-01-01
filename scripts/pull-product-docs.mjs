// Pull product documentation and declared media assets from upstream code repositories (A2 architecture).
// Local builds read sibling checkouts first when present; CI shallow-clones public GitHub repos.
import {cpSync, renameSync, writeFileSync, readdirSync, existsSync, mkdirSync, readFileSync, rmSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {dirname, join, resolve} from 'node:path';

const root = resolve(import.meta.dirname, '..');
const cacheDir = join(root, '.cache/product-docs');
const manifest = JSON.parse(readFileSync(join(root, 'docs-sources.json'), 'utf8'));
const forceRemote = process.argv.includes('--remote') || Boolean(process.env.CI);
const ifMissing = process.argv.includes('--if-missing');

function resolveRepo(product) {
  const local = resolve(root, product.localDir);
  if (!forceRemote && existsSync(join(local, product.enSource))) {
    return local;
  }
  const dest = join(cacheDir, product.id);
  mkdirSync(cacheDir, {recursive: true});
  if (existsSync(dest)) rmSync(dest, {recursive: true, force: true});
  execFileSync('git', ['clone', '--depth', '1', '--branch', product.branch || 'main', `https://github.com/${product.repo}.git`, dest], {
    stdio: 'inherit',
  });
  return dest;
}

function mirror(src, dst) {
  if (!existsSync(src)) return false;
  rmSync(dst, {recursive: true, force: true});
  mkdirSync(dst, {recursive: true});
  cpSync(src, dst, {recursive: true});
  return true;
}

function syncAssets(repoDir, assets = []) {
  for (const {from, to} of assets) {
    const src = join(repoDir, from);
    const dst = join(root, to);
    if (!existsSync(src)) throw new Error(`[pull-product-docs] missing asset ${from} in ${repoDir}`);
    mkdirSync(dirname(dst), {recursive: true});
    cpSync(src, dst, {recursive: true});
  }
}

function assetsPresent(assets = []) {
  return assets.every(({to}) => existsSync(join(root, to)));
}

let pulled = 0;
for (const product of manifest.products) {
  if (!product.enabled) continue;
  // A build must keep the sources selected by an explicit sync, including --remote.
  const cookbook = product.id === 'valen' ? [
    [product.enTarget, '.product-docs/cookbook'],
    [product.zhTarget, 'i18n/zh-Hans/docusaurus-plugin-content-docs-cookbook/current'],
  ] : [];
  const targets = [product.enTarget, product.zhTarget, ...cookbook.map(([, dest]) => dest)].filter(Boolean);
  if (ifMissing && targets.every(dir => existsSync(join(root, dir))) && assetsPresent(product.assets)) continue;
  const repoDir = resolveRepo(product);
  const enOk = mirror(join(repoDir, product.enSource), join(root, product.enTarget));
  if (!enOk) throw new Error(`[pull-product-docs] missing ${product.enSource} in ${product.repo}`);
  // Tiered bilingual: seed zhTarget with EN fallback so untranslated reference pages keep links, search, and llms.txt intact, then overlay zhSource.
  if (product.zhTarget) {
    mirror(join(repoDir, product.enSource), join(root, product.zhTarget));
    if (product.zhSource && existsSync(join(repoDir, product.zhSource))) {
      cpSync(join(repoDir, product.zhSource), join(root, product.zhTarget), {recursive: true});
    }
  }
  // Valen's Cookbook uses its own sidebar and search scope.
  for (const [dir, dest] of cookbook) {
    const target = join(root, dest);
    rmSync(target, {recursive: true, force: true});
    mkdirSync(dirname(target), {recursive: true});
    renameSync(join(root, dir, 'cookbook'), target);
  }
  // Keep upstream absolute links inside the local product and locale.
  if (product.id === 'skydive') {
    for (const dir of [product.enTarget, product.zhTarget]) {
      for (const file of readdirSync(dir, {recursive: true}).filter(file => file.endsWith('.md'))) {
        const path = join(dir, file);
        writeFileSync(path, readFileSync(path, 'utf8').replace(/https:\/\/valen-team.github.io\/(?:zh-Hans\/)?valen-skydive\/(start|reference)\//g, '/skydive/docs/$1/'));
      }
    }
  }
  syncAssets(repoDir, product.assets);
  pulled++;
  console.log(`[pull-product-docs] synced ${product.id} from ${repoDir}`);
}

console.log(`[pull-product-docs] done (${pulled} active source(s)).`);
