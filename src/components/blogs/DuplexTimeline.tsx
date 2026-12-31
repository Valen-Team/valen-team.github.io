import React, {useState} from 'react';
import {useChinese} from '../Content';
import styles from './DuplexTimeline.module.css';

// Each tuple is [reviewMs, clickMs] from steps in continuous-voice.json at e8ddd24.
// Each pair of traces is one replay per route. Keep a fixed scale when switching.
type Step = [review: number, click: number];
type Trace = {phrase: string; targets: string[]; vision: Step[]; gemini: Step[]};
const traces: Trace[] = [
  { // aligned/vision/5 and pipeline/gemini/5
    phrase: 'Click on the Sunset button then click on the Forest button then click on the Inbox button',
    targets: ['Sunset', 'Forest', 'Inbox'],
    vision: [[-1975,-1848], [-371,-248], [536,662]],
    gemini: [[676,791], [908,1024], [1963,2088]],
  },
  { // package/vision/1 and package/gemini/1
    phrase: 'Click Sunset then click Forest then click Inbox',
    targets: ['Sunset', 'Forest', 'Inbox'],
    vision: [[-719,-589], [237,358], [558,672]],
    gemini: [[601,716], [985,1095], [1360,1495]],
  },
  { // aligned/vision/0 and rerun/gemini/0
    phrase: 'Click Sunset then click Search actually click Help',
    targets: ['Sunset', 'Help'],
    vision: [[-726,-606], [557,673]],
    gemini: [[727,865], [1147,1280]],
  },
];
const halfRange = 2500;
const fraction = (ms: number) => 50 * ms / halfRange;
const signed = (ms: number) => ms === 0 ? '0' : `${ms < 0 ? '−' : '+'}${Math.abs(ms)}`;
const ticks = Array.from({length: 11}, (_, i) => (i - 5) * halfRange / 5);
const routes = [
  {key: 'vision', name: 'DeepSeek Vision'},
  {key: 'gemini', name: 'Gemini Live'},
] as const;

const position = (ms: number) => `${50 + fraction(ms)}%`;
const rowHeight = 74;
const axisHeight = 32;

function Marker({route, x, y}: {route: typeof routes[number]['key']; x: string; y: number}) {
  return route === 'vision'
    ? <circle cx={x} cy={y} r={5.5} fill="currentColor" stroke="#22201c" strokeWidth={1.3}/>
    : <rect className={styles.diamond} x={x} y={y} width={10} height={10}
        fill="currentColor" stroke="#22201c" strokeWidth={1.3} rx={1}/>;
}

// Percentages keep points and ticks on a single linear scale. Only decorative
// lines stretch with the artwork. Text and markers stay the same size.
function Timeline({trace, event, zh}: {trace: Trace; event: number; zh: boolean}) {
  const height = axisHeight + rowHeight * trace.targets.length;
  return <div className={styles.plate} aria-hidden="true">
    <svg className={styles.frame} viewBox="0 0 600 320" preserveAspectRatio="none">
      <path d="M14 2 Q282 .6 587 2 Q598 2 598 13 Q599 171 598 305 Q598 319 585 318 Q243 317 14 318 Q2 318 2 305 Q.5 176 2 14 Q2 2 14 2"
        fill="#fff" stroke="#22201c" strokeWidth="1.9" vectorEffect="non-scaling-stroke"/>
    </svg>
    <div className={styles.legend}>
      {routes.map(({key, name}) => <span key={key} className={styles[key]}>
        <svg width="15" height="16"><Marker route={key} x="50%" y={8}/></svg>{name}
      </span>)}
      <span className={styles.reference}>{zh ? '语音终点' : 'Speech end'} (0 ms)</span>
    </div>
    <svg className={styles.plot} width="100%" height={height} textAnchor="middle" strokeLinecap="round">
      <title>{zh ? '相对语音终点的事件时间差（毫秒）' : 'Event time relative to speech end (ms)'}</title>
      <g className={styles.header}>
        <text y={18} dx={-10} textAnchor="end">{zh ? '目标' : 'Target'}</text>
        <text x="100%" y={18} dx={10} textAnchor="start">Δt (ms)</text>
      </g>
      <rect y={axisHeight} width="50%" height={height-axisHeight} fill="#f8f1e3" opacity=".55"/>
      {ticks.map(ms => {
        const x = position(ms);
        const weight = Math.abs(ms) === 1000 ? styles.middle : styles.major;
        return <g key={ms} className={ms === 0 ? styles.zero : ms % 1000 === 0 ? weight : styles.minor}>
          <text x={x} y={18}>{signed(ms)}</text>
          <line x1={x} x2={x} y1={axisHeight-4} y2={height}/>
        </g>;
      })}
      <line x2="100%" y1={axisHeight} y2={axisHeight} stroke="#22201c" strokeWidth="1.6"/>
      {trace.targets.map((target, i) => <g key={target} transform={`translate(0 ${axisHeight+i*rowHeight})`}>
        <text className={styles.target} dx={-10} y={rowHeight/2+5} textAnchor="end">{target}</text>
        {routes.map(({key}, j) => {
          const ms = trace[key][i][event];
          const x = position(ms);
          const y = j === 0 ? 22 : 52;
          return <g key={key} className={styles[key]}>
            <line x1="50%" x2={x} y1={y} y2={y} stroke="currentColor" strokeWidth="2.8"/>
            <Marker route={key} x={x} y={y}/>
            <text className={styles.value} x="100%" dx={10} y={y+5} textAnchor="start">{signed(ms)}</text>
          </g>;
        })}
        <svg y={rowHeight-3} width="100%" height="6" viewBox="0 0 500 6" preserveAspectRatio="none">
          <path d={i%2 ? 'M0 3Q190 4.8 500 3' : 'M0 3Q310 1 500 3'}
            stroke="#b9b2a7" strokeWidth="1.2" vectorEffect="non-scaling-stroke" fill="none"/>
        </svg>
      </g>)}
    </svg>
  </div>;
}

export default function DuplexTimeline() {
  const zh = useChinese();
  const [sample, select] = useState(0);
  const [event, measure] = useState(1);
  const trace = traces[sample];
  const modes = zh ? ['长指令', '短指令', '指令修订'] : ['Long', 'Short', 'Revision'];
  const metrics = zh ? ['待确认', '实际点击'] : ['Review', 'Click'];
  return <figure className={styles.chart}>
    <div className={styles.controls}>
      <div role="group" aria-label={zh ? '语音指令' : 'Utterance'}>
        {modes.map((label, i) => <button key={label} type="button" aria-pressed={sample === i} onClick={() => select(i)}>{label}</button>)}
      </div>
      <div role="group" aria-label={zh ? '计时终点' : 'Event'}>
        {metrics.map((label, i) => <button key={label} type="button" aria-pressed={event === i} onClick={() => measure(i)}>{label}</button>)}
      </div>
    </div>
    <div aria-live="polite" aria-atomic="true">
      <span className={styles.srOnly}>{modes[sample]} · {metrics[event]}</span>
      <div lang="en" className={styles.phrase}>“{trace.phrase}”</div>
      <Timeline trace={trace} event={event} zh={zh}/>
      <div className={styles.srOnly}>
        {trace.targets.map((target, i) => <div key={target}>
          {target} · {routes.map(({key, name}) => `${name} ${signed(trace[key][i][event])} ms`).join(', ')}
        </div>)}
      </div>
    </div>
    <figcaption>{zh
      ? '图 6　Valen Skydive 桌面回放的事件时序。每种条件选取一次回放，采用脚本确认。负值表示事件发生在语音终点之前。'
      : 'Figure 6. Event timing in Valen Skydive. Each condition includes one replay with scripted approval. Negative values indicate events before the last voiced packet reached the main process.'}</figcaption>
  </figure>;
}
