// Fig. 3. The branches denote alternatives or shared field names, never a wire sequence.
// Source: research-evidence.json, incremental_actions and frame_association.
export function schema(lang, t) {
  const ink = '#22201C', paper = '#F8F1E3', blue = '#8FB0DE', yellow = '#EDC25E';
  const green = '#8FC2A0', rose = '#E7A6A0', muted = '#585249', pale = '#E4ECF7';
  const parts = [];
  const draw = s => parts.push(s);
  const path = (d, fill = 'none', stroke = ink, width = 2.5) =>
    draw(`<path d="${d}" stroke="${stroke}" fill="${fill}" stroke-width="${width}"/>`);
  const dot = (x, y, r, fill = ink, sw = 2) =>
    draw(`<circle cx="${x}" cy="${y}" r="${r}" stroke="${ink}" fill="${fill}" stroke-width="${sw}"/>`);
  const text = (x, y, label, size = 21, weight = 600, anchor = 'start', fill = ink) =>
    draw(`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${label}</text>`);
  const center = (x, y, label, size, weight, fill) => text(x, y, label, size, weight, 'middle', fill);
  // Slightly bowed lines and asymmetric corners make each printed panel feel hand inked.
  function panel(x, y, w, h, fill, r = 13, shadow = 4) {
    const d = `M${r} 0 Q${w*.46} -1.6 ${w-r} 0 Q${w+1} 0 ${w} ${r}
      Q${w+1} ${h*.55} ${w} ${h-r} Q${w} ${h+1} ${w-r} ${h}
      Q${w*.57} ${h+1.5} ${r} ${h} Q-1 ${h} 0 ${h-r}
      Q1 ${h*.48} 0 ${r} Q0 1 ${r} 0Z`;
    draw(`<g transform="translate(${x} ${y})">`);
    if (shadow) draw(`<path d="${d}" transform="translate(${shadow} ${shadow})" fill="${ink}"/>`);
    path(d, fill, ink, shadow ? 2.6 : 2);
    draw('</g>');
  }

  // Operation enum. Each branch has its own glyph and is the same distance from op.
  panel(22, 18, 911, 214, '#fff');
  panel(44, 42, 36, 30, blue, 5, 0);
  panel(52, 34, 36, 30, yellow, 5, 0);
  path('M60 44l19 -1 M60 52l13 0', 'none', ink, 2);
  text(105, 63, 'SkydiveAppEvent.Update', 29, 700);
  for (const [x, width, field] of [[521,64,'id'],[601,149,'command'],[766,140,'preview']]) {
    panel(x, 36, width, 38, paper, 10, 0);
    center(x + width/2, 62, field, 21);
  }
  path('M42 88 Q490 90 913 88', 'none', '#C4BCAC', 1.8);
  text(48, 121, 'op', 23, 700);
  text(92, 121, 'Update.Operation', 22, 600);
  text(905, 120, t('Four possible values', '四种可选操作'), 20, 500, 'end', muted);
  path('M59 129L59 138 Q455 137 810 139');
  const ops = [
    ['begin', t('Start', '开始'), yellow, 'M-5 -8L8 0L-5 8Z'],
    ['delta', t('Increment', '增量'), blue, 'M-8 0L8 0M0 -8L0 8'],
    ['ready', t('Ready', '就绪'), green, 'M-8 0L-2 6L9 -7'],
    ['cancelled', t('Cancel', '取消'), rose, 'M-6 -6L6 6M6 -6L-6 6'],
  ];
  ops.forEach(([name, label, color, symbol], i) => {
    const x = 47 + i * 221;
    path(`M${x+100} 139l0 15`);
    dot(x + 100, 138.5, 3);
    panel(x, 150, 200, 68, color, 10, 3);
    dot(x + 32, 184, 17, '#fff');
    draw(`<g transform="translate(${x+32} 184)">`);
    path(symbol, i ? 'none' : ink, ink, 3);
    draw('</g>');
    center(x + 121, 175, name, 21, 700);
    center(x + 121, 206, label, 18, 500);
  });

  // Payload fields and the separate per-typing execution record.
  panel(22, 256, 472, 231, '#fff');
  panel(517, 256, 416, 231, '#fff');
  path('M47 302Q139 299 235 303', 'none', yellow, 9);
  text(46, 297, t('Update payload', 'Update 的增量内容'), 25, 700);
  path('M542 302Q617 300 679 302', 'none', green, 9);
  text(541, 297, 'LiveTyping', 25, 700);
  text(907, 296, t('Typing state', '输入状态'), 20, 500, 'end', muted);

  panel(48, 336, 92, 44, pale, 7, 2);
  for (let i = 0; i < 6; i++) {
    path(`M${57+i*13} 346l6 0 M${58+i*13} 356l6 0`, 'none', ink, 4);
  }
  path('M74 368l39 0', 'none', ink, 4);
  text(164, 345, t('Text', '文字'), 20, 600, 'start', '#2F5597');
  text(164, 375, 'beginsTyping  ·  append', 22);
  path('M45 397 Q258 395 471 397', 'none', '#C4BCAC', 1.6);
  path('M48 459Q71 417 94 446T138 444', 'none', '#3D63A8', 4);
  for (const [x,y] of [[48,459],[72,434],[94,446],[116,460],[138,444]]) dot(x, y, 4, blue);
  path('M86 435l20 -26 10 8 -21 24 -13 4Z', yellow);
  path('M86 435l9 6 M101 416l9 8');
  text(164, 430, t('Ink strokes', '笔迹'), 20, 600, 'start', '#2F5597');
  text(164, 460, 'inkPreview  ·  points', 22);

  const states = [['progress', t('Progress','输入进度')], ['sentBytes', t('Bytes sent','已发字节数')], ['interrupted', t('Interrupted','是否中断')]];
  states.forEach(([key, label], i) => {
    const y = 342 + i*55;
    if (!i) {
      dot(561,y,16,pale);
      path('M561 342L561 326A16 16 0 0 1 574 351Z', blue);
    } else if (i === 1) {
      panel(544,385,33,24,green,4,0);
      path('M550 397l20 0 M565 391l6 6 -6 6');
    } else {
      dot(561,y,16,rose);
      path('M555 446h12v12h-12Z', ink);
    }
    text(594, y+7, key, 22, 650);
    text(907, y+7, label, 19, 500, 'end', muted);
  });

  // The same Swift field name with two different type annotations.
  panel(22, 512, 911, 221, '#fff');
  dot(66, 553, 20, yellow);
  path('M66 540L66 553L76 558 M62 526L70 526 M66 526L66 532');
  text(104, 561, t('Capture time','画面采集时间'), 25, 700);
  text(908, 561, 'inputVideoCaptureNTPMilliseconds', 23, 600, 'end');
  path('M479 573V587 M253 599V587Q477 585 703 587V599');
  dot(479, 587, 3.5);
  panel(47, 598, 413, 117, pale, 12, 3);
  panel(494, 598, 414, 117, '#E5F2E7', 12, 3);
  center(253, 628, 'Update', 23, 700);
  center(701, 628, 'FrameTelemetry', 23, 700);
  center(253, 663, t('Optional','可选类型'), 20, 600, '#2F5597');
  center(701, 663, t('Non-optional','非可选类型'), 20, 600, '#2F6E48');
  center(253, 696, t('Swift type suffix  Sg','Swift 类型后缀  Sg'), 19, 550);
  center(701, 696, t('No Sg suffix','无 Sg 后缀'), 19, 550);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="760" viewBox="0 0 960 760" role="img" lang="${lang}" aria-labelledby="title desc">
<title id="title">${t('Action updates and frame capture time', '动作更新与画面采集时间')}</title>
<desc id="desc">${t('Update supports begin, delta, ready and cancelled. Text and ink fields describe content. LiveTyping tracks bytes sent and interruptions. The capture timestamp is optional in Update and non-optional in FrameTelemetry.', 'Update 支持开始、增量、就绪和取消四种操作，含文字和笔迹字段。LiveTyping 记录发送进度和中断状态。采集时间戳在 Update 中可选，在 FrameTelemetry 中为非可选类型。')}</desc>
<rect width="960" height="760" fill="#fff"/>
<g font-family="Avenir Next,Avenir,Helvetica Neue,Arial,PingFang SC,Microsoft YaHei,Noto Sans CJK SC,sans-serif" stroke-linejoin="round" stroke-linecap="round">
${parts.join('\n')}
</g></svg>\n`;
}
