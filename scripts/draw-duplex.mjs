// Rebuild the bilingual, editable vector plates with node scripts/draw-duplex.mjs.
import {readFileSync, writeFileSync} from 'node:fs';
import {deepEqual, equal} from 'node:assert/strict';

import {schema} from './duplex-schema.mjs';
import {context} from './duplex-context.mjs';
import {timing} from './duplex-timing.mjs';

const {topics} = JSON.parse(readFileSync(new URL('../static/blogs/open-skydive-duplex/research-evidence.json',import.meta.url)));
const ink='#22201C', paper='#F8F1E3', yellow='#EDC25E', blue='#8FB0DE', green='#8FC2A0';
const navy='#2F5597', pine='#2F6E48', rust='#A84A22', mute='#655F56';
const sky='#E4ECF7', leaf='#E6F3E8', sand='#F2D6A2', peach='#FBE9DA', white='#fff';
const mono='Menlo,Consolas,monospace';
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const group=(x,y,body,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
const p=(d,fill='none',sw=2.8,stroke=ink,dash='')=>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"`:''}/>`;
const dot=(x,y,r,fill,sw=2.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke-width="${sw}"/>`;
const label=(x,y,txt,size=24,color=ink,weight=650,font='')=>
  `<text x="${x}" y="${y}" font-weight="${weight}" font-size="${size}" fill="${color}" stroke="none"${font?` font-family="${font}"`:''}>${txt}</text>`;
const code=(x,y,s,size=21,color=ink)=>label(x,y,s,size,color,600,mono);

// Control point offsets are deterministic. Quantitative positions stay on their exact scale.
function box(x,y,w,h,fill=white,shadow=4,r=12,sw=2.6,dash='') {
  const mid=Math.round(w/2);
  const shape=`M${r} 0Q${mid} -1 ${w-r} 0Q${w} 0 ${w} ${r}Q${w+1} ${h/2} ${w} ${h-r}Q${w} ${h} ${w-r} ${h}Q${mid} ${h+1} ${r} ${h}Q0 ${h} 0 ${h-r}Q-1 ${h/2} 0 ${r}Q0 0 ${r} 0Z`;
  return group(x,y,(shadow?group(shadow,shadow,p(shape,ink,1.8)):'')+p(shape,fill,sw,ink,dash));
}
const chip=(x,y,w,title,color,size=22)=>box(x,y,w,38,color,0,17,2)+label(x+w/2,y+27,title,size,white,750);
const arrow=(a,b,y,c=yellow)=>{
  const dir=Math.sign(b-a), w=Math.abs(b-a);
  return group(a,y,`<g transform="scale(${dir} 1)">`+
    p(`M0 -6Q${w/2} -7 ${w-18} -6V-14L${w} 0L${w-18} 14V6Q${w/2} 7 0 6Z`,c,2.3)+'</g>');
};
function plate(lang,h,title,desc,parts) {
  return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="title desc" lang="${lang}" width="960" height="${h}" viewBox="0 0 960 ${h}">
<title id="title">${title}</title>
<desc id="desc">${desc}</desc>
<rect width="960" height="${h}" fill="#fff"/>
<g stroke="${ink}" stroke-linejoin="round" stroke-linecap="round" font-family="Avenir Next,Avenir,Helvetica Neue,PingFang SC,Microsoft YaHei,sans-serif" text-anchor="middle">
${parts.join('\n')}
</g></svg>\n`;
}

function mic(x,y) {
  return group(x,y,box(9,0,30,52,yellow,0,15,3)+
    p('M10 15h11m-11 9h10m9 -8h9m-9 9h9M2 33C2 70 47 70 47 33M24 61v13m-16 1h32','none',3.6));
}
function screen(x,y) {
  return group(x,y,box(0,0,70,49,blue,0,6,3)+box(5,5,60,35,white,0,3,2)+
    p('M9 16h51M15 11h1m6 0h1m6 0h1M36 50v11m-16 1h31','none',3)+box(31,23,25,10,green,0,2,1.8));
}
function cursor(x,y) {
  return group(x,y,box(0,16,67,26,green,2,8)+p('M24 27L36 74L45 60L59 78L70 70L55 51L74 49Z',white,3)+p('M26 4v7M6 1l6 7m33 -6l-5 7'));
}
function robot(x,y,s) {
  const feet=seq(2,i=>group(17+i*46,105,box(6,0,15,33,blue,0,5)+box(0,27,27,12,sand,0,4)));
  return group(x,y,feet+p('M54 18V6M20 76L3 85v19M88 76l19 10 11-19','none',6)+
    dot(54,5,6,yellow)+dot(3,106,7,blue)+dot(119,65,7,yellow)+box(7,30,94,21,yellow,0,7)+
    box(15,16,78,48,blue,2,15,3)+box(23,23,62,32,ink,0,13)+
    dot(42,39,5,'#A6E8D6',0)+dot(67,39,5,'#A6E8D6',0)+
    box(22,68,65,45,blue,2,7,3)+box(31,76,47,23,white,0,5)+
    p('M36 89h7l4-7 5 14 6-11 4 4h11','none',2.7,pine)+
    dot(18,76,9,yellow)+dot(91,76,9,yellow)+p('M113 15l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z',yellow,2),s);
}
function timer(x,y) {
  return group(x,y,p('M15 0h17M24 0v8m17 4l5-5','none',4)+dot(24,31,23,yellow,3)+
    p('M24 15v16l12 7M8 31h3m26 0h3m-16 13v3','none',3)+dot(24,31,2,ink));
}

function duplex(lang,t) {
  const b=[box(10,10,940,178,white,0,15,2.3,'9 7'),
    chip(26,24,276,t('A   WebRTC reservation','A   WebRTC 连接预留'),navy),
    box(28,78,277,87,sky,4),code(166,112,'WebRTCReservation',21,navy),code(166,145,'slot · preparing',19),
    arrow(316,362,121),box(372,78,228,87,paper),timer(383,95),
    code(512,112,'ReservedOffer',19),code(512,144,'expires',20,rust),
    p('M607 121h24V61h40M631 121v21h40'),p('M670 54l13 7-13 7ZM670 135l13 7-13 7Z',ink,1),
    box(688,28,241,62,leaf,3),label(808,68,t('Reuse answer','复用预留应答'),24,pine),
    box(688,111,241,58,peach,3),label(808,149,t('Renegotiate','失败后重新协商'),23,rust),
    label(489,50,t('Offer lifetime','预留有效期'),22,mute),
    box(10,208,940,534,white,0,15,2.3,'9 7'),
    chip(26,223,276,t('B   Duplex streams','B   全双工并行通路'),pine),
    label(508,251,t('Client-side data flow','客户端数据流示意'),24),
    box(26,280,684,432,paper,3,16),
    box(756,280,171,432,sky,4,16,2.5,'8 6'),
    label(842,324,t('Model','远端模型'),26),robot(792,397,.93),
    label(842,584,t('Multimodal','多模态推理'),22,navy),
    t(label(842,615,'inference',22,navy),''),
    p('M786 353h111m-111 301h111','none',2,navy,'6 6')];
  const tracks=[
    [354, mic(70,316), t('Audio queue','语音队列'),'audioQueue','audioSender',yellow],
    [498, screen(57,466),t('Video pacing','视频调度'),'ModelVideoCadence','videoSender',blue],
    [641, cursor(59,603),t('Action queue','动作队列'),'AppEventQueues.Action','eventDecoder',green],
  ];
  for (const [y,icon,title,field,port,fill] of tracks) {
    const back=field==='AppEventQueues.Action';
    b.push(icon,box(146,y-50,286,101,white,4),label(289,y-10,title,24),
      code(289,y+26,field,20,back?pine:navy),code(571,y+46,port,22,back?pine:navy),
      back?arrow(780,446,y+4,fill):arrow(447,779,y+4,fill));
  }
  b.push(seq(40,i=>{
    const h=Math.round(3+Math.abs(Math.sin(i*1.7)*Math.sin(i*.23))*17);
    return p(`M${462+6*i} ${323-h}v${2*h}`,'none',3.4,i<25?ink:rust);
  }),seq(5,i=>group(465+i*47,447,box(0,0,36,27,white,1,3,2)+p('M1 7h34','none',2)+box(4+i*3,12,13,9,blue,0,1,1.5))),
    code(574,616,'Update · id · op',20,pine),
    p('M84 615C6 615 10 502 47 502','none',2.7,ink,'6 5'),p('M45 495l12 7-12 7Z',ink,1.5));
  return plate(lang,753,t('Skydive connection and duplex feedback','Skydive 连接预留与全双工反馈'),
    t('A reserved answer can be reused or renegotiated. Audio, video and decoded updates form a feedback loop.','预留应答可复用，失败时重新协商。语音、画面与解码后的动作更新形成反馈回路。'),b);
}

function codec(x,y) {
  return group(x,y,seq(4,i=>p(`M${15+12*i} 0v72M0 ${15+12*i}h72`,'none',3.6))+
    box(6,6,60,60,blue,0,8,3)+box(14,14,44,44,white,0,5)+
    p('M19 37h6l5-10 8 19 5-13 4 4h6','none',3,navy));
}

function audio(lang,t) {
  const c=topics.audio_video.local_constants;
  const deviceMs=1000*c.device_input_buffer_seconds, encodingMs=c.encoding_initialization_ms;
  equal(deviceMs,encodingMs,'Compare equal time windows');
  const configurations=[
    [c.device_input_hz,deviceMs,'DirectAudioDevice','deviceInputSampleRate','inputIOBufferDuration',
      t('A   Device input','A   设备输入'),mic(49,81),yellow,navy],
    [c.encoding_initialization_hz,encodingMs,'ScreenAudioEncoding','sampleRate','opusPacketMilliseconds',
      t('B   Encoder setup','B   编码初始化'),codec(39,83),blue,pine],
  ];
  const b=[box(14,14,930,318,paper,0,16,2.4,'9 7'),
    box(14,357,930,389,white,4,16),
    label(480,402,t('Samples per channel within the same window','相同时间窗内的单声道样本数'),29),
    p('M40 423Q357 421 916 423','none',1.8,'#cabda4'),
    label(474,724,t('One block represents 24 samples','每个色块代表 24 个样本'),22,mute)];
  const x=196,w=690;
  for(const [i,[hz,ms,name,rateField,timeField,title,icon,color,accent]] of configurations.entries()){
    const samples=hz*ms/1000, kHz=hz/1000;
    b.push(group(33+456*i,34,
      box(0,0,432,276,white,4,12)+chip(18,16,238,title,accent,22)+icon+
      code(261,104,name,22)+label(261,149,`${kHz} kHz × ${ms} ms`,28,accent,750)+
      p('M22 175Q200 176 409 175','none',1.7,'#b8af9e')+
      code(216,210,rateField,21)+code(216,249,timeField,21)));
    const y=500+102*i, count=samples/24, step=w/count;
    equal(count%1,0);
    b.push(label(106,y-2,`${kHz} kHz`,24,accent),
      label(106,y+33,t(`${samples} samples`,`${samples} 个样本`),21),
      seq(count,j=>box(x+step*j+2,y-25,step-4,56,color,0,5,2)));
  }
  b.push(p(`M${x} 462v-10h${w}v10M${x} 655h${w}`,'none',2.5),
    ...[0,1,2].map(i=>group(x+w*i/2,655,p('M0 -5v12')+label(0,34,`${i*deviceMs/2} ms`,21))),
    box(465,431,152,36,leaf,0,16,2),label(541,457,`${deviceMs} ms`,22,pine));
  return plate(lang,764,t('Audio buffer and encoding settings','音频缓冲与编码参数'),
    t('Sample counts are calculated from two independent settings. Each block represents 24 samples per channel.',
    '分别从设备输入和编码初始化参数计算单声道样本数，每个色块代表 24 个样本。'),b);
}

const operations=topics.incremental_actions.swift_members['SkydiveTransceiver.SkydiveAppEvent.Update.Operation'];
const stages=topics.stage_timing.swift_members['Skydive.AVASTiming.Stage'];
equal(stages.length,12);
const optional=topics.frame_association.swift_optionality;
deepEqual(optional.optional_by_type,{
  'SkydiveTransceiver.SkydiveAppEvent.Update':true,
  'SkydiveTransceiver.SkydiveAppEvent.FrameTelemetry':false,
});
const requiredLabels = {
  duplex: ['WebRTCReservation','ReservedOffer','audioQueue','eventDecoder','audioSender','videoSender','ModelVideoCadence'],
  audio: [...topics.audio_video.rea_ivars.DirectAudioDevice,
    ...topics.audio_video.swift_members['DesktopCapture.ScreenAudioEncoding']],
  schema: [...operations, optional.field, 'sentBytes','interrupted','inkPreview','append'],
  context: ['observation','steering','stopGate','recentPictures','steeringRevision','isCurrentSubmission'],
  timing: [...stages,'_speechToFirstFrameMs','_speechToFirstActionMs'],
};
for (const lang of ['zh','en']) {
  const t=(en,zh)=>lang==='zh'?zh:en;
  for (const render of [duplex,audio,schema,context,timing]) {
    const svg=render(lang,t);
    for(const field of requiredLabels[render.name]) {
      equal(svg.includes(field),true,`Missing ${field} in ${render.name}-${lang}`);
    }
    writeFileSync(new URL(`../static/img/blogs/${render.name}-${lang}.svg`,import.meta.url),svg);
  }
}
