import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {blogPostContainerID} from '@docusaurus/utils-common';
import {BlogPostProvider, useBlogPost} from '@docusaurus/plugin-content-blog/client';
import BlogLayout from '@theme/BlogLayout';
import BlogPostPaginator from '@theme/BlogPostPaginator';
import PaginatorNavLink from '@theme/PaginatorNavLink';
import BlogPostPageMetadata from '@theme/BlogPostPage/Metadata';
import BlogPostPageStructuredData from '@theme/BlogPostPage/StructuredData';
import EditMetaRow from '@theme/EditMetaRow';
import MDXContent from '@theme/MDXContent';
import TOC from '@theme/TOC';
import TOCCollapsible from '@theme/TOCCollapsible';
import {ArrowUpRight, ChevronRight} from 'lucide-react';
import {useLocation} from '@docusaurus/router';
import type {Props} from '@theme/BlogPostPage';
import {useChinese} from '../../components/Content';
import FigurePreview from '../../components/blogs/FigurePreview';
import PageActions from '../../components/modern/PageActions';
import {isBlogs, isRelease, useReleases} from '../../components/modern/shared';
import {PostMeta, ReleaseChips, TagChips} from '../../components/modern/News';

const registryName = (url: string) => url.includes('npmjs.com') ? 'npm' : 'PyPI';

// A post reads like a documentation page: breadcrumb and page actions, title, lede and meta row, body, edit link, newer / older posts.
// A release has its product, GitHub and registry links in the meta row, and newer / older releases of the same product.
function Post({children}: {children: ReactNode}) {
  const zh = useChinese();
  const {metadata, toc, frontMatter} = useBlogPost();
  const releases = useReleases();
  const hasTOC = !frontMatter.hide_table_of_contents && toc.some(item => item.level === 2);
  const {pathname} = useLocation();
  const blogs = isBlogs(pathname);
  const postBody = React.useRef<HTMLDivElement>(null);
  const release = isRelease(pathname) ? releases.find(r => r.permalink === metadata.permalink) : undefined;
  const siblings = releases.filter(r => r.product === release?.product);
  const index = siblings.findIndex(r => r.permalink === release?.permalink);
  const [newer, older] = [siblings[index - 1], siblings[index + 1]];
  // A news post can name the release it announces.
  const announced = releases.find(r => r.permalink.replace(/\/$/, '').endsWith(`/release/${(frontMatter as {release?: string}).release}`));
  return <div className="modern-doc-grid"><div className="modern-doc-content">
    <div className="modern-doc-toolbar"><nav className="modern-breadcrumbs" aria-label={zh ? '页面路径' : 'Breadcrumbs'}>{release
      ? <><Link to="/release/">{zh ? '发布' : 'Releases'}</Link><ChevronRight size={12}/><Link to={release.tag}>{release.product}</Link><ChevronRight size={12}/><span>{release.version}</span></>
      : <><Link to={blogs ? '/blogs/' : '/news/'}>{blogs ? (zh ? '技术博客' : 'Blogs') : zh ? '动态' : 'News'}</Link><ChevronRight size={12}/><span>{metadata.title}</span></>}</nav><PageActions permalink={metadata.permalink}/></div>
    <article>
      {hasTOC && <TOCCollapsible toc={toc} className="theme-doc-toc-mobile"/>}
      <div className="theme-doc-markdown"><header className="news-post-header"><h1>{metadata.title}</h1>{metadata.description && <p className="modern-lede">{metadata.description}</p>}
        {release
          ? <div className="news-meta"><time dateTime={release.date}>{release.date.slice(0, 10)}</time><a href={release.github}>GitHub<ArrowUpRight size={13} aria-hidden/></a>{release.registry && <a href={release.registry}>{registryName(release.registry)}<ArrowUpRight size={13} aria-hidden/></a>}<ReleaseChips release={release} links/></div>
          : <PostMeta date={metadata.date} readingTime={metadata.readingTime}>{metadata.authors.map(author => <span key={author.name}>{author.name}</span>)}{announced && <Link to={announced.permalink}>{zh ? `${announced.product} ${announced.version} 发布说明` : `${announced.product} ${announced.version} release notes`}</Link>}<TagChips tags={metadata.tags} links/></PostMeta>}</header></div>
      {/* The feeds take each post's content from this element. */}
      <div ref={postBody} id={blogPostContainerID} className="theme-doc-markdown markdown news-post-body"><MDXContent>{children}</MDXContent></div>
      <footer className="theme-doc-footer"><EditMetaRow className="theme-doc-footer-edit-meta-row" editUrl={metadata.editUrl} lastUpdatedAt={metadata.lastUpdatedAt} lastUpdatedBy={metadata.lastUpdatedBy}/></footer>
    </article>
    {blogs && <FigurePreview key={metadata.permalink} body={postBody} zh={zh}/>}
    {release
      ? (newer || older) && <nav className="pagination-nav docusaurus-mt-lg" aria-label={zh ? '同一产品的其他版本' : `Other ${release.product} releases`}>
        {newer && <PaginatorNavLink permalink={newer.permalink} title={newer.title} subLabel={zh ? '较新版本' : 'Newer release'}/>}
        {older && <PaginatorNavLink permalink={older.permalink} title={older.title} subLabel={zh ? '较早版本' : 'Older release'} isNext/>}
      </nav>
      : <BlogPostPaginator nextItem={metadata.nextItem} prevItem={metadata.prevItem}/>}
  </div>{hasTOC && <aside className="modern-toc"><p>{zh ? '本页总览' : 'On this page'}</p><TOC toc={toc} className="theme-doc-toc-desktop"/></aside>}</div>;
}

export default function BlogPostPage({content: Content}: Props) {
  return <BlogPostProvider content={Content} isBlogPostPage>
    <BlogPostPageMetadata/><BlogPostPageStructuredData/>
    <BlogLayout><Post><Content/></Post></BlogLayout>
  </BlogPostProvider>;
}
