import React, {useEffect, useState} from 'react';
import Link from '@docusaurus/Link';
import {useColorMode} from '@docusaurus/theme-common';
import {ArrowUpRight, Moon, RotateCcw, Star, Sun} from 'lucide-react';
import {useChinese} from '../Content';
import {products} from '../../data/navigation';
import SkydiveActions from './SkydiveActions';

const SKYDIVE_REPO = 'Valen-Team/Valen-Skydive';
const SKYDIVE_GITHUB = 'https://github.com/Valen-Team/valen-skydive';
const STAR_CACHE_KEY = 'valen-skydive-stars';

function SkydiveStarButton({zh}: {zh: boolean}) {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    try {
      const cached = sessionStorage.getItem(STAR_CACHE_KEY);
      if (cached) {
        const parsed = Number(cached);
        if (Number.isFinite(parsed) && parsed > 0) setStars(parsed);
      }
    } catch {
      // Ignore storage errors in restricted contexts.
    }
    const controller = new AbortController();
    fetch(`https://api.github.com/repos/${SKYDIVE_REPO}`, {signal: controller.signal})
      .then(res => (res.ok ? res.json() : null))
      .then((data: {stargazers_count?: unknown} | null) => {
        if (data && typeof data.stargazers_count === 'number' && Number.isFinite(data.stargazers_count)) {
          setStars(data.stargazers_count);
          try {
            sessionStorage.setItem(STAR_CACHE_KEY, String(data.stargazers_count));
          } catch {
            // Ignore storage errors.
          }
        }
      })
      .catch(() => {
        // Keep button functional without count if GitHub is unreachable or rate-limited.
      });
    return () => controller.abort();
  }, []);

  return <a
    className="tour-star"
    href={SKYDIVE_GITHUB}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={zh ? '在 GitHub 上为 Valen Skydive 点 Star' : 'Star Valen Skydive on GitHub'}
  >
    <Star/>
    <span className="tour-star-label">Star</span>
    {stars !== null && <span className="tour-star-count">{stars.toLocaleString()}</span>}
  </a>;
}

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
      {id === 'skydive' && <SkydiveStarButton zh={zh}/>}
      {id === 'skydive' ? <SkydiveActions compact/> :
        <Link className="solid cta" to="/roller/docs/collect/">{zh ? '采集指南' : 'Collection guide'}<ArrowUpRight/></Link>}
    </nav>
  </header>;
}
