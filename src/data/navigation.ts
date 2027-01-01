export const products = {
  valen: {name: 'Valen', repo: 'Valen', logo: '/img/valen-mark.png'},
  skydive: {name: 'Skydive', repo: 'valen-skydive', logo: '/img/valen-skydive/icon.svg'},
  roller: {name: 'Roller', repo: 'Roller', logo: '/img/roller/roller-logo.png'},
} as const;
export type Product = keyof typeof products;
export function productFor(path: string): Product {
  const route = path.replace(/^\/(?:zh-Hans\/)?(?:release\/(?:tags\/)?)?/, '');
  if (/^(?:valen-|open-)?skydive(?:\/|-|$)/.test(route)) return 'skydive';
  return /^roller(?:\/|-|$)/.test(route) ? 'roller' : 'valen';
}

type Label = [string, string];
export type NavItem = {path: string; label: Label};
type Group = {title: Label; items: NavItem[]};
const group = (title: Label, ...rows: [string,string,string][]): Group => ({
  title, items: rows.map(([path, en, zh]) => ({path, label: [en, zh]})),
});
const start: Label = ['Get started','开始使用'];
const guides: Label = ['Guides','使用指南'];
const reference: Label = ['Reference','参考'];

export const sections = {
  valen: [
    group(start, ['index','Quickstart','快速上手'], ['models','Choose a model','选择模型']),
    group(guides, ['locate','Locate an object','定位目标'], ['local','Run locally','本地运行'],
      ['probabilities','Use probabilities','使用概率'], ['deploy','Deploy a server','部署服务'],
      ['training','Fine-tune','微调模型'], ['/valen/cookbook/','Cookbook','Cookbook']),
    group(reference, ['api','Decisions API','决策 API'], ['evaluation','Evaluations','模型评测']),
  ],
  cookbook: [
    group(start, ['index','Overview','概览'], ['inference','API and local inference','API 与本地推理']),
    group(['Text','文本'], ['routing','Route tickets','工单分流'], ['actions','Functions and dates','函数与日期'],
      ['evidence','Search and verify','检索与核查']),
    group(['Images and video','图片与视频'], ['images','Review images','图片审核'], ['video','Find events','事件定位']),
    group(['Adaptation','业务适配'], ['adapt','Calibrate and fine-tune','校准与微调']),
  ],
  skydive: [
    group(start, ['index','Overview','概览'], ['start/quickstart','Quickstart','快速上手'], ['start/packaging','Install & update','安装与更新']),
    group(guides, ['start/models-and-privacy','Models & privacy','模型与隐私'], ['start/mcp','MCP for agents','智能体 MCP 接入']),
    group(reference, ['reference/testing','Run and test','从源码运行与测试'], ['reference/benchmark','Action latency','单次操作延迟'],
      ['reference/performance','Performance archive','性能记录'], ['reference/observations','Evidence and design','设计依据']),
  ],
  roller: [
    group(start, ['index','Quickstart','快速上手'], ['collect','Collect a run','采集轨迹']),
    group(guides, ['viewer','Trajectory viewer','轨迹查看器'], ['benchmarks','Benchmarks','基准评测'], ['export','Training data','训练数据']),
    group(reference, ['cli','CLI commands','命令行工具'], ['tasks','Task format','任务格式'], ['harnesses','Harnesses','智能体配置'], ['scoring','Scoring','评分方法']),
  ],
  jevalkit: [group(['JevalKit','JevalKit'], ['jevalkit/overview','Overview','概览'], ['jevalkit/quickstart','Run evaluations','运行评测'],
    ['jevalkit/models','Model integrations','模型接入'], ['jevalkit/benchmarks','Benchmark protocols','基准协议'])],
};

export const sidebar = (id: keyof typeof sections) => ({
  main: sections[id].map(({title, items}) => ({type: 'category' as const, label: title[0], items: items.map(({path, label}) =>
    path.startsWith('/') ? {type: 'link' as const, href: path, label: label[0]} : path)})),
});
