import React from 'react';
import Layout from '@theme/Layout';
import type {Props} from '@theme/BlogLayout';
import {useLocation} from '@docusaurus/router';
import {isBlogs, ModernSidebar} from '../../components/modern/shared';

// News pages sit in the documentation shell: the same sidebar column and main area.
export default function BlogLayout({sidebar, toc, children, ...layoutProps}: Props) {
  if (isBlogs(useLocation().pathname)) {
    return <Layout {...layoutProps}><main className="modern-doc-root blogs-shell">{children}</main></Layout>;
  }
  return <Layout {...layoutProps}><div className="modern-doc-root"><aside className="modern-doc-sidebar"><ModernSidebar/></aside><main className="modern-doc-main">{children}</main></div></Layout>;
}
