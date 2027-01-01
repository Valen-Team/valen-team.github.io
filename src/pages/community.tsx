import CommunityProjects from '../components/CommunityProjects';
import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {ArrowUpRight, GitBranch, MessageCircle} from 'lucide-react';
import {useChinese} from '../components/Content';
import styles from './community.module.css';

type WeChatGroup = {
  id: string;
  name: [string, string];
  desc: [string, string];
  qr?: string;
  expires?: string;
  issueUrl: string;
};

// Update WeChat QR codes in this single place (images live in static/img/community/).
const WECHAT_GROUPS: WeChatGroup[] = [
  {
    id: 'valen-skydive',
    name: ['Valen Skydive Group 2', 'Valen Skydive 交流群（二群）'],
    desc: [
      'Desktop agent workflows, local voice & MCP setup, bug reports, and release feedback.',
      '桌面助手使用交流、本地语音与 MCP 桥接配置、问题反馈与版本体验。',
    ],
    qr: '/img/community/wechat-open-skydive.png',
    expires: '2027-01-03',
    issueUrl: 'https://github.com/Valen-Team/valen-skydive/issues',
  },
  {
    id: 'valen-roller',
    name: ['Valen & Roller Group 1', 'Valen 交流群 1（含 Roller）'],
    desc: [
      'Valen-Decision models, ONNX/GGUF/SGLang/vLLM serving, and Roller trajectory pipelines.',
      'Valen-Decision 决策模型、推理部署，以及 Roller Agent 轨迹采集与基准评测讨论。',
    ],
    qr: '/img/community/wechat-valen.png',
    expires: '2027-01-04',
    issueUrl: 'https://github.com/Valen-Team/Valen/issues',
  },
];

const REPOS = [
  {
    name: 'Valen-Decision',
    desc: ['Multimodal System One decision models (0.8B–27B).', '多模态 System One 决策模型（0.8B–27B）。'],
    repo: 'https://github.com/Valen-Team/Valen',
    issues: 'https://github.com/Valen-Team/Valen/issues',
    docs: ['/valen/docs/', '/zh-Hans/valen/docs/'],
  },
  {
    name: 'Roller',
    desc: ['Unified agent trajectory collection, grading & SFT export.', 'Agent 统一轨迹采集、基准评测与 SFT 导出引擎。'],
    repo: 'https://github.com/Valen-Team/Roller',
    issues: 'https://github.com/Valen-Team/Roller/discussions',
    docs: ['/roller/docs/', '/zh-Hans/roller/docs/'],
  },
  {
    name: 'Valen Skydive',
    desc: ['Interruptible cross-platform AI desktop assistant.', '随时可接管的开源跨平台桌面 AI 助手。'],
    repo: 'https://github.com/Valen-Team/valen-skydive',
    issues: 'https://github.com/Valen-Team/valen-skydive/issues',
    docs: ['/skydive/docs/', '/zh-Hans/skydive/docs/'],
  },
];

export default function CommunityPage() {
  const zh = useChinese();
  const t = (pair: [string, string]) => pair[zh ? 1 : 0];

  return (
    <Layout
      title={zh ? '社区与交流群' : 'Community'}
      description={
        zh
          ? '加入 Valen Team Discord、微信交流群与 GitHub 开源社区，获取最新群二维码。'
          : 'Join Valen Team on Discord, WeChat, and GitHub—always-current community links and group QR codes.'
      }
    >
      <main className={styles.page}>
        <section className={styles.hero}>
          <span className={styles.eyebrow}>Valen Team · 万澜</span>
          <h1>{zh ? '加入 Valen Team 社区' : 'Join the Valen Team Community'}</h1>
          <p className={styles.lede}>
            {zh
              ? '所有项目的微信交流群二维码统一在此页维护，不再分散在各个代码仓库中。无论你在使用 Valen-Decision、Roller 还是 Valen Skydive，都欢迎来这里交流想法、反馈问题。'
              : 'We keep all WeChat group QR codes updated in this single place instead of scattering expiring images across repositories. Join us to share use cases, benchmarks, and feedback across Valen-Decision, Roller, and Valen Skydive.'}
          </p>
          <div className={styles.actions}>
            <a className={styles.btnPrimary} href="https://github.com/Valen-Team">
              <GitBranch size={16} />
              {zh ? '关注 @Valen-Team' : 'Follow @Valen-Team'}
              <ArrowUpRight size={15} />
            </a>
            <a className={styles.btnSecondary} href="https://discord.gg/TcVX8ks7bw">
              <MessageCircle size={16} />
              {zh ? '加入 Discord 社区' : 'Join Discord'}
              <ArrowUpRight size={15} />
            </a>
            <a className={styles.btnSecondary} href="https://github.com/Valen-Team/Roller/discussions">
              {zh ? 'GitHub Discussions' : 'GitHub Discussions'}
              <ArrowUpRight size={15} />
            </a>
          </div>
        </section>

        <h2 className={styles.sectionTitle}>{zh ? '微信交流群' : 'WeChat Groups'}</h2>
        <div className={styles.grid}>
          {WECHAT_GROUPS.map((group) => (
            <article className={styles.card} key={group.id}>
              <div className={styles.cardHeader}>
                <h3>{t(group.name)}</h3>
                <span className={group.qr ? styles.badgeActive : styles.badgePending}>
                  {group.qr
                    ? zh
                      ? `有效期至 ${group.expires}`
                      : `Valid through ${group.expires}`
                    : zh
                      ? '待刷新二维码'
                      : 'Refreshing QR'}
                </span>
              </div>
              <p className={styles.cardDesc}>{t(group.desc)}</p>
              <div className={styles.qrBox}>
                {group.qr ? (
                  <>
                    <img src={group.qr} alt={t(group.name)} />
                    <p className={styles.qrMeta}>
                      {zh ? (
                        <>
                          微信扫码入群（{group.expires} 前有效）。如已过期，欢迎在{' '}
                          <a href={group.issueUrl}>Issues</a> 提醒我们更新。
                        </>
                      ) : (
                        <>
                          Scan with WeChat (valid through {group.expires}). If expired, let us know in{' '}
                          <a href={group.issueUrl}>Issues</a>.
                        </>
                      )}
                    </p>
                  </>
                ) : (
                  <>
                    <p className={styles.qrPlaceholder}>
                      {zh
                        ? '最新 7 天群二维码即将更新。你也可以先加入 Discord 或在 GitHub Issues 留言提醒我们刷新。'
                        : 'The latest 7-day WeChat QR code is being refreshed. Join Discord in the meantime or ping us on GitHub Issues.'}
                    </p>
                    <a className={styles.btnSecondary} href={group.issueUrl}>
                      {zh ? '在 Issues 提醒更新' : 'Request fresh QR in Issues'}
                      <ArrowUpRight size={14} />
                    </a>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>

        <h2 className={styles.sectionTitle}>{zh ? '项目与文档入口' : 'Projects & Docs'}</h2>
        <div className={styles.repoGrid}>
          {REPOS.map((item) => (
            <div className={styles.repoCard} key={item.name}>
              <h3>{item.name}</h3>
              <p>{t(item.desc as [string, string])}</p>
              <div className={styles.repoLinks}>
                <a href={item.repo}>GitHub</a>
                <a href={item.issues}>{zh ? '反馈 / 讨论' : 'Issues'}</a>
                <Link to={item.docs[zh ? 1 : 0]}>{zh ? '文档' : 'Docs'}</Link>
              </div>
            </div>
          ))}
        </div>
        <CommunityProjects/>
      </main>
    </Layout>
  );
}
