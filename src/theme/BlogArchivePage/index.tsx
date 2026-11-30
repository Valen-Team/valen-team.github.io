import React from 'react';
import BlogLayout from '@theme/BlogLayout';
import {useChinese} from '../../components/Content';
import {useNewsPosts} from '../../components/modern/shared';
import {NewsPage, PostGrid} from '../../components/modern/News';

export default function BlogArchivePage() {
  const zh = useChinese();
  const title = zh ? '归档' : 'Archive';
  return <BlogLayout title={title}><NewsPage crumbs={[title]} title={title}><PostGrid posts={useNewsPosts()}/></NewsPage></BlogLayout>;
}
