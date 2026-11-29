import React from 'react';
import BlogLayout from '@theme/BlogLayout';
import type {Props} from '@theme/Blog/Pages/BlogAuthorsListPage';
import {useChinese} from '../../../../components/Content';
import {Card, Cards} from '../../../../components/modern/DocComponents';
import {NewsPage} from '../../../../components/modern/News';

export default function BlogAuthorsListPage({authors}: Props) {
  const zh = useChinese();
  const title = zh ? '作者' : 'Authors';
  return <BlogLayout title={title}>
    <NewsPage crumbs={[title]} title={title}>
      <Cards>{authors.map(author => <Card key={author.key} title={author.name ?? author.key} href={author.page?.permalink ?? author.url ?? '/news/'}>
        {author.title} · {zh ? `${author.count} 篇` : `${author.count} ${author.count === 1 ? 'post' : 'posts'}`}
      </Card>)}</Cards>
    </NewsPage>
  </BlogLayout>;
}
