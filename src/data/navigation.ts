// Single source of truth for both Docusaurus sidebar configs (prev/next links) and ModernSidebar UI.
// Pure data only (no React / icon component imports) so Docusaurus Node config loaders can import it directly.
import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';
type SidebarItemConfig = Extract<SidebarsConfig[string], unknown[]>[number];

export type NavIconKey =
  | 'book-open'
  | 'bot'
  | 'brain'
  | 'clapperboard'
  | 'database'
  | 'file-text'
  | 'list-checks'
  | 'rocket'
  | 'route'
  | 'scan-search'
  | 'server'
  | 'sliders'
  | 'trophy'
  | 'upload'
  | 'wrench';

export type NavItem = {
  /** Path relative to section root ('' for section index), or absolute '/...' external/cross-section link */
  path: string;
  /** Docusaurus doc id when different from `path` (e.g. 'valen/overview' for path 'valen') */
  docId?: string;
  label: [string, string];
  badge?: string;
  trailingBadge?: string;
  collapsed?: boolean;
  children?: NavItem[];
};

export type NavGroup = {
  icon: NavIconKey;
  title: [string, string];
  collapsed?: boolean;
  /** Render category items at top level in Docusaurus sidebar (for flat trailing links like Resources) */
  flattenInSidebar?: boolean;
  items: NavItem[];
};

export const docGroups: NavGroup[] = [
  {
    icon: 'rocket',
    title: ['Getting started', '开始使用'],
    collapsed: false,
    items: [
      {path: 'valen', docId: 'valen/overview', label: ['What is Valen?', 'Valen 是什么']},
      {path: 'valen/getting-started', label: ['First call', '第一次调用']},
      {path: 'valen/choosing', label: ['Choose a version', '版本选择']},
      {path: 'valen/agent-skill', label: ['Build with an agent', '用 agent 构建']},
    ],
  },
  {
    icon: 'server',
    title: ['Run and deploy', '运行与部署'],
    items: [
      {path: 'valen/quickstart', label: ['Transformers inference', 'Transformers 推理']},
      {path: 'valen/onnx', label: ['ONNX & SDKs', 'ONNX 与 SDK']},
      {path: 'valen/gguf', label: ['GGUF local service', 'GGUF 本地服务']},
      {
        path: 'valen/sglang',
        label: ['SGLang deployment', 'SGLang 部署'],
        children: [
          {path: 'valen/sglang-plugin', label: ['Plugin', '插件部署']},
          {path: 'valen/sglang-image', label: ['Image', '镜像部署']},
        ],
      },
      {
        path: 'valen/vllm',
        label: ['vLLM deployment', 'vLLM 部署'],
        children: [
          {path: 'valen/vllm-plugin', label: ['Plugin', '插件部署']},
          {path: 'valen/vllm-image', label: ['Image', '镜像部署']},
        ],
      },
    ],
  },
  {
    icon: 'sliders',
    title: ['Fine-tune and evaluate', '微调与评测'],
    items: [
      {
        path: 'valen/training',
        label: ['Fine-tuning', '模型微调'],
        children: [
          {path: 'valen/checkpoints', label: ['Save, resume and export', '保存、恢复与导出']},
          {path: 'valen/checkpoint-inference', label: ['Checkpoint inference', '检查点推理']},
        ],
      },
      {path: 'valen/calibration', label: ['Calibrate and automate', '校准与自动处理']},
      {path: 'valen/evaluation', label: ['Evaluate a checkpoint', '评测检查点']},
      {
        path: 'jevalkit',
        docId: 'jevalkit/overview',
        label: ['JevalKit toolkit', 'JevalKit 工具'],
        children: [
          {path: 'jevalkit/quickstart', label: ['Quickstart', '快速开始']},
          {path: 'jevalkit/models', label: ['Model interfaces', '模型接入']},
          {path: 'jevalkit/benchmarks', label: ['Benchmarks and scoring', '基准与评分']},
        ],
      },
    ],
  },
  {
    icon: 'brain',
    title: ['Concepts', '概念'],
    items: [
      {path: 'valen/architecture', label: ['Released architecture', '发布模型架构']},
      {path: 'valen/qwen-shared-state', label: ['Multi-question inference', '多问题共享计算']},
      {path: 'valen/question-design', label: ['Writing questions', '问题写法']},
      {path: 'valen/bbox', label: ['Bbox questions', 'Bbox 问题']},
      {path: 'valen/probabilities', label: ['Using probabilities', '如何使用概率']},
      {path: 'valen/reliability', label: ['Released-model evidence', '发布模型实测']},
      {path: 'valen/decision-index', label: ['Jev Decision Index', 'Jev Decision Index']},
      {path: 'valen/known-limitations', label: ['Known limitations', '已知局限']},
    ],
  },
  {
    icon: 'file-text',
    title: ['Reference', '参考'],
    items: [
      {
        path: 'valen/api',
        label: ['API calls', 'API 调用'],
        trailingBadge: 'Free',
        collapsed: false,
        children: [
          {path: 'valen/api/systemone', label: ['System One', 'System One'], badge: 'POST'},
          {path: 'valen/api/decisions', label: ['Decisions', 'Decisions'], badge: 'POST'},
          {path: 'valen/api/list-models', label: ['List Models', 'List Models'], badge: 'GET'},
          {path: 'valen/api/data-handling', label: ['Data handling and retention', '数据处理与保留']},
        ],
      },
      {path: 'valen/data-format', label: ['Training data format', '训练数据格式']},
      {path: 'valen/configuration', label: ['Training configuration', '训练配置']},
    ],
  },
  {
    icon: 'book-open',
    title: ['Resources', '资源'],
    flattenInSidebar: true,
    items: [
      {path: 'resources', label: ['Links and resources', '链接与资源']},
      {path: '/#community-projects', label: ['Community projects', '社区项目']},
      {path: 'contributing', label: ['Contributing', '参与贡献']},
    ],
  },
];

export const cookbookGroups: NavGroup[] = [
  {
    icon: 'rocket',
    title: ['Get started', '开始使用'],
    collapsed: false,
    items: [
      {path: '', docId: 'index', label: ['Cookbook overview', '教程概览']},
      {path: 'api-quickstart', label: ['API basics', 'API 入门']},
      {path: 'local-inference', label: ['Local inference', '本地推理']},
    ],
  },
  {
    icon: 'route',
    title: ['Route & triage', '路由与分流'],
    items: [
      {path: 'function-calling', label: ['Commands to function calls', '把一句话变成函数调用']},
      {path: 'ticket-routing', label: ['Route support tickets', '工单分流']},
      {path: 'calibrated-routing', label: ['Calibrate ticket routing', '校准工单分流']},
      {path: 'unknown-categories', label: ['Unknown categories', '未知类别处理']},
      {path: 'skill-support-router', label: ['Build with the agent skill', '用 agent skill 构建']},
    ],
  },
  {
    icon: 'scan-search',
    title: ['Extract, search & verify', '抽取、检索与核查'],
    items: [
      {path: 'value-extraction', label: ['Pick the right date', '挑出正确的日期']},
      {path: 'rerank', label: ['Rerank retrieved passages', '重排检索结果']},
      {path: 'citation-check', label: ['Check claims against citations', '核查论断与引用']},
      {path: 'llm-guardrails', label: ['Guardrails for LLM replies', '给 LLM 回复加护栏']},
    ],
  },
  {
    icon: 'clapperboard',
    title: ['Images & video', '看图看视频'],
    items: [
      {path: 'product-screening', label: ['Screen product images', '商品图片筛选']},
      {path: 'document-check', label: ['Check scanned forms', '核对扫描表单']},
      {path: 'composite-scoring', label: ['Score photos per storefront', '按店铺需求给图片打分']},
      {path: 'video-tagging', label: ['Tag short videos', '短视频标注']},
      {path: 'event-monitoring', label: ['Find events in a clip', '找出视频里的事件']},
    ],
  },
  {
    icon: 'wrench',
    title: ['Adapt & ship', '适配与上线'],
    items: [{path: 'domain-finetuning', label: ['Domain LoRA fine-tuning', '领域 LoRA 微调']}],
  },
  {
    icon: 'book-open',
    title: ['Reference', '参考'],
    items: [
      {path: '/docs/valen/reliability/', label: ['Probability reliability', '概率可靠性']},
      {path: 'validation', label: ['Validation & performance', '验证、性能与版本']},
      {path: 'migration', label: ['Migration map', '旧内容迁移表']},
    ],
  },
];

export const rollerGroups: NavGroup[] = [
  {
    icon: 'rocket',
    title: ['Getting started', '开始使用'],
    collapsed: false,
    items: [
      {path: '', docId: 'index', label: ['Overview', '概览']},
      {path: 'start/introduction', label: ['Introduction', '简介']},
      {path: 'start/getting-started', label: ['Install and first run', '安装与首次运行']},
      {path: 'start/cli-reference', label: ['CLI reference', 'CLI 参数参考']},
    ],
  },
  {
    icon: 'upload',
    title: ['Cookbook', '实战教程'],
    items: [
      {path: 'cookbook', docId: 'cookbook/index', label: ['Cookbook overview', '教程概览']},
      {path: 'cookbook/wildclawbench-open-models', label: ['WildClawBench with two self-hosted models', '用两个自部署模型采集 WildClawBench']},
    ],
  },
  {
    icon: 'bot',
    title: ['Harness setup', 'Harness 配置'],
    items: [
      {path: 'harnesses/openclaw-configuration', label: ['OpenClaw', 'OpenClaw']},
      {path: 'harnesses/codex-configuration', label: ['Codex', 'Codex']},
      {path: 'harnesses/claude-code-configuration', label: ['Claude Code', 'Claude Code']},
      {path: 'harnesses/hermes-configuration', label: ['Hermes', 'Hermes']},
      {path: 'harnesses/opencode-configuration', label: ['OpenCode', 'OpenCode']},
      {path: 'harnesses/deepseek-configuration', label: ['DeepSeek Harness', 'DeepSeek Harness']},
      {path: 'harnesses/pi-configuration', label: ['Pi Agent', 'Pi Agent']},
      {path: 'harnesses/stirrup-configuration', label: ['Stirrup', 'Stirrup']},
      {path: 'harnesses/tool-availability', label: ['Tool availability', '工具开放情况']},
      {path: 'start/docker-builds', label: ['Docker builds and mirrors', 'Docker 构建与镜像源']},
    ],
  },
  {
    icon: 'list-checks',
    title: ['Tasks and runs', 'Task 与运行'],
    items: [
      {path: 'tasks/task-format', label: ['Task format', 'Task 格式']},
      {path: 'tasks/task-bundle-and-storage', label: ['Files and result storage', '文件与结果存储']},
      {path: 'tasks/user-simulator', label: ['User Simulator', 'User Simulator']},
    ],
  },
  {
    icon: 'database',
    title: ['Traces and training data', '轨迹与训练数据'],
    items: [
      {path: 'traces/trajectory-outputs', label: ['Trajectory outputs', '轨迹产出文件']},
      {path: 'traces/sft-format', label: ['SFT format', 'SFT 数据格式']},
      {path: 'traces/viewer', label: ['Viewer', 'Viewer']},
      {path: 'traces/import', label: ['Session import', '会话导入']},
      {path: 'traces/token-ids', label: ['Token ids and logprobs', 'Token id 与 logprob']},
      {path: 'traces/subagent-capture-protocol', label: ['Subagent capture protocol', 'Subagent 采集协议']},
      {path: 'traces/thinking-verification-matrix', label: ['Thinking check matrix', 'Thinking 检查矩阵']},
    ],
  },
  {
    icon: 'trophy',
    title: ['Benchmarks', 'Benchmark'],
    items: [
      {path: 'benches/bench-format', label: ['Integration and scoring', '接入与评分']},
      {path: 'benches/benchmark-standard', label: ['Run configuration', '运行配置']},
      {path: 'benches/wildclawbench', label: ['WildClawBench', 'WildClawBench']},
      {path: 'benches/skillsbench', label: ['SkillsBench', 'SkillsBench']},
      {path: 'benches/pinchbench', label: ['PinchBench', 'PinchBench']},
      {
        path: 'benches/qwenclawbench',
        label: ['QwenClawBench', 'QwenClawBench'],
        children: [{path: 'benches/qwenclawbench-evaluation-2026-09-17', label: ['Audited evaluation, 2026-09', '审计评测（2026-09）']}],
      },
      {path: 'benches/clawbench', label: ['ClawBench', 'ClawBench']},
      {path: 'benches/clawprobench', label: ['ClawProBench', 'ClawProBench']},
      {path: 'benches/claw-eval', label: ['Claw-Eval', 'Claw-Eval']},
      {path: 'benches/swebench-pro', label: ['SWE-Bench Pro', 'SWE-Bench Pro']},
      {path: 'benches/vials', label: ['VIALS', 'VIALS']},
      {path: 'benches/zerobench', label: ['ZeroBench', 'ZeroBench']},
    ],
  },
];

export const openSkydiveGroups: NavGroup[] = [
  {
    icon: 'rocket',
    title: ['Getting started', '开始使用'],
    collapsed: false,
    items: [
      {path: '', docId: 'index', label: ['Overview', '概览']},
      {path: 'start/quickstart', label: ['Quick start & voice demos', '快速上手与语音实录']},
      {path: 'start/models-and-privacy', label: ['Models, Single/Dual & privacy', '模型、单双脑与隐私']},
      {path: 'start/mcp', label: ['MCP for coding agents', '接入 Coding Agent（MCP）']},
      {path: 'start/packaging', label: ['Packages & permissions', '安装包与系统权限']},
    ],
  },
  {
    icon: 'trophy',
    title: ['Benchmarks & verification', '性能与核验'],
    items: [
      {path: 'reference/performance', label: ['Performance & duplex checks', '性能与全双工基准']},
      {path: 'reference/benchmark', label: ['Action latency', '动作耗时对比']},
      {path: 'reference/testing', label: ['Testing & demos', '测试与实录复现']},
      {path: 'reference/observations', label: ['Evidence & design', '分析证据与实现边界']},
    ],
  },
];

function itemToSidebar(item: NavItem): SidebarItemConfig {
  if (item.path.startsWith('/')) {
    return {type: 'link', label: item.label[0], href: item.path};
  }
  const id = item.docId ?? item.path;
  if (item.children?.length) {
    return {
      type: 'category',
      label: item.label[0],
      ...(item.collapsed !== undefined ? {collapsed: item.collapsed} : {}),
      link: {type: 'doc', id},
      items: item.children.map(itemToSidebar),
    };
  }
  return id;
}

export function toSidebarItems(groups: NavGroup[]): SidebarItemConfig[] {
  const result: SidebarItemConfig[] = [];
  for (const group of groups) {
    const items = group.items.map(itemToSidebar);
    if (group.flattenInSidebar) {
      result.push(...items);
    } else {
      result.push({
        type: 'category',
        label: group.title[0],
        ...(group.collapsed !== undefined ? {collapsed: group.collapsed} : {}),
        items,
      });
    }
  }
  return result;
}
