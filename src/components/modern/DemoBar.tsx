import React from 'react';
import Link from '@docusaurus/Link';
import {useColorMode} from '@docusaurus/theme-common';
import {ArrowUpRight, Moon, RotateCcw, Sun} from 'lucide-react';
import {useChinese} from '../Content';
import {products} from '../../data/navigation';
import SkydiveActions from './SkydiveActions';

export default function DemoBar({id, reset, children}: {
  id: 'skydive' | 'roller'; reset: () => void; children: React.ReactNode;
}) {
  const zh = useChinese();
  const {colorMode, setColorMode} = useColorMode();
  const dark = colorMode === 'dark';
  const {logo, name} = products[id];
  return <header className="tour-header">
    <Link className="tour-brand" to={`/${id}/`}><img src={logo} alt=""/>{name}<span>Demo</span></Link>
    <div className="tour-track">{children}</div>
    <nav>
      <a className="square" href={`${zh ? '' : '/zh-Hans'}/${id}/demo/`}>{zh ? 'EN' : '中文'}</a>
      <button className="square" aria-label={zh ? '切换深浅色' : 'Toggle theme'}
        onClick={() => setColorMode(dark ? 'light' : 'dark')}>{dark ? <Sun/> : <Moon/>}</button>
      <button className="square" title={zh ? '重新开始' : 'Restart'} onClick={reset}><RotateCcw/></button>
      {id === 'skydive' ? <SkydiveActions compact/> :
        <Link className="solid cta" to="/roller/docs/collect/">{zh ? '采集指南' : 'Collection guide'}<ArrowUpRight/></Link>}
    </nav>
  </header>;
}
