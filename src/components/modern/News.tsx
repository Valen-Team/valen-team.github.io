import React, {type CSSProperties, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {ChevronRight, Rss} from 'lucide-react';
import {useChinese} from '../Content';
import {useLocation} from '@docusaurus/router';
import {isBlogs, ModernMark, RollerMark, OpenSkydiveMark, useNewsPosts, useReleases, type NewsPost, type Release} from './shared';
import JevalKitLight from '../../design-system/assets/brand/jevalkit-light.svg';
import JevalKitDark from '../../design-system/assets/brand/jevalkit-dark.svg';

type Tag = {label: string; permalink: string};

// Date, reading time, then any extras (author, tag chips) in one row.
export function PostMeta({date, readingTime, children}: {date: string; readingTime?: number; children?: ReactNode}) {
  const zh = useChinese();
  const minutes = Math.max(1, Math.round(readingTime ?? 1));
  return <div className="news-meta"><time dateTime={date}>{date.slice(0, 10)}</time><span>{zh ? `${minutes} 分钟` : `${minutes} min read`}</span>{children}</div>;
}

export function TagChips({tags, links}: {tags: Tag[]; links?: boolean}) {
  return <span className="news-tags">{tags.map(tag => links
    ? <Link key={tag.permalink} className="news-tag" to={tag.permalink}>{tag.label}</Link>
    : <span key={tag.permalink} className="news-tag">{tag.label}</span>)}</span>;
}

// A post without an image gets its product's mark on the paper tint of its first tag.
const papers: Record<string, string> = {release: 'select', models: 'evidence', tooling: 'route', data: 'data', agents: 'select', papers: 'evidence'};
function Cover({post}: {post: NewsPost}) {
  if (post.cover) return <span className="news-cover"><img src={post.cover} alt="" loading="lazy"/></span>;
  const paper = papers[post.tags[0]?.permalink.split('/').pop() ?? ''] ?? 'foundations';
  return <span className="news-cover" style={{'--cover': `var(--paper-${paper})`} as CSSProperties}>
    {post.title.includes('JevalKit')
      ? <span className="news-cover-logo"><JevalKitLight aria-hidden/><JevalKitDark aria-hidden/></span>
      : post.title.includes('Open Skydive')
      ? <span className="modern-brand"><OpenSkydiveMark/><span>open skydive</span></span>
      : post.title.includes('Roller')
      ? <span className="modern-brand"><RollerMark/><span>roller</span></span>
      : <span className="modern-brand"><ModernMark/><span>valen</span></span>}
  </span>;
}

// The whole card is the link.
function PostCard({post}: {post: NewsPost}) {
  return <Link className="news-card" to={post.permalink}>
    <Cover post={post}/>
    <span className="news-card-body">
      <strong>{post.title}</strong>
      <PostMeta date={post.date} readingTime={post.readingTime}/>
      <TagChips tags={post.tags}/>
      <span>{post.description}</span>
    </span>
  </Link>;
}

export function PostGrid({posts}: {posts: NewsPost[]}) {
  return <div className="news-grid">{posts.map(post => <PostCard key={post.permalink} post={post}/>)}</div>;
}

// A News or Releases listing in the documentation grid: breadcrumb, title and lede, the content, and a rail of tags (products for releases) with counts and the feed.
export function NewsPage({crumbs, title, lede, activeTag, release, children}: {crumbs: (string | [string, string])[]; title: string; lede?: string; activeTag?: string; release?: boolean; children: ReactNode}) {
  const zh = useChinese();
  const blogs = isBlogs(useLocation().pathname);
  const root = release ? '/release/' : blogs ? '/blogs/' : '/news/';
  const rss = useBaseUrl(`${root}rss.xml`);
  const tags = new Map<string, Tag & {count: number}>();
  const posts = useNewsPosts(), releases = useReleases();
  for (const tag of release ? releases.map(r => ({label: r.product, permalink: r.tag})) : posts.flatMap(post => post.tags)) tags.set(tag.permalink, {...tag, count: (tags.get(tag.permalink)?.count ?? 0) + 1});
  return <div className="modern-doc-grid">
    <div className="modern-doc-content">
      <div className="modern-doc-toolbar"><nav className="modern-breadcrumbs" aria-label={zh ? '页面路径' : 'Breadcrumbs'}>
        <Link to={root}>{release ? (zh ? '发布' : 'Releases') : blogs ? (zh ? '技术博客' : 'Blogs') : zh ? '动态' : 'News'}</Link>
        {crumbs.map(crumb => <React.Fragment key={String(crumb)}><ChevronRight size={12}/>{typeof crumb === 'string' ? <span>{crumb}</span> : <Link to={crumb[1]}>{crumb[0]}</Link>}</React.Fragment>)}
      </nav></div>
      <header className="theme-doc-markdown"><h1>{title}</h1>{lede && <p className="modern-lede">{lede}</p>}</header>
      {children}
    </div>
    <aside className="modern-toc news-rail">
      <p>{release ? (zh ? '产品' : 'Products') : zh ? '标签' : 'Tags'}</p>
      <div className="news-tags">{Array.from(tags.values()).sort((a, b) => release ? 0 : b.count - a.count).map(tag =>
        <Link key={tag.permalink} to={tag.permalink} className={`news-tag${tag.permalink === activeTag ? ' active' : ''}`} aria-current={tag.permalink === activeTag ? 'page' : undefined}>{tag.label}<span>{tag.count}</span></Link>)}</div>
      <a className="news-rss" href={rss}><Rss size={14} aria-hidden/>{zh ? 'RSS 订阅' : 'RSS feed'}</a>
    </aside>
  </div>;
}

// A release's version series, such as `0.x`.
const series = (version: string) => `${version.split('.')[0]}.x`;

// The product chip, linked to its list when `links` is set, and the version series for a product released in more than one series.
export function ReleaseChips({release, links}: {release: Release; links?: boolean}) {
  const serieses = new Set(useReleases().filter(r => r.product === release.product).map(r => series(r.version)));
  return <span className="news-tags">
    {links ? <Link className="news-tag" to={release.tag}>{release.product}</Link> : <span className="news-tag">{release.product}</span>}
    {serieses.size > 1 && <span className="news-tag">{series(release.version)}</span>}
  </span>;
}

// One row per release, newest first: date, title and chips. The row is the link.
export function ReleaseList({releases}: {releases: Release[]}) {
  return <ul className="release-list">{releases.map(release => <li key={release.permalink}><Link className="release-row" to={release.permalink}>
    <time dateTime={release.date}>{release.date.slice(0, 10)}</time><strong>{release.title}</strong><ReleaseChips release={release}/>
  </Link></li>)}</ul>;
}

// The latest release of each product.
export function CurrentVersions() {
  const latest = new Map<string, Release>();
  for (const release of useReleases()) if (!latest.has(release.product)) latest.set(release.product, release);
  return <div className="release-current">{Array.from(latest.values()).map(release => <Link key={release.product} className="release-current-item" to={release.permalink}>
    <span>{release.product}</span><strong>{release.version}</strong><time dateTime={release.date}>{release.date.slice(0, 10)}</time>
  </Link>)}</div>;
}
