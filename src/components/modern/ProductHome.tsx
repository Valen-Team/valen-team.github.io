import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import {useColorMode} from '@docusaurus/theme-common';
import {ArrowRight, Check, Copy, Play} from 'lucide-react';
import {useChinese} from '../Content';
import {products, Product} from '../../data/navigation';
import LiveDecision from './LiveDecision';
import SkydiveActions from './SkydiveActions';

function RollerActions() {
  const zh = useChinese();
  const [copied, setCopied] = useState(false);
  const install = 'uv tool install roller-agent';
  return <>
    <div className="ctas">
      <Link className="solid cta" to="/roller/docs/collect/">{zh ? '开始采集' : 'Start collecting'}<ArrowRight/></Link>
      <Link className="cta secondary" to="/roller/demo/"><Play/>{zh ? '采集演示' : 'Try collection'}</Link>
    </div>
    <div className="install"><span>$</span><code>{install}</code>
      <button className="square" aria-label={zh ? '复制安装命令' : 'Copy install command'} onClick={async () => {
        await navigator.clipboard.writeText(install);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      }}>{copied ? <Check/> : <Copy/>}</button>
    </div>
  </>;
}

function Landing({id}: {id: Product}) {
  const zh = useChinese();
  const {colorMode} = useColorMode();
  const [headline, accent, lead, alt] = {
    valen: zh ? ['多模态', '决策模型', '一次推理回答多个问题，直接输出概率、评分或目标坐标。', '海湾中的帆船、海鸥和灯塔']
      : ['Multimodal', 'decisions', 'Get probabilities, scores, or bounding boxes for multiple questions in a single pass.', 'A sailboat, two seagulls and a lighthouse in a blue bay'],
    skydive: zh ? ['开源桌面', '智能体', '让本地或云端模型操作你的电脑。跨应用的任务，做一次就能存成工作流。', '山间湖泊上方的跳伞者']
      : ['Open-source', 'desktop agent', 'Use a local or cloud model to operate your apps. Save a task once and rerun it as a workflow.', 'Skydivers above an alpine lake'],
    roller: zh ? ['智能体轨迹', '采集框架', '并行运行 Codex、Claude Code 等智能体，按评测得分筛选轨迹，导出 SFT 训练数据。', '穿过山谷的红色列车']
      : ['Agent trajectory', 'collection', 'Run Codex, Claude Code, and other agents in parallel. Filter by score and export SFT data.', 'A red train crossing a viaduct'],
  }[id];
  const src = `/img/${id}${colorMode === 'dark' ? '-night' : ''}.webp`;
  const title = <><h1>{headline}{!zh && ' '}<em>{accent}</em></h1><p>{lead}</p></>;
  const scene = <img className="landscape" src={src} alt={alt} draggable={false} fetchPriority="high"/>;
  return <main className="product-hero paper" data-product={id}>
    {id === 'valen' ? <LiveDecision heading={title} scene={scene} src={src}/> : <>
      <div className="intro">{title}{id === 'skydive' ? <SkydiveActions/> : <RollerActions/>}</div>
      <div className="panorama"><div className="scene">{scene}</div></div>
    </>}
  </main>;
}

export default function ProductHome({id}: {id: Product}) {
  return <Layout title={products[id].name}><Landing id={id}/></Layout>;
}
