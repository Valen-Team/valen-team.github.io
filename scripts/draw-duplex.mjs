// Run node scripts/draw-duplex.mjs to regenerate the two sets of vector figures.
// Geometry is in a 960-unit viewBox. Labels remain selectable in the source SVG.
import {readFileSync, writeFileSync} from 'node:fs';
import {deepEqual, equal} from 'node:assert/strict';

const {topics} = JSON.parse(readFileSync(
  new URL('../static/blogs/open-skydive-duplex/research-evidence.json', import.meta.url), 'utf8',
));

const ink = '#13263e', muted = '#53677e', rule = '#a9b8ca', grid = '#d6dfe9';
const blue = '#2056a3', teal = '#00756d', white = '#ffffff';
const sky = '#eaf2fd', mint = '#e3f4f1', pale = '#f4f7fb';
const mono = 'Menlo, Consolas, "Liberation Mono", monospace';
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const seq = (n, fn) => Array.from({length: n}, (_, i) => fn(i)).join('\n');
const rect = (x, y, w, h, fill, border = 'none', width = 1.6) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${border}" stroke-width="${width}"/>`;
const path = (d, stroke = ink, width = 2, dash = '', fill = 'none') =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="${fill}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const line = (x1, y1, x2, y2, stroke = grid, width = 1.6, dash = '') =>
  path(`M${x1} ${y1}L${x2} ${y2}`, stroke, width, dash);
const circle = (x, y, r, fill, stroke = 'none', width = 1.5) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const text = (x, y, value, size = 25, color = ink, weight = 500, anchor = 'middle', font = '') =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}"${font ? ` font-family='${font}'` : ''}>${escape(value)}</text>`;
const code = (x, y, value, size = 23, color = ink, anchor = 'middle') =>
  text(x, y, value, size, color, 500, anchor, mono);
const arrow = (x, y, to, color) => {
  const dir = Math.sign(to - x);
  return line(x, y, to - 13 * dir, y, color, 3) +
    path(`M${to} ${y}l${-16*dir} -8v16Z`, 'none', 0, '', color);
};
const section = (y, letter, title) =>
  text(34, y, letter, 29, blue, 700, 'start') + text(78, y, title, 27, ink, 600, 'start');

function sheet(language, height, title, description, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="${height}" viewBox="0 0 960 ${height}" lang="${language}" role="img" aria-labelledby="title desc">
<title id="title">${escape(title)}</title>
<desc id="desc">${escape(description)}</desc>
<rect width="960" height="${height}" fill="white"/>
<g font-family="Helvetica Neue, Arial, PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif" style="font-variant-numeric:tabular-nums">
${body.join('\n')}
</g>
</svg>\n`;
}

// Illustrative stream symbols. The logical paths encode direction, not traffic or cadence.
function duplex(lang, t) {
  const body = [];
  const header = (x, w, label) => {
    body.push(text(x + w / 2, 54, label, 28, ink, 650), line(x, 77, x + w, 77, ink, 2.3));
  };
  header(34, 275, t('Skydive client', 'Skydive 客户端'));
  header(331, 341, t('Parallel streams', '并行数据流'));
  header(694, 232, t('Remote model', '远端模型'));
  const stages = [
    [157, t('Audio capture', '语音采集'), 'audioSender', blue, sky],
    [300, t('Screen capture', '屏幕采集'), 'videoSender', blue, sky],
    [443, t('Execution', '动作执行'), 'Update', teal, mint],
  ];
  for (const [y, title, name, color, tint] of stages) {
    body.push(rect(72, y - 50, 237, 100, tint), rect(72, y - 50, 5, 100, color),
      text(190, y - 5, title, 27, ink, 600), code(190, y + 29, name, 21, color));
  }
  // Feedback from an executed action to the following observation.
  body.push(path('M72 443H35V300H59', teal, 2.8, '8 5'), path('M72 300l-14 -7v14Z', 'none', 0, '', teal));
  // A continuous signal, a sequence of separate frames, and a discrete event stream.
  body.push(arrow(309, 173, 694, blue), arrow(309, 316, 694, blue), arrow(694, 459, 309, teal));
  const envelope = x => 2 + 25 * Math.exp(-((x - .21) ** 2) / .003) +
    15 * Math.exp(-((x - .39) ** 2) / .006) + 31 * Math.exp(-((x - .69) ** 2) / .009) +
    10 * Math.exp(-((x - .87) ** 2) / .001);
  body.push(seq(79, i => {
    const a = Math.round(envelope(i / 78) * (.7 + .3 * Math.cos(2.4 * i)));
    return line(345 + i * 4, 132 - a, 345 + i * 4, 132 + a, blue, 2.5);
  }), text(501, 205, t('Speech', '语音流'), 23, muted));
  body.push(seq(5, i => {
    const x = 343 + i * 65;
    return rect(x, 254, 53, 39, white, blue, 1.8) + rect(x + 1, 255, 51, 7, sky) +
      line(x + 1, 263, x + 51, 263, blue, 1.5) + rect(x + 6 + i * 6, 272, 16, 12, blue);
  }), text(501, 348, t('Screen frames', '屏幕帧序列'), 23, muted));
  body.push(seq(5, i => {
    const x = 343 + i * 65;
    return rect(x, 402, 53, 32, mint, teal, 1.8) + rect(x + 6, 409, 6, 18, teal) +
      line(x + 19, 413, x + 46, 413, teal, 2) + line(x + 19, 423, x + 38, 423, teal, 2);
  }), text(501, 491, t('Action updates', '动作更新'), 23, muted));
  // A single inference node represents the model without implying its internal architecture.
  body.push(rect(694, 107, 232, 386, pale, rule),
    path('M694 173H810V263', blue, 2.5), path('M694 316H717', blue, 2.5),
    path('M810 368V459H694', teal, 2.5),
    ...[173, 316, 459].map(y => circle(694, y, 6, white, y === 459 ? teal : blue, 3)),
    rect(717, 263, 186, 105, ink),
    text(810, t(309, 325), t('Multimodal', '多模态推理'), 25, white, 600),
    t(text(810, 341, 'inference', 25, white, 600), ''));
  return sheet(lang, 530, t('Full-duplex interaction in Skydive', 'Skydive 全双工交互架构'),
    t('Audio and video flow to the remote model while updates return to the desktop. A dashed feedback path links execution to screen capture.',
      '语音与屏幕帧持续输入远端模型，动作更新返回客户端。虚线连接动作执行与后续画面采集。'), body);
}

// For each observation window the slope is the sample rate, not a measured waveform.
function audio(lang, t) {
  const c = topics.audio_video.local_constants;
  const ms = 1000 * c.device_input_buffer_seconds;
  equal(ms, c.encoding_initialization_ms);
  const rates = [c.device_input_hz, c.encoding_initialization_hz];
  const xmax = 694, x = value => 104 + (xmax - 104) * value / ms;
  const y = count => 439 - count * 11 / 16;
  const body = [text(42, 49, t('Samples per channel', '每声道累计样本数'), 27, ink, 600, 'start'),
    text(913, 49, 'N = fₛ × t', 27, muted, 500, 'end')];
  for (let n = 0; n <= 480; n += 120) {
    body.push(line(x(0), y(n), xmax, y(n), grid), text(83, y(n)+8, n, 22, muted, 500, 'end'));
  }
  for (let m = 0; m <= ms; m += 2) {
    body.push(line(x(m), y(480), x(m), y(0), grid, 1.4, '5 5'),
      line(x(m), y(0), x(m), y(0)+8, muted), text(x(m), 476, m, 22, muted));
  }
  body.push(line(x(0), y(480), x(0), y(0), ink, 2.2), line(x(0), y(0), xmax, y(0), ink, 2.2),
    text((x(0)+xmax)/2, 521, t('Window duration (ms)', '时间窗长度（ms）'), 24, ink, 550));
  rates.forEach((hz, i) => {
    const color = [blue, teal][i], samples = m => hz * m / 1000;
    const end = y(samples(ms));
    body.push(line(x(0), y(0), xmax, end, color, 4, i ? '12 7' : ''));
    for (let m = 2; m <= ms; m += 2) {
      const px = x(m), py = y(samples(m));
      body.push(i ? rect(px-6, py-6, 12, 12, white, color, 3) : circle(px, py, 7, color));
    }
    body.push(text(727, end - 12, `${hz/1000} kHz`, 24, color, 650, 'start'),
      text(727, end + 23, t(i ? 'Encoder' : 'Device input', i ? '编码初始化' : '设备输入'), 22, muted, 500, 'start'),
      text(727, end + 59, t(`${samples(ms)} samples`, `${samples(ms)} 个样本`), 24, ink, 600, 'start'));
  });
  return sheet(lang, 552, t('Sample count as a function of time', '采样率与时间窗的关系'),
    t('At 10 ms the 48 kHz input contains 480 samples per channel and the 24 kHz setting contains 240.',
      '10 ms 时，48 kHz 与 24 kHz 两种配置每声道分别对应 480 和 240 个样本。'), body);
}

function schema(lang, t) {
  const {incremental_actions: actions, frame_association: frames} = topics;
  const base = 'SkydiveTransceiver.SkydiveAppEvent.';
  const cases = actions.swift_members[base+'Update.Operation'];
  const labels = {
    begin: '开始', delta: '增量更新', ready: '就绪', cancelled: '取消',
  };
  const info = frames.swift_optionality;
  const body = [section(51, 'a', t('Action update operations', '动作更新类型')),
    rect(329, 79, 302, 54, ink), code(480, 115, 'Update.Operation', 24, white),
    line(480, 133, 480, 159, blue, 2), line(138, 159, 822, 159, blue, 2)];
  cases.forEach((id, i) => {
    const x = 138 + 228 * i;
    body.push(line(x, 159, x, 184, blue, 2), rect(x - 104, 184, 208, 59, sky),
      circle(x, 184, 4, blue), code(x, 222, id, 25, blue));
    if (lang === 'zh') body.push(text(x, 280, labels[id], 23, muted));
  });
  const offset = lang === 'zh' ? 0 : -36;
  const top = 313 + offset;
  body.push(line(34, top, 926, top, grid, 2),
    section(top+51, 'b', t('Capture timestamp', '画面采集时间戳')),
    code(34, top+101, info.field, 24, blue, 'start'),
    line(34, top+127, 926, top+127, ink, 2.2));
  const headings = [t('Event', '事件'), t('Swift type', 'Swift 类型'), t('Optional suffix', '可选类型后缀')];
  headings.forEach((label, i) => body.push(text([50, 403, 664][i], top+163, label, 22, muted, 600, 'start')));
  body.push(line(34, top+180, 926, top+180, rule));
  ['FrameTelemetry', 'Update'].forEach((name, i) => {
    const y = top + 222 + i * 66;
    const key = base + name;
    const optional = info.optional_by_type[key];
    const suffix = info.type_encoding_suffix_by_type[key];
    equal(optional, suffix === 'Sg');
    body.push(code(50, y, name, 24, ink, 'start'),
      text(403, y, optional ? t('Optional', '可选类型') : t('Non-optional', '非可选类型'), 24, optional ? teal : blue, 600, 'start'),
      code(664, y, suffix || '—', 24, optional ? teal : muted, 'start'));
    body.push(line(34, y + 24, 926, y + 24, i ? ink : grid, i ? 2.2 : 1.4));
  });
  return sheet(lang, top + 344, t('Action operations and timestamp types', '动作更新与时间戳类型'),
    t('A branching diagram lists four alternative operations. The capture timestamp is optional for Update and non-optional for FrameTelemetry.',
      '树形图列出四个并列的操作类型。采集时间戳在动作更新中可选，在画面遥测中为非可选类型。'), body);
}

// A controlled counterfactual, drawn in the same coordinate system for every panel.
function context(lang, t) {
  const body = [
    text(393, 54, t('At localization', '定位时'), 27, ink, 600),
    text(759, 54, t('Before execution', '执行前'), 27, ink, 600),
    line(32, 78, 928, 78, ink, 2.2),
  ];
  function view(x, y, moved, revised) {
    const cx = x + 100, cy = y + 64;
    const control = (offset, ghost = false) => {
      const left = cx + offset - 62;
      if (ghost) return path(`M${left} ${cy-26}h124v52h-124Z`, rule, 2.2, '7 5');
      return rect(left, cy-26, 124, 52, sky, blue, 2.2) +
        text(cx + offset, cy + 9, t('Export', '导出'), 24, blue, 600);
    };
    body.push(rect(x, y, 325, 128, pale, grid),
      line(cx, y + 6, cx, y + 122, rule, 1.4, '5 4'),
      line(x+7, cy, x+318, cy, rule, 1.4, '5 4'));
    if (moved) body.push(control(0, true));
    body.push(control(moved ? 147 : 0));
    // A fixed crosshair marks the original click coordinate. Leave the name readable.
    body.push(path(`M${cx} ${cy-43}v25m0 36v25M${cx-77} ${cy}h28m98 0h28`, ink, 2.6));
    if (moved) body.push(circle(cx, cy, 4.6, ink));
    const col = revised ? teal : ink;
    body.push(text(x+162.5, y+167, revised ? t('Highlight only', '仅标注位置') : t('Run export', '执行导出'), 23, col, revised ? 650 : 500));
    if (revised) body.push(line(x + 72, y+179, x + 253, y+179, teal, 2.4));
  }
  for (let i = 0; i < 2; i++) {
    const y = 108 + i * 241;
    body.push(text(36, y+28, i ? 'b' : 'a', 31, blue, 700, 'start'),
      text(36, y+75, i ? t('New request', '指令修订') : t('Target moved', '目标位移'), 24, ink, 600, 'start'),
      text(36, y+115, i ? t('Same screen', '画面不变') : t('Same request', '指令不变'), 22, muted, 500, 'start'));
    view(230, y, false, false);
    view(596, y, !i, !!i);
    if (!i) body.push(line(32, 319, 928, 319));
  }
  body.push(line(32, 558, 928, 558, ink, 2),
    path('M45 580v26M32 593h26', ink, 2.6),
    text(74, 601, t('Original coordinate', '初始点击坐标'), 22, ink, 500, 'start'),
    rect(396, 581, 38, 24, sky, blue, 2),
    text(450, 601, t('Target', '目标控件'), 22, ink, 500, 'start'),
    path('M642 581h38v24h-38Z', rule, 2, '7 4'),
    text(696, 601, t('Prior position', '原始位置'), 22, ink, 500, 'start'));
  return sheet(lang, 632, t('Independent changes in position and intent', '目标位置与指令的独立变化'),
    t('In A the target moves right while the requested action stays the same. In B the screen is unchanged but the user now wants only a highlight.',
      '上排指令不变，按钮向右移动。下排按钮不变，任务由执行导出改为仅标注位置。十字线保持原点击坐标。'), body);
}

function timing(lang, t) {
  const fields = topics.stage_timing.swift_members['Skydive.AVASTiming.Stage'];
  const spans = ['submitToReady', 'submitToAccepted', 'acceptedToReady'];
  const groups = [
    [t('Action timing', '动作计时'), ['captureToReady', 'readyToStart', 'execution']],
    [t('Input and video', '输入与画面'), ['inputPreparation', 'videoQueueToSend', 'waitToInject']],
    [t('Token timing', '词元计时'), ['sendToFirstToken', 'firstToken', 'betweenTokens']],
  ];
  deepEqual([...spans, ...groups.flatMap(([, names]) => names)].sort(), [...fields].sort());
  const body = [section(51, 'a', t('Submission and readiness', '提交与就绪区间'))];
  const events = [t('Submitted', '提交'), t('Accepted', '接收'), t('Ready', '就绪')];
  const x = [364, 618, 874];
  x.forEach((pos, i) => {
    body.push(text(pos, 115, events[i], 23, ink, 550),
      line(pos, 144, pos, 375, rule, 1.6, '6 5'), circle(pos, 143, 5, ink));
  });
  body.push(line(x[0], 143, x[2], 143, ink, 2.2));
  const ranges = [[0,2], [0,1], [1,2]];
  spans.forEach((name, i) => {
    const [start, end] = ranges[i];
    const y = 198 + i * 73;
    const col = i === 0 ? blue : teal;
    body.push(code(34, y+8, name, 24, ink, 'start'),
      rect(x[start], y-12, x[end]-x[start], 24, i ? mint : sky),
      line(x[start], y, x[end], y, col, 4),
      ...[start,end].map(k => line(x[k], y-13, x[k], y+13, col, 3)));
  });
  body.push(line(34, 400, 926, 400, grid, 2), section(454, 'b', t('Additional timing fields', '其他计时项')));
  groups.forEach(([label, names], i) => {
    const x = 34 + i * 304;
    body.push(text(x, 511, label, 24, ink, 600, 'start'), line(x, 530, x+284, 530, rule, 1.8));
    names.forEach((name, j) => body.push(code(x, 569+42*j, name, 22, muted, 'start')));
  });
  return sheet(lang, 693, t('Timing intervals by event boundary', '基于事件边界的时序区间示意'),
    t('With common endpoints, submission to readiness covers the two intervals either side of acceptance. Positions show event order, not measured durations.',
      '在事件边界一致时，提交到就绪覆盖以接收事件分隔的两个子区间。事件位置用于说明包含关系，未按时长绘制。'), body);
}

for (const lang of ['en', 'zh']) {
  const t = (en, zh) => lang === 'zh' ? zh : en;
  for (const render of [duplex, audio, schema, context, timing]) {
    const svg = render(lang, t);
    writeFileSync(new URL(`../static/img/blogs/${render.name}-${lang}.svg`, import.meta.url), svg);
  }
}
