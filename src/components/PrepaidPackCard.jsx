import React, { useState } from 'react';
import { Star, ArrowRight } from 'lucide-react';

/**
 * Accurately maps the pack category gradient to match Flutter PrepaidPackCard:
 * - Trousers: #3B2DB5 -> #5B3FE0
 * - 2-Piece Suits: #0A5A5E -> #0E7C7B
 * - Duvets / Bedding: #7A1FA2 -> #A62C99
 * - Shirts: #B33A0B -> #D1470D
 * - Wash / Iron: #0A1F52 -> #14409A
 */
export function getPackGradient(name = '') {
  const lower = (name || '').toLowerCase();
  if (lower.includes('trouser')) {
    return 'linear-gradient(135deg, #3B2DB5 0%, #5B3FE0 100%)';
  } else if (lower.includes('suit')) {
    return 'linear-gradient(135deg, #0A5A5E 0%, #0E7C7B 100%)';
  } else if (lower.includes('duvet') || lower.includes('bedding') || lower.includes('bed')) {
    return 'linear-gradient(135deg, #7A1FA2 0%, #A62C99 100%)';
  } else if (lower.includes('shirt')) {
    return 'linear-gradient(135deg, #B33A0B 0%, #D1470D 100%)';
  } else if (lower.includes('wash') || lower.includes('iron')) {
    return 'linear-gradient(135deg, #0A1F52 0%, #14409A 100%)';
  }
  return 'linear-gradient(135deg, #3B2DB5 0%, #5B3FE0 100%)';
}

/**
 * 16-point Starburst Sticker matching Flutter's _Html16PointStarburstPainter:
 * Outer layer: #FFC73A
 * Inner layer: #FFDC7A (inset 3.5px)
 * Rotated ~10 degrees with bold navy discount text + 'OFF'
 */
export function StarburstBadge({ offText }) {
  const cleanOff = (offText || '').replace(/[^0-9%]/g, '');
  const displayText = cleanOff ? (cleanOff.endsWith('%') ? cleanOff : `${cleanOff}%`) : '';

  const cx = 23;
  const cy = 23;
  const outerR = 23;
  const innerR = 23 * 0.82;
  const points = 16;
  const step = Math.PI / points;

  const outerPts = [];
  const innerPts = [];
  const innerOuterR = outerR - 3.5;
  const innerInnerR = innerR - 3.5;

  for (let i = 0; i <= points * 2; i++) {
    const angle = i * step - Math.PI / 2;
    const rOuter = i % 2 === 0 ? outerR : innerR;
    const rInner = i % 2 === 0 ? innerOuterR : innerInnerR;
    outerPts.push(`${(cx + rOuter * Math.cos(angle)).toFixed(1)},${(cy + rOuter * Math.sin(angle)).toFixed(1)}`);
    innerPts.push(`${(cx + rInner * Math.cos(angle)).toFixed(1)},${(cy + rInner * Math.sin(angle)).toFixed(1)}`);
  }

  return (
    <div style={{
      width: '46px',
      height: '46px',
      position: 'relative',
      transform: 'rotate(10deg)',
      flexShrink: 0,
      filter: 'drop-shadow(0 2px 5px rgba(0,0,0,0.22))'
    }}>
      <svg width="46" height="46" viewBox="0 0 46 46" style={{ position: 'absolute', top: 0, left: 0 }}>
        <polygon points={outerPts.join(' ')} fill="#FFC73A" />
        <polygon points={innerPts.join(' ')} fill="#FFDC7A" />
      </svg>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none'
      }}>
        <span style={{
          fontSize: '11px',
          fontWeight: 900,
          color: '#0B1A3D',
          lineHeight: 1,
          fontFamily: "'Outfit', sans-serif"
        }}>
          {displayText}
        </span>
        <span style={{
          fontSize: '7px',
          fontWeight: 900,
          color: '#0B1A3D',
          letterSpacing: '0.5px',
          lineHeight: 1.1,
          marginTop: '1px',
          fontFamily: "'Outfit', sans-serif"
        }}>
          OFF
        </span>
      </div>
    </div>
  );
}

/**
 * Accurate React implementation of the Flutter PrepaidPackCard
 */
export default function PrepaidPackCard({
  packName = '',
  item = {},
  onBuy,
  isBestValue = false,
  width
}) {
  const [isHovered, setIsHovered] = useState(false);

  const oldPrice = parseFloat(item.old ?? item.oldPrice) || 0;
  const newPrice = parseFloat(item.new ?? item.newPrice) || 0;
  const savings = oldPrice > newPrice ? oldPrice - newPrice : 0;

  const countStr = (item.count ?? '').toString();
  const labelStr = (item.label ?? '').toString();
  const offStr = (item.off ?? '').toString();

  const numericCount = parseInt(countStr.replace(/[^0-9]/g, '')) || 1;
  const pricePerItem = numericCount > 0 ? newPrice / numericCount : newPrice;

  const gradient = getPackGradient(packName);

  return (
    <div style={{
      position: 'relative',
      paddingTop: isBestValue ? '8px' : '0',
      width: width || '100%',
      minWidth: '180px'
    }}>
      {/* ── Best Value Badge (.bv) ── */}
      {isBestValue && (
        <div style={{
          position: 'absolute',
          top: '-3px',
          left: '12px',
          background: 'linear-gradient(135deg, #FFDF00 0%, #FFB800 100%)',
          borderRadius: '9999px',
          border: '1.2px solid #ffffff',
          padding: '3px 9px',
          display: 'flex',
          alignItems: 'center',
          gap: '3.5px',
          boxShadow: '0 2px 5px rgba(0,0,0,0.3), 0 0 8px rgba(255, 184, 0, 0.35)',
          zIndex: 10,
          pointerEvents: 'none'
        }}>
          <Star size={11} color="#071739" fill="#071739" />
          <span style={{
            fontSize: '9.5px',
            fontWeight: 900,
            color: '#071739',
            letterSpacing: '0.8px',
            lineHeight: 1,
            fontFamily: "'Outfit', sans-serif"
          }}>
            BEST VALUE
          </span>
        </div>
      )}

      {/* ── Main Card (Article.cd) ── */}
      <div
        onClick={onBuy}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          borderRadius: '22px',
          background: gradient,
          border: isBestValue ? '2px solid #FFC73A' : '1px solid rgba(255, 255, 255, 0.24)',
          boxShadow: isBestValue
            ? isHovered
              ? '0 18px 34px rgba(5, 15, 50, 0.45), 0 0 14px rgba(255, 199, 58, 0.35)'
              : '0 10px 22px rgba(5, 15, 50, 0.35), 0 0 10px rgba(255, 199, 58, 0.25)'
            : isHovered
              ? '0 16px 30px rgba(5, 15, 50, 0.42)'
              : '0 10px 22px rgba(5, 15, 50, 0.35)',
          overflow: 'hidden',
          position: 'relative',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minHeight: '210px',
          transform: isHovered ? 'translateY(-3px)' : 'none',
          transition: 'all 0.18s cubic-bezier(0.16, 1, 0.3, 1)',
          userSelect: 'none'
        }}
      >
        {/* ── Decorative Circles (.dc) ── */}
        <div style={{
          position: 'absolute',
          top: '-30px',
          right: '-30px',
          width: '112px',
          height: '112px',
          borderRadius: '50%',
          backgroundColor: 'rgba(255, 255, 255, 0.10)',
          pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '34px',
          left: '-22px',
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          backgroundColor: 'rgba(255, 255, 255, 0.06)',
          pointerEvents: 'none'
        }} />

        {/* ── Top Row Content ── */}
        <div style={{ padding: '14px 12px 0 12px', position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '8px'
          }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontSize: '34px',
                fontWeight: 800,
                color: '#ffffff',
                lineHeight: 1.0,
                letterSpacing: '-0.8px',
                fontFamily: "'Outfit', sans-serif"
              }}>
                {countStr}
              </div>
              <div style={{
                fontSize: '12.5px',
                fontWeight: 600,
                color: '#ffffff',
                marginTop: '3px',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}>
                {labelStr}
              </div>
            </div>

            {/* Starburst Sticker */}
            {offStr && <StarburstBadge offText={offStr} />}
          </div>

          {/* Price per item (.pi) */}
          <div style={{
            padding: '8px 0 12px 0',
            color: '#ffffff',
            fontSize: '12px'
          }}>
            <strong style={{ fontSize: '13.5px', fontWeight: 800 }}>
              £{pricePerItem.toFixed(2)}
            </strong>{' '}
            / item
          </div>
        </div>

        {/* ── Bottom Action Footer (.ft) ── */}
        <div style={{
          backgroundColor: 'rgba(5, 15, 60, 0.35)',
          borderTop: '1px solid rgba(255, 255, 255, 0.18)',
          padding: '8px 10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'relative',
          zIndex: 1
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '5px' }}>
              <span style={{
                fontSize: '16.5px',
                fontWeight: 800,
                color: '#ffffff',
                fontFamily: "'Outfit', sans-serif"
              }}>
                £{newPrice.toFixed(2)}
              </span>
              {oldPrice > newPrice && (
                <span style={{
                  fontSize: '11px',
                  color: 'rgba(255, 255, 255, 0.78)',
                  textDecoration: 'line-through'
                }}>
                  £{oldPrice.toFixed(2)}
                </span>
              )}
            </div>
            {savings > 0 && (
              <div style={{
                fontSize: '10.5px',
                fontWeight: 800,
                color: '#8CF0BC',
                fontFamily: "'Outfit', sans-serif"
              }}>
                Save £{savings.toFixed(2)}
              </div>
            )}
          </div>

          {/* Circular Yellow Arrow Button (.go) */}
          <div style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            backgroundColor: '#FFC73A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
            transform: isHovered ? 'scale(1.1) translateX(1px)' : 'none',
            transition: 'transform 0.15s ease'
          }}>
            <ArrowRight size={15} color="#0B1A3D" strokeWidth={2.6} />
          </div>
        </div>
      </div>
    </div>
  );
}
