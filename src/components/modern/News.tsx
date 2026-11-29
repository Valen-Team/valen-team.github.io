import React, {type CSSProperties, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {ChevronRight, Rss} from 'lucide-react';
import {useChinese} from '../Content';
import {ModernMark, useNewsPosts, type NewsPost} from './shared';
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
const papers: Record<string, string> = {release: 'select', models: 'evidence', tooling: 'route', data: 'data'};
function Cover({post}: {post: NewsPost}) {
  if (post.cover) return <span className="news-cover"><img src={post.cover} alt="" loading="lazy"/></span>;
  const paper = papers[post.tags[0]?.permalink.split('/').pop() ?? ''] ?? 'foundations';
  return <span className="news-cover" style={{'--cover': `var(--paper-${paper})`} as CSSProperties}>
    {post.title.includes('JevalKit')
      ? <span className="news-cover-logo"><JevalKitLight aria-hidden/><JevalKitDark aria-hidden/></span>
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

// A News listing in the documentation grid: breadcrumb, title and lede, the content, and a rail of tags with counts and the feed.
export function NewsPage({crumbs, title, lede, activeTag, children}: {crumbs: (string | [string, string])[]; title: string; lede?: string; activeTag?: string; children: ReactNode}) {
  const zh = useChinese();
  const rss = useBaseUrl('/news/rss.xml');
  const tags = new Map<string, Tag & {count: number}>();
  for (const tag of useNewsPosts().flatMap(post => post.tags)) tags.set(tag.permalink, {...tag, count: (tags.get(tag.permalink)?.count ?? 0) + 1});
  return <div className="modern-doc-grid">
    <div className="modern-doc-content">
      <div className="modern-doc-toolbar"><nav className="modern-breadcrumbs" aria-label={zh ? '页面路径' : 'Breadcrumbs'}>
        <Link to="/news/">{zh ? '动态' : 'News'}</Link>
        {crumbs.map(crumb => <React.Fragment key={String(crumb)}><ChevronRight size={12}/>{typeof crumb === 'string' ? <span>{crumb}</span> : <Link to={crumb[1]}>{crumb[0]}</Link>}</React.Fragment>)}
      </nav></div>
      <header className="theme-doc-markdown"><h1>{title}</h1>{lede && <p className="modern-lede">{lede}</p>}</header>
      {children}
    </div>
    <aside className="modern-toc news-rail">
      <p>{zh ? '标签' : 'Tags'}</p>
      <div className="news-tags">{Array.from(tags.values()).sort((a, b) => b.count - a.count).map(tag =>
        <Link key={tag.permalink} to={tag.permalink} className={`news-tag${tag.permalink === activeTag ? ' active' : ''}`} aria-current={tag.permalink === activeTag ? 'page' : undefined}>{tag.label}<span>{tag.count}</span></Link>)}</div>
      <a className="news-rss" href={rss}><Rss size={14} aria-hidden/>{zh ? 'RSS 订阅' : 'RSS feed'}</a>
    </aside>
  </div>;
}
