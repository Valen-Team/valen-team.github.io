import React from 'react';
import Original from '@theme-original/DocItem/Layout';
import {useLocation} from '@docusaurus/router';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import DocItemContent from '@theme/DocItem/Content';
import DocItemFooter from '@theme/DocItem/Footer';
import DocItemPaginator from '@theme/DocItem/Paginator';
import DocItemTOCDesktop from '@theme/DocItem/TOC/Desktop';
import DocItemTOCMobile from '@theme/DocItem/TOC/Mobile';
import Link from '@docusaurus/Link';
import {ChevronRight} from 'lucide-react';
import {useChinese} from '../../../components/Content';
import type {Props} from '@theme/DocItem/Layout';
import {isModernDoc,isCookbook,isRoller,isRollerCookbook,isValenSkydive,LedeContext} from '../../../components/modern/shared';
import ApiReference from '../../../components/modern/ApiReference';
import PageActions from '../../../components/modern/PageActions';
export default function DocItemLayout(props:Props){const pathname=useLocation().pathname;const modern=isModernDoc(pathname);const rollerCookbook=isRollerCookbook(pathname);const cookbook=isCookbook(pathname)||rollerCookbook;const roller=isRoller(pathname)&&!rollerCookbook;const skydive=isValenSkydive(pathname);const {metadata,frontMatter,toc}=useDoc();const zh=useChinese();if(!modern)return <Original {...props}/>;
 const api=metadata.id==='valen/api'||metadata.id.startsWith('valen/api/');
 // API reference, reliability and the cookbook directories use the full width instead of a table of contents.
 const wide=api||metadata.id==='valen/reliability'||(cookbook&&(metadata.id==='index'||metadata.id==='cookbook/index'));
 const hasTOC=!wide&&!frontMatter.hide_table_of_contents&&toc.some(item=>item.level===2);
 const content=<DocItemContent>{props.children}</DocItemContent>;
 return <div className={`modern-doc-grid${wide?' modern-doc-grid--wide':''}${metadata.id==='valen/reliability'?' reliability-doc-grid':''}`}><div className="modern-doc-content"><div className="modern-doc-toolbar"><nav className="modern-breadcrumbs" aria-label={zh?'页面路径':'Breadcrumbs'}><Link to={rollerCookbook?'/roller/cookbook/':cookbook?'/cookbook/':roller?'/roller/':skydive?'/valen-skydive/':'/docs/'}>{cookbook?(zh?'教程':'Cookbook'):zh?'文档':'Documentation'}</Link><ChevronRight size={12}/><span>{metadata.slug==='/'||metadata.id==='cookbook/index'?(zh?(cookbook?'教程概览':'概览'):'Overview'):metadata.title}</span></nav><PageActions permalink={metadata.permalink}/></div><article>{hasTOC&&<DocItemTOCMobile/>}<LedeContext.Provider value={frontMatter.description}>{api?<ApiReference>{content}</ApiReference>:content}</LedeContext.Provider><DocItemFooter/></article><DocItemPaginator/></div>{hasTOC&&<aside className="modern-toc"><p>{zh?'本页总览':'On this page'}</p><DocItemTOCDesktop/></aside>}</div>;}
