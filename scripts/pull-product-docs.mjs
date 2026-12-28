// Pull product documentation and declared media assets from upstream code repositories (A2 architecture).
// Local builds read sibling checkouts first when present; CI shallow-clones public GitHub repos.
import {cpSync, existsSync, mkdirSync, readFileSync, rmSync} from 'node:fs';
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
  if (ifMissing && existsSync(join(root, product.enTarget)) && assetsPresent(product.assets)) continue;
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
  syncAssets(repoDir, product.assets);
  pulled++;
  console.log(`[pull-product-docs] synced ${product.id} from ${repoDir}`);
}

console.log(`[pull-product-docs] done (${pulled} active source(s)).`);
