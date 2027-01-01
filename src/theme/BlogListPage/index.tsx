import React from 'react';
import {useLocation} from '@docusaurus/router';
import BlogLayout from '@theme/BlogLayout';
import BlogListPageStructuredData from '@theme/BlogListPage/StructuredData';
import type {Props} from '@theme/BlogListPage';
import {useChinese} from '../../components/Content';
import {products} from '../../data/navigation';
import {isRelease, useNews} from '../../components/modern/shared';
import {NewsPage, PostList, ReleaseList} from '../../components/modern/News';

export default function BlogListPage(props: Props) {
  const zh = useChinese();
  const {site, posts, releases} = useNews();
  const release = isRelease(useLocation().pathname);
  const section = release ? (zh ? '发布记录' : 'Releases') : (zh ? '博客' : 'Blog');
  const title = `${site ? products[site].name : 'Valen Team'} ${section}`;
  const lede = props.metadata?.blogDescription;
  return <>
    {props.metadata && <BlogListPageStructuredData {...props}/>}
    <BlogLayout title={title} description={lede}>
      <NewsPage release={release}>
        {release ? <ReleaseList releases={releases}/> : <PostList posts={posts}/>}
      </NewsPage>
    </BlogLayout>
  </>;
}
