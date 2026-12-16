// The bracket and markers describe common event boundaries, not durations.
const ink = '#22201c', paper = '#f8f1e3', blue = '#2f5597', green = '#2f6e48';
const gold = '#edc25e', sky = '#8fb0de', mint = '#8fc2a0';
const p = (d, fill='none', sw=2.8, line=ink) =>
  `<path d="${d}" fill="${fill}" stroke-width="${sw}" stroke="${line}"/>`;
const dot = (x,y,r,fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke-width="2.8"/>`;
const label = (x,y,s,size=25,color=ink,weight=650,anchor='middle',mono=false) =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" stroke="none"${mono?' font-family="Menlo, Consolas, monospace"':''}>${s}</text>`;
const code = (x,y,s,size=22,color=ink) => label(x,y,s,size,color,550,'middle',true);
const at = (x,y,body) => `<g transform="translate(${x} ${y})">${body}</g>`;
function card(x,y,w,h,fill='#fff',shadow=4) {
  const outline=`M14 0Q${w*.44} -1.8 ${w-14} 0Q${w} 0 ${w} 14Q${w+1} ${h*.43} ${w} ${h-14}Q${w} ${h} ${w-14} ${h}Q${w*.6} ${h+1.4} 14 ${h}Q0 ${h} 0 ${h-14}Q-1 ${h*.6} 0 14Q0 0 14 0Z`;
  return at(x,y,(shadow?at(shadow,shadow,p(outline,ink)):'')+p(outline,fill));
}
const clock = dot(0,0,18,gold)+p('M0 -11V1L9 6M-2 -24H3M0 -24V-19M14 -14L18 -18','none',3.4);
const screen = p('M-17 -13L14 -13Q19 -13 19 -8L19 9Q19 13 14 13L-16 13Q-20 13 -20 8L-20 -9Q-20 -13 -17 -13Z',sky)+
  p('M-19 -5H18M-14 -9H-12M-7 -9H-5','none',2)+p('M0 1L4 20L9 14L14 22L20 18L14 10L21 10Z','#fff',2.4);
const waves = p('M-21 -3V4M-14 -11V12M-7 -6V7M0 -17V17M7 -11V11M14 -5V5M21 -9V10','none',5,green);
const tokens = p('M-20 -10L-9 -16L2 -10V3L-9 9L-20 3Z',gold,2.4)+p('M-19 -9L-9 -3L2 -10M-9 -3V9','none',2.2)+
  p('M-2 0L9 -6L20 0V13L9 19L-2 13Z','#e39a5b',2.4)+p('M-2 0L9 6L20 0M9 6V19','none',2.2);

export function timing(lang,t) {
  const title=t('Overlapping action intervals and session timing in Skydive','Skydive 动作计时区间与会话首帧、首动作计时');
  const desc=t('For one submission with shared event boundaries, acceptance splits the submit-to-ready interval into two parts. Session metrics use speech as a reference for the first frame and first action.',
    '同一次提交中，若计时采用相同的事件边界，接收事件将提交至就绪划分为两个子区间。会话计时另以语音为参照，记录首帧与首个动作。');
  const groups=[
    [24, screen, t('Frame and action','画面与动作'),blue,['captureToReady','readyToStart','execution']],
    [332, waves, t('Input and video','输入与视频'),green,['inputPreparation','videoQueueToSend','waitToInject']],
    [640, tokens, t('Tokens','词元'),'#a84a22',['sendToFirstToken','firstToken','betweenTokens']],
  ];
  const boundaries = [[99,t('Submitted','提交'),gold],[480,t('Accepted','接收'),sky],[861,t('Ready','就绪'),mint]];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="764" viewBox="0 0 960 764" lang="${lang}" role="img" aria-labelledby="title desc">
<title id="title">${title}</title>
<desc id="desc">${desc}</desc>
<rect width="960" height="764" fill="${paper}"/>
<g stroke="${ink}" stroke-linecap="round" stroke-linejoin="round" font-family="Avenir Next, Avenir, Helvetica Neue, PingFang SC, Microsoft YaHei, sans-serif">
  ${card(24,22,910,248)}
  ${at(66,63,clock)}
  ${label(100,71,t('One submission, two subintervals','一次提交的两个计时子区间'),28,ink,700,'start')}
  ${code(784,70,'AVASTiming.Stage',22,blue)}
  ${p('M46 93Q480 94 910 93','none',2,'#d3cec4')}
  ${code(480,129,'submitToReady',25)}
  ${p('M99 171V155Q99 145 113 145Q315 146 459 145Q476 145 480 136Q484 145 501 145Q726 146 847 145Q861 145 861 155V171','none',3)}
  ${p('M99 173H861','none',2.7,'#948e84')}
  ${boundaries.map(([x,s,color])=>dot(x,173,8,color)+label(x,207,s,21)).join('')}
  ${p('M99 221V233Q99 238 109 238L165 238M414 238L472 238Q480 238 480 229V221M480 229Q480 238 490 238L562 238M778 238L849 238Q861 238 861 229V221','none',3)}
  ${card(157,217,264,40,'#fbedbf',0)}
  ${card(542,217,256,40,'#e4ecf7',0)}
  ${code(289,245,'submitToAccepted',22)}
  ${code(670,245,'acceptedToReady',22)}
  ${groups.map(([x,icon,name,color,fields])=>at(x,294,`
    ${card(0,0,294,204)}
    ${at(39,35,icon)}
    ${label(168,44,name,24,color,700)}
    ${p('M17 66Q151 65 277 66','none',2,'#d3cec4')}
    ${fields.map((field,i)=>code(147,104+38*i,field,22)).join('')}
  `)).join('')}
  ${card(24,523,910,170)}
  ${at(66,559,waves)}
  ${label(102,566,t('Session timing','会话计时'),27,ink,700,'start')}
  ${code(759,566,'SkydiveSessionLifecycle',21,green)}
  ${p('M46 583Q480 582 910 583','none',2,'#d3cec4')}
  <path d="M480 600V675" stroke="#a59c8b" stroke-width="2" stroke-dasharray="6 7"/>
  ${label(251,622,t('Speech to first frame','语音至首帧'),24,blue)}
  ${label(705,622,t('Speech to first action','语音至首个动作'),24,green)}
  ${code(251,663,'_speechToFirstFrameMs',22)}
  ${code(705,663,'_speechToFirstActionMs',22)}
  ${label(480,741,t('Schematic · Adding the full interval and both parts counts the same time twice.','区间示意 · 在同一时钟下，总区间与两个子区间相加会重复计时。'),22,'#615c54',550)}
</g></svg>\n`;
}
