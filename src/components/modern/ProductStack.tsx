import React from 'react';
import Link from '@docusaurus/Link';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {useChinese} from '../Content';
import {ModernMark, OpenSkydiveMark, RollerMark, useLatestRelease} from './shared';
import './product-stack.css';

type ActionLink = {label: [string, string]; to: string; external?: boolean; staticPath?: boolean; primary?: boolean};
type Product = {
  id: string;
  stage: [string, string];
  releaseProduct?: string;
  fallbackVersion: string;
  name: string;
  summary: [string, string];
  links: ActionLink[];
};

const products: Product[] = [
  {
    id: 'valen',
    stage: ['DECIDE', '决策底座'],
    fallbackVersion: '1.5 · 0.8B–27B',
    name: 'Valen-Decision',
    summary: [
      'Open multimodal decision models returning calibrated probabilities and bounding boxes in a single forward pass—via free API, ONNX, GGUF, vLLM or SGLang.',
      '开源多模态决策模型，单次前向输出带校准概率的判断与定位框，支持免费 API、ONNX、GGUF、vLLM 与 SGLang 部署。',
    ],
    links: [
      {label: ['Documentation', '文档'], to: '/docs/', primary: true},
      {label: ['Cookbook', '教程'], to: '/cookbook/'},
      {label: ['GitHub', 'GitHub'], to: 'https://github.com/Valen-Team/Valen', external: true},
    ],
  },
  {
    id: 'open-skydive',
    stage: ['ACT', '桌面 Agent'],
    releaseProduct: 'Open Skydive',
    fallbackVersion: 'latest',
    name: 'Open Skydive',
    summary: [
      'Open-source AI desktop assistant for macOS, Windows and Linux with a floating capsule, Skywing companion, per-app privacy masking, local document tools, offline speech, Valen 4B dual-brain checks and private IPC MCP.',
      '跨平台开源 AI 桌面助手，提供悬浮胶囊与 Skywing 桌面伙伴、应用级隐私遮挡、本机文档直编、内置离线语音、Valen 4B 双脑复核与零端口私有 MCP 桥。',
    ],
    links: [
      {label: ['Online demo', '在线体验'], to: '/open-skydive/demo/', staticPath: true, primary: true},
      {label: ['Documentation', '文档'], to: '/open-skydive/'},
      {label: ['GitHub', 'GitHub'], to: 'https://github.com/Valen-Team/open-skydive', external: true},
    ],
  },
  {
    id: 'roller',
    stage: ['EVOLVE', '轨迹与评测'],
    releaseProduct: 'Roller',
    fallbackVersion: 'latest',
    name: 'Roller',
    summary: [
      'Run eight agent harnesses across ten benchmarks in isolated Docker or remote sandboxes, grade runs in place, and export SFT data and redacted datasets.',
      '在隔离 Docker 或远程沙盒运行 8 种 Harness 与 10 大 Benchmark，统一采集轨迹、自动评分，并导出 SFT 训练数据与脱敏数据集。',
    ],
    links: [
      {label: ['Documentation', '文档'], to: '/roller/', primary: true},
      {label: ['Cookbook', '教程'], to: '/roller/cookbook/'},
      {label: ['GitHub', 'GitHub'], to: 'https://github.com/Valen-Team/Roller', external: true},
    ],
  },
];

function ProductMark({id}: {id: string}) {
  if (id === 'open-skydive') return <OpenSkydiveMark/>;
  if (id === 'roller') return <RollerMark/>;
  return <ModernMark/>;
}

export default function ProductStack() {
  const zh = useChinese();
  const lang = zh ? 1 : 0;
  const openSkydiveRelease = useLatestRelease('Open Skydive');
  const rollerRelease = useLatestRelease('Roller');
  const latestVersions: Record<string, string | undefined> = {
    'Open Skydive': openSkydiveRelease ? `v${openSkydiveRelease.version}` : undefined,
    Roller: rollerRelease ? `v${rollerRelease.version}` : undefined,
  };

  return <section className="product-stack" aria-labelledby="product-stack-title">
    <div className="product-stack-intro">
      <span className="product-stack-kicker">{zh ? 'VALEN TEAM · 万澜开源技术栈' : 'VALEN TEAM · OPEN STACK'}</span>
      <h1 id="product-stack-title">{zh ? '快速决策，实时行动，持续进化。' : 'Fast decisions. Real-time action. Continuous evolution.'}</h1>
      <p>{zh ? 'Valen Team 开源三套相互闭环的核心项目：多模态决策模型、可随时接管的桌面 Agent，以及 Agent 轨迹采集与评测引擎。' : 'Valen Team builds three connected open-source projects: multimodal decision models, an interruptible desktop agent, and an agent trajectory engine.'}</p>
    </div>
    <div className="product-stack-grid">
      {products.map(product => {
        const version = (product.releaseProduct && latestVersions[product.releaseProduct]) || product.fallbackVersion;
        return <article className="product-stack-card" key={product.id}>
          <div className="product-stack-head">
            <span className="product-stack-mark"><ProductMark id={product.id}/></span>
            <div className="product-stack-meta">
              <span className="product-stack-stage">{product.stage[lang]}</span>
              <span className="product-stack-version">{version}</span>
            </div>
          </div>
          <h2>{product.name}</h2>
          <p>{product.summary[lang]}</p>
          <div className="product-stack-links">
            {product.links.map(link => {
              const cls = link.primary ? 'product-stack-link is-primary' : 'product-stack-link';
              if (link.external) {
                return <a key={link.to} className={cls} href={link.to}>{link.label[lang]}<ArrowUpRight size={14} aria-hidden="true"/></a>;
              }
              if (link.staticPath) {
                return <a key={link.to} className={cls} href={link.to}>{link.label[lang]}<ArrowRight size={14} aria-hidden="true"/></a>;
              }
              return <Link key={link.to} className={cls} to={link.to}>{link.label[lang]}<ArrowRight size={14} aria-hidden="true"/></Link>;
            })}
          </div>
        </article>;
      })}
    </div>
    <p className="product-stack-loop">
      {zh
        ? 'Open Skydive 与各类 Coding Agent 调用 Valen-Decision 完成实时定位与风控；Roller 持续采集并评测运行轨迹，反哺下一代模型进化。'
        : 'Open Skydive and coding agents call Valen-Decision for real-time grounding and risk checks; Roller collects and grades agent trajectories to train the next generation.'}
    </p>
  </section>;
}
