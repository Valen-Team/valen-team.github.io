import React from 'react';
import Link from '@docusaurus/Link';
import BlogLayout from '@theme/BlogLayout';
import type {Props} from '@theme/Blog/Pages/BlogAuthorsListPage';
import {useChinese} from '../../../../components/Content';
import {NewsPage} from '../../../../components/modern/News';

export default function BlogAuthorsListPage({authors}: Props) {
  const title = useChinese() ? '作者' : 'Authors';
  return <BlogLayout title={title}>
    <NewsPage title={title}>
      {authors.map(author => <Link key={author.key} className="journal-link" to={author.page?.permalink ?? author.url ?? '/blog/'}>
        <strong>{author.name ?? author.key}</strong><span>{author.count}</span>
      </Link>)}
    </NewsPage>
  </BlogLayout>;
}
