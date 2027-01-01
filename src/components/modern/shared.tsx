import React, {createContext} from 'react';
import {useLocation} from '@docusaurus/router';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';
import {useChinese} from '../Content';
import {ArrowUpRight} from 'lucide-react';
import {productFor, products, sections, type Product} from '../../data/navigation';

const section = (path: string) => path.match(/^\/(?:zh-Hans\/)?(?:(valen|roller|skydive)\/)?(blog|release)(?:\/|$)/);
export const isBlog = (path: string) => section(path)?.[2] === 'blog';
export const isRelease = (path: string) => section(path)?.[2] === 'release';
export const DocHeaderContext = createContext<{description?: string; image?: string}>({});

type NewsItem = {site?: Product; title: string; permalink: string; date: string; description: string};
export type NewsPost = NewsItem & {readingTime?: number; tags: {label: string; permalink: string}[]; shortTitle: string; cover?: string};
export type Release = NewsItem & {product: string; version: string; tag: string; github: string; registry?: string};
const useAllNews = () => usePluginData('news') as {posts: NewsPost[]; releases: Release[]};

// Lists live under the product. A bookmarked article keeps its original URL and inherits its owner's navigation.
export function useNewsSite() {
  const {pathname} = useLocation();
  const {posts, releases} = useAllNews();
  const route = section(pathname);
  if (!route) return;
  if (route[1]) return route[1] as Product;
  const url = pathname.replace(/\/$/, '');
  if (route[2] === 'release') return releases.find(r => r.permalink === url || r.tag === url)?.site;
  const matches = posts.filter(p => p.permalink === url || p.tags.some(t => t.permalink === url));
  const site = matches[0]?.site;
  return matches.every(p => p.site === site) ? site : undefined;
}

export function useNews() {
  const site = useNewsSite();
  const all = useAllNews();
  const prefix = site ? `/${site}` : '';
  const blogRoot = `${prefix}/blog/`, releaseRoot = `${prefix}/release/`;
  if (!site) return {...all, site, blogRoot, releaseRoot};
  const scoped = (url: string) => url.replace(/\/(blog|release)\//, `${prefix}/$1/`);
  const posts = all.posts.filter(p => p.site === site).map(post => ({
    ...post, tags: post.tags.map(tag => ({...tag, permalink: scoped(tag.permalink)})),
  }));
  const releases = all.releases.filter(r => r.site === site).map(r => ({...r, tag: scoped(r.tag)}));
  return {site, blogRoot, releaseRoot, posts, releases};
}

export const useReleases = () => useAllNews().releases;
export const useLatestRelease = (product: string) => useReleases().find(r => r.product === product);

export function ModernFooter() {
  const zh = useChinese();
  return <footer className="paper product-footer"><div>
    <span>© Valen Team</span>
    <nav>{Object.entries(products).map(([id,p]) => <Link key={id} to={`/${id}/`}>{p.name}</Link>)}</nav>
    <nav><Link to="/community/">{zh ? '社区' : 'Community'}</Link><a href="https://github.com/Valen-Team">GitHub <ArrowUpRight/></a></nav>
  </div></footer>;
}

export function ModernSidebar({onNavigate}: {onNavigate?: () => void}) {
  const zh = useChinese();
  const {pathname} = useLocation();
  const path = pathname.replace(/^\/zh-Hans/, '');
  const id = path.startsWith('/docs/') ? 'jevalkit' : path.startsWith('/valen/cookbook/') ? 'cookbook' : productFor(path);
  const base = id === 'jevalkit' ? '/docs/' : id === 'cookbook' ? '/valen/cookbook/' : `/${id}/docs/`;
  return <nav aria-label={zh ? '文档导航' : 'Documentation navigation'} className="modern-sidebar-nav">
    {sections[id].map(group => <section key={group.title[0]}>
      <h2>{group.title[zh ? 1 : 0]}</h2>
      <ul className="modern-doc-list">{group.items.map(item => {
        const slug = item.path.replace(/(^index|\/overview)$/, '');
        const to = slug.startsWith('/') ? slug : base + (slug ? slug + '/' : '');
        const current = path === to ? 'page' : to !== base && path.startsWith(to) ? 'location' : undefined;
        return <li key={to}><Link to={to} onClick={onNavigate} className={current ? 'active' : ''}
          aria-current={current}>{item.label[zh ? 1 : 0]}</Link></li>;
      })}</ul>
    </section>)}
  </nav>;
}
