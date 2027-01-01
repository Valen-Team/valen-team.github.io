import React from 'react';
import {useLocation} from '@docusaurus/router';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import DocItemContent from '@theme/DocItem/Content';
import LastUpdated from '@theme/LastUpdated';
import DocItemPaginator from '@theme/DocItem/Paginator';
import DocItemTOCDesktop from '@theme/DocItem/TOC/Desktop';
import Link from '@docusaurus/Link';
import {ChevronRight} from 'lucide-react';
import {useChinese} from '../../../components/Content';
import type {Props} from '@theme/DocItem/Layout';
import {DocHeaderContext} from '../../../components/modern/shared';
import {products, productFor} from '../../../data/navigation';

export default function DocItemLayout({children}: Props) {
  const {pathname} = useLocation();
  const {metadata, frontMatter, toc} = useDoc();
  const zh = useChinese();
  if (pathname.endsWith('/valen/cookbook/')) {
    return <article className="modern-doc-content cookbook-index">
      <DocItemContent>{children}</DocItemContent>
    </article>;
  }
  const id = productFor(pathname);
  const cookbook = pathname.includes('/valen/cookbook/');
  const jeval = pathname.includes('/docs/jevalkit/');
  const hasTOC = !frontMatter.hide_table_of_contents && toc.some(item => item.level === 2);
  return <div className="modern-doc-grid">
    <div className="modern-doc-content">
      <nav className="modern-doc-toolbar crumb" aria-label={zh ? '页面路径' : 'Breadcrumbs'}>
        <Link to={jeval ? '/docs/jevalkit/' : `/${id}/`}>{jeval ? 'JevalKit' : products[id].name}</Link>
        <ChevronRight size={14}/>{cookbook ? <Link to="/valen/cookbook/">Cookbook</Link> : zh ? '文档' : 'Docs'}
      </nav>
      <article>
        <DocHeaderContext.Provider value={frontMatter}><DocItemContent>{children}</DocItemContent></DocHeaderContext.Provider>
        {metadata.lastUpdatedAt && <LastUpdated lastUpdatedAt={metadata.lastUpdatedAt}/>}
      </article>
      <DocItemPaginator/>
    </div>
    {hasTOC && <aside className="modern-toc"><p>{zh ? '本页内容' : 'On this page'}</p><DocItemTOCDesktop/></aside>}
  </div>;
}
