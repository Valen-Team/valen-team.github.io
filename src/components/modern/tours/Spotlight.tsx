import React, {useEffect, useRef, useState} from 'react';
import {useColorMode} from '@docusaurus/theme-common';
import {useChinese} from '../../Content';
import client from '../../../design-system/assets/skydive/spotlight.json';

export type Mode = keyof typeof client.modes;
type Props = {
  mode: Mode; changeMode: (m: Mode) => void;
  text: string; active: boolean; paused: boolean; ready: boolean;
  menu: 'save' | 'slash' | null; name: string;
  save: (s: string) => void; cancel: () => void; send: () => void;
  pause: () => void; stop: () => void; settings: () => void;
};

// Use the desktop renderer's own DOM, icons, translations and styles. Only the event handlers
// are different here. They control in-page documents, with no Electron, audio or OS access.
export default function Spotlight(p: Props) {
  const host = useRef<HTMLDivElement>(null);
  const zh = useChinese();
  const {colorMode} = useColorMode();
  const [permissions, show] = useState(false);
  useEffect(() => {
    const el = host.current!;
    const shadow = el.shadowRoot || el.attachShadow({mode:'open'});
    shadow.innerHTML = '<style>'+client.css+'</style>' + (zh ? client.zh : client.en);
    shadow.getElementById('wfSlashList')!.innerHTML = '<div class="wfSlashRow" data-selected="yes"><button class="wfSlashRunBtn" role="option" aria-selected="true"><span class="wfSlashName"></span><small class="wfSlashMeta"></small></button></div>';
    const mic = shadow.querySelector('button#mic')!;
    mic.setAttribute('disabled','');
    mic.setAttribute('title', zh ? '语音输入仅在桌面版可用' : 'Voice input is available in the desktop app');
    const outside = (e: Event) => {if (!e.composedPath().includes(el)) show(false);};
    document.addEventListener('pointerdown',outside);
    return () => document.removeEventListener('pointerdown',outside);
  },[zh]);
  useEffect(() => {
    const root = host.current!.shadowRoot!;
    const get = (id: string) => root.getElementById(id)!;
    const prompt = get('prompt') as HTMLInputElement;
    const field = get('wfName') as HTMLInputElement;
    const open = permissions && !p.menu && !p.active;
    prompt.readOnly = true;
    prompt.value = p.text;
    get('mic').hidden = p.active;
    get('submit').hidden = !p.ready;
    get('stop').hidden = !p.active;
    get('pause').hidden = !p.active || p.paused;
    get('barResume').hidden = !p.paused;
    get('modePill').hidden = p.active;
    get('config').onclick = () => {show(false); p.settings();};
    get('modePill').onclick = () => show(!open);
    get('modePill').setAttribute('aria-expanded',String(open));
    get('modePopover').hidden = !open;
    get('modePillIcon').innerHTML = client.modes[p.mode].icon;
    get('modePillLabel').textContent = zh ? {turbo:'自动执行',always:'每步确认',guide:'仅做指引'}[p.mode] : client.modes[p.mode].en;
    root.querySelectorAll<HTMLElement>('[data-mode-option]').forEach(option => {
      const mode = option.dataset.modeOption as Mode;
      option.setAttribute('aria-checked', String(p.mode===mode));
      option.onclick = () => {p.changeMode(mode); show(false); prompt.focus();};
    });
    get('compose').onsubmit = e => {e.preventDefault();show(false);if(p.ready) p.send();};
    get('stop').onclick = p.stop;
    get('pause').onclick = get('barResume').onclick = p.pause;
    get('wfPopover').hidden = !p.menu;
    get('wfSaveView').hidden = p.menu!=='save';
    get('wfSlashView').hidden = p.menu!=='slash';
    get('wfSaveCancel').onclick = p.cancel;
    get('wfSaveConfirm').onclick = () => {if (field.value.trim()) p.save(field.value.trim()); else field.focus();};
    root.querySelector<HTMLElement>('.wfSlashName')!.textContent = p.name;
    root.querySelector<HTMLElement>('.wfSlashMeta')!.textContent = zh ? '4 步' : '4 steps';
    root.querySelector<HTMLElement>('.wfSlashRunBtn')!.onclick = p.send;
    field.onkeydown = e => {if (e.key==='Enter' && !e.isComposing) get('wfSaveConfirm').click();};
    const escape = (e: KeyboardEvent) => {
      if (e.key!=='Escape' || e.isComposing || document.querySelector('dialog[open]')) return;
      if (open) show(false);
      else if (p.menu) p.cancel();
      else if (p.active) p.stop();
    };
    document.addEventListener('keydown',escape);
    return () => document.removeEventListener('keydown',escape);
  });
  useEffect(() => {
    const root = host.current!.shadowRoot!;
    if (p.menu==='save') {
      const field = root.querySelector<HTMLInputElement>('#wfName')!;
      field.value = p.name;
      field.select();
    } else if (p.menu==='slash') root.querySelector<HTMLButtonElement>('.wfSlashRunBtn')!.focus({preventScroll:true});
    else if (p.ready) root.getElementById('prompt')!.focus({preventScroll:true});
  },[p.menu,p.ready]);
  return <div ref={host} className="sky-spotlight" data-dark={colorMode==='dark' ? '' : undefined}/>;
}
