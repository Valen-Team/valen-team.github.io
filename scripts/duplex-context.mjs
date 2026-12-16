// Figure 4. The two frames in each row share an identical pointer position.
export function context(lang, t) {
  const ink = '#22201c', paper = '#f8f1e3', gold = '#edc25e', blue = '#8fb0de', green = '#8fc2a0'
  const navy = '#2f5597', forest = '#2f6e48', rust = '#a84a22', muted = '#625c53'
  let seed = 147
  const jitter = () => ((seed = seed * 16807 % 2147483647) / 2147483647 - 0.5) * 2.4
  const path = (d, fill = 'none', stroke = ink, weight = 2.4, dash = '') =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${weight}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
  const line = (x, y, end, color = ink, sw = 2) =>
    path(`M${x} ${y} Q${(x + end) / 2} ${(y + jitter()).toFixed(1)} ${end} ${y}`, 'none', color, sw)
  const label = (x, y, words, size = 20, weight = 600, color = ink, anchor = 'middle', mono = false) =>
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}"${mono ? ' font-family="Menlo, Consolas, monospace"' : ''}>${words}</text>`
  const group = (x, y, content) => `<g transform="translate(${x} ${y})">${content}</g>`
  const box = (x, y, w, h, fill, r = 12, shadow = 4, stroke = ink, dash = '') => {
    const j = () => jitter().toFixed(1)
    const d = `M${r} 0 Q${w / 2} ${j()} ${w-r} 0 Q${w} 0 ${w} ${r}
      Q${(w+jitter()).toFixed(1)} ${h/2} ${w} ${h-r} Q${w} ${h} ${w-r} ${h}
      Q${w/2} ${(h+jitter()).toFixed(1)} ${r} ${h} Q0 ${h} 0 ${h-r}
      Q${j()} ${h/2} 0 ${r} Q0 0 ${r} 0Z`
    return group(x, y, (shadow ? group(shadow, shadow, path(d, ink, ink, 2)) : '') + path(d, fill, stroke, 2.3, dash))
  }
  const dot = (x, y, color) => `<circle cx="${x}" cy="${y}" r="4.6" fill="${color}" stroke="${ink}" stroke-width="1.6"/>`
  const pointer = group(119, 90,
    path('M2 2 L8 34 L15 26 L22 39 L29 35 L21 22 L32 21 Z', ink) +
    path('M0 0 Q2 15 6 32 L13 24 L20 37 L27 33 L19 20 L30 19 Z', '#fff', ink, 2.6))
  const arrow = y => group(564, y, path('M0 -6 L19 -6 L19 -15 L38 0 L19 15 L19 6 L0 6Z', gold))
  const button = x => box(x, 57, 112, 46, gold, 9, 3) + label(x+56, 87, t('Export', '导出'), 21, 700)
  function screen(x, y, moved = false) {
    return group(x, y,
      box(0, 0, 310, 142, '#fff', 13, 4) +
      path('M1 27 L1 13 Q1 1 13 1 H297 Q309 1 309 13 V27Z', '#f1e5cb', 'none') +
      line(1, 28, 309) + dot(17, 14, '#e7a6a0') + dot(34, 14, gold) + dot(51, 14, green) +
      line(233, 14, 290, muted, 2) +
      path('M82 33 V133 M10 80 H300', 'none', '#aaa294', 1.6, '4 6') +
      (moved
        ? box(26, 57, 112, 46, 'none', 9, 0, '#968c79', '6 5') +
          path('M74 72 L90 88 M74 88 L90 72', 'none', rust, 3.5) +
          path('M143 63 Q163 45 187 53 M179 43 L188 53 L175 58', 'none', navy, 2.6) +
          button(176)
        : button(26)) +
      pointer)
  }
  function row(y, first) {
    const color = first ? navy : forest
    return box(36, y+2, 40, 36, first ? blue : green, 8, 2) +
      label(56, y+28, first ? 'A' : 'B', 23, 750) +
      label(36, y+76, first ? t('Button moves', '按钮移动') : t('Request changes', '指令改变'), 22, 700, ink, 'start') +
      label(36, y+107, first ? t('Same request', '指令不变') : t('Same screen', '画面不变'), 20, 550, muted, 'start') +
      label(36, y+148, first ? t('Old point misses', '原坐标落空') : t('Skip the click', '原点击应取消'), 20, 650, color, 'start') +
      screen(242, y) + arrow(y+77) + screen(614, y, first) +
      label(397, y+181, t('“Click Export”', '“点击导出”'), 22) +
      label(769, y+181, first ? t('“Click Export”', '“点击导出”') : t('“Just highlight Export”', '“只圈出导出按钮”'), 22, 650, first ? ink : forest)
  }
  const eye = path('M-17 0 Q-2 -20 17 0 Q0 19 -17 0Z', '#e4ecf7') + dot(0, 0, blue)
  const speech = path('M-15 -6 Q-15 -12 -9 -12 H9 Q15 -12 15 -6 V3 Q15 9 9 9 H-2 L-10 15 L-9 9 Q-15 9 -15 3Z', green) +
    line(-8, -4, 8, ink, 1.8) + line(-8, 1, 3, ink, 1.8)
  const stop = path('M-6 -14 H6 L14 -6 V6 L6 14 H-6 L-14 6 V-6Z', '#e7a6a0') + line(-6, 0, 6, ink, 3)
  const field = (y, icon, key, role, related) =>
    group(61, y-6, icon) + label(91, y, key, 19, 600, ink, 'start', true) +
    label(310, y, role, 19, 550, ink, 'start') + label(540, y, related, 18, 500, ink, 'start', true)
  const title = t('Two changes that can invalidate a click', '两种使原点击失效的变化')
  const desc = t(
    'The pointer stays fixed. In A, Export moves to the right. In B the button stays in place, but the user requests only a highlight. Possible field associations are inferred from static analysis.',
    '指针位置固定。A 中导出按钮右移，B 中按钮未动，用户把指令改为仅标注。下表展示依据静态分析推测的字段关联。')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="768" viewBox="0 0 960 768" lang="${lang}" role="img" aria-labelledby="title desc">
<title id="title">${title}</title><desc id="desc">${desc}</desc>
<rect width="960" height="768" fill="${paper}"/>
<g font-family="Avenir Next, Avenir, Helvetica Neue, Arial, PingFang SC, Microsoft YaHei, sans-serif" stroke-linecap="round" stroke-linejoin="round">
${label(36, 44, t('Hypothetical cases', '假设场景'), 20, 600, muted, 'start')}
${label(397, 44, t('At localization', '定位时'), 25, 700)}
${label(769, 44, t('Before the click', '执行前'), 25, 700)}
${row(70, true)}
${line(36, 273, 924, '#c8baa0', 1.8)}
${row(295, false)}
${box(29, 504, 898, 201, '#fffdf8', 14, 4)}
${path('M31 550 V518 Q31 505 44 505 H912 Q926 506 926 518 V550Z', '#f2d6a2', 'none')}
${label(47, 535, 'AppEventQueues.Action', 19, 700, ink, 'start', true)}
${label(310, 535, t('Check', '校验内容'), 19, 700, ink, 'start')}
${label(540, 535, t('Related state', '关联状态字段'), 19, 700, ink, 'start')}
${line(30, 551, 926)}
${field(585, eye, 'observation', t('Target position', '目标是否仍在原处'), 'SkydiveAppSession.recentPictures')}
${line(47, 602, 910, '#d6ccb8', 1.4)}
${field(635, speech, 'steering', t('Current request', '指令版本是否一致'), 'SkydiveAppSession.steeringRevision')}
${line(47, 652, 910, '#d6ccb8', 1.4)}
${field(685, stop, 'stopGate', t('Whether to proceed', '是否仍可执行'), 'ReplyProgress.isCurrentSubmission')}
${label(480, 745, t('The table maps each check to candidate state fields identified through static analysis.', '表中各项校验与状态字段的对应关系由静态分析推断。'), 18, 550, muted)}
</g></svg>`
}
