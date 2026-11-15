import React, { useEffect } from 'react';
import { X, ChevronDown, ChevronLeft, Check } from 'lucide-react';
import DrycleanPlusLogo from '../DrycleanPlusLogo';

/* ---------- Top bar: logo shape, step pills, close, progress line ---------- */
export function TopBar({ progress, steps = [], step = 0, onClose, onBack, backLabel, onStep }) {
  return (
    <header className="bk-top">
      <div className="bk-top-in">
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); onClose?.(); }}
          className="bk-logo-shape"
          aria-label="Back to dashboard"
          title="Return to dashboard"
        >
          <DrycleanPlusLogo size="lg" iconOnly={true} />
        </a>
        {steps.length > 0 && <nav className="bk-steps" aria-label="Booking steps">
          {steps.map((s, i) => {
            const label = typeof s === 'string' ? s : s.label;
            const StepIcon = typeof s === 'object' && s.icon ? s.icon : null;
            const isDone = i < step;
            const isNow = i === step;
            return (
              <React.Fragment key={label}>
                <div
                  className={`bk-step-pill ${isDone ? 'done' : isNow ? 'now' : ''}`}
                  role={isDone ? 'button' : undefined}
                  onClick={() => isDone && onStep?.(i)}
                  title={isDone ? `Jump back to ${label}` : label}
                  style={isDone ? { cursor: 'pointer' } : undefined}
                >
                  <i>
                    {isDone ? (
                      <Check size={14} strokeWidth={3} />
                    ) : StepIcon ? (
                      <StepIcon size={15} strokeWidth={2.4} />
                    ) : (
                      i + 1
                    )}
                  </i>
                  <span>{label}</span>
                </div>
                {i < steps.length - 1 && <s className={isDone ? 'done' : ''} />}
              </React.Fragment>
            );
          })}
        </nav>}
        <button className="bk-x" onClick={onClose} aria-label="Close booking"><X size={26} strokeWidth={2.4} /></button>
      </div>
      <div className="bk-prog"><i style={{ width: `${progress}%` }} /></div>
      {onBack && <div className="bk-top-in bk-backrow"><button className="bk-back" onClick={onBack}><ChevronLeft size={20} />{backLabel || 'Back'}</button></div>}
    </header>
  );
}

/* ---------- Bottom sheet on mobile, centered dialog on desktop ---------- */
export function Sheet({ open, title, onClose, children, footer, info, wide }) {
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const esc = (e) => e.key === 'Escape' && onClose?.();
    window.addEventListener('keydown', esc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', esc);
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="bk-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>
      <div className={`bk-sheet ${wide ? 'wide' : ''}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="bk-grab" />
        <div className="bk-sheet-h"><h3>{title}{info}</h3><button className="bk-x" onClick={onClose} aria-label="Close"><X size={22} /></button></div>
        <div className="bk-sheet-b">{children}</div>
        {footer && <div className="bk-sheet-f">{footer}</div>}
      </div>
    </div>
  );
}

/* ---------- Select-looking row that opens a picker ---------- */
export function SelectRow({ icon: I, value, placeholder, onClick, muted }) {
  return (
    <button type="button" className={`bk-sel ${muted ? 'muted' : ''}`} onClick={onClick}>
      {I && <I size={20} className="bk-sel-ic" />}
      <span>{value || placeholder}</span>
      <ChevronDown size={20} className="bk-sel-ch" />
    </button>
  );
}

/* ---------- List of options inside a Sheet ---------- */
export function OptionList({ options, value, onPick, render }) {
  return (
    <div className="bk-opts">
      {options.map((o) => {
        const v = typeof o === 'string' ? o : o.value, dis = typeof o === 'object' && o.disabled;
        return (
          <button key={v} type="button" disabled={dis} className={`bk-opt ${value === v ? 'on' : ''}`} onClick={() => onPick(v)}>
            <span>{render ? render(o) : (typeof o === 'string' ? o : o.label)}</span>
            <i className="bk-radio">{value === v && <Check size={13} strokeWidth={3} />}</i>
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Primary bottom button (sticky on mobile) ---------- */
export function NextBar({ label = 'NEXT', onClick, disabled, busy, hint }) {
  return (
    <div className="bk-next">
      <div className="bk-next-in">
        {hint && <div className="bk-next-hint">{hint}</div>}
        <button type="button" className="bk-cta" disabled={disabled || busy} onClick={onClick}>{busy ? <span className="bk-spin" /> : label}</button>
      </div>
    </div>
  );
}

export const Radio = ({ on }) => <i className={`bk-radio ${on ? 'on' : ''}`}>{on && <Check size={13} strokeWidth={3} />}</i>;

export function Toggle({ on, onChange, label }) {
  return (
    <label className="bk-toggle-row">
      <span>{label}</span>
      <button type="button" role="switch" aria-checked={on} className={`bk-toggle ${on ? 'on' : ''}`} onClick={() => onChange(!on)}><i /></button>
    </label>
  );
}

export function Field({ label, value, onChange, type = 'text', placeholder, error, autoComplete, inputMode, name, prefix, hint, onBlur }) {
  return (
    <label className={`bk-field ${error ? 'bad' : ''} ${value ? 'has' : ''}`}>
      {prefix && <b className="bk-prefix">{prefix}</b>}
      <input name={name} type={type} value={value} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} placeholder=" " autoComplete={autoComplete} inputMode={inputMode} />
      <span>{label}</span>
      {placeholder && !value && <em className="bk-ph">{placeholder}</em>}
      {(error || hint) && <small className={error ? 'err' : ''}>{error || hint}</small>}
    </label>
  );
}
