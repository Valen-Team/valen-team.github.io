import React from 'react';
import Link from '@docusaurus/Link';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {useChinese} from '../Content';
import {ModernMark, ValenSkydiveMark, RollerMark, useLatestRelease} from './shared';
import './product-stack.css';

type ActionLink = {label: [string, string]; to: string; external?: boolean; primary?: boolean};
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
    id: 'valen-skydive',
    stage: ['ACT', '桌面 Agent'],
    releaseProduct: 'Valen Skydive',
    fallbackVersion: 'latest',
    name: 'Valen Skydive',
    summary: [
      'Speak or type to control desktop apps on macOS, Windows and Linux. Ask for a visual hint, approve each step or take over with Esc.',
      '用语音或文字操作 macOS、Windows 和 Linux 桌面。让助手标出位置，逐步确认操作，或按 Esc 随时接管。',
    ],
    links: [
      {label: ['Quick start', '快速上手'], to: '/valen-skydive/start/quickstart/', primary: true},
      {label: ['Download', '下载'], to: '/valen-skydive/start/packaging/'},
      {label: ['GitHub', 'GitHub'], to: 'https://github.com/Valen-Team/valen-skydive', external: true},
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
  if (id === 'valen-skydive') return <ValenSkydiveMark/>;
  if (id === 'roller') return <RollerMark/>;
  return <ModernMark/>;
}

export default function ProductStack() {
  const zh = useChinese();
  const lang = zh ? 1 : 0;
  const valenSkydiveRelease = useLatestRelease('Valen Skydive');
  const rollerRelease = useLatestRelease('Roller');
  const latestVersions: Record<string, string | undefined> = {
    'Valen Skydive': valenSkydiveRelease ? `v${valenSkydiveRelease.version}` : undefined,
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
              return <Link key={link.to} className={cls} to={link.to}>{link.label[lang]}<ArrowRight size={14} aria-hidden="true"/></Link>;
            })}
          </div>
        </article>;
      })}
    </div>
    <p className="product-stack-loop">
      {zh
        ? '编程助手可以通过 Valen Skydive 的独立 MCP 服务调用 Valen-Decision 定位界面元素；Roller 持续采集并评测运行轨迹，反哺下一代模型进化。'
        : 'Coding agents can use Valen Skydive’s standalone MCP server to locate controls with Valen-Decision. Roller collects and grades agent trajectories to train the next generation.'}
    </p>
  </section>;
}
