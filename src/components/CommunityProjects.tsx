import React, {useEffect, useState} from 'react';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import {ArrowLeft, ArrowRight, ArrowUpRight, Star} from 'lucide-react';
import {useChinese} from './Content';
import './community-projects.css';

type ProductTag = 'all' | 'valen' | 'roller' | 'valen-skydive';

type CommunityProject = {
  name: string;
  repo: string;
  stars: number;
  url: string;
  product: Exclude<ProductTag, 'all'>;
  author: [string, string];
  kind: [string, string];
  description: [string, string];
  license: [string, string];
};

const productLabels: Record<ProductTag, [string, string]> = {
  all: ['All', '全部'],
  valen: ['Valen-Decision', 'Valen-Decision'],
  roller: ['Roller', 'Roller'],
  'valen-skydive': ['Valen Skydive', 'Valen Skydive'],
};

const projects: CommunityProject[] = [
  {
    name: 'vLLM Jev',
    repo: 'mode-io/vllm-jev',
    stars: 996,
    url: 'https://github.com/mode-io/vllm-jev',
    product: 'valen',
    author: ['mode.io', 'mode.io'],
    kind: ['MODEL SERVING', '模型部署'],
    description: [
      'Native vLLM serving for Valen-Decision-1.5 (text and image choice, predicate, score and bbox with block-attention validation) and Valen-Preview.',
      '原生 vLLM 推理适配，支持 Valen-Decision-1.5 的文本与图像判断、定位框及分块注意力校验，并兼容 Valen-Preview。',
    ],
    license: ['Apache-2.0', 'Apache-2.0'],
  },
  {
    name: 'WildClawBench',
    repo: 'InternLM/WildClawBench',
    stars: 539,
    url: 'https://github.com/InternLM/WildClawBench',
    product: 'roller',
    author: ['InternLM · Shanghai AI Lab', 'InternLM · 上海人工智能实验室'],
    kind: ['AGENT BENCHMARK', 'Agent 基准'],
    description: [
      '60-task end-to-end agent benchmark in a live OpenClaw environment, integrating Roller for multi-harness trajectory collection.',
      '60 题真实 OpenClaw 端到端 Agent 评测基准，集成 Roller 采集多 Harness 运行轨迹。',
    ],
    license: ['MIT', 'MIT'],
  },
  {
    name: 'ilogs',
    repo: 'voyage-ai/ilogs',
    stars: 42,
    url: 'https://github.com/voyage-ai/ilogs/blob/main/research/compress_v1/data/agent_logs/catalog.py',
    product: 'roller',
    author: ['Voyage AI', 'Voyage AI'],
    kind: ['TRAINING CORPUS', '训练语料'],
    description: [
      'Includes Roller-WildClawBench-Trajectories in its agent-log compression fine-tuning corpus alongside real coding-agent traces.',
      '将 Roller-WildClawBench-Trajectories 纳入 Agent 日志压缩微调语料库，与真实编程 Agent 轨迹联合训练。',
    ],
    license: ['Apache-2.0', 'Apache-2.0'],
  },
  {
    name: 'sophon-tools',
    repo: 'sophgo/sophon-tools',
    stars: 28,
    url: 'https://github.com/sophgo/sophon-tools/blob/main/source/pcv84x6_llm_server/docs/valen-decision.md',
    product: 'valen',
    author: ['Sophgo Technologies', '算能科技（Sophgo）'],
    kind: ['EDGE HARDWARE', '端侧芯片移植'],
    description: [
      'Ports Valen-Decision-1.5-0.8B onto Sophon CV84X6 edge hardware with block-attention mask conversion and a /v1/decisions server.',
      '将 Valen-Decision-1.5-0.8B 移植至算能 CV84X6 端侧芯片，实现分块双向掩码转换与 /v1/decisions 推理服务。',
    ],
    license: ['See repository license', '见仓库许可证'],
  },
  {
    name: 'Awesome Decision Models',
    repo: 'AnotiaWang/awesome-decision-models',
    stars: 790,
    url: 'https://github.com/AnotiaWang/awesome-decision-models',
    product: 'valen',
    author: ['Andy Wang · Tencent', 'Andy Wang · 腾讯'],
    kind: ['ECOSYSTEM INDEX', '生态索引'],
    description: [
      'Curated directory of System-One and typed decision models, runtimes, SDKs and benchmarks featuring Valen-Decision-1.5.',
      'System-One 与类型化决策模型生态精选索引，收录 Valen-Decision-1.5 模型、运行时、SDK 与基准。',
    ],
    license: ['CC0-1.0', 'CC0-1.0'],
  },
  {
    name: 'Awesome Skydive',
    repo: 'Ruiqi-Yan/Awesome-Skydive',
    stars: 3,
    url: 'https://github.com/Ruiqi-Yan/Awesome-Skydive',
    product: 'valen-skydive',
    author: ['Ruiqi Yan · Shanghai Jiao Tong University', 'Ruiqi Yan · 上海交通大学'],
    kind: ['CURATED LIST', '资源索引'],
    description: [
      'Curated catalog of Skydive open-source alternatives, MCP tools, research and showcases featuring Valen Skydive.',
      'Skydive 开源替代、MCP 工具、研究分析与实战案例精选索引，收录 Valen Skydive。',
    ],
    license: ['License not specified', '未注明许可证'],
  },
  {
    name: 'LLM2Jev',
    repo: 'Yinsongxu/LLM2Jev',
    stars: 501,
    url: 'https://github.com/Yinsongxu/LLM2Jev#valen-eval-game',
    product: 'valen',
    author: ['Yinsong Xu', 'Yinsong Xu'],
    kind: ['DATASET EVALUATION', '数据集评测'],
    description: [
      'Turns local language models into structured decision models and evaluates its inference pipeline on Valen-Eval-Game.',
      '将本地语言模型改造为结构化决策模型，并使用 Valen-Eval-Game 评测单步推箱子决策管线。',
    ],
    license: ['Apache-2.0', 'Apache-2.0'],
  },
  {
    name: 'tasksource',
    repo: 'sileod/tasksource',
    stars: 240,
    url: 'https://github.com/sileod/tasksource/blob/main/docs/jev/audits/game-expansion-audit.md',
    product: 'valen',
    author: ['Damien Sileo · Inria', 'Damien Sileo · Inria'],
    kind: ['DATASET ADAPTATION', '数据集整理'],
    description: [
      'Repackages Valen game examples as typed decisions, documenting splits and label handling.',
      '将 Valen 游戏样本整理为类型化决策数据，并记录数据划分和标签处理。',
    ],
    license: ['BSD-3-Clause', 'BSD-3-Clause'],
  },
  {
    name: 'System1-Omni',
    repo: 'InferMatrixLab/system1-omni',
    stars: 68,
    url: 'https://github.com/InferMatrixLab/system1-omni/blob/main/recipe/valen/reference.md',
    product: 'valen',
    author: ['InferMatrixLab', 'InferMatrixLab'],
    kind: ['RUST INFERENCE', 'Rust 推理引擎'],
    description: [
      'Rust inference engine for System-One decision models with a documented Valen reference worker for text and image inputs.',
      '基于 Rust 的 System-One 决策模型推理引擎，提供支持文本与图片的 Valen 参考实现。',
    ],
    license: ['License not specified', '未注明许可证'],
  },
  {
    name: 'JevLight',
    repo: 'usail-hkust/JevLight',
    stars: 12,
    url: 'https://github.com/usail-hkust/JevLight/tree/main/config/valen-2b',
    product: 'valen',
    author: ['USAIL · HKUST', 'USAIL · 香港科技大学'],
    kind: ['SIMULATION', '交通仿真'],
    description: [
      'Traffic-signal control on CityFlow with valen-2b configurations for structured phase and green-time decisions.',
      'CityFlow 交通信号控制仿真项目，提供基于 valen-2b 的相位与绿灯时长决策配置。',
    ],
    license: ['License not specified', '未注明许可证'],
  },
  {
    name: 'Hamono',
    repo: 'DonnieFi/hamono',
    stars: 1,
    url: 'https://github.com/DonnieFi/hamono/blob/main/docs/datasets.md',
    product: 'roller',
    author: ['Donnie Fiander · Dalhousie University', 'Donnie Fiander · 戴尔豪斯大学'],
    kind: ['POST-TRAINING', '后训练实践'],
    description: [
      'Uses Roller-WildClawBench-Trajectories as a core SFT and DPO seed dataset to train local 8–9B OpenClaw tool-call models.',
      '将 Roller-WildClawBench-Trajectories 作为核心 SFT / DPO 种子数据，训练本地 8–9B OpenClaw 工具调用模型。',
    ],
    license: ['MIT', 'MIT'],
  },
  {
    name: 'Native Dive (Skydive Mac)',
    repo: 'MikeChongCan/native-dive-mac-app',
    stars: 0,
    url: 'https://github.com/MikeChongCan/native-dive-mac-app',
    product: 'valen-skydive',
    author: ['Mike Chong', 'Mike Chong'],
    kind: ['SWIFT REWRITE', 'Swift 重写'],
    description: [
      'Native Swift macOS desktop agent adapting Valen Skydive’s local command grammar, action formats and test cases.',
      '原生 Swift 编写的 macOS 桌面 Agent，基于 Valen Skydive 的本地指令语法、动作格式与测试用例改编。',
    ],
    license: ['Apache-2.0', 'Apache-2.0'],
  },
];

const filters: ProductTag[] = ['all', 'valen', 'roller', 'valen-skydive'];

export default function CommunityProjects() {
  const zh = useChinese();
  // Lets the build's anchor check see the sidebar link to /#community-projects.
  useBrokenLinks().collectAnchor('community-projects');
  const lang = zh ? 1 : 0;
  const [liveStars, setLiveStars] = useState<Record<string, number>>({});
  const [activeProduct, setActiveProduct] = useState<ProductTag>('all');
  const [page, setPage] = useState(0);

  const visibleProjects = activeProduct === 'all'
    ? projects
    : projects.filter(project => project.product === activeProduct);
  const pageSize = 6;
  const pageCount = Math.max(1, Math.ceil(visibleProjects.length / pageSize));
  const safePage = Math.min(page, pageCount - 1);

  useEffect(() => {
    const controller = new AbortController();
    projects.forEach(async project => {
      try {
        const response = await fetch(`https://api.github.com/repos/${project.repo}`, {signal: controller.signal});
        if (!response.ok) return;
        const data: {stargazers_count?: unknown} = await response.json();
        if (typeof data.stargazers_count === 'number' && Number.isFinite(data.stargazers_count)) {
          setLiveStars(previous => ({...previous, [project.repo]: data.stargazers_count as number}));
        }
      } catch {
        // Keep the dated snapshot if GitHub is unreachable or rate-limited.
      }
    });
    return () => controller.abort();
  }, []);

  return <section id="community-projects" className="community-projects" aria-labelledby="community-projects-title">
    <div className="community-projects-header">
      <div className="community-projects-intro">
        <span className="community-projects-kicker">{zh ? '社区与生态' : 'COMMUNITY & ECOSYSTEM'}</span>
        <h2 id="community-projects-title">{zh ? '基于 Valen 生态的社区探索' : 'Built across the Valen ecosystem'}</h2>
        <p>{zh ? '来自企业和高校实验室的推理适配、端侧移植、评测基准、训练语料与桌面实现，涵盖 Valen-Decision、Roller 与 Valen Skydive。' : 'Serving engines, edge ports, benchmarks, training corpora and desktop rewrites across Valen-Decision, Roller and Valen Skydive.'}</p>
      </div>
      <div className="community-projects-filters" role="group" aria-label={zh ? '按项目筛选' : 'Filter by project'}>
        {filters.map(tag => {
          const count = tag === 'all' ? projects.length : projects.filter(p => p.product === tag).length;
          return <button
            key={tag}
            type="button"
            className={activeProduct === tag ? 'is-active' : ''}
            aria-pressed={activeProduct === tag}
            onClick={() => { setActiveProduct(tag); setPage(0); }}
          >
            {productLabels[tag][lang]}<span>{count}</span>
          </button>;
        })}
      </div>
    </div>
    <div className="community-projects-grid">
      {visibleProjects.slice(safePage * pageSize, (safePage + 1) * pageSize).map(project => <article className="community-project" key={project.repo}>
        <div className="community-project-top">
          <div className="community-project-tags">
            <span className={`community-project-product is-${project.product}`}>{productLabels[project.product][lang]}</span>
            <span className="community-project-kind">{project.kind[lang]}</span>
          </div>
          <a
            className="community-project-stars"
            href={`https://github.com/${project.repo}`}
            aria-label={`${project.name}: ${liveStars[project.repo] ?? project.stars} GitHub stars${liveStars[project.repo] === undefined ? (zh ? '，2026 年 12 月 17 日快照' : ', snapshot from December 17, 2026') : ''}`}
            title={liveStars[project.repo] === undefined ? (zh ? '2026 年 12 月 17 日快照' : 'Snapshot from December 17, 2026') : (zh ? 'GitHub 当前星标数' : 'Current GitHub stars')}
          >
            <svg className="community-project-github" aria-hidden="true" viewBox="0 0 16 16" width="15" height="15"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 4.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>
            <Star size={14} aria-hidden="true"/>
            <span>{(liveStars[project.repo] ?? project.stars).toLocaleString('en-US')}</span>
          </a>
        </div>
        <h3><a href={project.url}>{project.name}<ArrowUpRight size={16} aria-hidden="true"/></a></h3>
        <div className="community-project-author">{project.author[lang]}</div>
        <p>{project.description[lang]}</p>
        <small>{project.license[lang]}</small>
      </article>)}
    </div>
    {pageCount > 1 && <nav className="community-projects-pagination" aria-label={zh ? '社区项目分页' : 'Community projects pages'}>
      <button type="button" onClick={() => setPage(safePage - 1)} disabled={safePage === 0} aria-label={zh ? '上一页' : 'Previous page'}><ArrowLeft size={17} aria-hidden="true" /></button>
      <span aria-live="polite">{zh ? `第 ${safePage + 1} / ${pageCount} 页` : `${safePage + 1} / ${pageCount}`}</span>
      <button type="button" onClick={() => setPage(safePage + 1)} disabled={safePage === pageCount - 1} aria-label={zh ? '下一页' : 'Next page'}><ArrowRight size={17} aria-hidden="true" /></button>
    </nav>}
    <p className="community-projects-note">{zh ? '以上项目由各自作者与机构维护，星标数优先实时拉取（离线时显示 2026 年 12 月 17 日快照）。' : 'These projects are maintained by their respective authors and organizations. Star counts load live when GitHub is reachable (December 17, 2026 snapshot otherwise).'}</p>
  </section>;
}
