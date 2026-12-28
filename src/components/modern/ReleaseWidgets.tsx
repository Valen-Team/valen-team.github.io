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

export function OpenSkydiveDownloads() {
  const zh = useChinese();
  const latest = useLatestRelease('Open Skydive');
  const v = latest?.version ?? '0.6.7';
  const tag = `v${v}`;
  const dl = `https://github.com/Valen-Team/open-skydive/releases/download/${tag}`;
  const releaseUrl = `https://github.com/Valen-Team/open-skydive/releases/tag/${tag}`;

  return <>
    <p>
      {zh ? (
        <>安装 <strong>Open Skydive {v}</strong>（已内置 134 MB 中英离线语音包）后点 <strong>一键体验</strong>、<strong>无需账号，试用真实桌面</strong> 或 <strong>进入练习画布</strong>，离线练习与桌面试用无需 API 密钥或账号。</>
      ) : (
        <>Install <strong>Open Skydive {v}</strong> (with the 134 MB offline Mandarin/English speech pack bundled) and click <strong>Try the demo</strong>, <strong>Try on your real desktop — no account</strong>, or <strong>Open practice canvas</strong>. No API key or account needed.</>
      )}
    </p>
    <table>
      <thead>
        <tr>
          <th>{zh ? '平台' : 'Platform'}</th>
          <th>{zh ? `下载 ${tag}` : `Get ${tag}`}</th>
          <th>{zh ? '验证状态与说明' : 'Verification status & notes'}</th>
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
          <td>
            {zh ? (
              <>已签名并通过 Apple 公证。参阅<Link to="/open-skydive/start/packaging/#macos-first-launch">首次打开与授权</Link>。</>
            ) : (
              <>Signed and Apple notarized. See <Link to="/open-skydive/start/packaging/#macos-first-launch">first launch</Link> for permissions.</>
            )}
          </td>
        </tr>
        <tr>
          <td>Windows · x64</td>
          <td><a href={`${dl}/Open-Skydive-${v}-windows-x64.exe`}>EXE</a></td>
          <td>
            {zh ? (
              <>SignPath 证书审核中，暂未签名。打开前请先<a href="#code-signing-policy">核对校验和</a>，SmartScreen 提示时点<strong>「更多信息 → 仍要运行」</strong>。安装到当前用户目录，目标窗口需为普通权限。</>
            ) : (
              <>Unsigned while SignPath certification is pending. Check the <a href="#code-signing-policy">checksum</a> first, then choose <strong>More info → Run anyway</strong> if SmartScreen prompts. Installs for the current user; target non-elevated windows.</>
            )}
          </td>
        </tr>
        <tr>
          <td>Linux · x64</td>
          <td>
            <a href={`${dl}/open-skydive_${v}_amd64.deb`}>Debian / Ubuntu</a>
            {' · '}
            <a href={`${dl}/open-skydive-linux-x64.tar.gz`}>{zh ? '便携版' : 'Portable'}</a>
          </td>
          <td>
            {zh ? (
              <><strong>X11</strong>（<code>libX11</code>、<code>libXtst</code>）为完整桌面控制已验证路径；<strong>Wayland</strong> 默认通过 XDG Desktop Portal 共享画面用于标注（验证全局急停快捷键后可开启指针控制）。</>
            ) : (
              <><strong>X11</strong> (<code>libX11</code>, <code>libXtst</code>) is the verified full desktop control path; <strong>Wayland</strong> defaults to XDG Desktop Portal screen sharing for annotations (and supports pointer control after verifying a global stop shortcut).</>
            )}
          </td>
        </tr>
        <tr>
          <td>{zh ? '浏览器体验' : 'Browser'}</td>
          <td>
            <a href="/open-skydive/demo/">{zh ? '在线打开' : 'Try online'}</a>
            {' · '}
            <a href={`${dl}/open-skydive.html`}>{zh ? '单文件 HTML' : 'Offline HTML'}</a>
          </td>
          <td>
            {zh
              ? '直接在浏览器体验「夜航现场」与练习画布，无需桌面权限。'
              : 'Run Moon Beat and the practice canvas directly in your browser with no desktop permissions.'}
          </td>
        </tr>
      </tbody>
    </table>
    <p>
      <a href={releaseUrl}>{zh ? `${v} 全部下载` : `All ${v} downloads`}</a>
      {' · '}
      <a href={`${dl}/SHA256SUMS.txt`}>{zh ? 'SHA-256 校验和' : 'SHA-256 checksums'}</a>
      {' · '}
      <Link to="/open-skydive/start/packaging/#code-signing-policy">{zh ? '代码签名策略' : 'Code signing policy'}</Link>
      {' · '}
      <Link to="/open-skydive/start/models-and-privacy/#privacy-policy">{zh ? '隐私策略' : 'Privacy policy'}</Link>
      {' · '}
      <a href="https://github.com/Valen-Team/open-skydive/blob/main/assets/Open-Skydive.pdf">{zh ? '技术报告（PDF）' : 'Technical report (PDF)'}</a>
      {' · '}
      <a href="https://github.com/Valen-Team/open-skydive">{zh ? 'GitHub 仓库' : 'GitHub repository'}</a>
    </p>
  </>;
}
