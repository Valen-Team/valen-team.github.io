import React from 'react';
import {translateTagsPageTitle} from '@docusaurus/theme-common';
import BlogLayout from '@theme/BlogLayout';
import type {Props} from '@theme/BlogTagsListPage';
import {useChinese} from '../../components/Content';
import {Card, Cards} from '../../components/modern/DocComponents';
import {NewsPage} from '../../components/modern/News';

export default function BlogTagsListPage({tags}: Props) {
  const zh = useChinese();
  const title = translateTagsPageTitle();
  return <BlogLayout title={title}>
    <NewsPage crumbs={[title]} title={title} lede={zh ? '按主题浏览动态。' : 'Browse news by topic.'}>
      <Cards>{tags.map(tag => <Card key={tag.permalink} title={tag.label} href={tag.permalink}>
        {tag.description} · {zh ? `${tag.count} 篇` : `${tag.count} ${tag.count === 1 ? 'post' : 'posts'}`}
      </Card>)}</Cards>
    </NewsPage>
  </BlogLayout>;
}
