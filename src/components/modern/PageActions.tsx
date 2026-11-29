import React,{useEffect,useRef,useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {Check,ChevronDown,Copy,FileText,ArrowUpRight} from 'lucide-react';
import {useChinese} from '../Content';

// `plugins/llms-txt.cjs` writes every page to its permalink without the trailing slash, plus `.md`.
export default function PageActions({permalink}:{permalink:string}){
  const zh=useChinese();
  const site=useDocusaurusContext().siteConfig.url;
  const md=`${permalink.replace(/\/$/,'')}.md`;
  const prompt=encodeURIComponent(`Read ${site}${md} so I can ask questions about it.`);
  const [copied,setCopied]=useState(false);
  const [open,setOpen]=useState(false);
  const root=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(!open)return;
    const close=(e:Event)=>{if(e instanceof KeyboardEvent?e.key==='Escape':!root.current?.contains(e.target as Node))setOpen(false);};
    document.addEventListener('pointerdown',close);document.addEventListener('keydown',close);
    return()=>{document.removeEventListener('pointerdown',close);document.removeEventListener('keydown',close);};
  },[open]);
  // A promised ClipboardItem keeps the user gesture in Safari while the Markdown downloads.
  const copy=()=>navigator.clipboard.write([new ClipboardItem({'text/plain':fetch(md).then(r=>r.text()).then(t=>new Blob([t],{type:'text/plain'}))})]).then(()=>{setCopied(true);setTimeout(()=>setCopied(false),2000);});
  return <div className="modern-page-actions" ref={root}>
    <button type="button" onClick={copy}>{copied?<Check size={14}/>:<Copy size={14}/>}<span>{copied?(zh?'已复制':'Copied'):(zh?'复制页面':'Copy page')}</span></button>
    <button type="button" aria-label={zh?'更多页面操作':'More page actions'} aria-expanded={open} aria-haspopup="menu" onClick={()=>setOpen(!open)}><ChevronDown size={14}/></button>
    {open&&<div className="modern-page-actions-menu" role="menu" onClick={()=>setOpen(false)}>
      <a role="menuitem" href={md} target="_blank" rel="noopener"><FileText size={15}/>{zh?'查看 Markdown':'View as Markdown'}</a>
      <a role="menuitem" href={`https://chatgpt.com/?hints=search&q=${prompt}`} target="_blank" rel="noopener"><ArrowUpRight size={15}/>{zh?'在 ChatGPT 中打开':'Open in ChatGPT'}</a>
      <a role="menuitem" href={`https://claude.ai/new?q=${prompt}`} target="_blank" rel="noopener"><ArrowUpRight size={15}/>{zh?'在 Claude 中打开':'Open in Claude'}</a>
    </div>}
  </div>;
}
