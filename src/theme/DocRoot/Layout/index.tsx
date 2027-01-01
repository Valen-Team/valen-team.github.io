import React, {useState} from 'react';
import {List, X} from 'lucide-react';
import SearchBar from '@theme/SearchBar';
import {ModernSidebar} from '../../../components/modern/shared';
import {useChinese} from '../../../components/Content';
import type {Props} from '@theme/DocRoot/Layout';

export default function DocRootLayout({children}: Props) {
  const [open, setOpen] = useState(false);
  const zh = useChinese();
  return <div className="modern-doc-root guides">
    <aside className="modern-doc-sidebar">
      <div className="guide-tools">
        <button onClick={() => setOpen(!open)} aria-expanded={open}>{open ? <X/> : <List/>}{zh ? '目录' : 'Contents'}</button>
        <SearchBar/>
      </div>
      <div className={open ? 'guide-menu open' : 'guide-menu'}><ModernSidebar onNavigate={() => setOpen(false)}/></div>
    </aside>
    <main className="modern-doc-main">{children}</main>
  </div>;
}
