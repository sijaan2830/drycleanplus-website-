import React, { useState } from 'react';
import { Truck, Home, UserCheck, Sparkles, Clock } from 'lucide-react';
import { Sheet, SelectRow, OptionList, Toggle, NextBar } from './ui';

export const SLOTS = ['08:00 - 10:00', '10:00 - 12:00', '12:00 - 15:00', '15:00 - 18:00', '18:00 - 21:00'];
export const HANDOFF = { collection: [['person', 'Collect from me in person'], ['door', 'Leave outside my door (contactless)'], ['reception', 'Collect from reception / concierge']], delivery: [['person', 'Deliver to me in person'], ['door', 'Leave outside my door (contactless)'], ['reception', 'Leave with reception / concierge']] };
export const REPEAT = [['weekly', 'Every week'], ['fortnightly', 'Every 2 weeks'], ['monthly', 'Every 4 weeks']];
export const handoffLabel = (kind, v) => HANDOFF[kind].find((h) => h[0] === v)?.[1] || '';

export const buildDays = (n = 10) => Array.from({ length: n }, (_, i) => {
  const d = new Date(); d.setDate(d.getDate() + i);
  const dow = d.toLocaleDateString('en-GB', { weekday: 'short' }), mon = d.toLocaleDateString('en-GB', { month: 'short' }), full = `${dow}, ${d.getDate()} ${mon}`;
  return { i, dow, day: d.getDate(), mon, label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : full, full, tag: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : '', sunday: d.getDay() === 0 };
});
export const DAYS = buildDays();

/* Date cards + time chips (our own pattern), handover via a picker sheet */
export default function SlotsStep({ t, setT, onNext }) {
  const [sheet, setSheet] = useState(null);
  const [noteOpen, setNoteOpen] = useState(!!t.note);
  const set = (k, v) => setT((p) => ({ ...p, [k]: v }));
  const setPickup = (i) => setT((p) => ({ ...p, cDate: i, dDate: p.dDate <= i ? Math.min(i + 1, DAYS.length - 1) : p.dDate }));
  const now = new Date().getHours();
  const tooLate = (s) => t.cDate === 0 && parseInt(s, 10) <= now + 1;

  const Dates = (sel, pick, min) => (
    <div className="bk-dates">{DAYS.filter((d) => d.i >= min).map((d) => (
      <button type="button" key={d.i} className={`bk-date ${sel === d.i ? 'on' : ''}`} disabled={d.sunday} title={d.sunday ? 'No collections on Sundays' : ''} onClick={() => pick(d.i)}>
        {d.tag && <em>{d.tag}</em>}<small>{d.dow}</small><b>{d.day}</b><span>{d.mon}</span></button>))}</div>
  );
  const Slots = (sel, k, disabled) => (
    <div className="bk-slots">{SLOTS.map((s) => <button type="button" key={s} className={`bk-slot ${sel === s ? 'on' : ''}`} disabled={disabled?.(s)} onClick={() => set(k, s)}><Clock size={14} />{s}</button>)}</div>
  );

  return (
    <div className="bk-main">
      <span className="bk-kicker">Step 4 · Time slots</span>
      <h1>When suits you?</h1>
      <p className="lead">Pick a collection slot and when you’d like everything back. Standard turnaround is 24 hours.</p>

      <h2><i><Truck size={16} /></i>Collection</h2>
      {Dates(t.cDate, setPickup, 0)}
      {Slots(t.cSlot, 'cSlot', tooLate)}
      <SelectRow icon={UserCheck} value={handoffLabel('collection', t.cHand)} onClick={() => setSheet('cHand')} />

      <h2><i><Home size={16} /></i>Delivery back to you</h2>
      {Dates(t.dDate, (i) => set('dDate', i), t.cDate + 1)}
      {Slots(t.dSlot, 'dSlot')}
      <SelectRow icon={UserCheck} value={handoffLabel('delivery', t.dHand)} onClick={() => setSheet('dHand')} />

      <div className="bk-eta"><i><Sparkles size={18} /></i><div><b>Collect {DAYS[t.cDate].label}, {t.cSlot}</b><span>Back {DAYS[t.dDate].label} between {t.dSlot}</span></div></div>

      {noteOpen ? <div style={{ margin: '1rem 0 .6rem' }}><p className="bk-sect">Note for the driver</p><textarea className="bk-textarea" autoFocus value={t.note} onChange={(e) => set('note', e.target.value)} placeholder="Gate code, which bell to ring, where to find the bag…" /></div>
        : <button className="bk-note-btn" onClick={() => setNoteOpen(true)}>+ Add a note for the driver</button>}

      <Toggle label="Repeat this order" on={!!t.repeat} onChange={(v) => set('repeat', v ? 'weekly' : '')} />
      {t.repeat && <>
        <div className="bk-chips">{REPEAT.map(([v, l]) => <button key={v} className={`bk-chip ${t.repeat === v ? 'on' : ''}`} onClick={() => set('repeat', v)}>{l}</button>)}</div>
        <p className="dc-mut" style={{ fontSize: '.84rem', marginTop: 0 }}>We’ll collect at the same slot {REPEAT.find((r) => r[0] === t.repeat)?.[1].toLowerCase()}. Skip or cancel any time from My orders.</p></>}

      <NextBar onClick={onNext} />

      <Sheet open={sheet === 'cHand'} title="Collection handover" onClose={() => setSheet(null)}><OptionList options={HANDOFF.collection.map(([v, l]) => ({ value: v, label: l }))} value={t.cHand} onPick={(v) => { set('cHand', v); setSheet(null); }} /></Sheet>
      <Sheet open={sheet === 'dHand'} title="Delivery handover" onClose={() => setSheet(null)}><OptionList options={HANDOFF.delivery.map(([v, l]) => ({ value: v, label: l }))} value={t.dHand} onPick={(v) => { set('dHand', v); setSheet(null); }} /></Sheet>
    </div>
  );
}
