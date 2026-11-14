import React from 'react';

/**
 * Unified, Bold, High-Precision Duotone Laundry & Garment Icons
 * Uses a single cohesive luxury brand color scheme:
 * - Stroke: Deep Forest Emerald (#073B1B)
 * - Duotone Fill: Soft Fresh Mint (#ecfdf5 / #d1fae5)
 */

export function WashFoldIcon({ size = 34, color = "#073B1B", bgColor = "#ecfdf5" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
      {/* Handle */}
      <path d="M10 9C10 5.5 12.5 3.5 16 3.5C19.5 3.5 22 5.5 22 9" stroke={color} strokeWidth="2.2" strokeLinecap="round"/>
      {/* Bag Body with Duotone Fill */}
      <path d="M6.5 10H25.5L23.8 26.5C23.6 27.6 22.6 28.5 21.5 28.5H10.5C9.4 28.5 8.4 27.6 8.2 26.5L6.5 10Z" fill={bgColor} stroke={color} strokeWidth="2.2" strokeLinejoin="round"/>
      {/* Water Ripple Waves */}
      <path d="M10.5 17C12 15.5 14.5 15.5 16 17C17.5 18.5 20 18.5 21.5 17" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <path d="M10.5 21.5C12 20 14.5 20 16 21.5C17.5 23 20 23 21.5 21.5" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

export function WashIronIcon({ size = 34, color = "#073B1B", bgColor = "#ecfdf5" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
      {/* Shirt Body with Duotone Fill */}
      <path d="M9 7L13 10L16 6L19 10L23 7L27 11L24 14L22 13V26.5C22 27.6 21.1 28.5 20 28.5H12C10.9 28.5 10 27.6 10 26.5V13L8 14L5 11L9 7Z" fill={bgColor} stroke={color} strokeWidth="2.2" strokeLinejoin="round"/>
      {/* Center Placket Line */}
      <path d="M16 6V28.5" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      {/* Ironing Steam Badge */}
      <rect x="17" y="17.5" width="11" height="8.5" rx="2" fill="#ffffff" stroke={color} strokeWidth="1.8" />
      <path d="M19 19.5H26" stroke={color} strokeWidth="1.6" strokeLinecap="round"/>
      <circle cx="20.5" cy="22.5" r="0.9" fill={color}/>
      <circle cx="24.5" cy="22.5" r="0.9" fill={color}/>
    </svg>
  );
}

export function DryCleanIcon({ size = 34, color = "#073B1B", bgColor = "#ecfdf5" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
      {/* Formal Buttoned Collared Shirt */}
      <path d="M9 7L13 10L16 6L19 10L23 7L27 11L24 14L22 13V26.5C22 27.6 21.1 28.5 20 28.5H12C10.9 28.5 10 27.6 10 26.5V13L8 14L5 11L9 7Z" fill={bgColor} stroke={color} strokeWidth="2.2" strokeLinejoin="round"/>
      <path d="M16 6V28.5" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      {/* Buttons */}
      <circle cx="16" cy="13.5" r="1.2" fill={color}/>
      <circle cx="16" cy="18.5" r="1.2" fill={color}/>
      <circle cx="16" cy="23.5" r="1.2" fill={color}/>
      {/* Organic Clean Sparkle */}
      <path d="M25 3.5L26 6.5L29 7.5L26 8.5L25 11.5L24 8.5L21 7.5L24 6.5L25 3.5Z" fill={color}/>
    </svg>
  );
}

export function IronOnlyIcon({ size = 34, color = "#073B1B", bgColor = "#ecfdf5" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
      {/* Iron Soleplate & Body */}
      <path d="M5.5 22.5H26.5C27.6 22.5 28.5 21.6 28.5 20.5C28.5 15 24 11 18.5 11H8C6.9 11 6 11.9 6 13V22.5" fill={bgColor} stroke={color} strokeWidth="2.2"/>
      {/* Iron Handle */}
      <path d="M10 11V6.5C10 5.4 10.9 4.5 12 4.5H22" stroke={color} strokeWidth="2.2" strokeLinecap="round"/>
      {/* Steam Vent Dots */}
      <circle cx="11" cy="18" r="1.1" fill={color}/>
      <circle cx="16" cy="18" r="1.1" fill={color}/>
      <circle cx="21" cy="18" r="1.1" fill={color}/>
      {/* Steam Curves Below */}
      <path d="M7 26.5C9 25.5 11 25.5 13 26.5" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <path d="M15 26.5C17 25.5 19 25.5 21 26.5" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

export function DuvetsBulkyIcon({ size = 34, color = "#073B1B", bgColor = "#ecfdf5" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
      {/* Quilted Mattress & Bed Base */}
      <rect x="4" y="11" width="24" height="15.5" rx="4" fill={bgColor} stroke={color} strokeWidth="2.2"/>
      <path d="M4 17H28" stroke={color} strokeWidth="2"/>
      {/* Two Fluffy Pillows */}
      <path d="M8.5 11V7C8.5 5.9 9.4 5 10.5 5H13.5C14.6 5 15.5 5.9 15.5 7V11" fill="#ffffff" stroke={color} strokeWidth="2"/>
      <path d="M16.5 11V7C16.5 5.9 17.4 5 18.5 5H21.5C22.6 5 23.5 5.9 23.5 7V11" fill="#ffffff" stroke={color} strokeWidth="2"/>
      {/* Quilt stitching curves */}
      <path d="M9.5 21.5C11.5 20 13.5 20 15.5 21.5" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M16.5 21.5C18.5 20 20.5 20 22.5 21.5" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}

export function TailoringIcon({ size = 34, color = "#073B1B", bgColor = "#ecfdf5" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
      {/* Background Circular Accent */}
      <circle cx="16" cy="16" r="12" fill={bgColor} />
      {/* Shears Loops */}
      <circle cx="9.5" cy="22" r="3.5" stroke={color} strokeWidth="2.2"/>
      <circle cx="22.5" cy="22" r="3.5" stroke={color} strokeWidth="2.2"/>
      {/* Cutting Blades */}
      <path d="M12 19.5L23.5 5.5" stroke={color} strokeWidth="2.2" strokeLinecap="round"/>
      <path d="M20 19.5L8.5 5.5" stroke={color} strokeWidth="2.2" strokeLinecap="round"/>
      {/* Center Pivot Screw */}
      <circle cx="16" cy="13.5" r="1.5" fill={color}/>
    </svg>
  );
}

export function ShoesSpaIcon({ size = 34, color = "#073B1B", bgColor = "#ecfdf5" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
      {/* Sneaker Outline */}
      <path d="M5 20.5C5 17.5 7 16.5 11 16.5L17 13.5L22 16.5L27 17.5C28.1 17.5 29 18.4 29 19.5V24.5C29 25.6 28.1 26.5 27 26.5H7C5.9 26.5 5 25.6 5 24.5V20.5Z" fill={bgColor} stroke={color} strokeWidth="2.2" strokeLinejoin="round"/>
      <path d="M5 21.5H29" stroke={color} strokeWidth="2"/>
      {/* Laces */}
      <path d="M15 14.5L13 17.5" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <path d="M18 15.5L16 18.5" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      {/* Sparkle */}
      <path d="M23 6.5L24 8.5L26 9.5L24 10.5L23 12.5L22 10.5L20 9.5L22 8.5L23 6.5Z" fill={color}/>
    </svg>
  );
}
