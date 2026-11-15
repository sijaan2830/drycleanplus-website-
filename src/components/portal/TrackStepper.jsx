import React from 'react';
import { Check, ClipboardList, ThumbsUp, Sparkles, Truck, Home } from 'lucide-react';
import { STEPS } from './orderStatus';
const ICONS = [ClipboardList, ThumbsUp, Sparkles, Truck, Home];
export default function TrackStepper({ step }) {
  return (
    <div className="dc-track">
      <i style={{ width: `${(step / 4) * 84}%` }} />
      {STEPS.map((s, i) => {
        const I = ICONS[i];
        return <div key={s} className={`dc-st ${i < step || step === 4 ? 'done' : i === step ? 'now' : ''}`}><b>{i < step || step === 4 ? <Check size={18} /> : <I size={17} />}</b>{s}</div>;
      })}
    </div>
  );
}
