import React,{useEffect,useRef,useState} from 'react';
import {useLocation} from '@docusaurus/router';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import {useColorMode} from '@docusaurus/theme-common';
import {Menu,X,Moon,Sun,Globe,ArrowUpRight} from 'lucide-react';
import SearchBar from '@theme/SearchBar';
import {useChinese} from '../Content';
import {ModernBrand,RollerBrand,OpenSkydiveBrand,ModernSidebar,ProjectCards,isModernDoc,docSection,isRoller,isRollerCookbook,isOpenSkydive,isLanding} from './shared';
export default function ModernNavbar(){const zh=useChinese(),{pathname,search,hash}=useLocation(),docs=!isLanding(pathname),roller=isRoller(pathname),skydive=isOpenSkydive(pathname),section=docSection(pathname);const {colorMode,setColorMode}=useColorMode();const [scrolled,setScrolled]=useState(false);const drawer=useRef<HTMLDialogElement>(null);
 useEffect(()=>{document.documentElement.dataset.valenModern=docs?'docs':'landing';const scroll=()=>setScrolled(window.scrollY>20);scroll();window.addEventListener('scroll',scroll,{passive:true});return()=>{delete document.documentElement.dataset.valenModern;window.removeEventListener('scroll',scroll);};},[docs]);
 useEffect(()=>{drawer.current?.close();},[pathname]);
 const localePath=pathname.replace(/^\/zh-Hans/,'')+search+hash;
 const brand=roller?<RollerBrand/>:skydive?<OpenSkydiveBrand/>:<ModernBrand/>;
 const repoUrl=roller?'https://github.com/Valen-Team/Roller':skydive?'https://github.com/Valen-Team/open-skydive':'https://github.com/Valen-Team';
 const links=[
   [zh?'文档':'Documentation',roller?'/roller/':skydive?'/open-skydive/':'/docs/'],
   ...(skydive ? [] : [[zh?'教程':'Cookbook', roller?'/roller/cookbook/':'/cookbook/']]),
   [zh?'技术博客':'Blogs','/blogs/'],[zh?'动态':'News','/news/'],[zh?'发布':'Releases','/release/'],
 ];
 const tabs=docs&&<nav className="modern-doc-tabs" aria-label={zh?'站点导航':'Site sections'}>{links.map(([label,url])=>{
   const active=isModernDoc(pathname)&&(isRollerCookbook(pathname)?url==='/roller/cookbook/':url===`/${section}/`);
   return <Link key={url} to={url} aria-current={active?'page':undefined} className={active?'active':''}>{label}</Link>;
 })}</nav>;
 // The docs header carries `navbar` because the theme's TOC highlighting measures `.navbar` for its scroll offset.
 return <><Head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Inter:wght@400;600&family=Montserrat:wght@400;500;600&display=swap" rel="stylesheet"/></Head><header className={`modern-nav ${docs?'modern-nav--docs navbar':''} ${scrolled?'is-scrolled':''}`}><div className="modern-nav-row">{docs&&<button className="modern-icon-button modern-mobile-menu" aria-label={zh?'打开文档导航':'Open documentation menu'} onClick={()=>drawer.current?.showModal()}><Menu size={20}/></button>}{brand}{docs&&<nav className="modern-nav-projects" aria-label={zh?'项目':'Projects'}><ProjectCards/></nav>}{tabs}<div className="modern-nav-actions">{docs&&<div className="modern-nav-search modern-nav-search--compact"><SearchBar/></div>}{!docs&&links.map(([label,url])=><Link key={url} className="modern-nav-link" to={url}>{label}</Link>)}{docs&&<Link className="modern-nav-link" to={repoUrl}>GitHub<ArrowUpRight size={14}/></Link>}<div className="modern-switch" aria-label={zh?'语言与主题':'Language and theme'}>{docs&&<Globe size={14}/>}<a href={localePath} className={!zh?'selected':''} lang="en" aria-label="Switch to English">EN</a><a href={`/zh-Hans${localePath}`} className={zh?'selected':''} lang="zh-CN" aria-label="切换到中文">中</a><button aria-label={colorMode==='dark'?(zh?'切换浅色模式':'Switch to light mode'):(zh?'切换深色模式':'Switch to dark mode')} onClick={()=>setColorMode(colorMode==='dark'?'light':'dark')}>{colorMode==='dark'?<Sun size={15}/>:<Moon size={15}/>}</button></div></div></div></header>{docs&&<dialog className="modern-drawer" ref={drawer} onClick={e=>{if(e.target===e.currentTarget)drawer.current?.close();}}><div className="modern-drawer-heading">{brand}<button className="modern-icon-button" aria-label={zh?'关闭导航':'Close navigation'} onClick={()=>drawer.current?.close()}><X size={20}/></button></div>{tabs}<ModernSidebar onNavigate={()=>drawer.current?.close()}/></dialog>}</>;
}
