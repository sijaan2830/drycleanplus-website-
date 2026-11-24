import React from 'react';
import { Receipt, PackageCheck, Sparkles, Truck, CheckCircle2, Check } from 'lucide-react';
import { STEPS } from './orderStatus';

const ICONS = [Receipt, PackageCheck, Sparkles, Truck, CheckCircle2];

/* Five-step progress for the Track page status card:
   completed steps show checkmark, current step highlighted with active icon, upcoming faint. */
export default function TrackStepper({ step }) {
  const all = step >= STEPS.length - 1;
  return (
    <ol className="stp" aria-label={`Step ${Math.min(step, STEPS.length - 1) + 1} of ${STEPS.length}: ${STEPS[Math.min(step, STEPS.length - 1)]}`}>
      {STEPS.map((s, i) => {
        const I = ICONS[i];
        const isCompleted = i < step || all;
        const isNow = i === step && !all;
        const cls = isCompleted ? 'done' : isNow ? 'now' : '';
        return (
          <li key={s} className={cls} aria-current={cls === 'now' ? 'step' : undefined}>
            <span className="dot">
              {isCompleted ? <Check size={16} strokeWidth={2.8} /> : <I size={17} strokeWidth={2.2} />}
            </span>
            <span className="lbl">{s}</span>
          </li>
        );
      })}
    </ol>
  );
}
