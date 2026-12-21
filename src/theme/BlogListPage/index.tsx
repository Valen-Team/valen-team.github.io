import React from 'react';
import {useLocation} from '@docusaurus/router';
import BlogLayout from '@theme/BlogLayout';
import BlogListPageStructuredData from '@theme/BlogListPage/StructuredData';
import type {Props} from '@theme/BlogListPage';
import {useChinese} from '../../components/Content';
import Blogs from '../../components/blogs/Blogs';
import {isBlogs, isRelease, useNewsPosts, useReleases} from '../../components/modern/shared';
import {CurrentVersions, NewsPage, PostGrid, ReleaseList} from '../../components/modern/News';

export default function BlogListPage(props: Props) {
  const zh = useChinese();
  const {blogTitle, blogDescription} = props.metadata;
  const posts = useNewsPosts(), releases = useReleases();
  const {pathname} = useLocation();
  const release = isRelease(pathname);
  return <>
    <BlogListPageStructuredData {...props}/>
    <BlogLayout title={blogTitle} description={blogDescription}>
      {isBlogs(pathname) ? <Blogs posts={posts} title={blogTitle} description={blogDescription}/> : release
        ? <NewsPage release crumbs={[zh ? '全部发布' : 'All releases']} title={blogTitle} lede={blogDescription}>
          <div className="theme-doc-markdown"><h2>{zh ? '当前版本' : 'Current versions'}</h2></div><CurrentVersions/>
          <div className="theme-doc-markdown"><h2>{zh ? '全部发布' : 'All releases'}</h2></div><ReleaseList releases={releases}/>
        </NewsPage>
        : <NewsPage crumbs={[zh ? '全部文章' : 'All posts']} title={zh ? '动态' : 'News'} lede={blogDescription}><PostGrid posts={posts}/></NewsPage>}
    </BlogLayout>
  </>;
}
