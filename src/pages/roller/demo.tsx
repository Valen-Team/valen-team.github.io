import React, {useEffect, useState} from 'react';
import Layout from '@theme/Layout';
import {ArrowRight, Check, CornerDownLeft, Download, FileJson, Folder, LoaderCircle, Terminal} from 'lucide-react';
import {useChinese} from '../../components/Content';
import DemoBar from '../../components/modern/DemoBar';
import TourSteps from '../../components/modern/tours/TourSteps';
import samples from '../../data/roller-demo.json';

// The synthetic rollout pairs real shell outputs with the ACTF and SFT files
// produced by the two Roller CLI commands shown below. No local sessions are read.
function Walkthrough() {
  const zh = useChinese();
  const {session,trace,sft} = zh ? samples.zh : samples.en;
  const question = trace.steps[0].user_content;
  const [event, setEvent] = useState(0);
  const [chars, type] = useState(0);
  const [selected, select] = useState(2);
  const running = event>0 && event<4;
  const stage = Math.max(0,event-4);
  const sections = zh ? ['使用 Codex','本地会话','导入轨迹','导出 SFT'] : ['Use Codex','Session','Import','Export SFT'];
  const labels = zh ? ['读代码','改代码','跑测试'] : ['Read','Edit','Test'];
  const titles = zh ? [<><span>从 Codex 会话</span><wbr/><span>到 SFT 样本</span></>,'Codex 在本地保存了什么？','Roller 如何采集轨迹？','已导出 1 条 SFT 样本']
    : ['Turn a bug fix into training data','What did Codex save?','How does Roller collect a trace?','One SFT example exported'];
  const detail = zh ? [
    '先让 Codex 修复购物车的计价错误，再用 Roller 把这段本地会话导出为 SFT 数据。',
    '会话文件记下了你的问题、Codex 执行的命令、每次返回的结果和最终回答。',
    'Roller 读取 15 个事件，按调用编号把命令和结果配成对。3 次工具调用加上最终回答，组成一条 4 步轨迹。',
    '这个样本保留了 9 条消息和 1 个工具定义。模型可以学习如何调用工具，再根据结果继续处理。',
  ] : [
    'Ask Codex to fix the cart total, then use Roller to turn the local session into an SFT example.',
    'Codex wrote your prompt, each command and its output, and the final reply to a local session file.',
    'Roller reads 15 events and pairs commands with results by call ID. Three calls and a final reply form a four-step trajectory.',
    'This record includes nine messages and one tool definition. A model can learn when to call a tool and how to act on its output.',
  ];
  const files = ['','rollout-cart.jsonl','trace_ACTF.json','sft.jsonl'];
  const commands = ['','roller import --harness codex rollout-cart.jsonl --output runs --run-name cart',
    'roller export runs/cart --format sft --output training'];
  const contents = ['', session.map(e=>JSON.stringify(e)).join('\n')+'\n', JSON.stringify(trace,null,2)+'\n', JSON.stringify(sft)+'\n'];
  const button = zh ? ['发送给 Codex','导入会话','导出 SFT','重新演示'] : ['Send to Codex','Import session','Export SFT','Start over'];
  const step = trace.steps[selected];
  const call = step.tools[0];
  const rawCall = session.find(e=>e.payload.type==='function_call' && e.payload.call_id===call.id)!.payload;
  const rawResult = session.find(e=>e.payload.type==='function_call_output' && e.payload.call_id===call.id)!.payload;
  const message = sft.messages[2+selected*2];
  const reply = sft.messages[3+selected*2];
  const outputs = trace.steps.slice(0,3).map(step=>step.observation[0].content[0].text);
  function reset() {setEvent(0);type(0);select(2);}
  function advance() {
    if (event===7) reset();
    else if (!running) setEvent(event+1);
  }
  useEffect(()=>{
    if (!event && chars < question.length) {
      const t = setTimeout(()=>type(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? question.length : chars+1),zh ? 52 : 24);
      return ()=>clearTimeout(t);
    }
    if (running) {
      const t = setTimeout(()=>setEvent(event+1),1050);
      return ()=>clearTimeout(t);
    }
  },[event,chars,question,zh]);
  useEffect(()=>{
    const enter = (e: KeyboardEvent) => {
      if(e.key==='Enter' && !e.repeat && e.target===document.body && event===0) setEvent(1);
    };
    document.addEventListener('keydown',enter);
    return ()=>document.removeEventListener('keydown',enter);
  },[event]);
  const replay = <div className="pc-terminal">
    <div className="pc-project"><Folder/> ~/shop <span>cart.py</span><span>test_cart.py</span></div>
    <div className="pc-prompt"><b>›</b><span>{event ? question : question.slice(0,chars)}{!event && <i/>}</span></div>
    {event===0 ? <div className="pc-before"><small>{zh ? '购物车 · 当前结果' : 'Cart · Before the fix'}</small>
      <div>¥20 × 3 <span>= ¥20</span></div></div> :
      <div className="pc-log">
        <div><b>1</b>{labels[0]}<code>{outputs[0].split('\n')[1].trim()}</code></div>
        {event>=2 && <div><b>2</b>{labels[1]}<code>{outputs[1].split('\n')[1].trim()}</code></div>}
        {event>=3 && <div><b>3</b>{labels[2]}<code>{outputs[2]}</code></div>}
      </div>}
    {event===4 && <p><Check/>{trace.steps[3].assistant_content.content}</p>}
  </div>;
  const fileView = <div className="pc-record" data-sft={stage===3 || undefined}>
    <div className="pc-tabs">{labels.map((label,i)=><button key={label} onClick={()=>select(i)} aria-pressed={selected===i}>{i+1}　{label}</button>)}</div>
    {stage===3 && <div className="pc-context"><b>user</b>{sft.messages[1].content}</div>}
    {stage===2 ?
      <div className="pc-step" key={call.id}>
        <header>{zh ? `第 ${step.step_id} 步 · ${labels[selected]}` : `Step ${step.step_id} · ${labels[selected]}`}<b>{call.id}</b></header>
        <div><small>{zh ? '执行' : 'Run'}</small><code>{call.arguments.cmd}</code></div>
        <div><small>{zh ? '返回' : 'Result'}</small><code>{outputs[selected]}</code></div>
      </div>
      : <div className="pc-pair" key={stage+'-'+selected}>
        <div>
          <small>{stage===1 ? rawCall.type : `${message.role} · tool_calls`}<b>{call.id}</b></small>
          <code>{JSON.parse(stage===1 ? rawCall.arguments! : message.tool_calls![0].function.arguments).cmd}</code>
        </div>
        <div>
          <small>{stage===1 ? rawResult.type : reply.role}<b>{rawResult.call_id}</b></small>
          <code>{stage===1 ? rawResult.output : reply.content}</code>
        </div>
      </div>}
    {stage===3 ? <div className="pc-context"><b>assistant</b>{sft.messages.at(-1)?.content}</div>
    : <small>{stage===1 ? zh ? '会话片段 · 15 个事件' : 'Session excerpt · 15 events'
      : zh ? '15 个事件 → 1 条轨迹 · 4 步' : '15 events → 1 trace · 4 steps'}</small>}
  </div>;
  return <main className="paper product-tour" data-product="roller">
    <DemoBar id="roller" reset={reset}><TourSteps steps={sections} current={stage}/></DemoBar>
    <div className="roll-lab">
      <div className="roll-pc">
        <div className="pc-frame">
          <div className="pc-screen">
            <div className="pc-chrome"><i/>{stage ? <FileJson/> : <Terminal/>}{files[stage] || 'Codex CLI'}<span>{zh ? '本机' : 'Local'}</span></div>
            {stage ? fileView : replay}
          </div>
        </div>
        <div className="pc-foot" aria-hidden/>
        <div className="pc-keys" aria-hidden>{Array.from({length:36},(_,i)=><i key={i} className={!event && chars<question.length && i===(chars*7)%36 ? 'pressed' : ''}/>)}</div>
      </div>
      <article className="roll-instructions">
        <small>{zh ? '离线演示 · 示例会话' : 'Offline demo · Sample session'}</small>
        <h1>{titles[stage]}</h1>
        <p>{detail[stage]}</p>
        {commands[stage] && <pre><code>{commands[stage]}</code></pre>}
        <div className="roll-buttons">
          {stage!==3 && <button className="solid" disabled={running} onClick={advance}>
            {running ? <><LoaderCircle/>{zh ? '正在修复' : 'Fixing the bug'}</>
              : event===4 ? <>{zh ? '查看 Codex 会话' : 'Open session'}<ArrowRight/></>
              : <>{button[stage]}{!stage ? <CornerDownLeft/> : <ArrowRight/>}</>}
          </button>}
          {stage>0 && <a className={stage===3 ? 'solid' : ''} download={files[stage]}
            href={'data:application/json;charset=utf-8,'+encodeURIComponent(contents[stage])}>
            <Download/>{stage===3 ? zh ? '下载 sft.jsonl' : 'Download sft.jsonl' : files[stage]}
          </a>}
          {stage===3 && <button onClick={reset}>{button[3]}</button>}
        </div>
        {stage>0 && <div className="roll-history">
          {sections.slice(1).map((s,i)=><button key={s} aria-pressed={stage===i+1} disabled={i+1>stage}
            onClick={()=>setEvent(5+i)}>{['Session','ACTF','SFT'][i]}{i!==2 && <ArrowRight/>}</button>)}
        </div>}
      </article>
    </div>
  </main>;
}

export default function DemoPage() {
  const zh = useChinese();
  return <Layout noFooter title={zh ? 'Roller · 从 Codex 会话到 SFT' : 'From Codex sessions to SFT with Roller'}><Walkthrough/></Layout>;
}
