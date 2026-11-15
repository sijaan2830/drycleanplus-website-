import React from 'react';
import DCIcon from './DCIcon';

export const DrycleanPlusLogo = ({ size = 'md', isDark = false, className = '', iconOnly = false }) => {
  const iconSize = size === 'lg' ? 44 : size === 'sm' ? 28 : 36;

  if (iconOnly) {
    return (
      <div
        className={className}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          userSelect: 'none',
          textDecoration: 'none',
          flexShrink: 0
        }}
      >
        <DCIcon size={iconSize} isDark={isDark} />
      </div>
    );
  }

  return (
    <div
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '9px',
        userSelect: 'none',
        textDecoration: 'none'
      }}
    >
      {/* Organic Shape Icon */}
      <DCIcon size={iconSize} isDark={isDark} />

      {/* Brand Text */}
      <div style={{ display: 'flex', alignItems: 'center', lineHeight: 1 }}>
        <span
          style={{
            fontFamily: "'Satisfy', cursive, sans-serif",
            fontSize: size === 'lg' ? '28px' : size === 'sm' ? '20px' : '24px',
            fontWeight: 600,
            fontStyle: 'italic',
            color: isDark ? '#4ade80' : '#1B5E20', // Bright emerald green on dark, deep forest green on light
            letterSpacing: '0.01em'
          }}
        >
          Dryclean
        </span>
        <span
          style={{
            fontFamily: "'Satisfy', cursive, sans-serif",
            fontSize: size === 'lg' ? '28px' : size === 'sm' ? '20px' : '24px',
            fontWeight: 600,
            fontStyle: 'italic',
            color: '#EF4444', // Red
            marginLeft: '2px'
          }}
        >
          Plus
        </span>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: size === 'lg' ? '22px' : size === 'sm' ? '16px' : '19px',
            fontWeight: 900,
            color: '#EF4444',
            marginLeft: '2px',
            lineHeight: 1
          }}
        >
          +
        </span>
      </div>

      {/* Sparkle Icon */}
      <svg
        width={size === 'sm' ? '12' : '15'}
        height={size === 'sm' ? '12' : '15'}
        viewBox="0 0 24 24"
        fill="#FDE047"
        style={{ marginLeft: '2px', flexShrink: 0 }}
      >
        <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
      </svg>
    </div>
  );
};

export default DrycleanPlusLogo;
