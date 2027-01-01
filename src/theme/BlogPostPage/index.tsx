import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {blogPostContainerID} from '@docusaurus/utils-common';
import {BlogPostProvider, useBlogPost} from '@docusaurus/plugin-content-blog/client';
import BlogLayout from '@theme/BlogLayout';
import BlogPostPaginator from '@theme/BlogPostPaginator';
import PaginatorNavLink from '@theme/PaginatorNavLink';
import BlogPostPageMetadata from '@theme/BlogPostPage/Metadata';
import BlogPostPageStructuredData from '@theme/BlogPostPage/StructuredData';
import LastUpdated from '@theme/LastUpdated';
import MDXContent from '@theme/MDXContent';
import SearchBar from '@theme/SearchBar';
import TOCCollapsible from '@theme/TOCCollapsible';
import {ArrowUpRight, ArrowLeft} from 'lucide-react';
import {useLocation} from '@docusaurus/router';
import type {Props} from '@theme/BlogPostPage';
import {useChinese} from '../../components/Content';
import FigurePreview from '../../components/blogs/FigurePreview';
import {isRelease, useNews} from '../../components/modern/shared';
import {PostMeta, TagChips, releaseHeading} from '../../components/modern/News';

const registryName = (url: string) => url.includes('npmjs.com') ? 'npm' : 'PyPI';

function Post({children}: {children: ReactNode}) {
  const zh = useChinese();
  const {metadata, toc, frontMatter} = useBlogPost();
  const {posts, releases, blogRoot, releaseRoot} = useNews();
  const hasTOC = !frontMatter.hide_table_of_contents && toc.some(item => item.level === 2);
  const {pathname} = useLocation();
  const postBody = React.useRef<HTMLDivElement>(null);
  const release = isRelease(pathname) ? releases.find(r => r.permalink === metadata.permalink) : undefined;
  const [title, description] = release ? releaseHeading(release) : [metadata.title, metadata.description];
  const article = posts.find(p => p.permalink === metadata.permalink);
  const siblings = release
    ? releases.filter(r => release.site === 'skydive' ? r.site === release.site : r.product === release.product)
    : posts.filter(p => p.site === article?.site);
  const index = siblings.findIndex(p => p.permalink === metadata.permalink);
  const [newer, older] = [siblings[index - 1], siblings[index + 1]];
  // A blog post can name the release it announces.
  const announced = releases.find(r => r.permalink.replace(/\/$/, '').endsWith(`/release/${(frontMatter as {release?: string}).release}`));
  return <div className="modern-doc-content">
    <div className="modern-doc-toolbar">
      <Link className="journal-back" to={release ? releaseRoot : blogRoot}>
        <ArrowLeft size={16}/>{release ? (zh ? '发布记录' : 'Releases') : (zh ? '博客' : 'Blog')}
      </Link>
      <SearchBar/>
    </div>
    <article>
      <div className="theme-doc-markdown"><header className="news-post-header"><h1>{title}</h1>{description && <p className="modern-lede">{description}</p>}
        {release
          ? <div className="news-meta"><time dateTime={release.date}>{release.date.slice(0, 10)}</time><a href={release.github}>GitHub<ArrowUpRight size={13} aria-hidden/></a>{release.registry && <a href={release.registry}>{registryName(release.registry)}<ArrowUpRight size={13} aria-hidden/></a>}<TagChips tags={[{label: release.product, permalink: release.tag}]}/></div>
          : <PostMeta date={metadata.date} readingTime={metadata.readingTime}>{metadata.authors.map(author => <span key={author.name}>{author.name}</span>)}{announced && <Link to={announced.permalink}>{zh ? `${announced.product} ${announced.version} 发布说明` : `${announced.product} ${announced.version} release notes`}</Link>}<TagChips tags={article?.tags ?? metadata.tags}/></PostMeta>}</header></div>
      {hasTOC && <TOCCollapsible toc={toc} className="theme-doc-toc-mobile"/>}
      {/* The feeds take each post's content from this element. */}
      <div ref={postBody} id={blogPostContainerID} className="theme-doc-markdown markdown news-post-body"><MDXContent>{children}</MDXContent></div>
      {metadata.lastUpdatedAt && <LastUpdated lastUpdatedAt={metadata.lastUpdatedAt}/>}
    </article>
    {!release && <FigurePreview key={metadata.permalink} body={postBody} zh={zh}/>}
    {release
      ? (newer || older) && <nav className="pagination-nav docusaurus-mt-lg" aria-label={zh ? '同一产品的其他版本' : `Other ${release.product} releases`}>
        {newer && <PaginatorNavLink permalink={newer.permalink} title={newer.title} subLabel={zh ? '较新版本' : 'Newer release'}/>}
        {older && <PaginatorNavLink permalink={older.permalink} title={older.title} subLabel={zh ? '较早版本' : 'Older release'} isNext/>}
      </nav>
      : (newer || older) && <BlogPostPaginator nextItem={older} prevItem={newer}/>}
  </div>;
}

export default function BlogPostPage({content: Content}: Props) {
  return <BlogPostProvider content={Content} isBlogPostPage>
    <BlogPostPageMetadata/><BlogPostPageStructuredData/>
    <BlogLayout><Post><Content/></Post></BlogLayout>
  </BlogPostProvider>;
}
