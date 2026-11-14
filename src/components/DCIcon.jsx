import React from 'react';

export const DCIcon = ({ size = 48, className = '' }) => {
  return (
    <div
      className={`relative flex items-center justify-center select-none ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: '#064e3b', // Rich Forest Emerald Green (same visible color in header & footer)
        borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
        boxShadow: '0 4px 14px rgba(6, 78, 59, 0.4)',
        border: '1.5px solid rgba(74, 222, 128, 0.45)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', lineHeight: 1 }}>
        <span
          style={{
            fontSize: `${size * 0.34}px`,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: '-0.04em',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          DC
        </span>
        <span
          style={{
            fontSize: `${size * 0.28}px`,
            fontWeight: 900,
            color: '#EF4444', // Red +
            marginLeft: '1px',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          +
        </span>
      </div>
    </div>
  );
};

export default DCIcon;
