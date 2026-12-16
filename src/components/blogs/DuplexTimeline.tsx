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
      <div className={styles.legend} aria-hidden="true">
        {routes.map(({key, name}) => <span key={key} className={styles[key]}>
          <i className={styles.mark}/>{name}
        </span>)}
        <span className={styles.reference}>{zh ? '语音终点' : 'Speech end'} (0 ms)</span>
      </div>
      <div className={styles.plot}>
        <div className={styles.grid} aria-hidden="true">
          {ticks.map(ms => <span key={ms} style={{left: `${50 + fraction(ms)}%`}}
            className={ms === 0 ? styles.zero : ms % 1000 === 0 ? styles.major : styles.minor}>
            <span>{signed(ms)}</span>
          </span>)}
        </div>
        <div className={styles.header}>
          <span>{zh ? '目标' : 'Target'}</span>
          <span>Δt (ms)</span>
        </div>
        {trace.targets.map((target, i) => <div key={target} className={styles.pair}>
          <span lang="en" className={styles.target}>{target}</span>
          {routes.map(({key, name}) => {
            const ms = trace[key][i][event];
            return <div className={`${styles.observation} ${styles[key]}`} key={key}>
              <span className={styles.srOnly}>{name}</span>
              <div className={styles.scale} aria-hidden="true">
                <span style={{left:`${50 + fraction(Math.min(0, ms))}%`, width:`${fraction(Math.abs(ms))}%`}}/>
                <i className={styles.mark} style={{left:`${50 + fraction(ms)}%`}}/>
              </div>
              <span className={styles.value}>{signed(ms)}<span className={styles.srOnly}> ms</span></span>
            </div>;
          })}
        </div>)}
      </div>
    </div>
    <figcaption>{zh
      ? '图 6　Open Skydive 桌面回放的事件时序。每种条件选取一次回放，采用脚本确认。负值表示事件发生在语音终点之前。'
      : 'Figure 6. Event timing in Open Skydive. Each condition includes one replay with scripted approval. Negative values indicate events before the last voiced packet reached the main process.'}</figcaption>
  </figure>;
}
