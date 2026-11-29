import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {blogPostContainerID} from '@docusaurus/utils-common';
import {BlogPostProvider, useBlogPost} from '@docusaurus/plugin-content-blog/client';
import BlogLayout from '@theme/BlogLayout';
import BlogPostPaginator from '@theme/BlogPostPaginator';
import BlogPostPageMetadata from '@theme/BlogPostPage/Metadata';
import BlogPostPageStructuredData from '@theme/BlogPostPage/StructuredData';
import EditMetaRow from '@theme/EditMetaRow';
import MDXContent from '@theme/MDXContent';
import TOC from '@theme/TOC';
import TOCCollapsible from '@theme/TOCCollapsible';
import {ChevronRight} from 'lucide-react';
import type {Props} from '@theme/BlogPostPage';
import {useChinese} from '../../components/Content';
import PageActions from '../../components/modern/PageActions';
import {PostMeta, TagChips} from '../../components/modern/News';

// A post reads like a documentation page: breadcrumb and page actions, title, lede and meta row, body, edit link, newer / older posts.
function Post({children}: {children: ReactNode}) {
  const zh = useChinese();
  const {metadata, toc, frontMatter} = useBlogPost();
  const hasTOC = !frontMatter.hide_table_of_contents && toc.some(item => item.level === 2);
  return <div className="modern-doc-grid"><div className="modern-doc-content">
    <div className="modern-doc-toolbar"><nav className="modern-breadcrumbs" aria-label={zh ? '页面路径' : 'Breadcrumbs'}><Link to="/news/">{zh ? '动态' : 'News'}</Link><ChevronRight size={12}/><span>{metadata.title}</span></nav><PageActions permalink={metadata.permalink}/></div>
    <article>
      {hasTOC && <TOCCollapsible toc={toc} className="theme-doc-toc-mobile"/>}
      <div className="theme-doc-markdown"><header className="news-post-header"><h1>{metadata.title}</h1>{metadata.description && <p className="modern-lede">{metadata.description}</p>}
        <PostMeta date={metadata.date} readingTime={metadata.readingTime}>{metadata.authors.map(author => <span key={author.name}>{author.name}</span>)}<TagChips tags={metadata.tags} links/></PostMeta></header></div>
      {/* The feeds take each post's content from this element. */}
      <div id={blogPostContainerID} className="theme-doc-markdown markdown"><MDXContent>{children}</MDXContent></div>
      <footer className="theme-doc-footer"><EditMetaRow className="theme-doc-footer-edit-meta-row" editUrl={metadata.editUrl} lastUpdatedAt={metadata.lastUpdatedAt} lastUpdatedBy={metadata.lastUpdatedBy}/></footer>
    </article>
    <BlogPostPaginator nextItem={metadata.nextItem} prevItem={metadata.prevItem}/>
  </div>{hasTOC && <aside className="modern-toc"><p>{zh ? '本页总览' : 'On this page'}</p><TOC toc={toc} className="theme-doc-toc-desktop"/></aside>}</div>;
}

export default function BlogPostPage({content: Content}: Props) {
  return <BlogPostProvider content={Content} isBlogPostPage>
    <BlogPostPageMetadata/><BlogPostPageStructuredData/>
    <BlogLayout><Post><Content/></Post></BlogLayout>
  </BlogPostProvider>;
}
