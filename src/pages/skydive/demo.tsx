import React, {useEffect, useMemo, useRef, useState} from 'react';
import Layout from '@theme/Layout';
import {ArrowRight, CalendarDays, Check, ChevronLeft, ChevronRight, Download, FileSpreadsheet, Inbox,
  Landmark, Mail, MousePointer2, Save, ShoppingBag, X} from 'lucide-react';
import {useChinese} from '../../components/Content';
import DemoBar from '../../components/modern/DemoBar';
import TourSteps from '../../components/modern/tours/TourSteps';
import Spotlight, {Mode} from '../../components/modern/tours/Spotlight';
import {money, reconcile} from '../../components/modern/tours/settlement';

const icons = [ShoppingBag, Landmark, FileSpreadsheet, Mail];
type Stage = 'ready'|'active'|'review'|'save'|'saved'|'slash';

function Desktop() {
  const zh = useChinese();
  const [week, setWeek] = useState(0);
  const [mode, setMode] = useState<Mode>('turbo');
  const [stage, setStage] = useState<Stage>('ready');
  const [paused, pause] = useState(false);
  const [app, view] = useState(0);
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState(0);
  const [edits, edit] = useState<Record<string,string>>({});
  const [minimum, setMinimum] = useState(1);
  const [name, setName] = useState('');
  const [configuring, configure] = useState(false);
  const settings = useRef<HTMLDialogElement>(null);
  const action = useRef<HTMLButtonElement>(null);
  const {orders,payments,rows,drafts} = useMemo(() => reconcile(zh,week,minimum),[zh,week,minimum]);
  const active = stage==='active';
  const complete = stage==='review' || stage==='save';
  const ready = stage==='ready' || stage==='saved';
  const automatic = active && mode==='turbo' && !paused && !configuring;
  const periods = zh ? ['6 月 1 日 – 7 日','6 月 8 日 – 14 日'] : ['Jun 1 – 7','Jun 8 – 14'];
  const apps = zh ? ['订单','银行流水','差异表','邮件'] : ['Orders','Bank','Sheet','Mail'];
  const steps = zh ? ['读取订单','匹配回款','汇总差异','起草邮件','复用工作流'] : ['Orders','Payments','Exceptions','Drafts','Reuse'];
  const headings = zh ? ['江湾商店 · 本周订单','银行账户 · 入账明细','回款差异.xlsx','邮件 · 草稿箱']
    : ['River Shop · Orders','Bank · Incoming transfers','Reconciliation.xlsx','Mail · Drafts'];
  const buttons = zh ? ['导出 24 笔订单','导入对账表','套用邮件模板','存入草稿箱']
    : ['Export 24 orders','Import into sheet','Apply mail template','Save drafts'];
  const actions = zh ? ['导出本周订单','将银行流水导入对账表',`用邮件模板生成 ${rows.length} 封草稿`,'将邮件存入草稿箱']
    : ['Export orders','Import payments',`Fill ${rows.length} mail templates`,'Save to Drafts'];
  const prompt = zh ? '核对回款，写跟进邮件' : 'Reconcile payments';
  const text = active ? actions[app] : complete ? zh ? `24 笔订单 · ${rows.length} 封草稿` : `24 orders · ${rows.length} drafts`
    : stage==='slash' ? '/' : stage==='saved' ? '/ '+name : prompt;
  const columns = zh ? [['订单号','客户','日期','应收金额'],['流水号','关联订单','入账日期','到账金额'],['订单号','应收','实收','差异原因']]
    : [['Order','Client','Date','Due'],['Transfer','Order','Date','Received'],['Order','Due','Received','Issue']];
  const limit = 6;
  const data = [
    orders.map(o=>[o.id,o.client,o.date,money(o.due)]),
    payments.map((p,i)=>['TX-'+(6311+week*24+i),p.id,p.date,money(p.received)]),
    rows.map(r=>[r.id,money(r.due),money(r.paid),r.issue]),
  ];
  const csv = [columns[2],...data[2]].map(line=>line.map(v=>'"'+v+'"').join(',')).join('\r\n');
  const selected = rows[draft];
  function open(index:number) {
    view(index);
    setPage(0);
  }
  function begin(next: Stage) {
    open(0);
    setDraft(0);
    pause(false);
    setStage(next);
  }
  function advance() {
    if (app===3) setStage('review');
    else open(app+1);
  }
  useEffect(() => {
    if (!automatic) return;
    const timer = setTimeout(() => action.current?.click(), 1950);
    return () => clearTimeout(timer);
  },[app,automatic]);
  const guide = stage==='ready' ? zh ? '点悬浮栏的 ↑，核对 24 笔订单并起草跟进邮件。可先在左侧设置里选最小差额。' : 'Press ↑ to reconcile 24 orders and draft emails. Set a minimum difference with the sliders.'
    : active ? paused ? zh ? '已暂停，点 ▶ 继续。' : 'Paused. Press play to continue.'
      : mode==='guide' ? zh ? '仅做指引，点击窗口中标记的按钮。' : 'Follow the highlighted control in the window.'
      : mode==='always' ? zh ? '每步确认，点击高亮按钮继续。' : 'Confirm this step using the highlighted button.'
      : actions[app]
    : complete ? name ? zh ? `已重放 4 步操作，生成 ${rows.length} 封草稿。切换应用可检查明细。` : `Replayed 4 steps. Review the ${rows.length} drafts and check the sheet.`
      : zh ? '检查差异和草稿，保存这套操作，下周直接复用。' : 'Review the drafts, then save these actions for next week.'
    : stage==='saved' ? zh ? '点悬浮栏的 ↑，打开已保存的工作流。' : 'Press ↑ to open the saved workflow.'
    : zh ? '点工作流名称，选择账期，重放刚才的 4 步操作。' : 'Select the workflow, choose a week and replay the same four steps.';
  return <main className="paper product-tour" data-product="skydive">
    <DemoBar id="skydive" reset={() => {
      setWeek(0); setMinimum(1); setMode('turbo'); setName(''); edit({}); begin('ready');
    }}><TourSteps steps={steps} current={active ? app : stage==='ready' ? 0 : 4}/></DemoBar>
    <div className="recon">
      <div className="recon-lead">
        <div role="status"><strong>{zh ? '每周对账' : 'Weekly reconciliation'}</strong><span>{guide}</span></div>
        {complete && <div className="recon-files">
          <a download={`reconciliation-${week+1}.csv`} href={'data:text/csv;charset=utf-8,%EF%BB%BF'+encodeURIComponent(csv)}><Download/>{zh ? '差异表' : 'CSV'}</a>
          {!name ? <button onClick={()=>setStage('save')}><Save/>{zh ? '存为工作流' : 'Save workflow'}</button>
            : <button onClick={()=>begin('slash')}>{zh ? '切换账期' : 'Switch week'}<ArrowRight/></button>}
        </div>}
      </div>
      <div className="recon-work">
        <nav className="recon-dock" aria-label={zh ? '应用' : 'Apps'}>{apps.map((label,i)=>{
          const Icon = icons[i];
          return <button key={label} aria-pressed={app===i} disabled={active || (!complete && i>1)} onClick={()=>open(i)}>
            <b><Icon/>{complete && i===3 && <sup>{rows.length}</sup>}</b>{label}
          </button>;
        })}</nav>
        <section className="recon-window" data-app={app}>
          <div className="recon-title"><i/><b>{headings[app]}</b><span><CalendarDays/>{periods[week]}</span></div>
          {app===3 ? <div className="recon-mail">
            <div className="recon-inbox">
              <strong><Inbox/>{zh ? '待核对' : 'For review'} · {rows.length}</strong>
              {rows.map((r,i)=><button key={r.id} aria-pressed={i===draft} onClick={()=>setDraft(i)}>
                <b>{r.client}</b><span>{r.id} · {r.issue}</span>
              </button>)}
            </div>
            <section key={selected.id} className="recon-letter">
              <small>{zh ? '收件人' : 'To'}　{selected.client}</small>
              <h2>{selected.id} · {zh ? '请核对回款' : 'Payment check'}</h2>
              <textarea aria-label={zh ? '邮件草稿' : 'Email draft'} readOnly={active}
                value={edits[selected.id] ?? drafts[draft]} onChange={e=>edit({...edits,[selected.id]:e.target.value})}/>
            </section>
          </div> : <div className="recon-grid" key={app}>
            <div className="recon-row recon-fields">{columns[app].map(x=><b key={x}>{x}</b>)}</div>
            {data[app].slice(page*limit,page*limit+limit).map((line,i)=>
              <div className="recon-row" key={line[0]} style={{animationDelay:i*60+'ms'}}>
                {line.map((cell,k)=><span key={k}>{app===2 && k===3 ? <mark>{cell}</mark> : cell}</span>)}
              </div>)}
            {app===2 && <p>{zh ? `表格按订单号汇总回款，筛出差额至少为 ${money(minimum)} 的订单。` : `The sheet groups payments by order and flags differences of ${money(minimum)} or more.`}</p>}
          </div>}
          <footer>
            {app<2 ? <div className="recon-pager">
              <button disabled={!page} aria-label={zh ? '上一页' : 'Previous'} onClick={()=>setPage(page-1)}><ChevronLeft/></button>
              {page*limit+1}–{(page+1)*limit} / 24
              <button disabled={page===3} aria-label={zh ? '下一页' : 'Next'} onClick={()=>setPage(page+1)}><ChevronRight/></button>
            </div> : <span>{app===2 ? zh ? `${rows.length} 笔差异` : `${rows.length} exceptions` : zh ? '草稿 · 未发送' : 'Drafts · Not sent'}</span>}
            {active && <button className="recon-hit" key={app} ref={action} disabled={paused} onClick={advance}>{buttons[app]}
              {automatic && <MousePointer2 className="recon-cursor"/>}
            </button>}
            {!active && app<2 && <span>{money((app===0 ? orders.map(r=>r.due) : payments.map(r=>r.received)).reduce((a,b)=>a+b))}</span>}
            {complete && app===3 && <a download={selected.id+'.txt'} href={'data:text/plain;charset=utf-8,'+encodeURIComponent(edits[selected.id] ?? drafts[draft])}>
              <Download/>{zh ? '下载草稿' : 'Save draft'}</a>}
            {complete && app===2 && <span><Check/>{zh ? '已核对' : 'Reconciled'}</span>}
          </footer>
        </section>
      </div>
      <div className="recon-controls">
        <Spotlight mode={mode} changeMode={setMode} active={active} ready={ready} paused={paused} text={text}
          name={name || (zh ? '每周回款核对' : 'Weekly close')} menu={stage==='save'||stage==='slash' ? stage : null}
          send={()=>stage==='slash' ? settings.current?.showModal() : begin(stage==='saved' ? 'slash' : 'active')} pause={()=>pause(!paused)}
          stop={()=>begin(name ? 'saved' : 'ready')} cancel={()=>setStage(current=>current==='save' ? 'review' : 'saved')}
          save={value=>{setName(value);begin('slash');}}
          settings={()=>{configure(true);settings.current?.showModal();}}/>
        <small>{zh ? '示例桌面 · 不读取电脑文件，不发送邮件' : 'Sample desktop · No local files accessed or emails sent'}</small>
      </div>
      <dialog ref={settings} className="recon-settings" onClose={()=>configure(false)}>
        <div className="modalhead"><h2>{stage==='slash' ? zh ? '重放工作流' : 'Replay workflow' : zh ? '对账设置' : 'Reconciliation settings'}</h2>
          <button className="square" aria-label={zh ? '关闭' : 'Close'} onClick={()=>settings.current?.close()}><X/></button></div>
        {stage==='slash' ? <form onSubmit={e=>{
          e.preventDefault();
          setWeek(Number(new FormData(e.currentTarget).get('week')));
          settings.current?.close();
          begin('active');
        }}>
          <label>{zh ? '对账周期' : 'Week'}<select name="week" defaultValue={1-week}>
            {periods.map((period,i)=><option key={period} value={i}>{period}</option>)}
          </select></label>
          <p>{zh ? `Skydive 重放跨应用操作。示例表格筛出差额至少为 ${money(minimum)} 的订单，邮件模板生成草稿。`
            : `Skydive repeats the same actions across apps. The sample sheet flags differences of ${money(minimum)} or more. A mail template creates the drafts.`}</p>
          <p className="recon-files"><button type="submit">{zh ? '重放 4 步操作' : 'Replay 4 steps'}<ArrowRight/></button></p>
        </form> : <>
        <label>{zh ? '最小差额' : 'Minimum difference'}<select value={minimum} disabled={stage!=='ready'} onChange={e=>setMinimum(Number(e.target.value))}>
          {[1,100,300].map(n=><option value={n} key={n}>{money(n)}</option>)}</select></label>
        <p>{zh ? '开始前选择要跟进的差额。保存工作流后，下周沿用这一设置。' : 'Select a threshold before starting. Your saved workflow reuses it next week.'}</p>
        </>}
      </dialog>
    </div>
  </main>;
}

export default function DemoPage() {
  const zh = useChinese();
  return <Layout noFooter title={zh ? 'Skydive · 每周对账' : 'Reconcile payments with Skydive'}><Desktop/></Layout>;
}
