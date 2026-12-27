import React from 'react';
import Link from '@docusaurus/Link';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {useChinese} from '../Content';
import {ModernMark, OpenSkydiveMark, RollerMark} from './shared';
import './product-stack.css';

type ActionLink = {label: [string, string]; to: string; external?: boolean; staticPath?: boolean; primary?: boolean};
type Product = {
  id: string;
  stage: [string, string];
  version: string;
  name: string;
  summary: [string, string];
  links: ActionLink[];
};

const products: Product[] = [
  {
    id: 'valen',
    stage: ['DECIDE', '决策底座'],
    version: '1.5 · 0.8B–27B',
    name: 'Valen-Decision',
    summary: [
      'Open multimodal decision models returning calibrated probabilities and bounding boxes in a single forward pass—via free API, ONNX, GGUF, vLLM or SGLang.',
      '开源多模态决策模型，单次前向输出带校准概率的判断与定位框，支持免费 API、ONNX、GGUF、vLLM 与 SGLang 部署。',
    ],
    links: [
      {label: ['Documentation', '文档'], to: '/docs/', primary: true},
      {label: ['Reliability', '概率可靠性'], to: '/docs/valen/reliability/'},
      {label: ['GitHub', 'GitHub'], to: 'https://github.com/Valen-Team/Valen', external: true},
    ],
  },
  {
    id: 'open-skydive',
    stage: ['ACT', '桌面 Agent'],
    version: 'v0.6.6',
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
    version: 'v0.8.1',
    name: 'Roller',
    summary: [
      'Run eight agent harnesses across seven benchmarks in isolated Docker or remote sandboxes, grade runs in place, and export SFT data and redacted datasets.',
      '在隔离 Docker 或远程沙盒运行 8 种 Harness 与 7 大 Benchmark，统一采集轨迹、自动评分，并导出 SFT 训练数据与脱敏数据集。',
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
  return <section className="product-stack" aria-labelledby="product-stack-title">
    <div className="product-stack-intro">
      <span className="product-stack-kicker">{zh ? '开源技术栈' : 'OPEN STACK'}</span>
      <h2 id="product-stack-title">{zh ? '快速决策，实时行动，持续进化。' : 'Decide, act, and evolve.'}</h2>
      <p>{zh ? 'Valen Team 开源的三套核心项目：多模态决策模型、可随时接管的桌面 Agent，以及 Agent 轨迹采集与评测引擎。' : 'Three open-source projects from Valen Team: multimodal decision models, an interruptible desktop agent, and an agent trajectory engine.'}</p>
    </div>
    <div className="product-stack-grid">
      {products.map(product => <article className="product-stack-card" key={product.id}>
        <div className="product-stack-head">
          <span className="product-stack-mark"><ProductMark id={product.id}/></span>
          <div className="product-stack-meta">
            <span className="product-stack-stage">{product.stage[lang]}</span>
            <span className="product-stack-version">{product.version}</span>
          </div>
        </div>
        <h3>{product.name}</h3>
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
      </article>)}
    </div>
    <p className="product-stack-loop">
      {zh
        ? 'Open Skydive 与各类 Coding Agent 调用 Valen-Decision 完成实时定位与风控；Roller 持续采集并评测运行轨迹，反哺下一代模型进化。'
        : 'Open Skydive and coding agents call Valen-Decision for real-time grounding and risk checks; Roller collects and grades agent trajectories to train the next generation.'}
    </p>
  </section>;
}
