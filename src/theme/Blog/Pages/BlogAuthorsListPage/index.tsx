import React from 'react';
import {useLocation} from '@docusaurus/router';
import {isBlogs} from '../../../../components/modern/shared';
import BlogLayout from '@theme/BlogLayout';
import type {Props} from '@theme/Blog/Pages/BlogAuthorsListPage';
import {useChinese} from '../../../../components/Content';
import {Card, Cards} from '../../../../components/modern/DocComponents';
import {NewsPage} from '../../../../components/modern/News';

export default function BlogAuthorsListPage({authors}: Props) {
  const zh = useChinese();
  const home = isBlogs(useLocation().pathname) ? '/blogs/' : '/news/';
  const title = zh ? '作者' : 'Authors';
  return <BlogLayout title={title}>
    <NewsPage crumbs={[title]} title={title}>
      <Cards>{authors.map(author => <Card key={author.key} title={author.name ?? author.key} href={author.page?.permalink ?? author.url ?? home}>
        {author.title} · {zh ? `${author.count} 篇` : `${author.count} ${author.count === 1 ? 'post' : 'posts'}`}
      </Card>)}</Cards>
    </NewsPage>
  </BlogLayout>;
}
