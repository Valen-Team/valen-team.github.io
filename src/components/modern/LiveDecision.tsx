import React, {useEffect, useRef, useState} from 'react';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {ArrowUp, RotateCcw, ScanLine, ChevronDown, CircleHelp, Crosshair, Image as ImageIcon, LoaderCircle, MessageSquarePlus, Paperclip, Play, Plus, Settings2, Square, Type, Video, X} from 'lucide-react';
import {useChinese} from '../Content';
import {getCookbook} from './cookbook';
import {booleanCandidates, buildPayload, Candidate, DecisionAnswer, modelOptions, OutputMode, parseAnswer, scoreCandidates, weightedScore} from './decision';
import {Attachment, fileKind, imageAccept, MediaError, readAttachment, videoAccept} from './media';


type InputMode = 'text' | 'image' | 'video';
type Turn = {id: number; question: string; answer: DecisionAnswer; candidates: Candidate[]; mode: OutputMode; media?: {preview: string; kind: string; name: string}; model: string};
const blankChoices = (): Candidate[] => [{value: 'option_1', description: ''}, {value: 'option_2', description: ''}];
const outputLabel = (mode: OutputMode, zh: boolean) => ({choice: zh ? '选择答案' : 'Choices', boolean: zh ? '是 / 否' : 'Yes / No', score: zh ? '评分' : 'Rating', bbox: zh ? '定位' : 'Locate'}[mode]);
const numberLabel = (value: number) => `${(value * 100).toFixed(1)}%`;

export default function LiveDecision({heading, scene, src}: {heading: React.ReactNode; scene: React.ReactNode; src: string}) {
  const zh = useChinese();
  const {search} = useLocation();
  const {siteConfig} = useDocusaurusContext();
  const proxy = String(siteConfig.customFields?.decisionProxyUrl || '');
  const [question, setQuestion] = useState('');
  const [context, setContext] = useState('');
  const [inputMode, setInputMode] = useState<InputMode>('text');
  const [outputMode, setOutputMode] = useState<OutputMode>('boolean');
  const [choices, setChoices] = useState<Candidate[]>(blankChoices);
  const [grades, setGrades] = useState<Candidate[]>(() => scoreCandidates(zh));
  const [attachment, setAttachment] = useState<Attachment | null>(null);
  const [selected, setSelected] = useState('');
  const settings = useRef<HTMLDialogElement>(null);
  const [model, setModel] = useState('valen-2b');
  const [busy, setBusy] = useState(false);
  const [reading, setReading] = useState(false);
  const [error, setError] = useState('');
  const [turns, setTurns] = useState<Turn[]>([]);
  const panel = useRef<HTMLFormElement>(null);
  const text = useRef<HTMLTextAreaElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const preview = useRef<HTMLDialogElement>(null);
  const lastAnswer = useRef<HTMLElement>(null);
  const request = useRef<AbortController | null>(null);
  const mediaTask = useRef<AbortController | null>(null);
  const choiceId = useRef(2);
  const turnId = useRef(0);
  const objectUrl = useRef<string | undefined>(undefined);
  const samples = [
    {id: 'boat', prompt: zh ? '帆船在哪里？' : 'Where is the sailboat?', label: zh ? '帆船' : 'Sailboat', box: [45.25,43.6,16.2,48.6,54.6,70]},
    {id: 'tower', prompt: zh ? '请找出灯塔。' : 'Find the lighthouse.', label: zh ? '灯塔' : 'Lighthouse', box: [18.8,23.8,4.6,41,21,47]},
    {id: 'bird', prompt: zh ? '请找出较大的海鸥。' : 'Find the larger seagull.', label: zh ? '海鸥' : 'Seagull', box: [64.2,30.2,7.5,11.5,67.85,37]},
  ];
  const sample = samples.find(s => s.id === selected);
  function locate(target: typeof samples[number]) {
    newConversation(false);
    setSelected(target.id);
    setQuestion(target.prompt);
    setOutputMode('bbox');
    setInputMode('image');
    replaceAttachment({kind: 'image', name: target.label, preview: src, image: src});
  }
  const candidates = outputMode === 'bbox' ? [] : outputMode === 'boolean' ? booleanCandidates(zh) : outputMode === 'score' ? grades : choices;
  const locked = busy || reading;

  function replaceAttachment(next: Attachment | null) {
    if (objectUrl.current && objectUrl.current !== next?.objectUrl) URL.revokeObjectURL(objectUrl.current);
    objectUrl.current = next?.objectUrl;
    setAttachment(next);
  }
  useEffect(() => () => {request.current?.abort(); mediaTask.current?.abort(); if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);}, []);
  useEffect(() => {if (turns.length) lastAnswer.current?.scrollIntoView({behavior: 'smooth', block: 'nearest'});}, [turns]);
  useEffect(() => {
    const example = new URLSearchParams(search).get('example');
    if (example === 'boat') locate(samples[0]);
    else if (example) loadExample(example === 'ticket' ? 'text' : example);
  }, [search]);
  useEffect(() => {
    if (sample) replaceAttachment({kind: 'image', name: sample.label, preview: src, image: src});
  }, [src]);

  function loadExample(id: string) {
    const example = getCookbook(zh).find(e => e.id === id);
    if (!example) return;
    setSelected(id); setQuestion(example.question.instructions);
    setContext(id === 'text' ? example.input : '');
    setChoices(example.mode === 'bbox' ? blankChoices() : example.question.choices.map(c => ({...c}))); setOutputMode(example.mode);
    setInputMode(example.kind); setTurns([]); setError('');
    replaceAttachment(example.asset && example.kind !== 'text' ? {kind: example.kind, name: example.file || '', preview: example.asset, image: example.asset, ...(example.video ? {video: example.video} : {})} : null);
  }
  function newConversation(focus = true) {
    request.current?.abort(); mediaTask.current?.abort(); replaceAttachment(null);
    setQuestion(''); setContext(''); setInputMode('text'); setOutputMode('boolean');
    setChoices(blankChoices()); setGrades(scoreCandidates(zh)); setSelected(''); setTurns([]); setError('');
    if (focus) text.current?.focus();
  }
  function switchInput(mode: InputMode) {
    if (mode === inputMode) return;
    setInputMode(mode); setError(''); setSelected('');
    if (attachment && attachment.kind !== mode) replaceAttachment(null);
  }
  async function upload(value: File) {
    mediaTask.current?.abort();
    const controller = new AbortController(); mediaTask.current = controller;
    setError('');
    try {
      const kind = fileKind(value); setReading(true);
      const next = await readAttachment(value, controller.signal);
      if (controller.signal.aborted) {if (next.objectUrl) URL.revokeObjectURL(next.objectUrl); return;}
      replaceAttachment(next); setInputMode(kind); setSelected('');
    } catch (e) {
      if (controller.signal.aborted) return;
      const code = e instanceof MediaError ? e.code : 'decode';
      setError(code === 'format' ? (zh ? '请选择 JPG、PNG、WebP 图片，或 MP4、WebM 视频。' : 'Choose a JPG, PNG, or WebP image, or an MP4 or WebM video.') : code === 'size' ? (zh ? '图片最大 3 MB，视频最大 20 MB。' : 'Images can be up to 3 MB; videos up to 20 MB.') : (zh ? '无法读取这个文件，请尝试其他文件或浏览器可播放的 MP4 / WebM 视频。' : 'Could not read this file. Try another file or a browser-playable MP4 / WebM video.'));
    } finally {if (mediaTask.current === controller) {mediaTask.current = null; setReading(false);} if (file.current) file.current.value = '';}
  }
  function resultTitle(turn: Turn): string {
    if (turn.mode === 'bbox') return zh ? '已定位' : 'Located';
    if (turn.mode === 'score') return `${weightedScore(turn.answer, turn.candidates).toFixed(2)} / ${turn.candidates.length - 1}`;
    if (turn.mode === 'boolean') return turn.answer.choice === 'true' ? (zh ? '是' : 'Yes') : (zh ? '否' : 'No');
    return turn.candidates.find(c => c.value === turn.answer.choice)?.description || turn.answer.choice;
  }
  async function run(event: React.FormEvent) {
    event.preventDefault(); if (locked) return;
    setError('');
    if (!question.trim()) {setError(zh ? '先写下你想让 Valen 判断的问题。' : 'Write the question you want Valen to decide.'); text.current?.focus(); return;}
    if (outputMode === 'bbox' && !attachment) {setError(zh ? '定位需要一张图片，请先添加图片。' : 'Locating needs an image. Attach one first.'); return;}
    if (inputMode !== 'text' && !attachment) {setError(zh ? `请先添加${inputMode === 'video' ? '视频' : '图片'}。` : `Attach ${inputMode === 'video' ? 'a video' : 'an image'} first.`); return;}
    if (candidates.some(c => !c.description.trim())) {setError(zh ? '请填好每个候选项或评分档位。' : 'Fill in every choice or rating level.'); return;}
    if (!proxy) {setError(zh ? '服务暂时未配置，请稍后重试。' : 'The service is not configured yet. Please retry later.'); return;}
    const controller = new AbortController(); request.current = controller;
    const timeout = window.setTimeout(() => controller.abort('timeout'), 120000);
    setBusy(true);
    try {
      let image = attachment?.image;
      if (image?.startsWith('/')) {
        const response = await fetch(image, {signal: controller.signal});
        if (!response.ok) throw new Error(zh ? '示例画面加载失败，请重试。' : 'Could not load the example image. Please retry.');
        const blob = await response.blob();
        image = await new Promise<string>((resolve, reject) => {const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = () => reject(new Error('Could not read the example image.')); reader.readAsDataURL(blob);});
      }
      const recent = turns.slice(-2).map(t => `${t.question}\n${resultTitle(t)}`).join('\n\n');
      const payload = buildPayload({model, question, context, image, mode: outputMode, candidates, history: recent});
      const local = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);
      const response = await fetch(local ? '/api/decisions' : proxy, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(payload), signal: controller.signal});
      if (!response.ok) {
        if (response.status === 429) throw new Error(zh ? '当前请求较多，请稍等片刻再试。' : 'Too many requests right now. Please wait a moment and retry.');
        if (response.status === 401 || response.status === 403) throw new Error(zh ? '服务暂时无法接受请求，请稍后重试。' : 'The service cannot accept this request right now. Please retry later.');
        if (response.status === 413) throw new Error(zh ? '文件处理后的大小超出限制，请换一张较小的图片。' : 'The processed image is too large. Try a smaller image.');
        throw new Error(zh ? '暂时没有收到决策结果，请重试。' : 'Could not get a decision just now. Please retry.');
      }
      const answer = parseAnswer(await response.json(), candidates, outputMode);
      if (controller.signal.aborted) return;
      const turn: Turn = {id: ++turnId.current, question: question.trim(), answer, candidates: candidates.map(c => ({...c})), mode: outputMode, model, ...(attachment ? {media: {preview: attachment.image, kind: attachment.kind, name: attachment.name}} : {})};
      setSelected(''); setTurns(previous => [...previous.slice(-7), turn]); setQuestion('');
    } catch (e) {
      if (controller.signal.aborted) {if (controller.signal.reason === 'timeout') setError(zh ? '等待时间有些长，请再试一次。' : 'That took too long. Please try again.');}
      else if (e instanceof TypeError) setError(zh ? '无法连接服务，请检查网络后重试。' : 'Could not reach Valen. Check your connection and retry.');
      else if (e instanceof Error && ['model', 'question', 'context', 'candidates', 'image', 'response'].includes(e.message)) setError(zh ? '请检查问题与选项，或稍后重试。' : 'Check your question and choices, or try again shortly.');
      else setError(e instanceof Error ? e.message : (zh ? '请求失败，请重试。' : 'Request failed. Please retry.'));
    } finally {window.clearTimeout(timeout); if (request.current === controller) {request.current = null; setBusy(false);}}
  }

  return <>
    <div className="intro">{heading}<div className="formslot" id="ask-valen">
    {turns.length > 0 && <section className="ask-thread" aria-label={zh ? '与 Valen 的对话' : 'Conversation with Valen'}>
      <div className="ask-thread-actions"><button type="button" disabled={locked} onClick={() => newConversation()}><MessageSquarePlus size={15}/>{zh ? '新对话' : 'New conversation'}</button></div>
      {turns.map((turn, index) => <article key={turn.id} className="ask-turn" ref={index === turns.length - 1 ? lastAnswer : undefined}>
        <div className="ask-user-message">{turn.media && <img src={turn.media.preview} alt={turn.media.name}/>}<p>{turn.question}</p></div>
        <div className="ask-answer"><div className="ask-answer-heading"><span className="ask-valen-avatar">V</span><strong>Valen</strong><span>{outputLabel(turn.mode, zh)}</span></div>
          <h2>{resultTitle(turn)}</h2>{turn.mode === 'score' && <p className="ask-rating-note">{zh ? '原生评分 · 档位从 0 开始，按概率加权' : 'Native score · probability-weighted levels starting at 0'}</p>}
          {turn.mode === 'bbox' && turn.media && turn.answer.bbox && <><p className="ask-rating-note">{zh ? '置信度' : 'Confidence'}: <strong>{numberLabel(turn.answer.confidence ?? 0)}</strong></p><div className="ask-bbox"><img src={turn.media.preview} alt={turn.question}/><span style={{left: `${turn.answer.bbox[0] * 100}%`, top: `${turn.answer.bbox[1] * 100}%`, width: `${(turn.answer.bbox[2] - turn.answer.bbox[0]) * 100}%`, height: `${(turn.answer.bbox[3] - turn.answer.bbox[1]) * 100}%`}}/></div></>}
          {turn.answer.probability !== undefined && <p className="ask-rating-note">{zh ? '条件成立的概率' : 'Probability the condition is true'}: <strong>{numberLabel(turn.answer.probability)}</strong></p>}
          <div className="ask-probabilities">{turn.answer.probabilities.map(p => {const candidate = turn.candidates.find(c => c.value === p.value)!; return <div key={p.value} className={p.value === turn.answer.choice ? 'is-chosen' : ''}><div><span>{turn.mode === 'boolean' ? (p.value === 'true' ? zh ? '是' : 'Yes' : zh ? '否' : 'No') : `${turn.mode === 'score' ? `${candidate.score} · ` : ''}${candidate.description}`}</span><strong>{numberLabel(p.probability)}</strong></div><progress value={p.probability} max={1} aria-label={candidate.description}/></div>;})}</div>
          <details className="ask-answer-details"><summary>{zh ? '查看详情' : 'View details'}</summary>{turn.answer.confidence !== undefined && <p>{zh ? '置信度' : 'Confidence'}: {numberLabel(turn.answer.confidence)}</p>}<pre>{JSON.stringify(turn.answer.raw, null, 2)}</pre></details>
        </div>
      </article>)}
    </section>}

    <form ref={panel} className="composer" onSubmit={run} aria-busy={locked} onDragOver={e => {e.preventDefault();}} onDrop={e => {e.preventDefault(); if (!locked && e.dataTransfer.files[0]) void upload(e.dataTransfer.files[0]);}}>
      <fieldset disabled={locked}>
        <div className="promptline">
          {attachment && <div className="thumb">
            <button type="button" aria-label={zh ? '预览附件' : 'Preview attachment'} onClick={() => preview.current?.showModal()}>
              <img src={attachment.preview} alt={attachment.name}/>{attachment.kind === 'video' && <Play/>}
            </button>
            <button className="square" type="button" aria-label={zh ? '移除附件' : 'Remove attachment'}
              onClick={() => {replaceAttachment(null); switchInput('text'); if (sample) setQuestion(''); setOutputMode('boolean');}}><X/></button>
          </div>}
          <textarea id="prompt" aria-label={zh ? '向 Valen 提问' : 'Ask Valen'} ref={text} rows={2} maxLength={1000} value={question} placeholder={outputMode === 'bbox' ? (zh ? '描述要在图片中定位的目标…' : 'Describe what to locate in the image…') : turns.length ? (zh ? '继续提问…' : 'Ask a follow-up…') : (zh ? '想让 Valen 判断什么？' : 'What would you like Valen to decide?')} onChange={e => {setQuestion(e.target.value); setSelected(''); setError('');}} onKeyDown={e => {if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && !e.nativeEvent.isComposing) {e.preventDefault(); panel.current?.requestSubmit();}}}/>
          {question && !attachment && <button type="button" className="square" aria-label={zh ? '清空' : 'Clear'}
            onClick={() => setQuestion('')}><X/></button>}
        </div>
        {(outputMode === 'choice' || outputMode === 'score') && <div className={outputMode === 'choice' ? 'choices' : 'choices rating'}>
          {candidates.map((candidate, index) => <label key={candidate.value}>
            {outputMode === 'score' ? candidate.score : String.fromCharCode(65 + index)}
            <input maxLength={280} placeholder={`${zh ? '选项' : 'Option'} ${index+1}`} aria-label={`${zh ? '选项' : 'Option'} ${index+1}`}
              value={candidate.description} onChange={e => {
                const update = (items: Candidate[]) => items.map(c => c.value === candidate.value ? {...c, description: e.target.value} : c);
                outputMode === 'score' ? setGrades(update) : setChoices(update);
              }}/>
            {outputMode === 'choice' && choices.length > 2 && <button type="button" onClick={() => setChoices(items => items.filter(c => c.value !== candidate.value))}
              aria-label={zh ? '删除选项' : 'Remove choice'}><X/></button>}
          </label>)}
          {outputMode === 'choice' && choices.length < 8 && <button type="button" className="square" aria-label={zh ? '添加选项' : 'Add choice'}
            onClick={() => setChoices(items => [...items, {value: `option_${++choiceId.current}`, description: ''}])}><Plus/></button>}
        </div>}
        <div className="tools">
          <div className="modes">
            <button className="square" type="button" aria-label={zh ? '添加图片或视频' : 'Attach an image or video'}
              onClick={() => file.current?.click()}><Paperclip/></button>
            {([['text', Type, zh ? '文本' : 'Text'], ['image', ImageIcon, zh ? '图片' : 'Image'], ['video', Video, zh ? '视频' : 'Video']] as const)
              .map(([value, Icon, label]) => <button className="mode" type="button" key={value} title={label} aria-label={label}
                aria-pressed={inputMode === value} onClick={() => {
                  switchInput(value);
                  if (value === 'text' && outputMode === 'bbox') setOutputMode('boolean');
                  if (value !== 'text' && attachment?.kind !== value) requestAnimationFrame(() => file.current?.click());
                  else text.current?.focus();
                }}><Icon/><span>{label}</span></button>)}
          </div>
          <div className="sendtools">
            <span className="outputlabel">{zh ? '输出' : 'Output'}</span>
            <label className="output"><span>{outputLabel(outputMode, zh)}</span><ChevronDown/>
              <select aria-label={zh ? '输出类型' : 'Output type'} value={outputMode} onChange={e => {
                setOutputMode(e.target.value as OutputMode); setSelected(''); setError('');
              }}>{(['boolean', 'choice', 'score', 'bbox'] as const).map(value =>
                <option value={value} key={value}>{outputLabel(value, zh)}</option>)}</select>
            </label>
            <span className="sep"/>
            <button className={context || model !== 'valen-2b' ? 'square active' : 'square'} type="button"
              aria-label={zh ? '模型与背景' : 'Model & context'} onClick={() => settings.current?.showModal()}><Settings2/></button>
            <button className="ask solid" type="submit" aria-label={zh ? '发送' : 'Ask Valen'}><ArrowUp/><span>{zh ? '发送' : 'Ask Valen'}</span></button>
          </div>
        </div>
        <input hidden ref={file} type="file" accept={inputMode === 'image' ? imageAccept : inputMode === 'video' ? videoAccept : `${imageAccept},${videoAccept}`} aria-label={zh ? '选择图片或视频文件' : 'Choose an image or video file'} onChange={e => {const value = e.target.files?.[0]; if (value) void upload(value);}}/>
      </fieldset>
      {locked && <div className="ask-working" role="status"><LoaderCircle className="ask-spinner" size={16}/>{reading ? (zh ? '正在读取附件…' : 'Reading your attachment…') : (zh ? 'Valen 正在判断…' : 'Valen is deciding…')}{busy && <button type="button" onClick={() => request.current?.abort('cancelled')}><Square size={12}/>{zh ? '停止' : 'Stop'}</button>}</div>}
    </form>
    {error && <p className="ask-error" role="alert"><CircleHelp size={16}/>{error}</p>}
    {sample ? <div className="hint" role="status">{zh ? '示例结果' : 'Example result'} · {sample.label}
      <button disabled={locked} onClick={() => newConversation()}><RotateCcw/>{zh ? '重置' : 'Reset'}</button></div>
      : (question || attachment || context) && <div className="hint">
        {attachment?.kind === 'video' && (zh ? '取视频中间帧 · ' : 'Uses the middle frame · ')}
        {zh ? '发送后，内容将提交至 Valen 服务' : 'Submitting sends your input to Valen'}
      </div>}
    <dialog ref={settings} onClick={e => {if (e.target === e.currentTarget) settings.current?.close();}} aria-label={zh ? '模型与背景' : 'Model & context'}>
      <div className="modalhead"><h2>{zh ? '模型与背景' : 'Model & context'}</h2>
        <button className="square" aria-label={zh ? '关闭' : 'Close'} onClick={() => settings.current?.close()}><X/></button>
      </div>
      <form className="settings" method="dialog">
        <label>{zh ? '模型' : 'Model'}<select value={model} onChange={e => setModel(e.target.value)}>
          {modelOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
        <label>{zh ? '补充背景' : 'Context'}<textarea rows={4} maxLength={3000} value={context} onChange={e => {setContext(e.target.value); setSelected('');}}/></label>
        <button className="solid cta">{zh ? '完成' : 'Done'}</button>
      </form>
    </dialog>
    <dialog aria-label={zh ? '附件预览' : 'Attachment preview'} className="ask-preview" ref={preview} onClick={e => {if (e.target === e.currentTarget) preview.current?.close();}} onClose={() => {const video = preview.current?.querySelector('video'); video?.pause();}}><div className="ask-preview-header"><strong>{attachment?.name}</strong><button type="button" aria-label={zh ? '关闭预览' : 'Close preview'} onClick={() => preview.current?.close()}><X size={20}/></button></div>{attachment?.kind === 'video' ? <video controls playsInline preload="none" poster={attachment.preview} src={attachment.video}/> : attachment && <img src={attachment.preview} alt={attachment.name}/>}</dialog>
    </div></div>
    <div className="panorama"><div className="scene">{scene}
      <div className="marks">
        {samples.map(target => {
          const [x,y,w,h,cx,cy] = target.box;
          const matched = target === sample;
          return <button key={target.id} disabled={locked} aria-label={target.prompt} onClick={() => locate(target)}
            className={`target ${target.id}${matched ? ' matched' : ''}`}
            style={{left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`,
              '--dot-x': `${(cx-x)/w*100}%`, '--dot-y': `${(cy-y)/h*100}%`} as React.CSSProperties}>
            <span className="pulse"/><span className="corners"><i/><i/><i/><i/></span>
            <span className="tag">{matched ? <><ScanLine/>{target.label}</> : <><Crosshair/>{target.prompt}</>}</span>
          </button>;
        })}
        {!sample && <button className="try" disabled={locked} onClick={() => locate(samples[0])}>{zh ? '试试找帆船' : 'Find the sailboat'}
          <svg viewBox="0 0 85 41" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 4C17 30 56 15 46 9C35 0 32 41 80 33M69 26L81 33L71 40"/>
          </svg>
        </button>}
      </div>
    </div></div>
  </>;
}
