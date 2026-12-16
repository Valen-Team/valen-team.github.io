import React, {useEffect, useRef, useState, type RefObject} from 'react';
import {X} from 'lucide-react';
import styles from './FigurePreview.module.css';

type Props = {body: RefObject<HTMLDivElement | null>; zh: boolean};

export default function FigurePreview({body, zh}: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  // Keep the original Markdown structure for captions, static readers and feeds.
  useEffect(() => {
    if (!body.current || !window.HTMLDialogElement?.prototype.showModal) return;
    const images = body.current.querySelectorAll<HTMLImageElement>('p > img:only-child');
    const cleanup: (() => void)[] = [];
    images.forEach(img => {
      const isSvg = img.src.startsWith('data:image/svg+xml') || /\.svg(?:[?#]|$)/i.test(img.src);
      if (!isSvg || img.parentElement?.textContent?.trim()) return;
      const label = zh ? '放大查看' : 'Enlarge figure';
      const attributes = {
        role: 'button', tabindex: '0', 'aria-haspopup': 'dialog',
        'aria-label': [label, img.alt].filter(Boolean).join(' · '),
        title: img.title || label,
      };
      const previous = Object.keys(attributes).map(key => [key, img.getAttribute(key)] as const);
      Object.entries(attributes).forEach(([key, value]) => img.setAttribute(key, value));
      img.classList.add(styles.trigger);
      const open = () => {
        img.focus({preventScroll: true});
        setImage(img);
      };
      const keydown = (event: KeyboardEvent) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        if (!event.repeat) open();
      };
      img.addEventListener('click', open);
      img.addEventListener('keydown', keydown);
      cleanup.push(() => {
        img.removeEventListener('click', open);
        img.removeEventListener('keydown', keydown);
        img.classList.remove(styles.trigger);
        previous.forEach(([key, value]) => value === null ? img.removeAttribute(key) : img.setAttribute(key, value));
      });
    });
    return () => cleanup.forEach(remove => remove());
  }, [body, zh]);

  useEffect(() => {
    if (!image || !dialog.current) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current.showModal();
    return () => {document.body.style.overflow = previous;};
  }, [image]);

  if (!image) return null;
  const label = zh ? '图片预览' : 'Figure preview';
  return (
    <dialog ref={dialog} className={styles.dialog} aria-label={label}
      onClose={() => setImage(null)}
      onClick={event => {if (event.target === event.currentTarget) event.currentTarget.close();}}>
      <div className={styles.toolbar}>
        <span>{label}</span>
        <span className={styles.hint}>{zh ? '滑动查看全图' : 'Scroll to explore'}</span>
        <button type="button" aria-label={zh ? '关闭预览' : 'Close preview'} onClick={() => dialog.current?.close()}>
          <X size={20} aria-hidden/>
        </button>
      </div>
      <div className={styles.viewport} tabIndex={0} role="region" aria-label={zh ? '放大的图片' : 'Enlarged figure'}>
        <img src={image.currentSrc || image.src} alt={image.alt}/>
      </div>
    </dialog>
  );
}
