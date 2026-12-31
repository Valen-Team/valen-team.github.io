import React, {createContext, useEffect, useRef, useId} from 'react';
import {useLocation} from '@docusaurus/router';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';
import {useChinese} from '../Content';
import {
  ArrowUpRight, BookOpen, Bot, Brain, CalendarDays, Clapperboard, Database, FileText,
  GitBranch, ListChecks, MessageCircle, Newspaper, Package, Rocket, Route, ScanSearch,
  Server, SlidersHorizontal, Tag, Trophy, Upload, Wrench, type LucideIcon,
} from 'lucide-react';
import {
  docGroups, cookbookGroups, rollerGroups, valenSkydiveGroups,
  type NavGroup, type NavIconKey, type NavItem,
} from '../../data/navigation';

// The landing pages use the floating header; every other page, including 404, uses the documentation header.
export const isLanding = (path: string) => /^\/(?:zh-Hans\/)?(?:minimal\/?)?$/.test(path);
export const isCookbook = (path: string) => /^\/(?:zh-Hans\/)?cookbook(?:\/|$)/.test(path);
export const isRoller = (path: string) => /^\/(?:zh-Hans\/)?roller(?:\/|$)/.test(path);
export const isRollerCookbook = (path: string) => /^\/(?:zh-Hans\/)?roller\/cookbook(?:\/|$)/.test(path);
export const isValenSkydive = (path: string) => /^\/(?:zh-Hans\/)?valen-skydive(?:\/|$)/.test(path);
export const isBlog = (path: string) => /^\/(?:zh-Hans\/)?blog(?:\/|$)/.test(path);
export const isRelease = (path: string) => /^\/(?:zh-Hans\/)?release(?:\/|$)/.test(path);
export const isCommunity = (path: string) => /^\/(?:zh-Hans\/)?community(?:\/|$)/.test(path);
export const isModernDoc = (path: string) => /^\/(?:zh-Hans\/)?(?:docs|cookbook|roller|valen-skydive|blog|release|community)(?:\/|$)/.test(path);

// A doc page's explicit frontmatter description, rendered under its H1 by the Heading wrapper.
export const LedeContext = createContext<string | undefined>(undefined);
export const docSection = (path: string) =>
  isCookbook(path) ? 'cookbook'
  : isRoller(path) ? 'roller'
  : isValenSkydive(path) ? 'valen-skydive'
  : isBlog(path) ? 'blog'
  : isRelease(path) ? 'release'
  : 'docs';

// Listed blog posts, newest first, from plugins/news.cjs.
export type NewsPost = {title: string; permalink: string; date: string; description: string; readingTime?: number; authors: string[]; tags: {label: string; permalink: string}[]; cover?: string};
export const useNewsPosts = () => (usePluginData('news') as {posts: NewsPost[]}).posts;

// Listed releases, newest first; `tag` is the product's tag page.
export type Release = {title: string; permalink: string; date: string; description: string; product: string; version: string; tag: string; github: string; registry?: string};
export const useReleases = () => (usePluginData('news') as {releases: Release[]}).releases;
export const useLatestRelease = (product: string) => useReleases().find(r => r.product === product);

// The supplied Valen mark, rendered as a monochrome SVG mask; source image is unchanged.
export function ModernMark(){const id=useId().replaceAll(':','');return <svg width="30" height="26" viewBox="140 210 740 580" fill="none" aria-hidden="true"><defs><filter id={`mark-filter-${id}`} colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 -.2126 -.7152 -.0722 1 0"/><feComponentTransfer><feFuncA type="table" tableValues="0 1 1"/></feComponentTransfer></filter><mask id={`mark-mask-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000"><image href="/img/valen-mark.png" width="1000" height="1000" filter={`url(#mark-filter-${id})`}/></mask></defs><path fill="currentColor" mask={`url(#mark-mask-${id})`} d="M0 0h1000v1000H0z"/></svg>;}
export function ModernBrand(){return <Link className="modern-brand" to="/" aria-label="Valen Team"><ModernMark/><span>valen</span></Link>;}
export function RollerMark(){return <><img className="roller-mark roller-mark--light" src="/img/roller/roller-logo.png" width="30" height="30" alt=""/><img className="roller-mark roller-mark--dark" src="/img/roller/roller-logo-dark.png" width="30" height="30" alt=""/></>;}
export function ValenSkydiveMark(){return <img className="skydive-mark" src="/img/valen-skydive/icon.svg" width="30" height="30" alt=""/>;}

const projects = [
  {key: 'docs', to: '/docs/', name: 'Valen', about: ['Decision models', '决策模型']},
  {key: 'valen-skydive', to: '/valen-skydive/', name: 'Valen Skydive', about: ['Desktop agent', '桌面 Agent']},
  {key: 'roller', to: '/roller/', name: 'Roller', about: ['Agent trajectories', 'Agent 轨迹采集']},
];

export function ProjectCards({onNavigate}: {onNavigate?: () => void}) {
  const zh = useChinese();
  const {pathname} = useLocation();
  const current = isRoller(pathname) ? 'roller'
    : isValenSkydive(pathname) ? 'valen-skydive'
    : (isModernDoc(pathname) && !isBlog(pathname) && !isRelease(pathname) && !isCommunity(pathname)) ? 'docs'
    : undefined;
  return <>{projects.map(project => <Link key={project.key} to={project.to} aria-label={project.name} title={project.name} onClick={onNavigate}
    className={`modern-project-card${current === project.key ? ' selected' : ''}`} aria-current={current === project.key ? 'true' : undefined}>
    {project.key === 'roller' ? <RollerMark/> : project.key === 'valen-skydive' ? <ValenSkydiveMark/> : <ModernMark/>}
    <span><strong>{project.name}</strong><small>{project.about[zh ? 1 : 0]}</small></span>
  </Link>)}</>;
}

export function ModernFooter() {
  const zh = useChinese();
  const footer = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = footer.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.classList.add('will-reveal');
    const observer = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) {
        el.classList.add('in-view');
        observer.disconnect();
      }
    }, {threshold: .08});
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <footer className="modern-footer" ref={footer}>
    <div className="modern-footer-brand">
      <ModernBrand/>
      <p>© 2026 Valen Team / 万澜</p>
      <p>{zh ? '快速决策，持续进化。' : 'Fast decisions. Continuous evolution.'}</p>
      <div className="modern-social">
        <a aria-label="GitHub" href="https://github.com/Valen-Team"><GitBranch size={17}/></a>
        <a aria-label="Hugging Face" href="https://huggingface.co/Valen-Team"><ArrowUpRight size={18}/></a>
        <a aria-label="Discord" href="https://discord.gg/TcVX8ks7bw"><MessageCircle size={17}/></a>
      </div>
    </div>
    {[
      [zh ? '产品文档' : 'Products', [
        ['Valen-Decision', '/docs/'],
        ['Valen Skydive', '/valen-skydive/'],
        ['Roller', '/roller/'],
        ['JevalKit', '/docs/jevalkit/'],
        [zh ? 'Valen 教程' : 'Valen Cookbook', '/cookbook/'],
        ['Valen API', '/docs/valen/api/'],
      ]],
      [zh ? '组织与社区' : 'Organization', [
        [zh ? '博客' : 'Blog', '/blog/'],
        [zh ? '发布' : 'Releases', '/release/'],
        [zh ? '社区与微信群' : 'Community & WeChat', '/community/'],
        [zh ? '在线体验' : 'Playground', 'https://huggingface.co/spaces/Valen-Team/Valen-API'],
        [zh ? '模型与数据' : 'Models & datasets', 'https://huggingface.co/Valen-Team'],
        [zh ? '排行榜' : 'Leaderboard', 'https://huggingface.co/spaces/Valen-Team/JevalKit-Leaderboard'],
        ['Discord', 'https://discord.gg/TcVX8ks7bw'],
      ]],
    ].map(([title, items]) => <div className="modern-footer-column" key={title as string}>
      <h2>{title as string}</h2>
      {(items as string[][]).map(([label, to]) => <Link key={label} to={to}>{label}</Link>)}
    </div>)}
  </footer>;
}

const ICONS: Record<NavIconKey, LucideIcon> = {
  'book-open': BookOpen,
  bot: Bot,
  brain: Brain,
  clapperboard: Clapperboard,
  database: Database,
  'file-text': FileText,
  'list-checks': ListChecks,
  rocket: Rocket,
  route: Route,
  'scan-search': ScanSearch,
  server: Server,
  sliders: SlidersHorizontal,
  trophy: Trophy,
  upload: Upload,
  wrench: Wrench,
};

type DynamicGroup = {icon: LucideIcon; title: [string, string]; items: NavItem[]};

const blogGroups = (posts: NewsPost[]): DynamicGroup[] => [
  {icon: Newspaper, title: ['Blog', '博客'], items: [{path: '/blog/', label: ['All posts', '全部文章']}, {path: '/blog/tags/', label: ['Tags', '标签']}]},
  ...Array.from(new Set(posts.map(post => post.date.slice(0, 4)))).map(year => ({
    icon: CalendarDays,
    title: [year, year] as [string, string],
    items: posts
      .filter(post => post.date.startsWith(year))
      .map(post => ({path: post.permalink.replace(/^\/zh-Hans/, '').replace(/\/?$/, '/'), label: [post.title, post.title] as [string, string]})),
  })),
];

const releaseGroups = (releases: Release[]): DynamicGroup[] => [
  {icon: Package, title: ['Releases', '发布'], items: [{path: '/release/', label: ['All releases', '全部发布']}]},
  ...Array.from(new Set(releases.map(release => release.product))).map(product => ({
    icon: Tag,
    title: [product, product] as [string, string],
    items: releases
      .filter(release => release.product === product)
      .map(release => ({path: release.permalink.replace(/^\/zh-Hans/, '').replace(/\/?$/, '/'), label: [release.version, release.version] as [string, string]})),
  })),
];

const toDynamicGroups = (groups: NavGroup[]): DynamicGroup[] =>
  groups.map(g => ({icon: ICONS[g.icon], title: g.title, items: g.items}));

export function ModernSidebar({onNavigate}: {onNavigate?: () => void}) {
  const zh = useChinese();
  const {pathname} = useLocation();
  const currentPath = pathname.replace(/^\/zh-Hans/, '');
  const section = docSection(pathname);
  const posts = useNewsPosts();
  const releases = useReleases();
  const groups = section === 'cookbook' ? toDynamicGroups(cookbookGroups)
    : section === 'roller' ? toDynamicGroups(rollerGroups)
    : section === 'valen-skydive' ? toDynamicGroups(valenSkydiveGroups)
    : section === 'blog' ? blogGroups(posts)
    : section === 'release' ? releaseGroups(releases)
    : toDynamicGroups(docGroups);

  const renderLink = (item: NavItem) => {
    const path = item.path.startsWith('/') ? item.path : `/${section}/${item.path ? `${item.path}/` : ''}`;
    return <Link to={path} className={currentPath === path ? 'active' : ''}
      aria-current={currentPath === path ? 'page' : undefined} onClick={onNavigate}>
      {item.badge && <span className={`modern-badge ${item.badge === 'POST' ? 'blue' : 'green'}`}>{item.badge}</span>}
      <span>{item.label[zh ? 1 : 0]}</span>
      {item.trailingBadge && <span className="modern-sidebar-free">{zh && item.trailingBadge === 'Free' ? '免费' : item.trailingBadge}</span>}
    </Link>;
  };

  return <nav aria-label={zh ? '文档导航' : 'Documentation navigation'} className="modern-sidebar-nav">
    <section className="modern-sidebar-projects">
      <h2>{zh ? '项目' : 'Projects'}</h2>
      <ProjectCards onNavigate={onNavigate}/>
    </section>
    {groups.map(group => <section key={group.title[0]}>
      <h2><group.icon size={16} aria-hidden/>{group.title[zh ? 1 : 0]}</h2>
      <ul className="modern-doc-list">{group.items.map(item => <li key={item.path}>
        {renderLink(item)}
        {item.children && <ul className="modern-doc-children">
          {item.children.map(child => <li key={child.path}>{renderLink(child)}</li>)}
        </ul>}
      </li>)}</ul>
    </section>)}
  </nav>;
}
