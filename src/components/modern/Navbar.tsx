import React, {useEffect, useRef, useState} from 'react';
import {useLocation} from '@docusaurus/router';
import useIsBrowser from '@docusaurus/useIsBrowser';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import {useColorMode} from '@docusaurus/theme-common';
import {Menu, X, Moon, Sun, Globe, Check, ChevronDown, ArrowUpRight} from 'lucide-react';
import {useChinese} from '../Content';
import {products, productFor, Product} from '../../data/navigation';
import {useNewsSite, isBlog} from './shared';

function Logo({id}: {id: Product}) {
  return <><img className="logo" alt="" src={products[id].logo}/>{products[id].name}</>;
}

export default function ModernNavbar() {
  const zh = useChinese();
  const {pathname, search, hash} = useLocation();
  const suffix = useIsBrowser() ? search + hash : '';
  const path = pathname.replace(/^\/zh-Hans/, '');
  const id = useNewsSite() ?? productFor(path);
  const {repo, logo} = products[id];
  const home = path === `/${id}/`;
  const docs = `/${id}/docs/`;
  const api = path === '/valen/docs/api/';
  const {colorMode, setColorMode} = useColorMode();
  const dark = colorMode === 'dark';
  const [open, setOpen] = useState('');
  const header = useRef<HTMLElement>(null);
  const toggle = (menu: string) => setOpen(prev => prev === menu ? '' : menu);
  useEffect(() => {
    document.documentElement.dataset.valenModern = home ? 'landing' : 'docs';
    setOpen('');
    return () => {delete document.documentElement.dataset.valenModern;};
  }, [pathname]);
  useEffect(() => {
    const close = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen('');
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, []);
  if (path === '/skydive/demo/' || path === '/roller/demo/') return <Head><link rel="icon" href={logo}/></Head>;
  const links = <>
    <Link to={docs} className={path.startsWith(docs) && !api ? 'current' : ''}>{zh ? '文档' : 'Docs'}</Link>
    {id === 'valen' && <>
      <Link to="/valen/docs/api/" className={api ? 'current' : ''}>API</Link>
      <Link to="/valen/cookbook/" className={path.startsWith('/valen/cookbook/') ? 'current' : ''}>Cookbook</Link>
    </>}
    <Link to={`/${id}/blog/`} className={isBlog(path) ? 'current' : ''}>{zh ? '博客' : 'Blog'}</Link>
  </>;
  const github = `https://github.com/Valen-Team/${repo}`;
  return <header className={`navbar paper product-header${home ? '' : ' pinned'}`} data-product={id} ref={header}
    onClick={e => {if ((e.target as Element).closest('a')) setOpen('');}}
    onKeyDown={e => {if (e.key === 'Escape') setOpen('');}}>
    <Head><link rel="icon" href={logo}/></Head>
    <svg width="0" height="0" style={{position:'absolute'}} aria-hidden="true">
      <filter id="brandink" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 -1 0 0 1 0"/></filter>
    </svg>
    <div className="navrow">
      <div className="brandgroup">
        {home ? <button className="brand" onClick={() => toggle('products')}><Logo id={id}/></button>
          : <Link className="brand" to={`/${id}/`}><Logo id={id}/></Link>}
        <button id="switch" className="square" aria-expanded={open === 'products'} aria-controls="products"
          aria-label={zh ? '切换产品' : 'Switch product'} onClick={() => toggle('products')}><ChevronDown/></button>
        <nav className="pop" id="products" hidden={open !== 'products'}>
          {(Object.keys(products) as Product[]).map(key => <Link key={key} to={`/${key}/`}>
            <Logo id={key}/>{id === key && <Check/>}</Link>)}
        </nav>
      </div>
      <nav className="navlinks">{links}</nav>
      <div className="right">
        <a className="language" href={(zh ? '' : '/zh-Hans') + path + suffix}><Globe/>{zh ? 'EN' : '中文'}</a>
        <button className="square" aria-label={zh ? '切换深浅色' : 'Toggle theme'}
          onClick={() => setColorMode(dark ? 'light' : 'dark')}>{dark ? <Sun/> : <Moon/>}</button>
        <span className="sep"/>
        <a className="repo" aria-label="GitHub" href={github} target="_blank" rel="noopener"><svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38l-.01-1.49c-2.23.49-2.7-.94-2.7-.94-.36-.92-.89-1.17-.89-1.17-.72-.49.06-.48.06-.48.8.06 1.22.82 1.22.82.71 1.22 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.5 7.5 0 0 1 8 3.87a7.6 7.6 0 0 1 2 .27c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.74.54 1.5l-.01 2.17c0 .21.15.46.55.38A8 8 0 0 0 8 0Z"/></svg><span>GitHub</span><ArrowUpRight/></a>
        <button className="square mobile" aria-expanded={open === 'mobile'} aria-controls="mobile"
          aria-label={zh ? '打开菜单' : 'Menu'} onClick={() => toggle('mobile')}>{open === 'mobile' ? <X/> : <Menu/>}</button>
      </div>
      <nav className="pop" id="mobile" hidden={open !== 'mobile'}>{links}<a href={github}>GitHub<ArrowUpRight/></a></nav>
    </div>
  </header>;
}
