import React from 'react';
import Link from '@docusaurus/Link';
import {useChinese} from '../Content';
import {useLatestRelease, useReleases} from './shared';

export function LatestVersion({product, prefix = 'v', fallback = ''}: {product: string; prefix?: string; fallback?: string}) {
  const latest = useLatestRelease(product);
  const version = latest?.version ?? fallback;
  return <>{version ? `${prefix}${version}` : ''}</>;
}

export function RecentReleases({product, limit = 3}: {product: string; limit?: number}) {
  const zh = useChinese();
  const matching = useReleases().filter(r => r.product === product);
  const items = matching.slice(0, limit);
  const tagUrl = matching[0]?.tag ?? '/release/';
  return <>
    <ul>
      {items.map(release => (
        <li key={release.permalink}>
          <strong><Link to={release.permalink}>v{release.version}</Link></strong>
          {' · '}
          {release.date.slice(0, 10)}
          {' — '}
          {release.description}
        </li>
      ))}
    </ul>
    <p>
      <Link to={tagUrl}>
        {zh ? `查看全部 ${product} 发布记录 →` : `View all ${product} releases →`}
      </Link>
    </p>
  </>;
}

export function ValenSkydiveDownloads() {
  const zh = useChinese();
  const latest = useLatestRelease('Valen Skydive');
  const releases = 'https://github.com/Valen-Team/valen-skydive/releases';
  if (!latest) return <p><a href={`${releases}/latest`}>{zh ? '下载最新版本' : 'Download the latest release'}</a></p>;

  const v = latest.version;
  const dl = `${releases}/download/v${v}`;
  return <>
    <table>
      <thead>
        <tr>
          <th>{zh ? '平台' : 'Platform'}</th>
          <th>{zh ? `下载 v${v}` : `Download v${v}`}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{zh ? 'macOS · Apple 芯片' : 'macOS · Apple silicon'}</td>
          <td>
            <a href={`${dl}/Open-Skydive-${v}-mac-arm64.dmg`}>DMG</a>
            {' · '}
            <a href={`${dl}/Open-Skydive-${v}-mac-arm64.pkg`}>PKG</a>
          </td>
        </tr>
        <tr>
          <td>Windows · x64</td>
          <td><a href={`${dl}/Open-Skydive-${v}-windows-x64.exe`}>EXE</a></td>
        </tr>
        <tr>
          <td>Linux · x64</td>
          <td>
            <a href={`${dl}/open-skydive_${v}_amd64.deb`}>DEB</a>
            {' · '}
            <a href={`${dl}/open-skydive-linux-x64.tar.gz`}>tar.gz</a>
          </td>
        </tr>
        <tr>
          <td>{zh ? '浏览器界面预览' : 'Browser UI preview'}</td>
          <td>
            <a href={`/valen-skydive/demo/?lang=${zh ? 'zh' : 'en'}`}>{zh ? '在线打开' : 'Open preview'}</a>
            {' · '}
            <a href={`${dl}/open-skydive.html`}>{zh ? '离线 HTML' : 'Offline HTML'}</a>
          </td>
        </tr>
      </tbody>
    </table>
    <p>
      <a href={`${releases}/tag/v${v}`}>{zh ? '全部文件' : 'All files'}</a>
      {' · '}
      <a href={`${dl}/SHA256SUMS.txt`}>{zh ? 'SHA-256 校验和' : 'SHA-256 checksums'}</a>
    </p>
  </>;
}
