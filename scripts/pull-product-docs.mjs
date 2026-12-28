// Pull product documentation from upstream code repositories into the website build tree (A2 architecture).
// Local builds read sibling checkouts first when present; CI shallow-clones public GitHub repos.
import {cpSync, existsSync, mkdirSync, readFileSync, rmSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join, resolve} from 'node:path';

const root = resolve(import.meta.dirname, '..');
const cacheDir = join(root, '.cache/product-docs');
const manifest = JSON.parse(readFileSync(join(root, 'docs-sources.json'), 'utf8'));
const forceRemote = process.argv.includes('--remote') || Boolean(process.env.CI);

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

let pulled = 0;
for (const product of manifest.products) {
  if (!product.enabled) continue;
  const repoDir = resolveRepo(product);
  const enOk = mirror(join(repoDir, product.enSource), join(root, product.enTarget));
  if (!enOk) throw new Error(`[pull-product-docs] missing ${product.enSource} in ${product.repo}`);
  // Tiered bilingual: zhSource is optional; Docusaurus falls back to EN for untranslated reference pages.
  if (product.zhSource && product.zhTarget) {
    mirror(join(repoDir, product.zhSource), join(root, product.zhTarget));
  }
  pulled++;
  console.log(`[pull-product-docs] synced ${product.id} from ${repoDir}`);
}

console.log(`[pull-product-docs] done (${pulled} active source(s)).`);
