import React from 'react';
import {Check} from 'lucide-react';

export default function TourSteps({steps, current}: {steps: string[]; current: number}) {
  return <ol className="tour-steps" aria-live="polite">
    {steps.map((name,i) => <li key={name} aria-current={current===i ? 'step' : undefined}>
      <b>{i<current ? <Check size={14}/> : i+1}</b><span>{name}</span>
    </li>)}
  </ol>;
}
