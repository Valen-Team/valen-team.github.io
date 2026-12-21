import React from 'react';
import {translateTagsPageTitle} from '@docusaurus/theme-common';
import {useLocation} from '@docusaurus/router';
import BlogLayout from '@theme/BlogLayout';
import type {Props} from '@theme/BlogTagsPostsPage';
import {useChinese} from '../../components/Content';
import Blogs from '../../components/blogs/Blogs';
import {isBlogs, isRelease, useNewsPosts, useReleases} from '../../components/modern/shared';
import {NewsPage, PostGrid, ReleaseList} from '../../components/modern/News';

// A release tag is a product: its releases as rows.
export default function BlogTagsPostsPage({tag}: Props) {
  const zh = useChinese();
  const {pathname} = useLocation();
  const release = isRelease(pathname);
  const posts = useNewsPosts().filter(post => post.tags.some(t => t.permalink === tag.permalink));
  const releases = useReleases().filter(r => r.tag === tag.permalink);
  return <BlogLayout title={tag.label} description={tag.description}>
    {isBlogs(pathname) ? <Blogs posts={posts} title={tag.label} description={tag.description} topic/> : <NewsPage release={release} crumbs={[[release ? (zh ? '产品' : 'Products') : translateTagsPageTitle(), tag.allTagsPath], tag.label]} title={tag.label} lede={tag.description} activeTag={tag.permalink}>
      {release ? <ReleaseList releases={releases}/> : <PostGrid posts={posts}/>}
    </NewsPage>}
  </BlogLayout>;
}
