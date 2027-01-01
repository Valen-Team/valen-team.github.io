import React, {useEffect, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import {ChevronRight, Download, Play, X} from 'lucide-react';
import {useChinese} from '../Content';
import {skydiveReleases, useSkydiveFiles} from './ReleaseWidgets';

const platforms = ['mac', 'windows', 'linux'] as const;
type Platform = typeof platforms[number];
const names = {mac: 'macOS', windows: 'Windows', linux: 'Linux'};

function Mark({os}: {os: Platform}) {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    {os === 'mac' && <path d="M16.7 1c.1 2.4-1.8 5.1-4.6 5.1C12 3.6 14.2 1.2 16.7 1ZM21 17c-.9 2.4-2.7 5.8-4.9 5.8-1.3 0-2.2-.9-3.9-.9s-2.5.9-3.8.9c-2.9 0-6.1-6-6.1-10.4 0-3.9 2.5-6.3 5.7-6.3 1.6 0 3.1 1 4.2 1 1 0 2.9-1.2 4.6-1.1 1.8.1 3.2.8 4.2 2.2-3.4 2-3.7 6.6 0 8.8Z"/>}
    {os === 'windows' && <path d="M2 2h9.2v9.2H2zm10.8 0H22v9.2h-9.2zM2 12.8h9.2V22H2zm10.8 0H22V22h-9.2z"/>}
    {os === 'linux' && <path fillRule="evenodd" d="M12 1c-3.3 0-4.6 2.7-4.6 6 0 3.5-4.6 6.6-3.7 10.8L1.5 21l6.1 1.6L10 21h4l2.4 1.6 6.1-1.6-2.2-3.2C21.2 13.6 17 10.6 17 7c0-3-1.5-6-5-6Zm-1.7 3c-.8 0-1.3 1.2-1 2.7l1.9-.7c.2-1.2-.2-2-.9-2Zm3.6 0c-1 0-1.3.9-1.1 2l2.1.7C15.4 5 14.6 4 13.9 4ZM9 8l3-1.2L15 8l-3 1.6Zm.8 1.7c-1 2.8-3.1 4.8-3 7.4 1.5.1 2.6 1.7 3.3 2.5 1.4.5 2.5.5 3.9 0 .7-.8 1.8-2.4 3.3-2.5.1-2.6-2-4.6-3-7.4L12 11Z"/>}
  </svg>;
}

async function desktopPlatform(): Promise<Platform | undefined> {
  const {userAgent, maxTouchPoints} = navigator;
  const hints = (navigator as Navigator & {userAgentData?: {
    platform: string; mobile: boolean;
    getHighEntropyValues(keys: string[]): Promise<{architecture?: string; bitness?: string}>;
  }}).userAgentData;
  const platform = hints?.platform || userAgent;
  if (hints?.mobile || /Android|iPhone|iPad|iPod|CrOS/i.test(userAgent) || (/mac/i.test(platform) && maxTouchPoints > 1)) return;
  const os = /mac/i.test(platform) ? 'mac' : /windows/i.test(platform) ? 'windows' : /linux/i.test(platform) ? 'linux' : undefined;
  if (!os) return;
  // The "Intel" in the macOS user agent also appears on Apple silicon.
  const cpu = await hints?.getHighEntropyValues(['architecture', 'bitness']).catch(() => undefined);
  if (cpu?.bitness === '32' || (cpu?.architecture && cpu.architecture !== (os === 'mac' ? 'arm' : 'x86'))) return;
  if (os !== 'mac' && /aarch64|arm(?:v?\d+)?|i[3-6]86|Win32; x86/i.test(userAgent)) return;
  return os;
}

export default function SkydiveActions({compact = false}: {compact?: boolean}) {
  const zh = useChinese();
  const files = useSkydiveFiles();
  const [os, setOs] = useState<Platform>();
  const picker = useRef<HTMLDialogElement>(null);
  useEffect(() => {desktopPlatform().then(setOs);}, []);
  const label = os === 'mac' ? 'Mac' : os && names[os];
  const descriptions = {
    mac: zh ? 'Apple 芯片 · DMG' : 'Apple silicon · DMG',
    windows: zh ? 'x64 · EXE · 未签名' : 'x64 · EXE · Unsigned',
    linux: 'x64 · tar.gz',
  };
  const open = () => picker.current?.showModal();
  const download = <><Download/>{zh ? '下载 Skydive' : 'Download Skydive'}</>;
  return <>
    <div className="ctas">
      {!files ? <a className="solid cta" href={`${skydiveReleases}/latest`}>{download}</a>
        : os ? <a className="solid cta" href={files[os]} title={`Skydive · ${names[os]} · ${descriptions[os]}`}>
          <Download/>{zh ? `下载 ${label} 版` : `Download for ${label}`}
        </a> : <button className="solid cta" onClick={open}>{download}</button>}
      {!compact && <Link className="cta secondary" to="/skydive/demo/"><Play/>{zh ? '交互演示' : 'Try demo'}</Link>}
    </div>
    {files && <>
      {!compact && <div className="platforms">
        {platforms.map(p => <a key={p} href={files[p]} title={`${names[p]} · ${descriptions[p]}`}><Mark os={p}/>{names[p]}</a>)}
        <button onClick={open}>{zh ? '全部下载' : 'All downloads'}<ChevronRight/></button>
      </div>}
      <dialog ref={picker} className="downloads" aria-label={zh ? '下载 Skydive' : 'Download Skydive'}
        onClick={e => {if (e.target === e.currentTarget) picker.current?.close();}}>
        <div className="modalhead"><h2>Skydive v{files.version}</h2>
          <button className="square" aria-label={zh ? '关闭' : 'Close'} onClick={() => picker.current?.close()}><X/></button>
        </div>
        {platforms.map(p => <div key={p} className="download-row">
          <Mark os={p}/><strong>{names[p]}<small>{p === 'mac' ? zh ? 'Apple 芯片' : 'Apple silicon' : 'x64'}</small></strong>
          <a href={files[p]}>{p === 'mac' ? 'DMG' : p === 'windows' ? 'EXE' : 'tar.gz'}</a>
          {p === 'mac' && <a href={files.pkg}>PKG</a>}
          {p === 'linux' && <a href={files.deb}>DEB</a>}
        </div>)}
        <div className="download-notes">
          <span>{zh ? 'Windows 版未签名，安装前请核对' : 'Windows builds are unsigned. Verify the'} <a href={files.checksums}>{zh ? 'SHA-256 校验和' : 'SHA-256 checksums'}</a>{zh ? '。' : '.'}</span>
          <Link to="/skydive/docs/start/packaging/">{zh ? '安装指南' : 'Installation guide'}</Link>
          <a href={files.all}>GitHub</a>
        </div>
      </dialog>
    </>}
  </>;
}
