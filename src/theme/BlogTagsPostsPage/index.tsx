import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useLocation} from '@docusaurus/router';
import BlogLayout from '@theme/BlogLayout';
import type {Props} from '@theme/BlogTagsPostsPage';
import {isRelease, useNews} from '../../components/modern/shared';
import {NewsPage, PostList, ReleaseList} from '../../components/modern/News';

// A release tag is a product: its releases as rows.
export default function BlogTagsPostsPage({tag}: Props) {
  const release = isRelease(useLocation().pathname);
  const {posts, releases, blogRoot, releaseRoot} = useNews();
  const allTags = (release ? releaseRoot : blogRoot) + 'tags/';
  const activeTag = useBaseUrl(allTags + tag.permalink.split('/').pop());
  return <BlogLayout title={tag.label} description={tag.description}>
    <NewsPage release={release} activeTag={activeTag}>
      {release ? <ReleaseList releases={releases.filter(r => r.tag === activeTag)}/>
        : <PostList posts={posts.filter(p => p.tags.some(t => t.permalink === activeTag))}/>}
    </NewsPage>
  </BlogLayout>;
}
