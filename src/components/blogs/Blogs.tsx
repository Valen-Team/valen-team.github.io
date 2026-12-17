import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {ArrowLeft, ArrowRight, Rss} from 'lucide-react';
import {useChinese} from '../Content';
import {PostMeta, TagChips} from '../modern/News';
import type {NewsPost} from '../modern/shared';

type Props = {posts: NewsPost[]; title: string; description?: string; topic?: boolean};

export default function Blogs({posts, title, description, topic}: Props) {
  const zh = useChinese();
  const rss = useBaseUrl('/blogs/rss.xml');
  return <div className="blogs-index">
    {topic && <Link className="blogs-back" to="/blogs/"><ArrowLeft size={16}/>{zh ? '全部文章' : 'All posts'}</Link>}
    <header>
      <h1>{title}</h1>
      <nav aria-label={zh ? '博客导航' : 'Blog navigation'}>
        <Link to="/blogs/tags/">{zh ? '所有主题' : 'Topics'}</Link>
        <a className="news-rss" href={rss}><Rss size={15}/>RSS</a>
      </nav>
    </header>
    {topic && <p>{description}</p>}
    {posts.map(post => <article key={post.permalink}>
      {post.cover && <Link to={post.permalink} tabIndex={-1} aria-hidden="true"><img src={post.cover} alt=""/></Link>}
      <div>
        <TagChips tags={post.tags} links/>
        <h2><Link to={post.permalink}>{post.title}</Link></h2>
        <p>{post.description}</p>
        <PostMeta date={post.date} readingTime={post.readingTime}>
          {post.authors.map(name => <span key={name}>{name}</span>)}
        </PostMeta>
        <Link className="blogs-more" to={post.permalink} aria-label={`${zh ? '阅读全文' : 'Read article'} ${post.title}`}>
          {zh ? '阅读全文' : 'Read article'}<ArrowRight size={17}/>
        </Link>
      </div>
    </article>)}
  </div>;
}
