import React from 'react';
import {translateTagsPageTitle} from '@docusaurus/theme-common';
import {useLocation} from '@docusaurus/router';
import BlogLayout from '@theme/BlogLayout';
import type {Props} from '@theme/BlogTagsListPage';
import {useChinese} from '../../components/Content';
import {isBlogs, isRelease} from '../../components/modern/shared';
import {Card, Cards} from '../../components/modern/DocComponents';
import {NewsPage} from '../../components/modern/News';

export default function BlogTagsListPage({tags}: Props) {
  const zh = useChinese();
  const {pathname} = useLocation();
  const release = isRelease(pathname);
  const title = release ? (zh ? '产品' : 'Products') : translateTagsPageTitle();
  const count = (n: number) => release ? (zh ? `${n} 个版本` : `${n} ${n === 1 ? 'release' : 'releases'}`) : (zh ? `${n} 篇` : `${n} ${n === 1 ? 'post' : 'posts'}`);
  return <BlogLayout title={title}>
    <NewsPage release={release} crumbs={[title]} title={title} lede={release ? (zh ? '按产品浏览发布。' : 'Browse releases by product.') : isBlogs(pathname) ? (zh ? '按主题浏览技术博客。' : 'Browse the blog by topic.') : zh ? '按主题浏览动态。' : 'Browse news by topic.'}>
      <Cards>{tags.map(tag => <Card key={tag.permalink} title={tag.label} href={tag.permalink}>
        {tag.description} · {count(tag.count)}
      </Card>)}</Cards>
    </NewsPage>
  </BlogLayout>;
}
