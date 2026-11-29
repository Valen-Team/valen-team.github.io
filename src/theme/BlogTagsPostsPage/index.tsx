import React from 'react';
import {translateTagsPageTitle} from '@docusaurus/theme-common';
import BlogLayout from '@theme/BlogLayout';
import type {Props} from '@theme/BlogTagsPostsPage';
import {useNewsPosts} from '../../components/modern/shared';
import {NewsPage, PostGrid} from '../../components/modern/News';

export default function BlogTagsPostsPage({tag}: Props) {
  const posts = useNewsPosts().filter(post => post.tags.some(t => t.permalink === tag.permalink));
  return <BlogLayout title={tag.label} description={tag.description}>
    <NewsPage crumbs={[[translateTagsPageTitle(), tag.allTagsPath], tag.label]} title={tag.label} lede={tag.description} activeTag={tag.permalink}><PostGrid posts={posts}/></NewsPage>
  </BlogLayout>;
}
