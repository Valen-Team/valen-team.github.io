import React, {useEffect, useRef, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import SearchBar from '@theme/SearchBar';
import {ChevronDown, ChevronRight, List, Rss} from 'lucide-react';
import {useChinese} from '../Content';
import {products} from '../../data/navigation';
import {useNews, type NewsPost, type Release} from './shared';

type Tag = {label: string; permalink: string};

export function PostMeta({date, readingTime, children}: {date: string; readingTime?: number; children?: ReactNode}) {
  const zh = useChinese();
  const minutes = Math.max(1, Math.round(readingTime ?? 1));
  return <div className="news-meta"><time dateTime={date}>{date.slice(0, 10)}</time><span>{zh ? `${minutes} 分钟` : `${minutes} min read`}</span>{children}</div>;
}

export function TagChips({tags}: {tags: Tag[]}) {
  return <span className="news-tags">{tags.map(tag =>
    <Link key={tag.permalink} className="news-tag" to={tag.permalink}>{tag.label}</Link>)}</span>;
}

// The nine paintings in journal.webp, shared by both languages.
const paintings = [
  'valen-decision-1.5-technical-report', 'valen-decision-1.5', 'roller-technical-report',
  'valen-deployment', 'valen-multimodal', 'introducing-valen',
  'open-skydive-duplex', 'introducing-open-skydive', 'jevalkit-leaderboard',
];
function Cover({post}: {post: NewsPost}) {
  const index = paintings.indexOf(post.permalink.split('/').pop()!);
  if (index < 0) return post.cover && <img className="journal-cover" src={post.cover} alt=""/>;
  const pos = ['1%', '50%', '99%'];
  return <span className="journal-cover" aria-hidden style={{backgroundPosition: `${pos[index % 3]} ${pos[Math.floor(index / 3)]}`}}/>;
}

export function PostList({posts}: {posts: NewsPost[]}) {
  return <div className="journal-posts">{posts.map(post =>
    <Link className="journal-post" key={post.permalink} to={post.permalink}>
      <div>
        <PostMeta date={post.date} readingTime={post.readingTime}/>
        <h2>{post.title}</h2>
        <p>{post.description}</p>
      </div>
      <Cover post={post}/>
    </Link>)}</div>;
}

function Menu({label, className, children}: {label: ReactNode; className: string; children: ReactNode}) {
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const el = menu.current!;
    const close = (e: Event) => {
      if (!el.open) return;
      if (e instanceof KeyboardEvent) {
        if (e.key !== 'Escape') return;
        el.querySelector('summary')?.focus();
      } else if (el.contains(e.target as Node)) return;
      el.open = false;
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    document.addEventListener('focusin', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
      document.removeEventListener('focusin', close);
    };
  }, []);
  return <details className={className} ref={menu}>
    <summary>{label}<ChevronDown size={14}/></summary>
    <div className="journal-menu" onClick={() => {menu.current!.open = false;}}>{children}</div>
  </details>;
}

export function NewsPage({title, activeTag, release, children}: {title?: string; activeTag?: string; release?: boolean; children: ReactNode}) {
  const zh = useChinese();
  const {site, posts, releases, blogRoot, releaseRoot} = useNews();
  const section = release ? (zh ? '发布记录' : 'Releases') : (zh ? '博客' : 'Blog');
  const root = release ? releaseRoot : blogRoot;
  const rss = useBaseUrl(`${root}rss.xml`);
  const rssTitle = zh ? 'RSS 订阅' : 'RSS feed';
  const tags = new Map<string, string>();
  if (release) releases.forEach(r => tags.set(r.tag, r.product));
  else posts.forEach(p => p.tags.forEach(t => tags.set(t.permalink, t.label)));
  const all = zh ? '全部' : 'All';
  const contents = zh ? '目录' : 'Contents';
  const filters = <>
    <Link to={root} aria-current={!activeTag && !title ? 'page' : undefined}>{all}</Link>
    {Array.from(tags, ([url, label]) =>
      <Link key={url} to={url} aria-current={activeTag === url ? 'page' : undefined}>{label}</Link>)}
  </>;
  const entries = release ? releases : posts;
  const allEntries = release ? (zh ? '全部发布' : 'All releases') : (zh ? '全部文章' : 'All posts');
  return <>
    <header className="journal-heading">
      <h1>{site ? products[site].name : 'Valen Team'} <em>{title ?? section}</em></h1>
    </header>
    <nav className="journal-tools" aria-label={section}>
      {!title && tags.size > 1 ? <div className={tags.size > 5 ? 'journal-filters compact' : 'journal-filters'}>
        <div className="journal-tabs">{filters}</div>
        <Menu className="journal-select" label={tags.get(activeTag ?? '') ?? all}>{filters}</Menu>
      </div> : <Link to={root}>{allEntries}</Link>}
      <Menu className="journal-index" label={<><List size={16}/><span>{contents}</span></>}>
        {entries.map(item => <Link key={item.permalink} to={item.permalink}>
          {'version' in item ? `${item.product} ${item.version}` : item.shortTitle}
          <time dateTime={item.date}>{item.date.slice(5, 10)}</time>
        </Link>)}
        <Link to={root + 'tags/'}>{release ? (zh ? '按产品浏览' : 'By product') : (zh ? '全部标签' : 'All tags')}<ChevronRight size={14}/></Link>
      </Menu>
      <SearchBar/><a href={rss} className="journal-rss" aria-label={rssTitle} title={rssTitle}><Rss size={17}/></a>
    </nav>
    {children}
  </>;
}

export function releaseHeading(release: Release) {
  const [name, summary = release.description] = release.title.split(' — ');
  return [name, summary];
}

export function ReleaseList({releases}: {releases: Release[]}) {
  const zh = useChinese();
  const {site, releases: all} = useNews();
  const latest = site === 'skydive' ? all[0] : releases[0];
  return <div className="journal-releases">{releases.map(r => {
    const [name, summary] = releaseHeading(r);
    return <Link key={r.permalink} className="journal-release" to={r.permalink}>
      <div>
        <h2>{name}{r.permalink === latest.permalink && <small>{zh ? '最新' : 'Latest'}</small>}</h2>
        <p>{summary}</p>
      </div>
      <time dateTime={r.date}>{r.date.slice(0, 10)}</time>
      <ChevronRight size={17}/>
    </Link>;
  })}</div>;
}
