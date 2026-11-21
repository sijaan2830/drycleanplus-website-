import React, { useState, useEffect } from 'react';
import { Truck, Home, UserCheck, Sparkles, Clock } from 'lucide-react';
import { Sheet, SelectRow, OptionList, Toggle, NextBar } from './ui';
import { useCart } from '../../context/CartContext';

export const SLOTS = ['12:00 - 17:00', '18:00 - 22:00'];
export const HANDOFF = {
  collection: [
    ['person', 'Collect from me in person'],
    ['door', 'Leave outside my door (contactless)'],
    ['reception', 'Collect from reception / concierge']
  ],
  delivery: [
    ['person', 'Deliver to me in person'],
    ['door', 'Leave outside my door (contactless)'],
    ['reception', 'Leave with reception / concierge']
  ]
};
export const REPEAT = [
  ['weekly', 'Every week'],
  ['fortnightly', 'Every 2 weeks'],
  ['monthly', 'Every 4 weeks']
];
export const handoffLabel = (kind, v) => HANDOFF[kind].find((h) => h[0] === v)?.[1] || '';

export const buildDays = (n = 10) => Array.from({ length: n }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  const dow = d.toLocaleDateString('en-GB', { weekday: 'short' });
  const mon = d.toLocaleDateString('en-GB', { month: 'short' });
  const full = `${dow}, ${d.getDate()} ${mon}`;
  const dayKey = d.toLocaleDateString('en-GB', { weekday: 'long' }).toLowerCase();
  return {
    i,
    dow,
    day: d.getDate(),
    mon,
    dayKey,
    label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : full,
    full,
    tag: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : '',
    sunday: d.getDay() === 0
  };
});
export const DAYS = buildDays();

/* Real-time date cards + time slots synced live from Admin Panel Firestore */
export default function SlotsStep({ t, setT, onNext }) {
  const { timeSlotsData } = useCart();
  const [sheet, setSheet] = useState(null);
  const [noteOpen, setNoteOpen] = useState(!!t.note);
  const set = (k, v) => setT((p) => ({ ...p, [k]: v }));

  const setPickup = (i) => setT((p) => ({
    ...p,
    cDate: i,
    dDate: p.dDate <= i ? Math.min(i + 1, DAYS.length - 1) : p.dDate
  }));

  const isCollectionDayDisabled = (d) => {
    const daySched = timeSlotsData?.collection?.days?.[d.dayKey];
    if (daySched) {
      return !daySched.isOpen;
    }
    return false;
  };

  const isDeliveryDayDisabled = (d) => {
    const daySched = timeSlotsData?.delivery?.days?.[d.dayKey];
    if (daySched) {
      return !daySched.isOpen;
    }
    return false;
  };

  // Determine collection slots for the currently selected day
  const selectedCollectionDayKey = DAYS[t.cDate]?.dayKey || 'monday';
  const collectionSlotsFromFirestore = timeSlotsData?.collection?.slotsByDay?.[selectedCollectionDayKey];
  const collectionSlots = (collectionSlotsFromFirestore && collectionSlotsFromFirestore.length > 0)
    ? collectionSlotsFromFirestore.filter((s) => s.isAvailable).map((s) => s.timeRange)
    : SLOTS;

  // Determine delivery slots for the currently selected day
  const selectedDeliveryDayKey = DAYS[t.dDate]?.dayKey || 'wednesday';
  const deliverySlotsFromFirestore = timeSlotsData?.delivery?.slotsByDay?.[selectedDeliveryDayKey];
  const deliverySlots = (deliverySlotsFromFirestore && deliverySlotsFromFirestore.length > 0)
    ? deliverySlotsFromFirestore.filter((s) => s.isAvailable).map((s) => s.timeRange)
    : SLOTS;

  // Auto-select valid slot if current selection is not available
  useEffect(() => {
    if (collectionSlots.length > 0 && !collectionSlots.includes(t.cSlot)) {
      set('cSlot', collectionSlots[0]);
    }
  }, [collectionSlots, t.cSlot]);

  useEffect(() => {
    if (deliverySlots.length > 0 && !deliverySlots.includes(t.dSlot)) {
      set('dSlot', deliverySlots[0]);
    }
  }, [deliverySlots, t.dSlot]);

  // If initial or current collection day is closed in Admin Panel, advance to first open day
  useEffect(() => {
    const currentDay = DAYS[t.cDate];
    if (currentDay && isCollectionDayDisabled(currentDay)) {
      const firstOpen = DAYS.find((d) => !isCollectionDayDisabled(d));
      if (firstOpen) setPickup(firstOpen.i);
    }
  }, [timeSlotsData]);

  const now = new Date().getHours();
  const tooLate = (s) => {
    if (t.cDate !== 0) return false;
    const startHour = parseInt(String(s).split(':')[0] || '0', 10);
    return startHour <= now + 1;
  };

  const Dates = (sel, pick, min, isDisabled) => (
    <div className="bk-dates">
      {DAYS.filter((d) => d.i >= min).map((d) => {
        const disabled = isDisabled(d);
        return (
          <button
            type="button"
            key={d.i}
            className={`bk-date ${sel === d.i ? 'on' : ''}`}
            disabled={disabled}
            title={disabled ? 'Closed on this day' : ''}
            onClick={() => pick(d.i)}
          >
            {d.tag && <em>{d.tag}</em>}
            <small>{d.dow}</small>
            <b>{d.day}</b>
            <span>{d.mon}</span>
          </button>
        );
      })}
    </div>
  );

  const Slots = (slots, sel, k, disabled) => (
    <div className="bk-slots">
      {slots.map((s) => (
        <button
          type="button"
          key={s}
          className={`bk-slot ${sel === s ? 'on' : ''}`}
          disabled={disabled?.(s)}
          onClick={() => set(k, s)}
        >
          <Clock size={14} />{s}
        </button>
      ))}
    </div>
  );

  return (
    <div className="bk-main">
      <span className="bk-kicker">Step 4 · Time slots</span>
      <h1>When suits you?</h1>
      <p className="lead">Pick a collection slot and when you’d like everything back. Standard turnaround is 24 hours.</p>

      <h2><i><Truck size={16} /></i>Collection</h2>
      {Dates(t.cDate, setPickup, 0, isCollectionDayDisabled)}
      {Slots(collectionSlots, t.cSlot, 'cSlot', tooLate)}
      <SelectRow icon={UserCheck} value={handoffLabel('collection', t.cHand)} onClick={() => setSheet('cHand')} />

      <h2><i><Home size={16} /></i>Delivery back to you</h2>
      {Dates(t.dDate, (i) => set('dDate', i), t.cDate + 1, isDeliveryDayDisabled)}
      {Slots(deliverySlots, t.dSlot, 'dSlot')}
      <SelectRow icon={UserCheck} value={handoffLabel('delivery', t.dHand)} onClick={() => setSheet('dHand')} />

      <div className="bk-eta">
        <i><Sparkles size={18} /></i>
        <div>
          <b>Collect {DAYS[t.cDate]?.label || ''}, {t.cSlot}</b>
          <span>Back {DAYS[t.dDate]?.label || ''} between {t.dSlot}</span>
        </div>
      </div>

      {noteOpen ? (
        <div style={{ margin: '1rem 0 .6rem' }}>
          <p className="bk-sect">Note for the driver</p>
          <textarea
            className="bk-textarea"
            autoFocus
            value={t.note}
            onChange={(e) => set('note', e.target.value)}
            placeholder="Gate code, which bell to ring, where to find the bag…"
          />
        </div>
      ) : (
        <button className="bk-note-btn" onClick={() => setNoteOpen(true)}>+ Add a note for the driver</button>
      )}

      <Toggle label="Repeat this order" on={!!t.repeat} onChange={(v) => set('repeat', v ? 'weekly' : '')} />
      {t.repeat && (
        <>
          <div className="bk-chips">
            {REPEAT.map(([v, l]) => (
              <button key={v} className={`bk-chip ${t.repeat === v ? 'on' : ''}`} onClick={() => set('repeat', v)}>
                {l}
              </button>
            ))}
          </div>
          <p className="dc-mut" style={{ fontSize: '.84rem', marginTop: 0 }}>
            We’ll collect at the same slot {REPEAT.find((r) => r[0] === t.repeat)?.[1].toLowerCase()}. Skip or cancel any time from My orders.
          </p>
        </>
      )}

      <NextBar onClick={onNext} />

      <Sheet open={sheet === 'cHand'} title="Collection handover" onClose={() => setSheet(null)}>
        <OptionList
          options={HANDOFF.collection.map(([v, l]) => ({ value: v, label: l }))}
          value={t.cHand}
          onPick={(v) => { set('cHand', v); setSheet(null); }}
        />
      </Sheet>
      <Sheet open={sheet === 'dHand'} title="Delivery handover" onClose={() => setSheet(null)}>
        <OptionList
          options={HANDOFF.delivery.map(([v, l]) => ({ value: v, label: l }))}
          value={t.dHand}
          onPick={(v) => { set('dHand', v); setSheet(null); }}
        />
      </Sheet>
    </div>
  );
}
