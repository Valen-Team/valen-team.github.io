// Rebuild both language versions with node scripts/draw-duplex.mjs.
// The paths depict inferred data flow, not transport, packet sizes or timing.
import {readFileSync, writeFileSync} from 'node:fs';

const {topics} = JSON.parse(readFileSync(new URL('../static/blogs/open-skydive-duplex/research-evidence.json', import.meta.url)));
const ink = '#22201c', paper = '#f8f1e3', white = '#fff', blue = '#8fb0de';
const sky = '#e4ecf7', gold = '#edc25e', green = '#8fc2a0', subtle = '#635e58';
const path = (d,fill='none',width=3.5,stroke=ink) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const dot = (x,y,r,fill,w=3) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke-width="${w}"/>`;
const group = (transform,body) => `<g transform="${transform}">${body}</g>`;
const label = (x,y,s,size=28,weight=650,color=ink,mono=false) =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" stroke="none"${mono?' font-family="Menlo, Consolas, monospace"':''}>${s}</text>`;

// Illustrative waveform. The peaks do not represent a recording.
function mic() {
  const bars = [3,6,12,8,17,26,15,8,3,6,12,26,32,23,15,8,4,8,11,19,12,8,3];
  return `
  ${path('M82 125C82 99 116 100 116 126L116 147C115 170 82 170 82 147Z',gold)}
  ${path('M83 127H92M82 137H92M115 127H106M116 137H106','none',2.7)}
  ${path('M72 144C71 184 127 184 126 144M99 174V186M83 186Q100 185 115 186','none',4)}
  ${bars.map((a,i)=>path(`M${148+i*6.25} ${146-a}l-.2 ${a*2}`,'none',4.5,
    i>=10&&i<=14?'#a94c24':'#333330')).join('')}`;
}

function desktop() {
  const frame = 'M122 214Q180 213 232 214Q243 214 243 225L243 284Q243 295 232 295Q181 297 121 295Q110 295 110 283L110 225Q110 214 122 214Z';
  return `
  ${group('translate(36 26)',path(frame,blue,3))}
  ${group('translate(18 13)',path(frame,sky,3))}
  ${path(frame,white,3)}
  ${path('M110 236L110 225Q110 214 122 214Q180 213 232 214Q243 214 243 225L243 236Z',blue,3)}
  ${dot(123,225,3.4,'#e18b75',1.7)}${dot(135,225,3.4,gold,1.7)}${dot(147,225,3.4,green,1.7)}
  ${path('M124 248H150L150 282H124Z',sky,2)}
  ${path('M164 250H221M164 259H199','none',3)}
  ${path('M166 270L225 270L224 283H166Z',green,2.5)}`;
}

function action() {
  return `
  ${path('M123 383C47 384 50 271 93 268','none',4)}
  ${path('M99 267L80 262L85 278Z',ink,2)}
  ${path('M167 374Q217 373 269 374Q284 374 284 390Q284 407 269 407Q217 408 167 407Q151 407 151 390Q151 374 167 374Z',green)}
  ${path('M244 390Q257 390 266 390','none',3)}
  ${path('M188 388L201 446L212 431L226 453L241 443L225 422L246 419Z',ink,3)}
  ${path('M184 383L197 441L208 426L222 448L237 438L221 417L242 414Z',white)}
  ${path('M168 372L160 365M184 363L182 351M201 369L209 361','none',3.5)}`;
}

function client(t) {
  const outline='M52 29Q174 27 301 29Q323 29 323 51Q326 251 323 444Q323 467 301 467Q172 468 51 467Q30 467 30 446Q28 236 30 50Q30 29 52 29Z';
  return `
  ${group('translate(5 5)',path(outline,ink))}
  ${path(outline,white)}
  ${label(177,73,t('macOS client','macOS 客户端'),32,700)}
  ${path('M52 88Q181 87 302 88','none',2.5,'#cfc9bc')}
  ${mic()}
  ${desktop()}
  ${action()}`;
}

function remote(t) {
  const silhouette = 'M771 290C727 290 728 231 766 226C759 167 846 155 853 215C907 206 920 287 874 289Z';
  return `
  <path d="M739 29Q829 28 909 29Q930 29 930 50Q932 252 930 445Q930 467 907 467Q825 468 739 467Q717 467 717 447Q715 245 717 50Q717 29 739 29Z"
    fill="url(#hatch)" stroke-width="3.5" stroke-dasharray="9 9"/>
  ${label(824,t(69,73),t('Remote','远端模型'),31,700)}
  ${t(label(824,114,'model',31,700),'')}
  ${group('translate(4 5)',path(silhouette,ink))}
  ${path(silhouette,white)}
  ${[799,822,845].map(x=>dot(x,247,5.5,ink,0)).join('')}
  ${label(824,t(374,396),t('Internals','内部不可见'),26,550,subtle)}
  ${t(label(824,416,'unobserved',26,550,subtle),'')}`;
}

// A common arrow shape keeps the three paths comparable without implying rates.
function lane(y,caption,field,fill,back=false) {
  const d='M349 -9Q501 -10 652 -9L652 -23L691 0L652 23L652 9Q490 10 349 9Z';
  return group(`translate(0 ${y})`,`
    ${label(520,-25,caption,30,700)}
    ${group(back?'translate(1040 0) scale(-1 1)':'translate(0 0)',path(d,fill,3.2))}
    ${label(520,46,field,24,550,subtle,true)}`);
}

function draw(zh) {
  const t = (en,cn)=>zh?cn:en;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540" role="img" aria-labelledby="title desc" lang="${t('en','zh-Hans')}">
<title id="title">${t('Inferred parallel data flows in the Skydive client','Skydive 客户端并行数据流示意图')}</title>
<desc id="desc">${t('Static metadata suggests the macOS client can transmit speech and screen frames while receiving action updates. Subsequent frames can reflect the effects of local actions. The analysis does not reveal the remote model architecture.','静态元数据表明，macOS 客户端可能在发送语音与屏幕画面的同时接收动作更新。后续采集的画面可反映本地操作的结果。客户端分析无法确定远端模型的内部架构。')}</desc>
<defs>
  <pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse">
    <rect width="14" height="14" fill="#e4ecf7"/>
    <path d="M0 14L14 0" stroke="#d4e0f2" stroke-width="3"/>
  </pattern>
</defs>
<rect width="960" height="540" fill="${paper}"/>
<g stroke="${ink}" stroke-linecap="round" stroke-linejoin="round" text-anchor="middle" font-family="Avenir Next, Avenir, Helvetica Neue, PingFang SC, Microsoft YaHei, sans-serif">
  ${client(t)}
  ${lane(142,t('Speech','语音'), 'audioSender',gold)}
  ${lane(267,t('Screen frames','屏幕画面'), 'videoSender',blue)}
  ${lane(391,t('Action updates','动作更新'), 'Update',green,true)}
  ${remote(t)}
  ${label(480,517,t('Inferred from static client metadata · No traffic captured','依据客户端静态元数据推断 · 未采集网络流量'),24,550,subtle)}
</g></svg>`;
}

function panel(x,y,w,h,fill,shadow=0) {
  const p=`M13 0 Q${w/2} -1 ${w-13} 0 Q${w} 0 ${w} 13 L${w} ${h-13} Q${w+1} ${h} ${w-13} ${h} Q${w/2} ${h+1} 13 ${h} Q0 ${h} 0 ${h-13} L0 13 Q0 0 13 0 Z`;
  return group(`translate(${x} ${y})`, (shadow?group(`translate(${shadow} ${shadow})`,path(p,ink,2.5)):'')+path(p,fill,2.5));
}
function plate(height,title,body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="${height}" viewBox="0 0 960 ${height}" role="img" aria-labelledby="title">
<title id="title">${title}</title>
<rect width="960" height="${height}" fill="${paper}"/>
<g stroke="${ink}" stroke-linejoin="round" stroke-linecap="round" text-anchor="middle" font-family="Avenir Next, Avenir, Helvetica Neue, PingFang SC, Microsoft YaHei, sans-serif">
${body}
</g></svg>`;
}

// The two configurations are independent. Each mark represents 24 samples per channel.
function audio(t) {
  const c=topics.audio_video.local_constants;
  const row=(y,name,kind,rate,ms,fill)=>{
    const samples=rate*ms/1000;
    const blocks=samples/24;
    const width=520/blocks;
    const positions=Array.from({length:blocks},(_,i)=>`<rect x="${326+i*width}" y="${y+60}" width="${width-4}" height="42" rx="5" fill="${fill}" stroke-width="2.6"/>`);
    return `
    ${panel(28,y,900,145,white,4)}
    ${label(170,y+45,name,22,650,ink,true)}
    ${label(170,y+84,kind,25,600)}
    ${label(170,y+121,rate/1000+' kHz',28,650,subtle,true)}
    ${path(`M304 ${y+18}v109`,'none',2,rule)}
    ${label(584,y+43,ms+' ms',30,700,ink,true)}
    ${positions.join('\n    ')}
    ${label(584,y+132,t(samples+' samples per channel','每声道 '+samples+' 个样本'),24,650)}`;
  };
  return plate(508,t('Per-channel sample counts for two 10 ms audio configurations','两种 10 ms 音频配置下每声道的样本数换算'),`
    ${label(480,48,t('Samples per channel = sample rate × duration','每声道样本数 = 采样率 × 时长'),32,700)}
    ${row(75,'DirectAudioDevice',t('Input buffer','输入缓冲'),c.device_input_hz,1000*c.device_input_buffer_seconds,gold)}
    ${row(243,'ScreenAudioEncoding',t('Encoder setup','编码初始化'),c.encoding_initialization_hz,c.encoding_initialization_ms,blue)}
    ${label(480,443,t('Each block represents 24 samples per channel.','每格代表每声道 24 个样本。'),25,550,subtle)}
    ${label(480,481,t('Packet transmission and inference intervals remain unknown.','网络发包间隔与模型推理周期尚未确定。'),26,650)}`);
}

// Type metadata establishes membership, not transition order.
function schema(t) {
  const {incremental_actions:actions,frame_association:frames}=topics;
  const operations=actions.swift_members['SkydiveTransceiver.SkydiveAppEvent.Update.Operation'];
  const {field,optional_by_type:optional}=frames.swift_optionality;
  const typeRow=(y,name)=>{
    const nullable=optional['SkydiveTransceiver.SkydiveAppEvent.'+name];
    return `${panel(40,y,880,68,white)}
${label(237,y+44,name,30,650,ink,true)}
${path(`M416 ${y+1}v66`,'none',2)}
${label(675,y+44,nullable?t('Optional   ·   Sg','可选类型   ·   Sg'):t('Non-optional','非可选类型'),28,650,nullable?'#98431d':'#2f5597')}`;
  };
  return plate(520,t('Update operations and capture timestamp optionality','动作更新枚举与画面采集时间戳的可选性'),`
${label(480,55,'Update.Operation',33,700,ink,true)}
${operations.map((op,i)=>panel(40+224*i,82,204,72,sky,4)+label(142+224*i,128,op,28,600,ink,true)).join('\n  ')}
${label(480,206,t('The four enum cases do not establish a transition order.','四个枚举值无法确定操作的转换顺序。'),26,550,subtle)}
${path('M40 236 Q480 234 920 236','none',2,'#a09889')}
${label(480,293,field,30,600,ink,true)}
${typeRow(325,'FrameTelemetry')}
${typeRow(413,'Update')}`);
}

// Two independent counterexamples. No inferred wire format or runtime timestamps.
function context(t) {
  const cursor=(x,y)=>group(`translate(${x} ${y})`,path('M0 0L9 48L20 36L30 51L43 44L32 28L49 26Z',gold,3));
  const screen=(x,y,moved=false)=>group(`translate(${x} ${y})`,`
  ${panel(0,0,330,118,white,4)}
  ${path('M1 30Q166 29 329 30','none',2.5)}
  ${[0,1,2].map(i=>dot(19+20*i,15,5,[blue,gold,green][i],1.8)).join('')}
  ${panel(moved?169:18,46,142,53,green)}
  ${label(moved?240:89,82,t('Export','导出'),28,650)}
  ${moved?'<rect x="18" y="46" width="142" height="53" rx="12" fill="none" stroke="#98431d" stroke-width="3" stroke-dasharray="7 7"/>':''}
  ${cursor(138,87)}`);
  const arrow=y=>group(`translate(434 ${y})`,path('M0 -6Q36 -7 66 -6L66 -17L93 0L66 17V6Q32 7 0 6Z',blue,2.5));
  const title=(y,k,s)=>dot(55,y-10,21,gold,2.5)+label(55,y-1,k,26,700)+label(488,y,s,31,700);
  return plate(656,t('Independent changes in target position and task instructions','目标位置与任务指令独立变化的两种假设场景'),`
  ${title(60,'A',t('Fixed instruction, changed target position','任务指令不变，目标位置变化'))}
  ${screen(65,92)}
  ${arrow(152)}
  ${screen(562,92,true)}
  ${label(230,275,t('Run export','执行导出'),28)}
  ${label(727,275,t('Run export','执行导出'),28)}
  ${path('M34 312 Q480 313 926 312','none',2,'#a09889')}
  ${title(373,'B',t('Fixed screen content, revised instruction','屏幕内容不变，任务指令修订'))}
  ${screen(65,405)}
  ${arrow(465)}
  ${screen(562,405)}
  ${label(230,588,t('Run export','执行导出'),28)}
  ${label(727,588,t('Highlight target only','仅标注位置'),28,650,'#98431d')}
  ${label(480,636,t('Hypothetical scenarios · Cursor marks the initial target position','假设场景 · 光标标示目标的初始位置'),23,550,subtle)}`);
}

const rule='#c9c5bc';
const field=(x,y,name,size=24)=>label(x,y,name,size,550,ink,true);
const timingPanel='M47 27Q479 25 909 27Q932 27 932 50Q934 292 932 513Q932 535 910 535Q482 536 48 535Q26 535 26 513Q25 301 26 49Q26 27 47 27Z';

// Braces share their end points at submit, accepted and ready.
function submission(t) {
  return `
    ${dot(129,103,34,gold)}
    ${path('M128 81Q129 95 129 104L144 112M128 74V79M101 103H106M151 103H157M129 126V131')}
    ${dot(129,103,3,ink,0)}
    ${label(129,177,t('Submission','提交与接收'),26,700)}
    ${field(563,63,'submitToReady',26)}
    ${path('M251 121V104Q251 89 269 89Q410 90 536 89Q557 89 563 78Q569 89 590 89Q744 90 856 89Q875 89 875 105L875 121','none',3.8)}
    ${path('M251 121V133Q251 148 268 148L385 148Q400 148 407 159Q414 148 429 148L545 148Q563 148 563 133V121M563 133Q563 148 581 148L697 148Q712 148 719 159Q726 148 741 148Q799 149 856 148Q875 148 875 133V121','none',3.8)}
    ${[251,563,875].map(x=>dot(x,121,7,gold)).join('')}
    ${label(304,126,t('Submit','提交'),20,650,subtle)}
    ${label(632,126,t('Accepted','已接收'),20,650,subtle)}
    ${label(826,126,t('Ready','就绪'),20,650,subtle)}
    ${field(407,191,'submitToAccepted')}
    ${field(719,191,'acceptedToReady')}`;
}

function frame(t) {
  const entries = [[328,'Capture to ready','采集至就绪','captureToReady'],
                   [579,'Ready to start','就绪至开始','readyToStart'],
                   [799,'Execution','动作执行','execution']];
  return `
    ${path('M101 238L151 238Q163 238 163 249V278Q163 286 154 286L105 286Q95 286 95 276L95 246Q95 238 101 238Z',blue)}
    ${path('M95 251H162M103 245H105M113 245H115','none',2.5)}
    ${path('M128 261L135 292L142 283L150 296L159 290L150 278L162 277Z',white)}
    ${label(129,331,t('Frame &amp; action','画面与动作'),24,700)}
    ${entries.map(([x,en,zh,id])=>`
      ${label(x,272,t(en,zh),24,650,'#2f5597')}
      ${field(x,315,id,23)}`).join('')}
    <path d="M460 245L460 328M696 245L696 328" stroke="${rule}" stroke-width="2.2" stroke-dasharray="6 7"/>`;
}

function other(t) {
  const columns = [[382,'Input and video','输入与画面',['inputPreparation','videoQueueToSend','waitToInject']],
                   [724,'Tokens','词元',['betweenTokens','firstToken','sendToFirstToken']]];
  return `
    ${path('M100 417H159M99 438H160M99 459H160','none',3.8)}
    ${dot(113,417,8,green)}${dot(146,438,8,green)}${dot(126,459,8,green)}
    ${label(129,500,t('Other fields','其他观测项'),26,700)}
    ${columns.map(([x,en,zh,ids])=>`
      ${label(x,392,t(en,zh),25,650,'#2f6e48')}
      ${ids.map((id,i)=>field(x,433+i*36,id,24)).join('')}`).join('')}
    <path d="M551 375L551 510" stroke="${rule}" stroke-width="2.2" stroke-dasharray="6 7"/>`;
}

function timing(zh) {
  const t=(en,cn)=>zh?cn:en;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="632" viewBox="0 0 960 632" role="img" aria-labelledby="title desc" lang="${t('en','zh-Hans')}">
<title id="title">${t('AVASTiming.Stage field groups and potential interval overlap','AVASTiming.Stage 计时字段分组与潜在区间重叠')}</title>
<desc id="desc">${t('The field names suggest that submitToReady may overlap with submitToAccepted and acceptedToReady. The diagram also groups three screen and action fields and six additional timing fields. Durations and event order remain unverified.','根据字段名推断，submitToReady 可能与 submitToAccepted、acceptedToReady 所指的区间重叠。另两组分别包含三项画面与动作计时、六项其他观测指标。实际时长与事件顺序尚未验证。')}</desc>
<rect width="960" height="632" fill="${paper}"/>
<g stroke="${ink}" stroke-linecap="round" stroke-linejoin="round" text-anchor="middle" font-family="Avenir Next, Avenir, Helvetica Neue, PingFang SC, Microsoft YaHei, sans-serif">
  <g transform="translate(5 5)">${path(timingPanel,ink)}</g>
  ${path(timingPanel,white)}
  ${path('M45 214Q463 215 912 214M45 351Q445 350 912 351','none',2.7,rule)}
  ${submission(t)}
  ${frame(t)}
  ${other(t)}
  ${label(480,578,t('Grouped by field name. Durations and event order were not measured.','分组依据字段名称推断，未实测区间时长与事件顺序。'),23,550,subtle)}
  ${label(480,610,t('Braces indicate possible overlap. Nesting and additivity remain unverified.','括号表示可能重叠的区间，实际嵌套关系与可加性尚未验证。'),23,550,subtle)}
</g></svg>`;
}

for (const lang of ['en','zh']) {
  const t = (en,zh)=>lang==='zh'?zh:en;
  for (const [name,svg] of Object.entries({duplex:draw(lang==='zh'),audio:audio(t),schema:schema(t),context:context(t),timing:timing(lang==='zh')})) {
    if (name==='timing') {
      const stages=topics.stage_timing.swift_members['Skydive.AVASTiming.Stage'];
      for (const stage of stages) {
        if (!svg.includes('>'+stage+'</text>')) throw new Error('Missing timing label '+stage);
      }
    }
    writeFileSync(new URL(`../static/img/blogs/${name}-${lang}.svg`,import.meta.url),svg.replace(/^ +$/gm,'')+'\n');
  }
}
