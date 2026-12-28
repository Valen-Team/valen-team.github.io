import React,{createContext,useEffect,useRef,useId} from 'react';
import {useLocation} from '@docusaurus/router';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';
import {useChinese} from '../Content';
import {ArrowUpRight, BookOpen, Bot, Brain, CalendarDays, Clapperboard, Database, FileText, GitBranch, ListChecks, MessageCircle, Newspaper, Package, Rocket, Route, ScanSearch, Server, SlidersHorizontal, Tag, Trophy, Upload, Wrench} from 'lucide-react';
// The landing pages use the floating header; every other page, including 404, uses the documentation header.
export const isLanding = (path: string) => /^\/(?:zh-Hans\/)?(?:minimal\/?)?$/.test(path);
export const isCookbook = (path: string) => /^\/(?:zh-Hans\/)?cookbook(?:\/|$)/.test(path);
export const isRoller = (path: string) => /^\/(?:zh-Hans\/)?roller(?:\/|$)/.test(path);
export const isRollerCookbook = (path: string) => /^\/(?:zh-Hans\/)?roller\/cookbook(?:\/|$)/.test(path);
export const isOpenSkydive = (path: string) => /^\/(?:zh-Hans\/)?open-skydive(?:\/|$)/.test(path);
export const isBlogs = (path: string) => /^\/(?:zh-Hans\/)?blogs(?:\/|$)/.test(path);
export const isNews = (path: string) => /^\/(?:zh-Hans\/)?news(?:\/|$)/.test(path);
export const isRelease = (path: string) => /^\/(?:zh-Hans\/)?release(?:\/|$)/.test(path);
export const isModernDoc = (path: string) => /^\/(?:zh-Hans\/)?(?:docs|cookbook|roller|open-skydive|blogs|news|release)(?:\/|$)/.test(path);
// A doc page's explicit frontmatter description, rendered under its H1 by the Heading wrapper.
export const LedeContext = createContext<string | undefined>(undefined);
export const docSection = (path: string) => isCookbook(path) ? 'cookbook' : isRoller(path) ? 'roller' : isOpenSkydive(path) ? 'open-skydive' : isBlogs(path) ? 'blogs' : isNews(path) ? 'news' : isRelease(path) ? 'release' : 'docs';
// Listed news posts, newest first, from plugins/news.cjs.
export type NewsPost = {title: string; permalink: string; date: string; description: string; readingTime?: number; authors: string[]; tags: {label: string; permalink: string}[]; cover?: string};
export function useNewsPosts() {
  const {pathname} = useLocation();
  const {posts, articles} = usePluginData('news') as {posts: NewsPost[]; articles: NewsPost[]};
  return isBlogs(pathname) ? articles : posts;
}
// Listed releases, newest first; `tag` is the product's tag page.
export type Release = {title: string; permalink: string; date: string; description: string; product: string; version: string; tag: string; github: string; registry?: string};
export const useReleases = () => (usePluginData('news') as {releases: Release[]}).releases;
// The supplied Valen mark, rendered as a monochrome SVG mask; source image is unchanged.
export function ModernMark(){const id=useId().replaceAll(':','');return <svg width="30" height="26" viewBox="140 210 740 580" fill="none" aria-hidden="true"><defs><filter id={`mark-filter-${id}`} colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 -.2126 -.7152 -.0722 1 0"/><feComponentTransfer><feFuncA type="table" tableValues="0 1 1"/></feComponentTransfer></filter><mask id={`mark-mask-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000"><image href="/img/valen-mark.png" width="1000" height="1000" filter={`url(#mark-filter-${id})`}/></mask></defs><path fill="currentColor" mask={`url(#mark-mask-${id})`} d="M0 0h1000v1000H0z"/></svg>;}
export function ModernBrand(){return <Link className="modern-brand" to="/" aria-label="Valen"><ModernMark/><span>valen</span></Link>;}
export function RollerMark(){return <><img className="roller-mark roller-mark--light" src="/img/roller/roller-logo.png" width="30" height="30" alt=""/><img className="roller-mark roller-mark--dark" src="/img/roller/roller-logo-dark.png" width="30" height="30" alt=""/></>;}
export function RollerBrand(){return <Link className="modern-brand" to="/roller/" aria-label="Roller"><RollerMark/><span>roller</span></Link>;}
export function OpenSkydiveMark(){return <img className="skydive-mark" src="/img/open-skydive/icon.svg" width="30" height="30" alt=""/>;}
export function OpenSkydiveBrand(){return <Link className="modern-brand" to="/open-skydive/" aria-label="Open Skydive"><OpenSkydiveMark/><span>open skydive</span></Link>;}
const projects = [
 {key:'docs',to:'/docs/',name:'Valen',about:['Decision models','决策模型']},
 {key:'roller',to:'/roller/',name:'Roller',about:['Agent trajectories','Agent 轨迹采集']},
 {key:'open-skydive',to:'/open-skydive/',name:'Open Skydive',about:['Desktop agent','桌面 Agent']},
];
export function ProjectCards({onNavigate}: {onNavigate?:()=>void}) {
  const zh = useChinese();
  const {pathname} = useLocation();
  const current = isRoller(pathname) ? 'roller' : isOpenSkydive(pathname) ? 'open-skydive' : isModernDoc(pathname) && !isBlogs(pathname) && !isNews(pathname) && !isRelease(pathname) ? 'docs' : undefined;
  return <>{projects.map(project => <Link key={project.key} to={project.to} aria-label={project.name} title={project.name} onClick={onNavigate}
    className={`modern-project-card${current === project.key ? ' selected' : ''}`} aria-current={current === project.key ? 'true' : undefined}>
    {project.key === 'roller' ? <RollerMark/> : project.key === 'open-skydive' ? <OpenSkydiveMark/> : <ModernMark/>}
    <span><strong>{project.name}</strong><small>{project.about[zh ? 1 : 0]}</small></span>
  </Link>)}</>;
}
export function ModernFooter(){const zh=useChinese();const footer=useRef<HTMLElement>(null);useEffect(()=>{const el=footer.current;if(!el||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;el.classList.add('will-reveal');const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){el.classList.add('in-view');observer.disconnect();}},{threshold:.08});observer.observe(el);return()=>observer.disconnect();},[]);return <footer className="modern-footer" ref={footer}><div className="modern-footer-brand"><ModernBrand/><p>© 2026 Valen Team / 万澜</p><p>{zh?'快速决策，持续进化。':'Fast decisions. Continuous evolution.'}</p><div className="modern-social"><a aria-label="GitHub" href="https://github.com/Valen-Team"><GitBranch size={17}/></a><a aria-label="Hugging Face" href="https://huggingface.co/Valen-Team"><ArrowUpRight size={18}/></a><a aria-label="Discord" href="https://discord.gg/TcVX8ks7bw"><MessageCircle size={17}/></a></div></div>{[[zh?'构建':'Build',[[zh?'文档':'Documentation','/docs/'],[zh?'教程':'Cookbook','/cookbook/'],['Valen API','/docs/valen/api/'],[zh?'API 数据处理':'API data handling','/docs/valen/api/data-handling/'],[zh?'Transformers 推理':'Transformers inference','/docs/valen/quickstart/'],[zh?'ONNX 与 SDK':'ONNX & SDKs','/docs/valen/onnx/']]],[zh?'探索':'Explore',[[zh?'技术博客':'Blogs','/blogs/'],[zh?'动态':'News','/news/'],[zh?'发布':'Releases','/release/'],[zh?'在线体验':'Playground','https://huggingface.co/spaces/Valen-Team/Valen-API'],['JevalKit','/docs/jevalkit/'],['Roller','/roller/'],['Open Skydive','/open-skydive/'],[zh?'模型与数据':'Models & datasets','https://huggingface.co/Valen-Team'],[zh?'排行榜':'Leaderboard','https://huggingface.co/spaces/Valen-Team/JevalKit-Leaderboard'],['Discord','https://discord.gg/TcVX8ks7bw'],[zh?'社区与微信群':'Community & WeChat','/community/']]]].map(([title,items])=><div className="modern-footer-column" key={title as string}><h2>{title as string}</h2>{(items as string[][]).map(([label,to])=><Link key={label} to={to}>{label}</Link>)}</div>)}</footer>;}
export const docGroups = [
 {icon:Rocket,title:['Getting started','开始使用'],items:[['valen','What is Valen?','Valen 是什么'],['valen/getting-started','First call','第一次调用'],['valen/choosing','Choose a version','版本选择'],['valen/agent-skill','Build with an agent','用 agent 构建']]},
 {icon:Server,title:['Run and deploy','运行与部署'],items:[['valen/quickstart','Transformers inference','Transformers 推理'],['valen/onnx','ONNX & SDKs','ONNX 与 SDK'],['valen/gguf','GGUF local service','GGUF 本地服务'],['valen/sglang','SGLang deployment','SGLang 部署'],['valen/vllm','vLLM deployment','vLLM 部署']]},
 {icon:SlidersHorizontal,title:['Fine-tune and evaluate','微调与评测'],items:[['valen/training','Fine-tuning','模型微调'],['valen/calibration','Calibrate and automate','校准与自动处理'],['valen/evaluation','Evaluate a checkpoint','评测检查点'],['jevalkit','JevalKit toolkit','JevalKit 工具']]},
 {icon:Brain,title:['Concepts','概念'],items:[['valen/architecture','Released architecture','发布模型架构'],['valen/qwen-shared-state','Multi-question inference','多问题共享计算'],['valen/question-design','Writing questions','问题写法'],['valen/bbox','Bbox questions','Bbox 问题'],['valen/probabilities','Using probabilities','如何使用概率'],['valen/reliability','Released-model evidence','发布模型实测'],['valen/decision-index','Jev Decision Index','Jev Decision Index'],['valen/known-limitations','Known limitations','已知局限']]},
 {icon:FileText,title:['Reference','参考'],items:[['valen/api','API calls','API 调用','','Free'],['valen/data-format','Training data format','训练数据格式'],['valen/configuration','Training configuration','训练配置']]},
 {icon:BookOpen,title:['Resources','资源'],items:[['resources','Links and resources','链接与资源'],['/#community-projects','Community projects','社区项目'],['contributing','Contributing','参与贡献']]},
];
export const cookbookGroups = [
 {icon:Rocket,title:['Get started','开始使用'],items:[['','Cookbook overview','教程概览'],['api-quickstart','API basics','API 入门'],['local-inference','Local inference','本地推理']]},
 {icon:Route,title:['Route & triage','路由与分流'],items:[['function-calling','Commands to function calls','把一句话变成函数调用'],['ticket-routing','Route support tickets','工单分流'],['calibrated-routing','Calibrate ticket routing','校准工单分流'],['unknown-categories','Unknown categories','未知类别处理'],['skill-support-router','Build with the agent skill','用 agent skill 构建']]},
 {icon:ScanSearch,title:['Extract, search & verify','抽取、检索与核查'],items:[['value-extraction','Pick the right date','挑出正确的日期'],['rerank','Rerank retrieved passages','重排检索结果'],['citation-check','Check claims against citations','核查论断与引用'],['llm-guardrails','Guardrails for LLM replies','给 LLM 回复加护栏']]},
 {icon:Clapperboard,title:['Images & video','看图看视频'],items:[['product-screening','Screen product images','商品图片筛选'],['document-check','Check scanned forms','核对扫描表单'],['composite-scoring','Score photos per storefront','按店铺需求给图片打分'],['video-tagging','Tag short videos','短视频标注'],['event-monitoring','Find events in a clip','找出视频里的事件']]},
 {icon:Wrench,title:['Adapt & ship','适配与上线'],items:[['domain-finetuning','Domain LoRA fine-tuning','领域 LoRA 微调']]},
 {icon:BookOpen,title:['Reference','参考'],items:[['/docs/valen/reliability/','Probability reliability','概率可靠性'],['validation','Validation & performance','验证、性能与版本'],['migration','Migration map','旧内容迁移表']]},
];
export const rollerGroups = [
 {icon:Rocket,title:['Getting started','开始使用'],items:[['','Overview','概览'],['start/introduction','Introduction','简介'],['start/getting-started','Install and first run','安装与首次运行'],['start/cli-reference','CLI reference','CLI 参数参考']]},
 {icon:Bot,title:['Harness setup','Harness 配置'],items:[['harnesses/openclaw-configuration','OpenClaw','OpenClaw'],['harnesses/codex-configuration','Codex','Codex'],['harnesses/claude-code-configuration','Claude Code','Claude Code'],['harnesses/hermes-configuration','Hermes','Hermes'],['harnesses/opencode-configuration','OpenCode','OpenCode'],['harnesses/deepseek-configuration','DeepSeek Harness','DeepSeek Harness'],['harnesses/pi-configuration','Pi Agent','Pi Agent'],['harnesses/stirrup-configuration','Stirrup','Stirrup'],['harnesses/tool-availability','Tool availability','工具开放情况'],['start/docker-builds','Docker builds and mirrors','Docker 构建与镜像源']]},
 {icon:ListChecks,title:['Tasks and runs','Task 与运行'],items:[['tasks/task-format','Task format','Task 格式'],['tasks/task-bundle-and-storage','Files and result storage','文件与结果存储'],['tasks/user-simulator','User Simulator','User Simulator']]},
 {icon:Database,title:['Traces and training data','轨迹与训练数据'],items:[['traces/trajectory-outputs','Trajectory outputs','轨迹产出文件'],['traces/sft-format','SFT format','SFT 数据格式'],['traces/viewer','Viewer','Viewer'],['traces/import','Session import','会话导入'],['traces/token-ids','Token ids and logprobs','Token id 与 logprob'],['traces/subagent-capture-protocol','Subagent capture protocol','Subagent 采集协议'],['traces/thinking-verification-matrix','Thinking check matrix','Thinking 检查矩阵']]},
 {icon:Trophy,title:['Benchmarks','Benchmark'],items:[['benches/bench-format','Integration and scoring','接入与评分'],['benches/benchmark-standard','Run configuration','运行配置'],['benches/wildclawbench','WildClawBench','WildClawBench'],['benches/skillsbench','SkillsBench','SkillsBench'],['benches/pinchbench','PinchBench','PinchBench'],['benches/qwenclawbench','QwenClawBench','QwenClawBench'],['benches/swebench-pro','SWE-Bench Pro','SWE-Bench Pro'],['benches/vials','VIALS','VIALS'],['benches/zerobench','ZeroBench','ZeroBench']]},
];
export const rollerCookbookGroups = [
 {icon:Rocket,title:['Get started','开始使用'],items:[['cookbook','Cookbook overview','教程概览']]},
 {icon:Upload,title:['Collect & publish','采集与发布'],items:[['cookbook/wildclawbench-open-models','WildClawBench with two self-hosted models','用两个自部署模型采集 WildClawBench']]},
];
export const openSkydiveGroups = [
 {icon:Rocket,title:['Getting started','开始使用'],items:[['','Overview','概览'],['start/quickstart','Quick start & voice demos','快速上手与语音实录'],['start/models-and-privacy','Models, Single/Dual & privacy','模型、单双脑与隐私'],['start/mcp','MCP for coding agents','接入 Coding Agent（MCP）'],['start/packaging','Packages & permissions','安装包与系统权限']]},
 {icon:Trophy,title:['Benchmarks & verification','性能与核验'],items:[['reference/performance','Performance & duplex checks','性能与全双工基准'],['reference/benchmark','Action latency','动作耗时对比'],['reference/testing','Testing & demos','测试与实录复现'],['reference/observations','Evidence & design','分析证据与实现边界']]},
];
// News: all posts and tags, then each year's posts, newest first.
const newsGroups = (posts: NewsPost[], section: 'blogs' | 'news') => [
 {icon:Newspaper,title:section === 'blogs' ? ['Blogs','技术博客'] : ['News','动态'],items:[[`/${section}/`,'All posts','全部文章'],[`/${section}/tags/`,'Tags','标签']]},
 ...Array.from(new Set(posts.map(post => post.date.slice(0, 4)))).map(year => ({icon:CalendarDays,title:[year,year],
  items:posts.filter(post => post.date.startsWith(year)).map(post => [post.permalink.replace(/^\/zh-Hans/, '').replace(/\/?$/, '/'), post.title, post.title])})),
];
// Releases: the full list, then each product's versions, newest first.
const releaseGroups = (releases: Release[]) => [
 {icon:Package,title:['Releases','发布'],items:[['/release/','All releases','全部发布']]},
 ...Array.from(new Set(releases.map(release => release.product))).map(product => ({icon:Tag,title:[product,product],
  items:releases.filter(release => release.product === product).map(release => [release.permalink.replace(/^\/zh-Hans/, '').replace(/\/?$/, '/'), release.version, release.version])})),
];
const deploymentChildren: Record<string, string[][]> = {
 'benches/qwenclawbench': [['benches/qwenclawbench-evaluation-2026-09-17','Audited evaluation, 2026-09','审计评测（2026-09）']],
 'jevalkit': [['jevalkit/quickstart','Quickstart','快速开始'],['jevalkit/models','Model interfaces','模型接入'],['jevalkit/benchmarks','Benchmarks and scoring','基准与评分']],
 'valen/api': [['valen/api/systemone', 'System One', 'System One', 'POST'], ['valen/api/decisions', 'Decisions', 'Decisions', 'POST'], ['valen/api/list-models', 'List Models', 'List Models', 'GET'], ['valen/api/data-handling', 'Data handling and retention', '数据处理与保留']],
 'valen/sglang': [
  ['valen/sglang-plugin', 'Plugin', '插件部署'],
  ['valen/sglang-image', 'Image', '镜像部署'],
 ],
 'valen/vllm': [['valen/vllm-plugin', 'Plugin', '插件部署'], ['valen/vllm-image', 'Image', '镜像部署']],
 'valen/training': [['valen/checkpoints', 'Save, resume and export', '保存、恢复与导出'], ['valen/checkpoint-inference', 'Checkpoint inference', '检查点推理']],
};

export function ModernSidebar({onNavigate}: {onNavigate?:()=>void}) {
  const zh = useChinese();
  const {pathname} = useLocation();
  const currentPath = pathname.replace(/^\/zh-Hans/, '');
  const section = docSection(pathname);
  const posts = useNewsPosts();
  const releases = useReleases();
  const groups = section === 'cookbook' ? cookbookGroups : section === 'roller' ? (isRollerCookbook(pathname) ? rollerCookbookGroups : rollerGroups) : section === 'open-skydive' ? openSkydiveGroups : section === 'blogs' || section === 'news' ? newsGroups(posts, section) : section === 'release' ? releaseGroups(releases) : docGroups;
  const renderLink = ([id, en, cn, badge, trailingBadge]: string[]) => {
    const path = id.startsWith('/') ? id : `/${section}/${id ? `${id}/` : ''}`;
    return <Link to={path} className={currentPath === path ? 'active' : ''}
      aria-current={currentPath === path ? 'page' : undefined} onClick={onNavigate}>
      {badge && <span className={`modern-badge ${badge === 'POST' ? 'blue' : 'green'}`}>{badge}</span>}<span>{zh ? cn : en}</span>
      {trailingBadge && <span className="modern-sidebar-free">{zh && trailingBadge === 'Free' ? '免费' : trailingBadge}</span>}
    </Link>;
  };
  const renderGroup = (group: typeof docGroups[number]) => <section key={group.title[0]}>
    <h2><group.icon size={16} aria-hidden/>{group.title[zh ? 1 : 0]}</h2>
    <ul className="modern-doc-list">{group.items.map(item => <li key={item[0]}>
      {renderLink(item)}
      {deploymentChildren[item[0]] && <ul className="modern-doc-children">
        {deploymentChildren[item[0]].map(child => <li key={child[0]}>{renderLink(child)}</li>)}
      </ul>}
    </li>)}</ul>
  </section>;
  return <nav aria-label={zh ? '文档导航' : 'Documentation navigation'} className="modern-sidebar-nav">
    <section className="modern-sidebar-projects">
      <h2>{zh ? '项目' : 'Projects'}</h2>
      <ProjectCards onNavigate={onNavigate}/>
    </section>
    {groups.map(renderGroup)}
  </nav>;
}
