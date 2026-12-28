import React from 'react';
import Layout from '@theme/Layout';
import type {Props} from '@theme/BlogLayout';
import {useLocation} from '@docusaurus/router';
import {isBlog, ModernSidebar} from '../../components/modern/shared';

export default function BlogLayout({sidebar, toc, children, ...layoutProps}: Props) {
  const blog = isBlog(useLocation().pathname);
  return <Layout {...layoutProps}><div className="modern-doc-root"><aside className="modern-doc-sidebar"><ModernSidebar/></aside><main className={`modern-doc-main${blog ? ' blogs-shell' : ''}`}>{children}</main></div></Layout>;
}
