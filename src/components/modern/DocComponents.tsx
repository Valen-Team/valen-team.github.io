import React, {Children, isValidElement, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useMDXComponents} from '@mdx-js/react';
import {ArrowRight, BookOpen, Bot, ChartColumn, Database, FileText, Laptop, ListChecks, Rocket, Scale, SlidersHorizontal, Terminal, Trophy, Zap} from 'lucide-react';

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

export function Cards({children}: {children: ReactNode}) {
  return <div className="modern-cards">{children}</div>;
}

// A linked card: the whole card is the link. `icon` is one of the lucide names above.
export function Card({title, href, icon, children}: {title: string; href: string; icon?: keyof typeof icons; children?: ReactNode}) {
  const Icon = icon && icons[icon];
  return <Link className="modern-card" to={href}>
    {Icon && <Icon size={20} aria-hidden/>}
    <strong>{title}<ArrowRight size={14} aria-hidden/></strong>
    {children && <span>{children}</span>}
  </Link>;
}
