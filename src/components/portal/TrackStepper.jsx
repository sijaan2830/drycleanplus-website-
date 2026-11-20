import React from 'react';
import { ClipboardList, PackageCheck, Sparkles, Truck, Home } from 'lucide-react';
import { STEPS } from './orderStatus';

const ICONS = [ClipboardList, PackageCheck, Sparkles, Truck, Home];

/* Five-step progress for the Track page status card: white icons in calm circles,
   done steps filled, the current step outlined, the rest faint. No glow or pulsing. */
export default function TrackStepper({ step }) {
  const all = step >= STEPS.length - 1;
  return (
    <ol className="stp" aria-label={`Step ${Math.min(step, STEPS.length - 1) + 1} of ${STEPS.length}: ${STEPS[Math.min(step, STEPS.length - 1)]}`}>
      {STEPS.map((s, i) => {
        const I = ICONS[i];
        const cls = i < step || all ? 'done' : i === step ? 'now' : '';
        return (
          <li key={s} className={cls} aria-current={cls === 'now' ? 'step' : undefined}>
            <span className="dot"><I size={17} strokeWidth={2.2} /></span>
            <span className="lbl">{s}</span>
          </li>
        );
      })}
    </ol>
  );
}
