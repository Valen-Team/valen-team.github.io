import React from 'react';
import Layout from '@theme/Layout';
import type {Props} from '@theme/BlogLayout';
import {useLocation} from '@docusaurus/router';
import {isBlog} from '../../components/modern/shared';

export default function BlogLayout({sidebar, toc, children, ...layoutProps}: Props) {
  const blog = isBlog(useLocation().pathname);
  return <Layout {...layoutProps}><main className={blog ? 'journal blogs-shell' : 'journal'}>{children}</main></Layout>;
}
