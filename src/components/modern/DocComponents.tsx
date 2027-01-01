import React, {Children, isValidElement, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useMDXComponents} from '@mdx-js/react';
import {useHistory, useLocation} from '@docusaurus/router';
import useIsBrowser from '@docusaurus/useIsBrowser';
import {useChinese} from '../Content';
import {ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Bot, ChartColumn, Database, FileText, Laptop, ListChecks, Rocket, Scale, SlidersHorizontal, Terminal, Trophy, Zap} from 'lucide-react';

// Numbered steps. Wrap an ordered list, or a run of ## / ### headings: each heading starts a step and stays in the table of contents.
export function Steps({children}: {children: ReactNode}) {
  const mdx = useMDXComponents() as Record<string, unknown>;
  const items = Children.toArray(children);
  const first = items.find(isValidElement);
  const heading = first && (first.type === mdx.h2 || first.type === mdx.h3) ? first.type : undefined;
  if (!heading) return <div className="modern-steps">{children}</div>;
  const steps: ReactNode[][] = [];
  for (const item of items) {
    if (isValidElement(item) && item.type === heading) steps.push([]);
    steps.at(-1)?.push(item);
  }
  return <div className="modern-steps">{steps.map((step, i) => <div className="modern-step" key={i}>{step}</div>)}</div>;
}

// A troubleshooting table (symptom, cause, what to do): full width with even columns.
export function Symptoms({children}: {children: ReactNode}) {
  return <div className="modern-symptoms">{children}</div>;
}

const icons = {'book-open': BookOpen, bot: Bot, 'chart-column': ChartColumn, database: Database, 'file-text': FileText, laptop: Laptop,
  'list-checks': ListChecks, rocket: Rocket, scale: Scale, 'sliders-horizontal': SlidersHorizontal, terminal: Terminal, trophy: Trophy, zap: Zap};

export function Cards({children, pageSize}: {children: ReactNode; pageSize?: number}) {
  if (pageSize) return <PagedCards pageSize={pageSize}>{children}</PagedCards>;
  return <div className="modern-cards">{children}</div>;
}

function PagedCards({children, pageSize}: {children: ReactNode; pageSize: number}) {
  const zh = useChinese();
  const history = useHistory();
  const {search} = useLocation();
  const cards = Children.toArray(children).filter(isValidElement);
  const total = Math.ceil(cards.length / pageSize);
  const params = new URLSearchParams(search);
  const requested = useIsBrowser() ? Number(params.get('page')) : 1;
  const page = Number.isInteger(requested) && requested >= 1 && requested <= total ? requested : 1;

  function turn(next: number) {
    if (next === 1) params.delete('page');
    else params.set('page', String(next));
    history.push({search: params.toString()});
    window.scrollTo({top: 0, behavior: 'instant'});
  }

  return <>
    <div className="modern-cards">{cards.slice((page - 1) * pageSize, page * pageSize)}</div>
    <nav className="cookbook-pagination" aria-label={zh ? '示例分页' : 'Cookbook pagination'}>
      <button type="button" disabled={page === 1} onClick={() => turn(page - 1)} aria-label={zh ? '上一页' : 'Previous page'}>
        <ArrowLeft size={17} aria-hidden/>
      </button>
      <span aria-live="polite">{page} / {total}</span>
      <button type="button" disabled={page === total} onClick={() => turn(page + 1)} aria-label={zh ? '下一页' : 'Next page'}>
        <ArrowRight size={17} aria-hidden/>
      </button>
    </nav>
  </>;
}

// A linked card: the whole card is the link. `icon` is one of the lucide names above.
export function Card({title, href, icon, cover, children}: {title: string; href: string; icon?: keyof typeof icons; cover?: string; children?: ReactNode}) {
  if (cover) return <Link className="recipe-cover" to={href}>
    <img src={cover} width={960} height={640} alt="" loading="lazy"/>
    <span>{title}<ArrowUpRight size={16} aria-hidden/></span>
  </Link>;
  const Icon = icon && icons[icon];
  return <Link className="modern-card" to={href}>
    {Icon && <Icon size={20} aria-hidden/>}
    <strong>{title}<ArrowRight size={14} aria-hidden/></strong>
    {children && <span>{children}</span>}
  </Link>;
}
