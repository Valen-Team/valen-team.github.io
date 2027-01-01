import React, {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {useLocation} from '@docusaurus/router';
import Link from '@docusaurus/Link';
import {isBlog, isRelease, useNews} from '../../components/modern/shared';
import {useChinese} from '../../components/Content';

type Entry = {title: string; path: string; locale: string; section: string; text: string};

export default function SearchBar() {
  const {pathname} = useLocation();
  const {posts, releases} = useNews();
  const blog = isBlog(pathname), release = isRelease(pathname);
  const allowed = (blog || release) && new Set((blog ? posts : releases).map(item => item.permalink + '/'));
  const scope = pathname.match(/^\/(?:zh-Hans\/)?(?:(?:roller|valen|skydive)\/docs|valen\/cookbook|docs\/jevalkit)\//)?.[0];
  const zh = useChinese();
  const cookbook = scope?.endsWith('/cookbook/');
  const label = cookbook ? (zh ? '搜索 Cookbook' : 'Search Cookbook') : blog ? (zh ? '搜索博客' : 'Search blog') : release ? (zh ? '搜索发布记录' : 'Search releases') : (zh ? '搜索文档' : 'Search documentation');
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [entries, setEntries] = useState<Entry[]>([]);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {e.preventDefault(); setOpen(v => !v);}
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    returnTo.current = document.activeElement as HTMLElement;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const frame = requestAnimationFrame(() => input.current?.focus());
    return () => {cancelAnimationFrame(frame); document.body.style.overflow = previous; returnTo.current?.focus();};
  }, [open]);

  useEffect(() => {
    if (!open || entries.length) return;
    const controller = new AbortController(); setLoading(true); setFailed(false);
    fetch('/search-index.json', {signal: controller.signal})
      .then(r => {if (!r.ok) throw new Error('Search unavailable'); return r.json();})
      .then(setEntries).catch(e => {if (e.name !== 'AbortError') setFailed(true);})
      .finally(() => {if (!controller.signal.aborted) setLoading(false);});
    return () => controller.abort();
  }, [open, entries.length]);

  useEffect(() => {
    if (open) dialog.current?.querySelector('.search-result-active')?.scrollIntoView({block: 'nearest'});
  }, [active, open]);

  const terms = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = entries.filter(e => (!allowed || allowed.has(e.path)) && (!scope || e.path.startsWith(scope)) && e.locale === (zh ? 'zh-Hans' : 'en'))
    .map(e => ({...e, score: terms.reduce((total, term) => total + (e.title.toLowerCase().includes(term) ? 10 : 0) + (e.section.toLowerCase().includes(term) ? 4 : 0) + (e.text.toLowerCase().includes(term) ? 1 : 0), 0)}))
    .filter(e => !terms.length || terms.every(term => `${e.title} ${e.section} ${e.text}`.toLowerCase().includes(term)))
    .sort((a,b) => b.score - a.score).slice(0, 8);

  return <>
    <button className="search-trigger" ref={trigger} aria-label={label} onClick={() => {setQuery(''); setActive(0); setOpen(true);}}><svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.4"/><path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.4"/></svg><span>{zh ? '搜索' : 'Search'}</span><kbd>⌘ K</kbd></button>
    {open && typeof document !== 'undefined' && createPortal(<div className="search-backdrop" onMouseDown={e => {if (e.target === e.currentTarget) setOpen(false);}}><div className="search-dialog" role="dialog" aria-modal="true" aria-label={label} ref={dialog} onKeyDown={e => {
      if (e.key === 'Escape') {e.preventDefault(); setOpen(false);}
      if (e.key === 'Tab') {const elements = Array.from(dialog.current?.querySelectorAll<HTMLElement>('input, button, a[href]') || []); const first = elements[0], last = elements[elements.length - 1]; if (e.shiftKey && document.activeElement === first) {e.preventDefault(); last?.focus();} else if (!e.shiftKey && document.activeElement === last) {e.preventDefault(); first?.focus();}}
    }}>
      <div className="search-input-wrap"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.4"/><path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.4"/></svg><input ref={input} type="search" value={query} aria-label={zh ? '输入搜索词' : 'Search terms'} placeholder={label + '…'} onChange={e => {setQuery(e.target.value); setActive(0);}} onKeyDown={e => {if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {e.preventDefault(); setActive(v => (v + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % Math.max(results.length,1));} if (e.key === 'Enter' && results.length) {e.preventDefault(); dialog.current?.querySelectorAll<HTMLAnchorElement>('.search-result')[active]?.click();}}} aria-controls="search-results"/><button onClick={() => setOpen(false)} aria-label={zh ? '关闭搜索' : 'Close search'}>Esc</button></div>
      <div className="search-results" id="search-results" aria-live="polite">{loading ? <p className="search-empty">{zh ? '正在加载搜索索引…' : 'Loading search index…'}</p> : failed ? <p className="search-empty">{zh ? '搜索暂时不可用。请通过目录浏览。' : 'Search is unavailable. Use the navigation to browse.'}</p> : results.length ? results.map((r,i) => <Link key={r.path} to={r.path} className={`search-result ${i === active ? 'search-result-active' : ''}`} onMouseEnter={() => setActive(i)} onClick={() => setOpen(false)}><span className="search-result-section">{r.section}</span><strong>{r.title}</strong><span>↗</span></Link>) : <p className="search-empty">{zh ? '没有找到结果，换个关键词试试。' : 'No results. Try a different keyword.'}</p>}</div>
      <div className="search-footer"><span>{zh ? '↑↓ 选择 · Enter 打开 · Esc 关闭' : '↑↓ to select · Enter to open · Esc to close'}</span><span>{allowed || cookbook ? label : scope ? (zh ? '文档搜索' : 'DOCS') : (zh ? '本站搜索' : 'SITE SEARCH')}</span></div>
    </div></div>, document.body)}
  </>;
}
