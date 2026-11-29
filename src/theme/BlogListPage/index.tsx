import React from 'react';
import BlogLayout from '@theme/BlogLayout';
import BlogListPageStructuredData from '@theme/BlogListPage/StructuredData';
import type {Props} from '@theme/BlogListPage';
import {useChinese} from '../../components/Content';
import {useNewsPosts} from '../../components/modern/shared';
import {NewsPage, PostGrid} from '../../components/modern/News';

export default function BlogListPage(props: Props) {
  const zh = useChinese();
  const {blogTitle, blogDescription} = props.metadata;
  return <>
    <BlogListPageStructuredData {...props}/>
    <BlogLayout title={blogTitle} description={blogDescription}>
      <NewsPage crumbs={[zh ? '全部文章' : 'All posts']} title={zh ? '动态' : 'News'} lede={blogDescription}><PostGrid posts={useNewsPosts()}/></NewsPage>
    </BlogLayout>
  </>;
}
