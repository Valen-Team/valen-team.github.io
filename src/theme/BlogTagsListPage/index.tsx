import React from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import BlogLayout from '@theme/BlogLayout';
import type {Props} from '@theme/BlogTagsListPage';
import {useChinese} from '../../components/Content';
import {isRelease} from '../../components/modern/shared';
import {NewsPage} from '../../components/modern/News';

export default function BlogTagsListPage({tags}: Props) {
  const zh = useChinese();
  const release = isRelease(useLocation().pathname);
  const title = release ? (zh ? '产品' : 'Products') : (zh ? '标签' : 'Tags');
  return <BlogLayout title={title}>
    <NewsPage release={release} title={title}>
      {tags.map(tag => <Link key={tag.permalink} className="journal-link" to={tag.permalink}>
        <strong>{tag.label}</strong><span>{tag.count}</span>
      </Link>)}
    </NewsPage>
  </BlogLayout>;
}
