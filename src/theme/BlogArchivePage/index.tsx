import React from 'react';
import BlogLayout from '@theme/BlogLayout';
import {useChinese} from '../../components/Content';
import {useNews} from '../../components/modern/shared';
import {NewsPage, PostList} from '../../components/modern/News';

export default function BlogArchivePage() {
  const zh = useChinese();
  const title = zh ? '归档' : 'Archive';
  return <BlogLayout title={title}><NewsPage title={title}><PostList posts={useNews().posts}/></NewsPage></BlogLayout>;
}
