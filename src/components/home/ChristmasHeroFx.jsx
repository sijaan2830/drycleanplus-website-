import React, { useEffect, useRef } from 'react';

const LIGHT_BULBS = [
  { left: '3.0%', top: '19px', tone: 'christmas-bulb-gold', twinkle: '', delay: '' },
  { left: '12.5%', top: '31px', tone: 'christmas-bulb-ruby', twinkle: 'christmas-bulb-twinkle', delay: 'christmas-bulb-delay-1' },
  { left: '21.0%', top: '21px', tone: 'christmas-bulb-warm', twinkle: '', delay: 'christmas-bulb-delay-2' },
  { left: '28.0%', top: '19px', tone: 'christmas-bulb-gold', twinkle: 'christmas-bulb-twinkle', delay: 'christmas-bulb-delay-3' },
  { left: '37.5%', top: '31px', tone: 'christmas-bulb-ruby', twinkle: '', delay: '' },
  { left: '46.0%', top: '21px', tone: 'christmas-bulb-warm', twinkle: 'christmas-bulb-twinkle', delay: 'christmas-bulb-delay-1' },
  { left: '53.0%', top: '19px', tone: 'christmas-bulb-gold', twinkle: '', delay: 'christmas-bulb-delay-2' },
  { left: '62.5%', top: '31px', tone: 'christmas-bulb-ruby', twinkle: 'christmas-bulb-twinkle', delay: 'christmas-bulb-delay-3' },
  { left: '71.0%', top: '21px', tone: 'christmas-bulb-warm', twinkle: '', delay: '' },
  { left: '78.0%', top: '19px', tone: 'christmas-bulb-gold', twinkle: 'christmas-bulb-twinkle', delay: 'christmas-bulb-delay-1' },
  { left: '87.5%', top: '31px', tone: 'christmas-bulb-ruby', twinkle: '', delay: 'christmas-bulb-delay-2' },
  { left: '96.0%', top: '21px', tone: 'christmas-bulb-warm', twinkle: 'christmas-bulb-twinkle', delay: 'christmas-bulb-delay-3' },
];

function HollyCorner({ className }) {
  return (
    <svg className={className} viewBox="0 0 120 96" fill="none" aria-hidden="true">
      <path d="M18 76 C6 58, 12 36, 30 28 C28 42, 42 48, 54 44 C46 60, 48 74, 34 82 Z" fill="#146B3A" />
      <path d="M40 82 C44 62, 64 50, 88 52 C76 62, 78 76, 86 84 C68 88, 52 90, 40 82 Z" fill="#0F542D" />
      <path d="M26 70 L32 38 M44 78 L78 58" stroke="#53B877" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      <circle cx="34" cy="74" r="8" fill="#D61F26" />
      <circle cx="48" cy="78" r="7.5" fill="#B9151C" />
      <circle cx="42" cy="65" r="7" fill="#E62B33" />
      <circle cx="32" cy="71" r="2.2" fill="#FF9E9E" />
      <circle cx="40" cy="62" r="2" fill="#FF9E9E" />
    </svg>
  );
}

/**
 * Headline helper that places the Santa hat over a leading 'C' in heroTitle
 * while keeping line 1 white and line 2 warm gold.
 */
export function ChristmasTitle({ title, highlight }) {
  const safeTitle = title || 'Clean clothes,';
  const safeHighlight = highlight || 'without the chores.';
  const hasLeadingC = /^[cC]/.test(safeTitle);

  return (
    <h1>
      <span className="christmas-line1">
        {hasLeadingC ? (
          <>
            <span className="christmas-letter-c">
              {safeTitle[0]}
              <img
                className="christmas-santa-hat-c"
                src="/images/christmas/santa-hat-c.webp"
                alt=""
                aria-hidden="true"
              />
            </span>
            {safeTitle.slice(1)}
          </>
        ) : (
          safeTitle
        )}
      </span>
      <span className="christmas-line2">{safeHighlight}</span>
    </h1>
  );
}

/**
 * Clipped upper hero ornaments: pine garlands, warm glowing string lights,
 * and twinkling stars/snowflakes.
 */
export function ChristmasHeroBackdrop() {
  return (
    <div className="christmas-hero-clip-bg" aria-hidden="true">
      <img src="/images/christmas/garland-corner.webp" alt="" className="christmas-garland-left" />
      <img src="/images/christmas/garland-corner.webp" alt="" className="christmas-garland-right" />
      <div className="christmas-garland-mid" />

      <div className="christmas-lights-bar">
        <svg className="christmas-lights-wire" viewBox="0 0 1200 64" preserveAspectRatio="none" fill="none">
          <path
            d="M0,6 Q150,48 300,6 Q450,48 600,6 Q750,48 900,6 Q1050,48 1200,6"
            stroke="rgba(22,46,32,0.85)"
            strokeWidth="2"
          />
        </svg>
        {LIGHT_BULBS.map((bulb, i) => (
          <span
            key={i}
            className={['christmas-light-bulb', bulb.tone, bulb.twinkle, bulb.delay].filter(Boolean).join(' ')}
            style={{ left: bulb.left, top: bulb.top }}
          />
        ))}
      </div>

      <svg
        className="christmas-star christmas-star-snowflake"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
        <path d="M10 4l2 2 2-2M10 20l2-2 2 2M4 10l2 2-2 2M20 10l-2 2 2 2" />
      </svg>

      <svg className="christmas-star christmas-star-sparkle" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 1l2.8 8.2L23 12l-8.2 2.8L12 23l-2.8-8.2L1 12l8.2-2.8L12 1z" />
      </svg>

      <svg
        className="christmas-star christmas-star-mid"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
      </svg>
    </div>
  );
}

/**
 * Animated falling snow canvas plus real-time accumulating snow drift
 * drawn underneath the floating hero postcode booking card.
 */
export function ChristmasSnowEffects({ snowZoneRef, pileCanvasRef, cardRef }) {
  const snowCanvasRef = useRef(null);

  useEffect(() => {
    const canvas = snowCanvasRef.current;
    const pileCanvas = pileCanvasRef.current;
    const heroSnowZone = snowZoneRef.current;
    if (!canvas || !pileCanvas || !heroSnowZone) return undefined;

    const ctx = canvas.getContext('2d');
    const pileCtx = pileCanvas.getContext('2d');
    if (!ctx || !pileCtx) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const PILE_STEP = 6;

    let width = 0;
    let height = 0;
    let zoneW = 0;
    let zoneH = 0;
    let flakes = [];
    let pileHeights = [];
    let pileDirty = true;
    let rafId = null;

    function initPile() {
      const cols = Math.max(20, Math.ceil(zoneW / PILE_STEP) + 2);
      pileHeights = new Array(cols).fill(0).map((_, idx) => {
        const t = idx / cols;
        return 5 + Math.sin(t * Math.PI * 3.5) * 2.5 + Math.cos(t * Math.PI * 7) * 1.2;
      });
      pileDirty = true;
    }

    function createFlakes() {
      const count = width < 640 ? 48 : 88;
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.3 + Math.random() * 2.8,
        vy: 0.55 + Math.random() * 1.05,
        vx: (Math.random() - 0.5) * 0.48,
        drift: Math.random() * Math.PI * 2,
        alpha: 0.42 + Math.random() * 0.55,
      }));
    }

    function renderSnowPile() {
      if (!pileDirty || zoneW <= 0 || zoneH <= 0) return;
      pileDirty = false;
      pileCtx.clearRect(0, 0, zoneW, zoneH);
      if (!pileHeights.length) return;

      const grad = pileCtx.createLinearGradient(0, zoneH - 36, 0, zoneH);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
      grad.addColorStop(0.55, 'rgba(241, 248, 255, 0.98)');
      grad.addColorStop(1, 'rgba(222, 237, 252, 0.95)');

      pileCtx.beginPath();
      pileCtx.moveTo(0, zoneH);
      for (let i = 0; i < pileHeights.length; i++) {
        const x = i * PILE_STEP;
        const y = zoneH - pileHeights[i];
        if (i === 0) {
          pileCtx.lineTo(x, y);
        } else {
          const prevX = (i - 1) * PILE_STEP;
          const prevY = zoneH - pileHeights[i - 1];
          pileCtx.quadraticCurveTo(prevX, prevY, (prevX + x) * 0.5, (prevY + y) * 0.5);
        }
      }
      pileCtx.lineTo(zoneW, zoneH);
      pileCtx.closePath();
      pileCtx.fillStyle = grad;
      pileCtx.fill();

      pileCtx.beginPath();
      for (let i = 0; i < pileHeights.length; i++) {
        const x = i * PILE_STEP;
        const y = zoneH - pileHeights[i];
        if (i === 0) pileCtx.moveTo(x, y);
        else pileCtx.lineTo(x, y);
      }
      pileCtx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
      pileCtx.lineWidth = 1.6;
      pileCtx.stroke();

      const heroCard = cardRef.current;
      if (heroCard) {
        const zoneRect = heroSnowZone.getBoundingClientRect();
        const cardRect = heroCard.getBoundingClientRect();
        const left = cardRect.left - zoneRect.left + 18;
        const cardW = cardRect.width - 36;
        const baseY = cardRect.bottom - zoneRect.top + 1;
        if (cardW > 40 && baseY > 0 && baseY < zoneH + 10) {
          const avgPile = pileHeights.reduce((a, b) => a + b, 0) / pileHeights.length;
          const cushionH = Math.min(13, 4 + avgPile * 0.34);

          const underGrad = pileCtx.createLinearGradient(0, baseY - 2, 0, baseY + cushionH);
          underGrad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
          underGrad.addColorStop(1, 'rgba(224, 240, 255, 0)');

          pileCtx.beginPath();
          pileCtx.moveTo(left, baseY + 2);
          pileCtx.bezierCurveTo(
            left + cardW * 0.25,
            baseY - cushionH * 0.45,
            left + cardW * 0.72,
            baseY - cushionH * 0.5,
            left + cardW,
            baseY + 2
          );
          pileCtx.bezierCurveTo(
            left + cardW * 0.75,
            baseY + cushionH,
            left + cardW * 0.28,
            baseY + cushionH * 0.95,
            left,
            baseY + 2
          );
          pileCtx.closePath();
          pileCtx.fillStyle = underGrad;
          pileCtx.fill();
        }
      }
    }

    function depositSnowAt(xPos, radius) {
      if (!pileHeights.length || zoneW <= 0) return;
      const idx = Math.floor(xPos / PILE_STEP);
      if (idx < 0 || idx >= pileHeights.length) return;

      const maxPile = zoneW < 640 ? 22 : 28;
      const gain = 0.28 + radius * 0.14;
      for (let offset = -2; offset <= 2; offset++) {
        const k = idx + offset;
        if (k >= 0 && k < pileHeights.length) {
          const weight = offset === 0 ? 1 : Math.abs(offset) === 1 ? 0.65 : 0.3;
          pileHeights[k] = Math.min(maxPile, pileHeights[k] + gain * weight);
        }
      }
      for (let k = Math.max(1, idx - 3); k < Math.min(pileHeights.length - 1, idx + 4); k++) {
        pileHeights[k] = pileHeights[k - 1] * 0.25 + pileHeights[k] * 0.5 + pileHeights[k + 1] * 0.25;
      }
      pileDirty = true;
    }

    function resizeCanvas() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      zoneW = heroSnowZone.clientWidth;
      zoneH = heroSnowZone.clientHeight;
      pileCanvas.width = Math.floor(zoneW * dpr);
      pileCanvas.height = Math.floor(zoneH * dpr);
      pileCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      createFlakes();
      initPile();
      renderSnowPile();
    }

    function drawStaticSnow() {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
        ctx.fill();
      }
      pileDirty = true;
      renderSnowPile();
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.drift += 0.015;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.drift) * 0.38;

        if (f.y > height - 8) {
          depositSnowAt(f.x, f.r);
          f.y = -6;
          f.x = Math.random() * width;
        }
        if (f.x > width + 6) f.x = -6;
        if (f.x < -6) f.x = width + 6;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
        ctx.fill();
      }

      if (pileDirty) renderSnowPile();
      rafId = requestAnimationFrame(tick);
    }

    function startSnow() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (prefersReducedMotion.matches) {
        drawStaticSnow();
      } else {
        pileDirty = true;
        renderSnowPile();
        rafId = requestAnimationFrame(tick);
      }
    }

    const handleResize = () => {
      resizeCanvas();
      if (prefersReducedMotion.matches) drawStaticSnow();
    };

    window.addEventListener('resize', handleResize);
    if (prefersReducedMotion.addEventListener) {
      prefersReducedMotion.addEventListener('change', startSnow);
    }

    let observer = null;
    if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
      observer = new ResizeObserver(handleResize);
      observer.observe(canvas.parentElement);
      observer.observe(heroSnowZone);
    }

    resizeCanvas();
    startSnow();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      if (prefersReducedMotion.removeEventListener) {
        prefersReducedMotion.removeEventListener('change', startSnow);
      }
      if (observer) observer.disconnect();
    };
  }, [snowZoneRef, pileCanvasRef, cardRef]);

  return (
    <div className="christmas-hero-clip-snow" aria-hidden="true">
      <canvas ref={snowCanvasRef} id="christmasSnowCanvas" className="christmas-snow-canvas" />
    </div>
  );
}

/**
 * Rolling snow-covered ground SVG + drifting snow pile canvas + corner holly.
 */
export function ChristmasSnowGround({ snowZoneRef, pileCanvasRef, children }) {
  return (
    <div id="heroSnowZone" ref={snowZoneRef} className="christmas-snow-zone">
      <div className="christmas-snow-ground" aria-hidden="true">
        <svg viewBox="0 0 1440 250" preserveAspectRatio="none" fill="none">
          <defs>
            <linearGradient id="snowBackGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D7E9FC" />
              <stop offset="100%" stopColor="#EDF5FF" />
            </linearGradient>
            <linearGradient id="snowFrontGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F7FBFF" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
          </defs>
          <path
            d="M0,72 C240,12 460,114 740,62 C1020,12 1220,94 1440,42 L1440,250 L0,250 Z"
            fill="url(#snowBackGrad)"
            opacity="0.95"
          />
          <path
            d="M0,106 C310,44 590,142 910,84 C1150,42 1310,98 1440,76 L1440,250 L0,250 Z"
            fill="url(#snowFrontGrad)"
          />
          <path
            d="M0,152 C360,114 720,178 1080,132 C1260,108 1370,130 1440,124 L1440,250 L0,250 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      <canvas
        ref={pileCanvasRef}
        id="christmasSnowPileCanvas"
        className="christmas-snow-pile-canvas"
        aria-hidden="true"
      />

      <HollyCorner className="christmas-holly-left" />
      <HollyCorner className="christmas-holly-right" />

      <div className="christmas-booking-wrap">{children}</div>
    </div>
  );
}

/**
 * Festive snow caps and corner holly sprig resting along the top rim
 * of the white hero booking card.
 */
export function ChristmasCardTrim() {
  return (
    <div className="christmas-card-trim" aria-hidden="true">
      <svg className="christmas-card-snow-left" viewBox="0 0 180 28" fill="none">
        <defs>
          <linearGradient id="cardSnowLeftGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="62%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#DFEEFE" />
          </linearGradient>
        </defs>
        <path
          d="M2,11 C18,5 44,1 74,4 C98,6 116,1 142,4 C160,6 172,9 178,12 C168,17 154,23 136,16 C122,11 106,24 88,22 C72,20 58,12 42,19 C28,25 14,17 2,11 Z"
          fill="url(#cardSnowLeftGrad)"
        />
      </svg>

      <svg className="christmas-card-snow-right" viewBox="0 0 210 42" fill="none">
        <defs>
          <linearGradient id="cardSnowRightGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="62%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#DFEEFE" />
          </linearGradient>
        </defs>
        <path
          d="M12,17 C26,12 46,7 72,9 C98,11 122,6 148,10 C168,12 184,14 194,18 C184,24 170,29 152,22 C136,16 116,28 96,26 C78,24 62,17 44,23 C30,27 18,22 12,17 Z"
          fill="url(#cardSnowRightGrad)"
        />
        <g transform="translate(136, 1) rotate(8 32 18)">
          <path d="M28,16 C18,6 8,8 2,15 C10,18 14,24 12,30 C20,27 25,22 28,16 Z" fill="#146B3A" />
          <path d="M32,16 C42,6 54,8 60,15 C52,18 48,25 50,31 C41,28 36,22 32,16 Z" fill="#0F542D" />
          <path d="M29,18 C25,27 28,36 35,40 C36,33 41,28 45,25 C39,21 34,19 29,18 Z" fill="#177A43" />
          <path d="M26,16 L8,14 M34,16 L54,15 M31,19 L34,35" stroke="#53B877" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
          <circle cx="29" cy="17" r="4.6" fill="#D61F26" />
          <circle cx="35.5" cy="20.5" r="4.2" fill="#B9151C" />
          <circle cx="26" cy="22" r="4" fill="#E62B33" />
          <circle cx="27.6" cy="15.4" r="1.3" fill="#FF9E9E" />
          <circle cx="34.2" cy="19" r="1.2" fill="#FF9E9E" />
          <circle cx="24.8" cy="20.5" r="1.1" fill="#FF9E9E" />
        </g>
      </svg>
    </div>
  );
}
