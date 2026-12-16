import React from 'react';
import Link from '@docusaurus/Link';
import {BookOpen, NotebookPen, FileText, Newspaper, Package} from 'lucide-react';
import {useChinese} from '../../../components/Content';

export default function NotFoundContent() {
  const zh = useChinese();
  return <main className="modern-not-found">
    <p>404</p>
    <h1>{zh ? '找不到这个页面' : 'Page not found'}</h1>
    <p>{zh ? '这个地址没有对应的页面，可能已经移动或删除。' : 'Nothing lives at this address. It may have moved or been removed.'}</p>
    <nav className="modern-pill-actions" aria-label={zh ? '常用入口' : 'Where to go'}>
      <Link to="/docs/"><FileText size={16} aria-hidden/>{zh ? '文档' : 'Documentation'}</Link>
      <Link to="/cookbook/"><BookOpen size={16} aria-hidden/>{zh ? '教程' : 'Cookbook'}</Link>
      <Link to="/blogs/"><NotebookPen size={16} aria-hidden/>{zh ? '技术博客' : 'Blogs'}</Link>
      <Link to="/news/"><Newspaper size={16} aria-hidden/>{zh ? '动态' : 'News'}</Link>
      <Link to="/release/"><Package size={16} aria-hidden/>{zh ? '发布' : 'Releases'}</Link>
    </nav>
  </main>;
}
