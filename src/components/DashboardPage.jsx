import React, { useState } from 'react';
import { 
  Tag, 
  Menu as MenuIcon, 
  X, 
  ShieldCheck, 
  RotateCcw, 
  Heart, 
  Star, 
  Package, 
  Percent, 
  ChevronRight, 
  ChevronDown, 
  Smartphone, 
  Plus, 
  LogOut, 
  Share2, 
  Sparkles, 
  Check, 
  Clock, 
  ArrowRight,
  Truck,
  Shirt,
  Crown,
  Zap,
  Gift,
  Layers,
  CheckCircle2,
  Briefcase,
  Copy,
  HelpCircle,
  Phone
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import DrycleanPlusLogo from './DrycleanPlusLogo';
import PrepaidPackCard from './PrepaidPackCard';

/**
 * Realistic 3D Glossy Gift Box
 * Engineered with multi-layer specular highlights, realistic rounded bevels,
 * volumetric satin ribbons, deep-loop puffy bow with cloth creases,
 * ambient occlusion contact shadows, and floating reward coins.
 */
function RealisticGiftBox3D({ size = 125 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 150 150" fill="none" style={{ overflow: 'visible' }}>
      <defs>
        {/* Contact Floor Shadow */}
        <filter id="realFloorShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
        </filter>
        <filter id="realContactShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" />
        </filter>
        <filter id="bowShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#020C28" floodOpacity="0.25" />
        </filter>

        {/* Box Lid Face Gradients (Realistic Radial Highlight on top-left) */}
        <radialGradient id="boxLidTopReal" cx="42%" cy="45%" r="65%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="35%" stopColor="#0284C7" />
          <stop offset="75%" stopColor="#0369A1" />
          <stop offset="100%" stopColor="#075985" />
        </radialGradient>

        <linearGradient id="boxLidRimLeftReal" x1="24" y1="62" x2="75" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="60%" stopColor="#0369A1" />
          <stop offset="100%" stopColor="#075985" />
        </linearGradient>

        <linearGradient id="boxLidRimRightReal" x1="75" y1="96" x2="126" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0369A1" />
          <stop offset="60%" stopColor="#075985" />
          <stop offset="100%" stopColor="#0C4A6E" />
        </linearGradient>

        {/* Box Body Wall Gradients */}
        <linearGradient id="boxBodyLeftReal" x1="28" y1="72" x2="75" y2="132" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0369A1" />
          <stop offset="45%" stopColor="#075985" />
          <stop offset="100%" stopColor="#082F49" />
        </linearGradient>

        <linearGradient id="boxBodyRightReal" x1="75" y1="96" x2="122" y2="132" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#075985" />
          <stop offset="60%" stopColor="#0C4A6E" />
          <stop offset="100%" stopColor="#041F36" />
        </linearGradient>

        {/* Satin Gold Ribbon Gradients (Multi-Stop Specular Sheen) */}
        <linearGradient id="ribbonGoldTop1" x1="48" y1="44" x2="102" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="25%" stopColor="#FDE047" />
          <stop offset="50%" stopColor="#FFFBEB" />
          <stop offset="75%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#CA8A04" />
        </linearGradient>

        <linearGradient id="ribbonGoldTop2" x1="102" y1="44" x2="48" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="25%" stopColor="#FDE047" />
          <stop offset="50%" stopColor="#FFFBEB" />
          <stop offset="75%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#CA8A04" />
        </linearGradient>

        <linearGradient id="ribbonBodyLeftReal" x1="48" y1="82" x2="57" y2="124" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="40%" stopColor="#FFFBEB" />
          <stop offset="70%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#A16207" />
        </linearGradient>

        <linearGradient id="ribbonBodyRightReal" x1="93" y1="82" x2="102" y2="124" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EAB308" />
          <stop offset="50%" stopColor="#CA8A04" />
          <stop offset="100%" stopColor="#854D0E" />
        </linearGradient>

        {/* Volumetric Bow Gradients */}
        <linearGradient id="bowLoopLeftReal" x1="36" y1="18" x2="75" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="30%" stopColor="#FDE047" />
          <stop offset="70%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#A16207" />
        </linearGradient>

        <linearGradient id="bowLoopRightReal" x1="114" y1="18" x2="75" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="30%" stopColor="#FDE047" />
          <stop offset="70%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#854D0E" />
        </linearGradient>

        <radialGradient id="knotGoldReal" cx="42%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#FFFDF0" />
          <stop offset="40%" stopColor="#FDE047" />
          <stop offset="80%" stopColor="#CA8A04" />
          <stop offset="100%" stopColor="#854D0E" />
        </radialGradient>

        <linearGradient id="coinGoldReal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FEF9C3" />
          <stop offset="35%" stopColor="#FDE047" />
          <stop offset="80%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#CA8A04" />
        </linearGradient>
      </defs>

      {/* 1. REALISTIC CONTACT & AMBIENT FLOOR SHADOWS */}
      <ellipse cx="75" cy="138" rx="48" ry="10" fill="#E11D48" opacity="0.14" filter="url(#realFloorShadow)" />
      <ellipse cx="75" cy="136" rx="36" ry="6" fill="#020817" opacity="0.32" filter="url(#realContactShadow)" />

      {/* 2. BOX BODY (Underneath Overhanging Lid) */}
      {/* Left Wall */}
      <path d="M 28 72 L 75 96 L 75 130 C 75 131.5, 74 132, 73 131.5 L 30 110 C 28.5 109, 28 108, 28 106 Z" fill="url(#boxBodyLeftReal)" />
      {/* Right Wall */}
      <path d="M 75 96 L 122 72 C 122 72, 122 106, 122 106 C 122 108, 121.5 109, 120 110 L 77 131.5 C 76 132, 75 131.5, 75 130 Z" fill="url(#boxBodyRightReal)" />

      {/* Vertical Body Ribbons */}
      <polygon points="48,82 56,86 56,122 48,118" fill="url(#ribbonBodyLeftReal)" />
      <polygon points="94,86 102,82 102,118 94,122" fill="url(#ribbonBodyRightReal)" />

      {/* Contact shadow cast by lid onto body */}
      <polygon points="28,72 75,96 122,72 122,76 75,100 28,76" fill="#020617" opacity="0.35" />

      {/* 3. 3D OVERHANGING LID WITH ROUNDED BEVEL EDGES */}
      {/* Left Lid Rim */}
      <path d="M 24 62 L 75 88 L 75 97 L 24 71 Z" fill="url(#boxLidRimLeftReal)" />
      {/* Right Lid Rim */}
      <path d="M 75 88 L 126 62 L 126 71 L 75 97 Z" fill="url(#boxLidRimRightReal)" />

      {/* Lid Rim Ribbons */}
      <polygon points="46,73 54,77 54,87 46,83" fill="url(#ribbonBodyLeftReal)" />
      <polygon points="96,77 104,73 104,83 96,87" fill="url(#ribbonBodyRightReal)" />

      {/* Top Lid Face with Curved Smooth Corners */}
      <path d="M 73 34 C 74.2 33.3, 75.8 33.3, 77 34 L 124 59.5 C 125.5 60.3, 125.5 62.2, 124 63 L 77 88.5 C 75.8 89.2, 74.2 89.2, 73 88.5 L 26 63 C 24.5 62.2, 24.5 60.3, 26 59.5 Z" fill="url(#boxLidTopReal)" />

      {/* Specular Highlight along Lid Edge */}
      <path d="M 26 59.5 L 75 85 L 124 59.5" stroke="#BAE6FD" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />

      {/* Diagonal Ribbons on Top Lid */}
      <polygon points="46,47 54,43 104,74 96,78" fill="url(#ribbonGoldTop1)" />
      <polygon points="104,47 96,43 46,74 54,78" fill="url(#ribbonGoldTop2)" />

      {/* Ribbon Crossing Drop Shadow on Lid */}
      <polygon points="68,58 75,54 82,58 75,62" fill="#854D0E" opacity="0.3" />

      {/* 4. REALISTIC VOLUMETRIC FABRIC BOW */}
      {/* Left Bow Loop */}
      <g filter="url(#bowShadow)">
        <path d="M 75 46 C 46 16, 28 28, 54 52 C 65 58, 73 50, 75 46 Z" fill="url(#bowLoopLeftReal)" />
        {/* Inner loop deep shadow cavity */}
        <path d="M 64 44 C 50 32, 42 36, 52 46 C 58 50, 64 46, 64 44 Z" fill="#78350F" opacity="0.75" />
      </g>

      {/* Right Bow Loop */}
      <g filter="url(#bowShadow)">
        <path d="M 75 46 C 104 16, 122 28, 96 52 C 85 58, 77 50, 75 46 Z" fill="url(#bowLoopRightReal)" />
        {/* Inner loop deep shadow cavity */}
        <path d="M 86 44 C 100 32, 108 36, 98 46 C 92 50, 86 46, 86 44 Z" fill="#78350F" opacity="0.75" />
      </g>

      {/* Natural Flowing Ribbon Tails with Inverted V-Notch Ends */}
      <path d="M 72 52 C 58 62, 44 66, 36 82 C 40 80, 50 72, 68 56 Z" fill="url(#ribbonBodyLeftReal)" opacity="0.95" />
      <path d="M 78 52 C 92 62, 106 66, 114 82 C 110 80, 100 72, 82 56 Z" fill="url(#ribbonBodyRightReal)" opacity="0.95" />

      {/* Center Plump Bow Knot with Highlight */}
      <g filter="url(#bowShadow)">
        <ellipse cx="75" cy="48" rx="8.5" ry="6.5" fill="url(#knotGoldReal)" />
        {/* Knot specular glint */}
        <path d="M 70 46 Q 75 42 80 46" stroke="#FFFBEB" strokeWidth="1.8" strokeLinecap="round" opacity="0.9" />
      </g>

      {/* 5. FLOATING GLOSSY REWARD ELEMENTS */}
      {/* Floating 3D £15 Golden Coin */}
      <g transform="translate(116, 26) rotate(14)">
        <circle cx="0" cy="0" r="14" fill="url(#coinGoldReal)" stroke="#FEF08A" strokeWidth="1.5" filter="url(#bowShadow)" />
        <circle cx="0" cy="0" r="11" fill="none" stroke="#CA8A04" strokeWidth="1" strokeDasharray="2.5 1.5" />
        <text x="0" y="4.5" fill="#78350F" fontSize="10.5" fontWeight="900" textAnchor="middle" fontFamily="'Outfit', sans-serif">£15</text>
        {/* Specular shine on coin */}
        <path d="M -7 -7 Q -2 -11 4 -8" stroke="#FFFBEB" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
      </g>

      {/* Floating 15% Off Badge */}
      <g transform="translate(26, 38) rotate(-14)">
        <rect x="-15" y="-9" width="30" height="18" rx="6" fill="#FDE047" stroke="#FEF08A" strokeWidth="1.2" filter="url(#bowShadow)" />
        <text x="0" y="4" fill="#071A45" fontSize="9" fontWeight="900" textAnchor="middle" fontFamily="'Outfit', sans-serif">15%</text>
      </g>

      {/* Glowing Star Sparkles */}
      <path d="M 75 10 Q 75 16 81 16 Q 75 16 75 22 Q 75 16 69 16 Q 75 16 75 10 Z" fill="#FDE047" />
      <path d="M 138 52 Q 138 56 142 56 Q 138 56 138 60 Q 138 56 134 56 Q 138 56 138 52 Z" fill="#FDE047" />
      <path d="M 12 78 Q 12 82 16 82 Q 12 82 12 86 Q 12 82 8 82 Q 12 82 12 78 Z" fill="#38BDF8" />
    </svg>
  );
}

/**
 * Animated Washing Machine Graphic matching Mobile App's Home Screen (Card 3)
 * Features rotary gold dial, LED indicators, gold metallic drum with animated water & bubbles,
 * plus floating plus badges and sparkles.
 */
function DrycleanWashingMachineGraphic({ width = 120, height = 136 }) {
  return (
    <div style={{ position: 'relative', width: `${width}px`, height: `${height}px`, flexShrink: 0 }}>
      {/* Sparkle 1 Top Right */}
      <svg
        style={{ position: 'absolute', right: '4px', top: '16px', pointerEvents: 'none' }}
        width="12"
        height="12"
        viewBox="0 0 16 16"
      >
        <path d="M 8 0 Q 8 8 16 8 Q 8 8 8 16 Q 8 8 0 8 Q 8 8 8 0 Z" fill="#F5B82E" />
      </svg>

      {/* Sparkle 2 Bottom Left */}
      <svg
        style={{ position: 'absolute', left: '2px', bottom: '24px', pointerEvents: 'none' }}
        width="14"
        height="14"
        viewBox="0 0 16 16"
      >
        <path d="M 8 0 Q 8 8 16 8 Q 8 8 8 16 Q 8 8 0 8 Q 8 8 8 0 Z" fill="#F5B82E" />
      </svg>

      {/* Sparkle 3 Top Left */}
      <svg
        style={{ position: 'absolute', left: '6px', top: '6px', pointerEvents: 'none' }}
        width="10"
        height="10"
        viewBox="0 0 16 16"
      >
        <path d="M 8 0 Q 8 8 16 8 Q 8 8 8 16 Q 8 8 0 8 Q 8 8 8 0 Z" fill="#F5B82E" />
      </svg>

      {/* Main Machine SVG */}
      <svg
        width={width}
        height={height}
        viewBox="0 0 110 126"
        fill="none"
        style={{ overflow: 'visible' }}
      >
        <defs>
          {/* Ground Shadow */}
          <ellipse cx="55" cy="120" rx="36" ry="4.5" fill="#000000" opacity="0.25" />

          {/* Feet */}
          <linearGradient id="wmFootGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8FA5D6" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>

          {/* Body Gradient */}
          <linearGradient id="wmBodyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#CFDDFB" />
          </linearGradient>

          {/* Control Panel Gradient */}
          <linearGradient id="wmPanelGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F1F5FD" />
            <stop offset="100%" stopColor="#DCE7FF" />
          </linearGradient>

          {/* Gold Rotary Dial & Outer Ring */}
          <linearGradient id="wmGoldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F9D45C" />
            <stop offset="100%" stopColor="#D69A06" />
          </linearGradient>

          {/* Water Drum Base */}
          <linearGradient id="wmWaterGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3D8BFF" />
            <stop offset="100%" stopColor="#0B2A7A" />
          </linearGradient>

          {/* Drum Clip */}
          <clipPath id="wmDrumClip">
            <circle cx="55" cy="80" r="23" />
          </clipPath>
        </defs>

        {/* Machine Feet */}
        <rect x="18" y="112" width="11" height="8" rx="2" fill="url(#wmFootGrad)" />
        <rect x="81" y="112" width="11" height="8" rx="2" fill="url(#wmFootGrad)" />

        {/* Machine Body */}
        <rect x="12" y="6" width="86" height="108" rx="17" fill="url(#wmBodyGrad)" stroke="#B9CBF2" strokeWidth="1" />

        {/* Top Control Panel */}
        <path d="M 12 23 C 12 13.6 19.6 6 29 6 L 81 6 C 90.4 6 98 13.6 98 23 L 98 36 L 12 36 Z" fill="url(#wmPanelGrad)" />
        <line x1="12" y1="36" x2="98" y2="36" stroke="#B9CBF2" strokeWidth="1.8" />

        {/* Rotary Dial at (31, 21), r=7.5 */}
        <circle cx="31" cy="21" r="7.5" fill="url(#wmGoldGrad)" filter="drop-shadow(0 1px 2px rgba(0,0,0,0.2))" />
        <line x1="31" y1="16" x2="31" y2="20.5" stroke="#7A5200" strokeWidth="2" strokeLinecap="round" />

        {/* LED Display Screen at (45, 13.5), w=35, h=15, rx=7.5 */}
        <rect x="45" y="13.5" width="35" height="15" rx="7.5" fill="#0B2A7A" />
        <circle cx="54" cy="21" r="2" fill="#F5B82E">
          <animate attributeName="opacity" dur="1.5s" repeatCount="indefinite" values="1;0.4;1" />
        </circle>
        <circle cx="62" cy="21" r="2" fill="#F5B82E">
          <animate attributeName="opacity" dur="1.5s" repeatCount="indefinite" values="0.5;1;0.5" />
        </circle>
        <circle cx="70" cy="21" r="2" fill="#4F95FF">
          <animate attributeName="opacity" dur="1.8s" repeatCount="indefinite" values="1;0.6;1" />
        </circle>

        {/* Power Button at (89, 21), r=3 */}
        <circle cx="89" cy="21" r="3" fill="#F5B82E" />

        {/* Washing Machine Drum (center: 55, 80) */}
        {/* Outer Gold Ring (r=33) */}
        <circle cx="55" cy="80" r="33" fill="url(#wmGoldGrad)" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.18))" />

        {/* Inner Silver Ring (r=28) */}
        <circle cx="55" cy="80" r="28" fill="#EAF1FF" />

        {/* Drum Water Base (r=23) */}
        <circle cx="55" cy="80" r="23" fill="url(#wmWaterGrad)" />

        {/* Drum Swirling Water & Bubbles */}
        <g clipPath="url(#wmDrumClip)">
          {/* Water Wave */}
          <path d="M 28 106 L 28 82 Q 41 76, 55 82 T 82 82 L 82 106 Z" fill="#5AA2FF" opacity="0.88">
            <animate attributeName="d" dur="2.8s" repeatCount="indefinite" values="
              M 28 106 L 28 82 Q 41 75, 55 82 T 82 82 L 82 106 Z;
              M 28 106 L 28 80 Q 41 87, 55 80 T 82 80 L 82 106 Z;
              M 28 106 L 28 82 Q 41 75, 55 82 T 82 82 L 82 106 Z
            " />
          </path>
          {/* Rising Bubbles */}
          <circle cx="47" cy="86" r="3.2" fill="#FFFFFF" opacity="0.85">
            <animate attributeName="cy" dur="2.2s" repeatCount="indefinite" values="98;72;98" />
            <animate attributeName="opacity" dur="2.2s" repeatCount="indefinite" values="0.85;0.1;0.85" />
          </circle>
          <circle cx="63" cy="84" r="2.5" fill="#FFFFFF" opacity="0.75">
            <animate attributeName="cy" dur="1.9s" repeatCount="indefinite" values="100;70;100" />
            <animate attributeName="opacity" dur="1.9s" repeatCount="indefinite" values="0.75;0.1;0.75" />
          </circle>
          <circle cx="56" cy="94" r="2.8" fill="#FFFFFF" opacity="0.8">
            <animate attributeName="cy" dur="2.5s" repeatCount="indefinite" values="102;76;102" />
            <animate attributeName="opacity" dur="2.5s" repeatCount="indefinite" values="0.8;0.15;0.8" />
          </circle>
        </g>

        {/* Curved Glass Reflection Arc */}
        <path d="M 40 68 A 18 18 0 0 1 52 59" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
      </svg>

      {/* Badge p1 (Top Right: Navy circle + Gold border + White '+') */}
      <div style={{
        position: 'absolute',
        right: '0px',
        top: '4px',
        width: '28px',
        height: '28px',
        backgroundColor: '#1245B5',
        borderRadius: '50%',
        border: '1.5px solid #F5B82E',
        boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#ffffff',
        fontWeight: 900,
        fontSize: '16px',
        lineHeight: 1
      }}>
        +
      </div>

      {/* Badge p2 (Bottom Left: Gold circle + Navy '+') */}
      <div style={{
        position: 'absolute',
        left: '0px',
        bottom: '8px',
        width: '22px',
        height: '22px',
        background: 'linear-gradient(135deg, #F6CB46 0%, #D69A06 100%)',
        borderRadius: '50%',
        boxShadow: '0 2px 5px rgba(0,0,0,0.25)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#0B1F5B',
        fontWeight: 900,
        fontSize: '13px',
        lineHeight: 1
      }}>
        +
      </div>
    </div>
  );
}

// Pre-calculated 48-Point Golden Star Polygon (outer: 52, inner: 43.5, cx: 65, cy: 65)
const SUNBURST_48_STAR_PATH = (() => {
  const cx = 65, cy = 65, outerR = 52, innerR = 43.5, points = 48;
  let d = '';
  for (let i = 0; i < points; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / (points / 2) - Math.PI / 2;
    const x = (cx + r * Math.cos(angle)).toFixed(2);
    const y = (cy + r * Math.sin(angle)).toFixed(2);
    d += (i === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`);
  }
  return d + ' Z';
})();

// Pre-calculated 24 Radiant Sunburst Beams
const SUNBURST_24_RAYS_PATH = (() => {
  const cx = 65, cy = 65, rayRadius = 64, numRays = 24;
  let d = '';
  const step = (2 * Math.PI) / numRays;
  for (let i = 0; i < numRays; i += 2) {
    const a1 = i * step;
    const a2 = (i + 1) * step;
    const x1 = (cx + rayRadius * Math.cos(a1)).toFixed(2);
    const y1 = (cy + rayRadius * Math.sin(a1)).toFixed(2);
    const x2 = (cx + rayRadius * Math.cos(a2)).toFixed(2);
    const y2 = (cy + rayRadius * Math.sin(a2)).toFixed(2);
    d += `M ${cx} ${cy} L ${x1} ${y1} A ${rayRadius} ${rayRadius} 0 0 1 ${x2} ${y2} Z `;
  }
  return d;
})();

/**
 * Professional 48-Point Golden Sunburst Medallion
 * Mathematically engineered after the mobile app's _SunburstMedallionPainter.
 * Includes:
 * - 24-beam ambient rotating sunburst rays in radiant champagne gold
 * - 48-point sunburst star polygon in high-specular metallic gold
 * - Dual beveled golden rings with beaded inner track
 * - High-contrast porcelain white central plate with SAVE / 10% / OFF typography
 * - Floating diamond sparkle stars
 */
function ProfessionalSunburstMedallion({ 
  size = 125, 
  percent = '10%', 
  topText = 'SAVE', 
  bottomText = 'OFF' 
}) {
  const cx = 65;
  const cy = 65;

  return (
    <div style={{
      width: `${size}px`,
      height: `${size}px`,
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      userSelect: 'none',
      flexShrink: 0
    }}>
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 130 130" 
        fill="none" 
        style={{ overflow: 'visible' }}
      >
        <defs>
          {/* Multi-tier Drop Shadow */}
          <filter id="sunburstShadow" x="-35%" y="-35%" width="170%" height="170%">
            <feDropShadow dx="0" dy="7" stdDeviation="6" floodColor="#0F172A" floodOpacity="0.22" />
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#0F172A" floodOpacity="0.14" />
          </filter>

          {/* 3D Specular Gold Gradient for 48-Point Star */}
          <linearGradient id="goldStar3D" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF7A1" />
            <stop offset="20%" stopColor="#FDE047" />
            <stop offset="45%" stopColor="#F5B82E" />
            <stop offset="75%" stopColor="#E2A117" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>

          {/* Beveled Middle Gold Circle */}
          <linearGradient id="goldMidCircle" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="45%" stopColor="#FAC82C" />
            <stop offset="100%" stopColor="#CA8A04" />
          </linearGradient>

          {/* Clean Porcelain White Disc */}
          <radialGradient id="whiteCenterDisc" cx="45%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="75%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </radialGradient>

          {/* Sunburst Rays Gradient */}
          <radialGradient id="sunburstRaysGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDE047" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#F5B82E" stopOpacity="0.32" />
            <stop offset="85%" stopColor="#EAB308" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#E2A117" stopOpacity="0.0" />
          </radialGradient>

          {/* Diamond Sparkle Gradient */}
          <linearGradient id="diamondSparkle" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>

        {/* Ambient Sunburst Rays - Rotates smoothly in background */}
        <g 
          className="sunburst-rays-spin" 
          style={{ 
            transformOrigin: '65px 65px'
          }}
        >
          <path d={SUNBURST_24_RAYS_PATH} fill="url(#sunburstRaysGrad)" />
        </g>

        {/* 48-Point Sunburst Gold Star Polygon with drop shadow */}
        <path
          d={SUNBURST_48_STAR_PATH}
          fill="url(#goldStar3D)"
          filter="url(#sunburstShadow)"
        />

        {/* Outer Edge Highlight Rim */}
        <path
          d={SUNBURST_48_STAR_PATH}
          fill="none"
          stroke="#FFFBEB"
          strokeWidth="0.8"
          strokeOpacity="0.75"
        />

        {/* Middle Circle (r=39.5) */}
        <circle
          cx={cx}
          cy={cy}
          r={39.5}
          fill="url(#goldMidCircle)"
          stroke="#E2A117"
          strokeWidth="1.5"
        />

        {/* Golden Dotted Stitch / Beaded Track (r=36) */}
        <circle
          cx={cx}
          cy={cy}
          r={36}
          fill="none"
          stroke="#FEF3C7"
          strokeWidth="1"
          strokeDasharray="2.2 2.8"
        />

        {/* Porcelain White Inner Disc (r=32.5) */}
        <circle
          cx={cx}
          cy={cy}
          r={32.5}
          fill="url(#whiteCenterDisc)"
          stroke="#F5B82E"
          strokeWidth="1.2"
        />

        {/* Inner Subtle Ring Shadow */}
        <circle
          cx={cx}
          cy={cy}
          r={32.5}
          fill="none"
          stroke="#CBD5E1"
          strokeWidth="0.8"
          strokeOpacity="0.45"
        />

        {/* Center Typography */}
        {/* Top Text: SAVE or UP TO */}
        <text
          x={cx}
          y={cy - 13}
          textAnchor="middle"
          fill="#0B1F5B"
          fontSize="9"
          fontWeight="800"
          letterSpacing="0.08em"
          fontFamily="'Plus Jakarta Sans', sans-serif"
        >
          {topText}
        </text>

        {/* Main Discount Percentage */}
        <text
          x={cx}
          y={cy + 7}
          textAnchor="middle"
          fill="#1553D6"
          fontSize="22"
          fontWeight="900"
          letterSpacing="-0.04em"
          fontFamily="'Plus Jakarta Sans', sans-serif"
        >
          {percent}
        </text>

        {/* Bottom Text: OFF */}
        <text
          x={cx}
          y={cy + 19}
          textAnchor="middle"
          fill="#0B1F5B"
          fontSize="9"
          fontWeight="800"
          letterSpacing="0.08em"
          fontFamily="'Plus Jakarta Sans', sans-serif"
        >
          {bottomText}
        </text>

        {/* Floating Diamond Sparkle Top-Left */}
        <g transform="translate(14, 14)">
          <path
            d="M 6 0 Q 6 6 12 6 Q 6 6 6 12 Q 6 6 0 6 Q 6 6 6 0 Z"
            fill="url(#diamondSparkle)"
            filter="drop-shadow(0 1px 3px rgba(245, 158, 11, 0.4))"
          />
        </g>

        {/* Floating Diamond Sparkle Bottom-Right */}
        <g transform="translate(104, 98)">
          <path
            d="M 5 0 Q 5 5 10 5 Q 5 5 5 10 Q 5 5 0 5 Q 5 5 5 0 Z"
            fill="url(#diamondSparkle)"
            filter="drop-shadow(0 1px 3px rgba(245, 158, 11, 0.4))"
          />
        </g>
      </svg>
    </div>
  );
}

export default function DashboardPage() {
  const { 
    user, 
    userOrders,
    logoutUser, 
    navigateTo, 
    openBookingWizard, 
    openTracker, 
    openServicePricelist, 
    cartItems,
    addToCart,
    removeFromCart,
    showToast,
    isPlusMember,
    setIsPlusMember,
    prepaidPacks,
    servicesList,
    userPacks,
    isDataLoading
  } = useCart();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'prepaid' | 'services' | 'wallet'
  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const [activeCountry, setActiveCountry] = useState('United Kingdom');
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState(false);
  const [copiedReferral, setCopiedReferral] = useState(false);
  const [copiedPromo, setCopiedPromo] = useState(false);
  const [isPromoModalOpen, setIsPromoModalOpen] = useState(false);
  const [isFaqModalOpen, setIsFaqModalOpen] = useState(false);
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);
  const [isVipModalOpen, setIsVipModalOpen] = useState(false);

  // Dynamic Pack Theme Helper based on pack name/id (100% matched with Flutter app assets)
  const getPackStyle = (packName = '') => {
    const n = (packName || '').toLowerCase();
    if (n.includes('trouser')) {
      return {
        gradient: 'linear-gradient(135deg, #3B2DB5 0%, #5B3FE0 100%)',
        iconImg: '/icons/dry cleaning.png',
        assetImg: '/images/app_assets/price_dryclean.png',
        icon: <Layers size={20} color="#ffffff" />,
        saveColor: '#5b21b6',
        saveBg: '#f5f3ff'
      };
    }
    if (n.includes('suit')) {
      return {
        gradient: 'linear-gradient(135deg, #0A5A5E 0%, #0E7C7B 100%)',
        iconImg: '/icons/dry cleaning.png',
        assetImg: '/images/app_assets/price_dryclean.png',
        icon: <Briefcase size={20} color="#ffffff" />,
        saveColor: '#065f46',
        saveBg: '#ecfdf5'
      };
    }
    if (n.includes('duvet') || n.includes('bed')) {
      return {
        gradient: 'linear-gradient(135deg, #7A1FA2 0%, #A62C99 100%)',
        iconImg: '/icons/Duvets & Bedding.png',
        assetImg: '/images/app_assets/price_duvet.png',
        icon: <Sparkles size={20} color="#ffffff" />,
        saveColor: '#86198f',
        saveBg: '#fae8ff'
      };
    }
    if (n.includes('shirt')) {
      return {
        gradient: 'linear-gradient(135deg, #B33A0B 0%, #D1470D 100%)',
        iconImg: '/icons/Laundry & Ironing.png',
        assetImg: '/images/app_assets/price_laundry.png',
        icon: <Shirt size={20} color="#ffffff" />,
        saveColor: '#92400e',
        saveBg: '#fef3c7'
      };
    }
    if (n.includes('wash') || n.includes('iron')) {
      return {
        gradient: 'linear-gradient(135deg, #0A1F52 0%, #14409A 100%)',
        iconImg: '/images/app_assets/price_wash.png',
        assetImg: '/images/app_assets/price_wash.png',
        icon: <Package size={20} color="#ffffff" />,
        saveColor: '#065f46',
        saveBg: '#ecfdf5'
      };
    }
    return {
      gradient: 'linear-gradient(135deg, #3B2DB5 0%, #5B3FE0 100%)',
      iconImg: '/icons/dry cleaning.png',
      assetImg: '/images/app_assets/price_dryclean.png',
      icon: <Layers size={20} color="#ffffff" />,
      saveColor: '#5b21b6',
      saveBg: '#f5f3ff'
    };
  };

  const isBestValueItem = (item, index, discountsList) => {
    if (item?.isBestValue === true) return true;
    if (!discountsList || discountsList.length <= 1) return false;
    if (item?.isBestValue === false) return false;

    let bestIndex = discountsList.length - 1;
    let maxOff = -1;
    for (let i = 0; i < discountsList.length; i++) {
      const offStr = (discountsList[i]?.off || '').toString().replace(/[^0-9.]/g, '');
      const offVal = parseFloat(offStr) || 0;
      if (offVal > maxOff) {
        maxOff = offVal;
        bestIndex = i;
      }
    }
    return index === bestIndex;
  };

  // Category Theme Mapper (Exact 100% Match with Flutter App assets & colors)
  const getCategoryTheme = (name = '') => {
    const lower = (name || '').toLowerCase();
    if (lower.includes('dry clean')) {
      return {
        gradient: 'linear-gradient(135deg, #FFA3A8 0%, #FF7B86 100%)',
        iconBg: '#FFF1F2',
        iconColor: '#E11D48',
        accentColor: '#FF7B86',
        tag: 'From £1.45 · Per item',
        iconImg: '/icons/dry cleaning.png',
        assetImg: '/images/app_assets/price_dryclean.png',
        flag: 'POPULAR'
      };
    } else if (lower.includes('duvet') || lower.includes('bedding')) {
      return {
        gradient: 'linear-gradient(135deg, #FFE58C 0%, #FFCB4F 100%)',
        iconBg: '#FEF9C3',
        iconColor: '#CA8A04',
        accentColor: '#FFCB4F',
        tag: 'From £19.95 · Hygienic deep clean',
        iconImg: '/icons/Duvets & Bedding.png',
        assetImg: '/images/app_assets/price_duvet.png',
        flag: 'NEW'
      };
    } else if (lower.includes('household')) {
      return {
        gradient: 'linear-gradient(135deg, #C9F78E 0%, #A6EB60 100%)',
        iconBg: '#ECFDF5',
        iconColor: '#059669',
        accentColor: '#A6EB60',
        tag: 'From £2.95 · Home care',
        iconImg: '/icons/Household Items.png',
        assetImg: '/images/app_assets/price_household.png'
      };
    } else if (lower.includes('laundry') || lower.includes('ironing')) {
      return {
        gradient: 'linear-gradient(135deg, #A9E3FF 0%, #7BCBFB 100%)',
        iconBg: '#EFF6FF',
        iconColor: '#2563EB',
        accentColor: '#7BCBFB',
        tag: 'From £1.95 · Everyday wash & press',
        iconImg: '/icons/Laundry & Ironing.png',
        assetImg: '/images/app_assets/price_laundry.png'
      };
    } else if (lower.includes('wash')) {
      return {
        gradient: 'linear-gradient(135deg, #DCD0FF 0%, #B9A8FF 100%)',
        iconBg: '#F3E8FF',
        iconColor: '#7C3AED',
        accentColor: '#B9A8FF',
        tag: 'From £18.50 · Service wash by weight',
        iconImg: '/images/app_assets/price_wash.png',
        assetImg: '/images/app_assets/price_wash.png',
        flag: 'NEW'
      };
    }
    return {
      gradient: 'linear-gradient(135deg, #3B2DB5 0%, #5B3FE0 100%)',
      iconBg: '#EFF6FF',
      iconColor: '#1C61E4',
      accentColor: '#1C61E4',
      tag: 'Official facility price',
      iconImg: '/icons/dry cleaning.png',
      assetImg: '/images/app_assets/price_dryclean.png'
    };
  };

  // Garment & Category Icon Renderer matching authentic Flutter mobile app icons
  const renderItemGarmentIcon = (itemName = '', categoryName = '', size = 26) => {
    const catTheme = getCategoryTheme(categoryName || itemName);
    const iconSrc = catTheme.iconImg || catTheme.assetImg;

    return (
      <img
        src={iconSrc}
        alt={itemName || categoryName}
        style={{
          width: `${size}px`,
          height: `${size}px`,
          objectFit: 'contain'
        }}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = catTheme.assetImg;
        }}
      />
    );
  };

  const fallbackServicesList = [
    {
      id: 'dry-clean',
      name: 'Dry Clean',
      title: 'Dry Clean',
      description: 'Expert dry cleaning for delicate fabrics and formal wear.',
      items: [
        { name: 'Suit', price: '£8.95' },
        { name: 'Coat', price: '£7.95' },
        { name: 'Dress', price: '£5.95' },
        { name: 'Blouse', price: '£3.95' },
        { name: 'Shirt', price: '£3.45' },
        { name: 'Trousers', price: '£4.45' },
        { name: 'Skirt', price: '£3.95' },
        { name: 'Scarf', price: '£1.45' },
        { name: 'Tie', price: '£1.95' },
        { name: 'Jacket', price: '£5.95' }
      ]
    },
    {
      id: 'duvets-bedding',
      name: 'Duvets & Bedding',
      title: 'Duvets & Bedding',
      description: 'Expert cleaning for hollow fibre and feather duvets only.',
      items: [
        { name: 'Single hollow fibre', price: '£19.95' },
        { name: 'Double HF', price: '£21.95' },
        { name: 'King size HF', price: '£22.95' },
        { name: 'Super king HF', price: '£28.00' },
        { name: 'Feather Duvets Single', price: '£22.95' },
        { name: 'Feather Duvets Double', price: '£23.95' }
      ]
    },
    {
      id: 'household-items',
      name: 'Household Items',
      title: 'Household Items',
      description: 'Professional cleaning for curtains, rugs, and household textiles.',
      items: [
        { name: 'Curtains', price: '£15.95' },
        { name: 'Voile Curtains', price: '£12.95' },
        { name: 'Roman Blinds', price: '£14.95' },
        { name: 'Roller Blinds', price: '£12.95' },
        { name: 'Tablecloth', price: '£8.95' },
        { name: 'Napkins', price: '£2.95' },
        { name: 'Small Rug', price: '£15.95' },
        { name: 'Large Rug', price: '£25.95' },
        { name: 'Throw', price: '£9.95' }
      ]
    },
    {
      id: 'laundry-ironing',
      name: 'Laundry & Ironing',
      title: 'Laundry & Ironing',
      description: 'For everyday laundry, bedsheets and towels with professional ironing.',
      items: [
        { name: 'T-Shirt', price: '£1.95' },
        { name: 'Shirt', price: '£2.45' },
        { name: 'Trousers', price: '£3.45' },
        { name: 'Jeans', price: '£3.95' },
        { name: 'Dress', price: '£5.95' },
        { name: 'Jacket', price: '£4.95' },
        { name: 'Shorts', price: '£2.45' },
        { name: 'Skirt', price: '£2.95' },
        { name: 'Blouse', price: '£2.95' },
        { name: 'Bed Sheets', price: '£4.95' },
        { name: 'Pillowcase', price: '£1.95' },
        { name: 'Towel', price: '£2.45' }
      ]
    },
    {
      id: 'wash',
      name: 'Wash',
      title: 'Wash',
      description: 'Professional service wash by weight (Wash, Dry & Fold).',
      items: [
        { name: '6kg Bag Wash', price: '£18.50' },
        { name: '10kg Bag Wash', price: '£28.00' }
      ]
    }
  ];

  const referralCode = user?.referralCode || 'DC-LPU2';

  // Copy referral code
  const handleCopyReferral = () => {
    navigator.clipboard?.writeText(referralCode);
    setCopiedReferral(true);
    showToast(`Referral code ${referralCode} copied to clipboard!`);
    setTimeout(() => setCopiedReferral(false), 2500);
  };

  // Copy promo code
  const handleCopyPromo = (code = 'DRYCLEAN10') => {
    navigator.clipboard?.writeText(code);
    setCopiedPromo(true);
    showToast(`Promo code ${code} copied to clipboard!`);
    setTimeout(() => setCopiedPromo(false), 2500);
  };

  // Claim promotion
  const handleClaimPromo = (code = 'DRYCLEAN10') => {
    setAppliedPromo(true);
    navigator.clipboard?.writeText(code);
    showToast(`Promo code ${code} claimed & 10% discount applied to your order!`);
  };

  return (
    <div style={{
      backgroundColor: '#ffffff',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      color: '#0f172a'
    }}>

      {/* 1. TOP HEADER (Exact Match with Screenshot 2) */}
      <header style={{
        borderBottom: '1px solid #f1f5f9',
        padding: '0.85rem 1.5rem',
        backgroundColor: '#ffffff',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem'
        }}>
          
          {/* Left Brand Logo */}
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); navigateTo('dashboard'); }}
            style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}
          >
            <DrycleanPlusLogo size="md" />
          </a>

          {/* Right Header Navigation Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            
            {/* Place order Button */}
            <button
              onClick={openBookingWizard}
              style={{
                background: 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
                color: '#ffffff',
                border: 'none',
                padding: '0.62rem 1.45rem',
                borderRadius: '8px',
                fontWeight: 900,
                fontSize: '0.92rem',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                boxShadow: '0 4px 14px rgba(28, 97, 228, 0.3)'
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'linear-gradient(135deg, #3282F8 0%, #1C61E4 100%)'}
              onMouseLeave={e => e.currentTarget.style.background = 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)'}
            >
              Place order
            </button>

            {/* Prices & Services Button */}
            <button
              onClick={() => navigateTo('services-directory')}
              className="dash-header-hide-sm"
              style={{
                backgroundColor: '#ffffff',
                color: '#1e293b',
                border: '1px solid #e2e8f0',
                padding: '0.58rem 1.15rem',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.88rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#1C61E4';
                e.currentTarget.style.color = '#1C61E4';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#e2e8f0';
                e.currentTarget.style.color = '#1e293b';
              }}
            >
              <Tag size={15} color="#1C61E4" />
              <span>Prices & Services</span>
            </button>

            {/* Menu Drawer Toggle Button */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              style={{
                backgroundColor: '#ffffff',
                color: '#1e293b',
                border: '1px solid #e2e8f0',
                padding: '0.58rem 1.05rem',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.88rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#073B1B';
                e.currentTarget.style.color = '#073B1B';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#e2e8f0';
                e.currentTarget.style.color = '#1e293b';
              }}
            >
              <MenuIcon size={16} />
              <span>Menu</span>
            </button>

          </div>

        </div>
      </header>

      {/* 2. MAIN DASHBOARD CONTENT (2-Column Grid matching Screenshot 2, 3, 4) */}
      <main style={{
        flex: 1,
        maxWidth: '1240px',
        width: '100%',
        margin: '0 auto',
        padding: '2.5rem 1.5rem 4rem 1.5rem'
      }} className="dash-main-container">
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          gap: '3.5rem',
          alignItems: 'start'
        }} className="dash-grid-layout">

          {/* LEFT COLUMN: Multi-Tab Dynamic View (Orders, Prepaid Packs, Services) */}
          <div>
            {/* Top Interactive Dashboard Navigation Tabs */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              marginBottom: '1.75rem',
              borderBottom: '2px solid #f1f5f9',
              paddingBottom: '0.75rem',
              overflowX: 'auto',
              scrollbarWidth: 'none'
            }}>
              <button
                type="button"
                onClick={() => setActiveTab('orders')}
                style={{
                  padding: '0.55rem 1.15rem',
                  borderRadius: '9999px',
                  border: 'none',
                  backgroundColor: activeTab === 'orders' ? '#1C61E4' : '#f8fafc',
                  color: activeTab === 'orders' ? '#ffffff' : '#64748b',
                  fontSize: '0.9rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  transition: 'all 0.15s ease',
                  flexShrink: 0
                }}
              >
                <span>My orders</span>
                {userOrders && userOrders.length > 0 && (
                  <span style={{
                    backgroundColor: activeTab === 'orders' ? 'rgba(255,255,255,0.25)' : '#e2e8f0',
                    color: activeTab === 'orders' ? '#ffffff' : '#0f172a',
                    padding: '0.1rem 0.45rem',
                    borderRadius: '9999px',
                    fontSize: '0.72rem'
                  }}>
                    {userOrders.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('prepaid')}
                style={{
                  padding: '0.55rem 1.15rem',
                  borderRadius: '9999px',
                  border: 'none',
                  backgroundColor: activeTab === 'prepaid' ? '#1C61E4' : '#f8fafc',
                  color: activeTab === 'prepaid' ? '#ffffff' : '#64748b',
                  fontSize: '0.9rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  transition: 'all 0.15s ease',
                  flexShrink: 0
                }}
              >
                <Package size={16} />
                <span>Prepaid Packs</span>
                <span style={{
                  backgroundColor: activeTab === 'prepaid' ? '#FDE047' : '#FEF3C7',
                  color: activeTab === 'prepaid' ? '#071A45' : '#92400E',
                  padding: '0.1rem 0.45rem',
                  borderRadius: '9999px',
                  fontSize: '0.68rem',
                  fontWeight: 900
                }}>
                  SAVE 20%
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('services')}
                style={{
                  padding: '0.55rem 1.15rem',
                  borderRadius: '9999px',
                  border: 'none',
                  backgroundColor: activeTab === 'services' ? '#1C61E4' : '#f8fafc',
                  color: activeTab === 'services' ? '#ffffff' : '#64748b',
                  fontSize: '0.9rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  transition: 'all 0.15s ease',
                  flexShrink: 0
                }}
              >
                <span>Services & Price list</span>
              </button>
            </div>

            {/* TAB 1: MY ORDERS */}
            {activeTab === 'orders' && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.75rem', flexWrap: 'wrap', gap: '1rem' }}>
              <h1 style={{
                fontSize: '2.2rem',
                fontWeight: 900,
                color: '#0f172a',
                margin: 0,
                fontFamily: "'Outfit', sans-serif"
              }}>
                My orders
              </h1>
              {userOrders && userOrders.length > 0 && (
                <span style={{
                  backgroundColor: '#ecfdf5',
                  color: '#065f46',
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  padding: '0.3rem 0.85rem',
                  borderRadius: '9999px',
                  border: '1px solid #a7f3d0'
                }}>
                  {userOrders.length} {userOrders.length === 1 ? 'Live Order' : 'Live Orders'} Synchronized
                </span>
              )}
            </div>

            {/* If user has real orders from Firestore */}
            {userOrders && userOrders.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                {userOrders.map((ord, idx) => {
                  const bd = ord.bookingData || {};
                  const status = (ord.status || 'pending').toLowerCase();
                  const statusConfig = {
                    pending: { label: 'Order Placed', color: '#b45309', bg: '#fef3c7' },
                    confirmed: { label: 'Confirmed', color: '#1e40af', bg: '#dbeafe' },
                    in_transit: { label: 'Van in Transit', color: '#0369a1', bg: '#e0f2fe' },
                    collected: { label: 'Collected', color: '#0369a1', bg: '#e0f2fe' },
                    processing: { label: 'Cleaning & Care', color: '#6d28d9', bg: '#f3e8ff' },
                    cleaning: { label: 'Cleaning & Care', color: '#6d28d9', bg: '#f3e8ff' },
                    ready: { label: 'Ready for Delivery', color: '#047857', bg: '#d1fae5' },
                    out_for_delivery: { label: 'Out for Delivery', color: '#c2410c', bg: '#ffedd5' },
                    delivered: { label: 'Delivered', color: '#065f46', bg: '#ecfdf5' },
                    completed: { label: 'Completed', color: '#065f46', bg: '#ecfdf5' }
                  };
                  const st = statusConfig[status] || { label: ord.status || 'Active', color: '#047857', bg: '#ecfdf5' };
                  const orderNum = ord.orderId || ord.id || `DC-${idx}`;
                  const total = ord.transactionAmount || bd.totalPrice || 0;
                  const selectedItemsMap = bd.selectedItems || {};
                  const itemCount = Object.keys(selectedItemsMap).length || 1;

                  return (
                    <div key={ord.id || idx} style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '18px',
                      padding: '1.45rem 1.6rem',
                      border: '1.5px solid #e2e8f0',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
                      transition: 'all 0.18s ease'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                          <span className="pulse-dot" style={{ backgroundColor: st.color }}></span>
                          <span style={{ fontWeight: 800, color: '#0f172a', fontSize: '1.05rem', fontFamily: "'Outfit', sans-serif" }}>
                            Order #{orderNum}
                          </span>
                        </div>
                        <span style={{
                          backgroundColor: st.bg,
                          color: st.color,
                          padding: '0.28rem 0.8rem',
                          borderRadius: '9999px',
                          fontSize: '0.78rem',
                          fontWeight: 800
                        }}>
                          {st.label}
                        </span>
                      </div>

                      {/* Order Schedule & Amount Grid */}
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                        gap: '0.85rem',
                        padding: '0.9rem',
                        backgroundColor: '#f8fafc',
                        borderRadius: '12px',
                        margin: '0.85rem 0'
                      }}>
                        <div>
                          <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 800, color: '#94a3b8' }}>Collection</div>
                          <div style={{ color: '#0f172a', fontWeight: 700, fontSize: '0.86rem', marginTop: '3px' }}>
                            {bd.collectionDate || 'Scheduled'}
                          </div>
                          {bd.collectionTime && (
                            <div style={{ fontSize: '0.76rem', color: '#64748b' }}>{bd.collectionTime}</div>
                          )}
                        </div>

                        <div>
                          <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 800, color: '#94a3b8' }}>Delivery</div>
                          <div style={{ color: '#0f172a', fontWeight: 700, fontSize: '0.86rem', marginTop: '3px' }}>
                            {bd.deliveryDate || 'Scheduled'}
                          </div>
                          {bd.deliveryTime && (
                            <div style={{ fontSize: '0.76rem', color: '#64748b' }}>{bd.deliveryTime}</div>
                          )}
                        </div>

                        <div>
                          <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 800, color: '#94a3b8' }}>Total Amount</div>
                          <div style={{ color: '#073B1B', fontWeight: 900, fontSize: '1.05rem', marginTop: '2px' }}>
                            £{Number(total).toFixed(2)}
                          </div>
                          <div style={{ fontSize: '0.76rem', color: '#64748b' }}>
                            {bd.paymentStatus === 'paid' ? 'Paid' : 'Pay on Delivery'}
                          </div>
                        </div>
                      </div>

                      {/* Items Summary & Action */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginTop: '0.85rem',
                        flexWrap: 'wrap',
                        gap: '0.75rem'
                      }}>
                        <div style={{ fontSize: '0.82rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                          <Shirt size={15} color="#059669" />
                          <span>{itemCount} {itemCount === 1 ? 'service item' : 'service items'} • 100% Perc-Free Organic Care</span>
                        </div>

                        <button
                          onClick={() => openTracker(orderNum)}
                          style={{
                            background: 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
                            color: '#ffffff',
                            border: 'none',
                            padding: '0.52rem 1.15rem',
                            borderRadius: '8px',
                            fontWeight: 800,
                            fontSize: '0.84rem',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.45rem',
                            boxShadow: '0 4px 12px rgba(28, 97, 228, 0.25)'
                          }}
                        >
                          <Truck size={14} />
                          <span>Track Live Delivery</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* High-Converting Professional Empty State */
              <div style={{
                backgroundColor: '#F8FAFC',
                borderRadius: '20px',
                border: '1.5px solid #E2E8F0',
                padding: '2.5rem 2rem',
                textAlign: 'center',
                margin: '0.5rem 0 1.5rem 0'
              }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '18px',
                  backgroundColor: '#EFF6FF',
                  border: '1px solid #BFDBFE',
                  color: '#1245B5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.15rem auto',
                  boxShadow: '0 4px 12px rgba(18, 69, 181, 0.08)'
                }}>
                  <Package size={30} />
                </div>

                <h3 style={{
                  fontSize: '1.35rem',
                  fontWeight: 900,
                  color: '#0F172A',
                  marginBottom: '0.45rem',
                  fontFamily: "'Outfit', sans-serif"
                }}>
                  No active orders yet
                </h3>

                <p style={{
                  fontSize: '0.92rem',
                  color: '#64748B',
                  maxWidth: '520px',
                  margin: '0 auto 1.75rem auto',
                  lineHeight: 1.6
                }}>
                  Schedule your next eco-friendly collection in seconds. Our 100% electric van will collect from your doorstep and return your freshly cleaned garments within 24 hours.
                </p>

                {/* Professional High-Conversion Action Buttons (0 Emojis, 100% App Matched) */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                  
                  {/* Button 1: Browse Services & Price List (Switches to Services Tab with item selectors) */}
                  <button
                    onClick={() => setActiveTab('services')}
                    style={{
                      background: 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
                      color: '#ffffff',
                      border: 'none',
                      padding: '0.85rem 1.65rem',
                      borderRadius: '12px',
                      fontWeight: 800,
                      fontSize: '0.92rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      transition: 'all 0.18s ease',
                      boxShadow: '0 4px 16px rgba(28, 97, 228, 0.28)'
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 6px 20px rgba(28, 97, 228, 0.35)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = 'none';
                      e.currentTarget.style.boxShadow = '0 4px 16px rgba(28, 97, 228, 0.28)';
                    }}
                  >
                    <Tag size={17} color="#ffffff" />
                    <span>Browse Services & Price List</span>
                  </button>

                  {/* Button 2: 1-Tap Quick Bag Booking (No counting clothes in advance) */}
                  <button
                    onClick={() => openBookingWizard({ name: 'Quick Bag Drop', price: 0, category: 'Quick Bag Drop' })}
                    style={{
                      backgroundColor: '#0F172A',
                      color: '#ffffff',
                      border: '1.5px solid #1E293B',
                      padding: '0.85rem 1.65rem',
                      borderRadius: '12px',
                      fontWeight: 800,
                      fontSize: '0.92rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      transition: 'all 0.18s ease',
                      boxShadow: '0 4px 16px rgba(15, 23, 42, 0.16)'
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.backgroundColor = '#1E293B';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.backgroundColor = '#0F172A';
                      e.currentTarget.style.transform = 'none';
                    }}
                  >
                    <Zap size={17} color="#FDE047" fill="#FDE047" />
                    <span>1-Tap Quick Bag Booking</span>
                  </button>
                </div>

                {/* Helpful Explanation Note */}
                <div style={{ marginTop: '1.4rem' }}>
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.78rem',
                    color: '#64748B',
                    backgroundColor: '#F1F5F9',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '999px',
                    border: '1px solid #E2E8F0'
                  }}>
                    <CheckCircle2 size={13} color="#10B981" />
                    <span>Tip: Choose specific garments via Price List, or book a Quick Bag Drop in 1 tap without pre-counting clothes.</span>
                  </span>
                </div>
              </div>
            )}
              </div>
            )}

            {/* TAB 2: PREPAID PACKS (100% Realtime from Firestore 'prepaid_packs') */}
            {activeTab === 'prepaid' && (
              <div>
                <div style={{ marginBottom: '1.5rem' }}>
                  <h1 style={{
                    fontSize: '2rem',
                    fontWeight: 900,
                    color: '#0f172a',
                    margin: '0 0 0.35rem 0',
                    fontFamily: "'Outfit', sans-serif"
                  }}>
                    Prepaid Packs
                  </h1>
                  <p style={{ fontSize: '0.94rem', color: '#64748b', margin: 0 }}>
                    Buy laundry & dry cleaning packs in advance to lock in up to 20% discount on every collection.
                  </p>
                </div>

                {/* Promo Banner matching mobile App */}
                <div style={{
                  padding: '10px 16px',
                  borderRadius: '16px',
                  border: '1px solid rgba(255, 255, 255, 0.22)',
                  background: 'linear-gradient(135deg, #081A5C 0%, #061448 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '1.75rem',
                  boxShadow: '0 4px 16px rgba(6, 20, 72, 0.18)'
                }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: '#FFC73A',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Percent size={17} color="#0B1A3D" strokeWidth={2.8} />
                  </div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#ffffff' }}>
                    Pay once, <strong style={{ color: '#FFC73A', fontWeight: 800 }}>save up to 20%</strong> on every collection. Valid for 6 months.
                  </div>
                </div>

                {isDataLoading && (!prepaidPacks || prepaidPacks.length === 0) ? (
                  <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
                    Loading realtime packages from database...
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.6rem' }}>
                    {(prepaidPacks || []).map(pack => {
                      const style = getPackStyle(pack.name || pack.id);
                      const discounts = pack.discounts || [];

                      return (
                        <div
                          key={pack.id}
                          style={{
                            backgroundColor: '#ffffff',
                            borderRadius: '20px',
                            border: '1.5px solid #e2e8f0',
                            padding: '1.45rem 1.6rem',
                            boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
                          }}
                        >
                          {/* Pack Header matching mobile app */}
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.15rem' }}>
                            <div style={{
                              width: '44px',
                              height: '44px',
                              borderRadius: '12px',
                              background: style.gradient,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
                              flexShrink: 0,
                              padding: '6px'
                            }}>
                              {style.iconImg ? (
                                <img
                                  src={style.iconImg}
                                  alt={pack.name}
                                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                  onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = style.assetImg;
                                  }}
                                />
                              ) : (
                                style.icon
                              )}
                            </div>
                            <div>
                              <h3 style={{ fontSize: '1.18rem', fontWeight: 900, color: '#0f172a', margin: 0, fontFamily: "'Outfit', sans-serif" }}>
                                {pack.name}
                              </h3>
                              {pack.description && (
                                <p style={{ fontSize: '0.84rem', color: '#64748b', margin: '0.15rem 0 0 0' }}>
                                  {pack.description}
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Realtime Discounts Grid (Exact Flutter PrepaidPackCard design) */}
                          <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))',
                            gap: '1.15rem',
                            paddingTop: '4px'
                          }}>
                            {discounts.map((disc, dIdx) => {
                              const isBestValue = isBestValueItem(disc, dIdx, discounts);
                              const count = disc.count || '';
                              const label = disc.label || 'items';
                              const newPrice = parseFloat(disc.new) || 0;

                              return (
                                <PrepaidPackCard
                                  key={dIdx}
                                  packName={pack.name}
                                  item={disc}
                                  isBestValue={isBestValue}
                                  onBuy={() => {
                                    addToCart({
                                      id: `${pack.id}-${count}`,
                                      name: `${pack.name} (${count} ${label})`,
                                      price: newPrice,
                                      category: 'Prepaid Pack',
                                      quantity: 1
                                    });
                                    showToast(`Added ${pack.name} (${count} ${label}) to basket!`);
                                  }}
                                />
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: SERVICES & REALTIME PRICE LIST (100% Realtime from Firestore 'services' or fallback) */}
            {activeTab === 'services' && (() => {
              const servicesToRender = (servicesList && servicesList.length > 0) ? servicesList : fallbackServicesList;

              return (
                <div>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <h1 style={{
                      fontSize: '2rem',
                      fontWeight: 900,
                      color: '#0f172a',
                      margin: '0 0 0.35rem 0',
                      fontFamily: "'Outfit', sans-serif"
                    }}>
                      Services & Price list
                    </h1>
                    <p style={{ fontSize: '0.94rem', color: '#64748b', margin: 0 }}>
                      Official item pricing synchronized live with our London cleaning facility.
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                    {servicesToRender.map(svc => {
                      const items = svc.items || [];
                      const catTheme = getCategoryTheme(svc.name || svc.title);

                      return (
                        <div
                          key={svc.id || svc.name}
                          style={{
                            backgroundColor: '#ffffff',
                            borderRadius: '20px',
                            border: '1.5px solid #e2e8f0',
                            padding: '1.5rem 1.6rem',
                            boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
                          }}
                        >
                          {/* Category Section Header matching App */}
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            marginBottom: '1.25rem',
                            flexWrap: 'wrap',
                            gap: '0.75rem'
                          }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                              <div style={{
                                width: '52px',
                                height: '52px',
                                borderRadius: '15px',
                                background: catTheme.gradient,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 6px 16px rgba(0,0,0,0.12)',
                                flexShrink: 0,
                                padding: '6px'
                              }}>
                                <img
                                  src={catTheme.assetImg || catTheme.iconImg}
                                  alt={svc.name || svc.title}
                                  style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'contain',
                                    filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.16))'
                                  }}
                                  onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = catTheme.iconImg;
                                  }}
                                />
                              </div>
                              <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                  <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0f172a', margin: 0, fontFamily: "'Outfit', sans-serif" }}>
                                    {svc.name || svc.title}
                                  </h3>
                                  {catTheme.flag && (
                                    <span style={{
                                      backgroundColor: '#071A45',
                                      color: '#FFD25E',
                                      fontSize: '0.68rem',
                                      fontWeight: 800,
                                      padding: '2px 8px',
                                      borderRadius: '999px',
                                      letterSpacing: '0.04em'
                                    }}>
                                      {catTheme.flag}
                                    </span>
                                  )}
                                </div>
                                <p style={{ fontSize: '0.84rem', color: '#64748b', margin: '0.15rem 0 0 0' }}>
                                  {svc.description}
                                </p>
                              </div>
                            </div>

                            {/* App-style Price pill */}
                            <span style={{
                              backgroundColor: catTheme.iconBg,
                              color: catTheme.iconColor,
                              padding: '0.35rem 0.85rem',
                              borderRadius: '9999px',
                              fontSize: '0.78rem',
                              fontWeight: 800,
                              letterSpacing: '0.02em',
                              border: `1px solid ${catTheme.iconColor}33`
                            }}>
                              {catTheme.tag}
                            </span>
                          </div>

                          {/* Items List (Responsive Clean App-style Rows with Garment Icons) */}
                          <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
                            gap: '0.85rem'
                          }}>
                            {items.map((itm, iIdx) => {
                              const rawPrice = (itm.price || '').toString().replace(/[^0-9.]/g, '');
                              const numPrice = parseFloat(rawPrice) || 0;
                              const itemId = `${svc.id || svc.name}-${itm.name}`;
                              const inCartItem = cartItems?.find(ci => ci.id === itemId);
                              const inCartQty = inCartItem?.quantity || 0;
                              const isWash = (svc.name || svc.title || '').toLowerCase().includes('wash');

                              return (
                                <div
                                  key={iIdx}
                                  style={{
                                    backgroundColor: inCartQty > 0 ? '#F8FAFF' : '#ffffff',
                                    borderRadius: '16px',
                                    padding: '0.9rem 1.15rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    border: inCartQty > 0 ? '1.5px solid #1C61E4' : '1.5px solid #e2e8f0',
                                    boxShadow: inCartQty > 0 ? '0 4px 14px rgba(28, 97, 228, 0.08)' : '0 2px 6px rgba(0,0,0,0.02)',
                                    transition: 'all 0.18s ease',
                                    gap: '0.85rem'
                                  }}
                                >
                                  {/* Left: Garment Icon + Name & Price */}
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flex: 1, minWidth: 0 }}>
                                    {/* Garment Icon Squircle matching Mobile App */}
                                    <div style={{
                                      width: '46px',
                                      height: '46px',
                                      borderRadius: '13px',
                                      backgroundColor: catTheme.iconBg,
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      flexShrink: 0,
                                      padding: '7px',
                                      boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.04)'
                                    }}>
                                      <img
                                        src={itm.icon || itm.iconPath || catTheme.iconImg || catTheme.assetImg}
                                        alt={itm.name}
                                        style={{
                                          width: '100%',
                                          height: '100%',
                                          objectFit: 'contain'
                                        }}
                                        onError={(e) => {
                                          e.target.onerror = null;
                                          e.target.src = catTheme.assetImg;
                                        }}
                                      />
                                    </div>

                                    {/* Name and Price */}
                                    <div style={{ minWidth: 0 }}>
                                      <div style={{
                                        fontSize: '0.96rem',
                                        fontWeight: 800,
                                        color: '#0f172a',
                                        fontFamily: "'Outfit', sans-serif",
                                        whiteSpace: 'nowrap',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis'
                                      }}>
                                        {itm.name}
                                      </div>
                                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginTop: '2px' }}>
                                        <span style={{
                                          fontSize: '1.05rem',
                                          fontWeight: 900,
                                          color: '#071A45',
                                          fontFamily: "'Outfit', sans-serif"
                                        }}>
                                          £{numPrice.toFixed(2)}
                                        </span>
                                        <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600 }}>
                                          {isWash ? ' / bag' : ' / item'}
                                        </span>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Right: + Add button OR Stepper when in basket */}
                                  <div>
                                    {inCartQty === 0 ? (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          addToCart({
                                            id: itemId,
                                            name: `${itm.name} (${svc.name || svc.title})`,
                                            price: numPrice,
                                            category: svc.name || svc.title,
                                            quantity: 1
                                          });
                                          showToast(`Added ${itm.name} to basket!`);
                                        }}
                                        style={{
                                          backgroundColor: '#1C61E4',
                                          color: '#ffffff',
                                          border: 'none',
                                          padding: '0.45rem 0.95rem',
                                          borderRadius: '999px',
                                          fontSize: '0.82rem',
                                          fontWeight: 800,
                                          cursor: 'pointer',
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '0.35rem',
                                          boxShadow: '0 2px 6px rgba(28, 97, 228, 0.25)',
                                          transition: 'all 0.15s ease',
                                          whiteSpace: 'nowrap'
                                        }}
                                        onMouseEnter={e => e.currentTarget.style.backgroundColor = '#1553D6'}
                                        onMouseLeave={e => e.currentTarget.style.backgroundColor = '#1C61E4'}
                                      >
                                        <Plus size={14} strokeWidth={2.6} />
                                        <span>Add</span>
                                      </button>
                                    ) : (
                                      <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        backgroundColor: '#0B1F5B',
                                        borderRadius: '999px',
                                        padding: '2px 4px',
                                        boxShadow: '0 2px 8px rgba(11, 31, 91, 0.3)'
                                      }}>
                                        <button
                                          type="button"
                                          onClick={() => removeFromCart(itemId)}
                                          style={{
                                            width: '26px',
                                            height: '26px',
                                            borderRadius: '50%',
                                            backgroundColor: 'transparent',
                                            border: 'none',
                                            color: '#ffffff',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            cursor: 'pointer',
                                            fontWeight: 800
                                          }}
                                        >
                                          -
                                        </button>
                                        <span style={{
                                          minWidth: '22px',
                                          textAlign: 'center',
                                          color: '#ffffff',
                                          fontWeight: 800,
                                          fontSize: '0.88rem'
                                        }}>
                                          {inCartQty}
                                        </span>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            addToCart({
                                              id: itemId,
                                              name: `${itm.name} (${svc.name || svc.title})`,
                                              price: numPrice,
                                              category: svc.name || svc.title,
                                              quantity: 1
                                            });
                                          }}
                                          style={{
                                            width: '26px',
                                            height: '26px',
                                            borderRadius: '50%',
                                            backgroundColor: 'transparent',
                                            border: 'none',
                                            color: '#ffffff',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            cursor: 'pointer',
                                            fontWeight: 800
                                          }}
                                        >
                                          +
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}
          </div>

          {/* RIGHT COLUMN: Interactive Widgets Stack (Screenshot 2, 3, 4) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* WIDGET 1: Refer a friend (Restored #FFF1F2 Card with Realistic 3D Gift Box) */}
            <div style={{
              backgroundColor: '#FFF1F2',
              borderRadius: '20px',
              padding: '1.65rem 1.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.25rem',
              position: 'relative',
              overflow: 'hidden',
              border: '1.5px solid #FFE4E6',
              boxShadow: '0 4px 16px rgba(225, 29, 72, 0.04)'
            }}>
              {/* Left Column: Text & Actions */}
              <div style={{ maxWidth: '255px', position: 'relative', zIndex: 2 }}>
                {/* Exclusive Reward Pill Badge */}
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  backgroundColor: '#FFE4E6',
                  border: '1px solid #FECDD3',
                  color: '#E11D48',
                  padding: '3px 9px',
                  borderRadius: '9999px',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  marginBottom: '0.65rem'
                }}>
                  <Sparkles size={11} color="#E11D48" />
                  <span>Give 15%, Get £15</span>
                </div>

                <h3 style={{
                  fontSize: '1.3rem',
                  fontWeight: 900,
                  color: '#1E3A8A',
                  marginBottom: '0.4rem',
                  fontFamily: "'Outfit', sans-serif"
                }}>
                  Refer a friend
                </h3>

                <p style={{
                  fontSize: '0.86rem',
                  color: '#334155',
                  lineHeight: 1.48,
                  margin: '0 0 1rem 0'
                }}>
                  Your friend gets <strong style={{ color: '#0F172A' }}>15% off</strong> with <strong style={{ color: '#1E3A8A', backgroundColor: '#ffffff', padding: '2px 7px', borderRadius: '6px', border: '1px solid #FECDD3', letterSpacing: '0.04em' }}>{referralCode}</strong> — you earn <strong style={{ color: '#E11D48' }}>£15.00</strong> on their first order!
                </p>

                {/* Interactive Referral Code Box & Action Button */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => {
                      handleCopyReferral();
                      setIsInviteModalOpen(true);
                    }}
                    style={{
                      backgroundColor: '#1E3A8A',
                      color: '#ffffff',
                      border: 'none',
                      padding: '0.62rem 1.25rem',
                      borderRadius: '8px',
                      fontWeight: 800,
                      fontSize: '0.86rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      transition: 'all 0.15s ease',
                      boxShadow: '0 4px 14px rgba(30, 58, 138, 0.22)'
                    }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = '#1e40af'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = '#1E3A8A'}
                  >
                    <Share2 size={14} color="#ffffff" />
                    <span>Invite friends</span>
                  </button>

                  {/* Copyable Code Box */}
                  <div
                    onClick={handleCopyReferral}
                    title="Click to copy your referral code"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      backgroundColor: '#ffffff',
                      border: '1.5px dashed #FDA4AF',
                      padding: '0.52rem 0.8rem',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = '#E11D48';
                      e.currentTarget.style.backgroundColor = '#FFF5F5';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = '#FDA4AF';
                      e.currentTarget.style.backgroundColor = '#ffffff';
                    }}
                  >
                    <span style={{ color: '#64748B', fontSize: '0.72rem', textTransform: 'uppercase', fontWeight: 700 }}>
                      Code:
                    </span>
                    <span style={{ color: '#1E3A8A', fontFamily: 'monospace', fontWeight: 800, fontSize: '0.86rem', letterSpacing: '0.04em' }}>
                      {referralCode}
                    </span>
                    {copiedReferral ? (
                      <Check size={13} color="#10B981" />
                    ) : (
                      <Copy size={13} color="#94A3B8" />
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Realistic 3D Gift Box */}
              <div
                style={{
                  width: '125px',
                  height: '125px',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  zIndex: 2,
                  transition: 'transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  cursor: 'pointer'
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'none'}
                onClick={handleCopyReferral}
              >
                <RealisticGiftBox3D size={125} />
              </div>
            </div>

            {/* WIDGET 2: Promotions (App-Style Voucher Card with 48-Point Sunburst Medallion) */}
            <div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.85rem'
              }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0f172a', margin: 0, fontFamily: "'Outfit', sans-serif" }}>
                  Promotions
                </h3>
                <button
                  type="button"
                  onClick={() => setIsPromoModalOpen(true)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#1C61E4',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    padding: 0
                  }}
                >
                  See all
                </button>
              </div>

              {/* High-Professional Voucher Coupon Card */}
              <div style={{
                backgroundColor: '#ffffff',
                borderRadius: '20px',
                padding: '1.5rem',
                border: '1.5px solid #DBEAFE',
                boxShadow: '0 6px 22px rgba(28, 97, 228, 0.06), 0 1px 3px rgba(15, 23, 42, 0.03)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1.25rem',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.25s ease'
              }}>
                {/* Subtle Ambient Golden Glow Behind Medallion */}
                <div style={{
                  position: 'absolute',
                  right: '-30px',
                  bottom: '-30px',
                  width: '180px',
                  height: '180px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(254, 240, 138, 0.4) 0%, rgba(219, 234, 254, 0.2) 60%, transparent 80%)',
                  pointerEvents: 'none'
                }} />

                {/* Left Column: Text & Voucher Action */}
                <div style={{ flex: 1, position: 'relative', zIndex: 2, minWidth: 0 }}>
                  {/* Limited Offer Badge */}
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    backgroundColor: '#FEF3C7',
                    color: '#B45309',
                    border: '1px solid #FDE68A',
                    padding: '0.22rem 0.7rem',
                    borderRadius: '9999px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    marginBottom: '0.55rem'
                  }}>
                    <Sparkles size={11} color="#D97706" />
                    <span>LIMITED OFFER</span>
                  </div>

                  <h4 style={{
                    fontSize: '1.22rem',
                    fontWeight: 900,
                    color: '#0F172A',
                    margin: '0 0 0.35rem 0',
                    fontFamily: "'Outfit', sans-serif",
                    letterSpacing: '-0.01em',
                    lineHeight: 1.25
                  }}>
                    10% Off Mixed Wash & Fold
                  </h4>

                  <p style={{
                    fontSize: '0.84rem',
                    color: '#475569',
                    margin: '0 0 0.95rem 0',
                    lineHeight: 1.45
                  }}>
                    Use code <strong style={{ color: '#0F172A' }}>DRYCLEAN10</strong> on collection orders over £20.
                  </p>

                  {/* Actions Row: Claim Button + Click-to-Copy Voucher Pill */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                    <button
                      onClick={() => handleClaimPromo('DRYCLEAN10')}
                      style={{
                        background: appliedPromo ? '#059669' : 'linear-gradient(135deg, #1C61E4 0%, #1245B5 100%)',
                        color: '#ffffff',
                        border: 'none',
                        padding: '0.55rem 1.25rem',
                        borderRadius: '8px',
                        fontWeight: 800,
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        boxShadow: appliedPromo ? '0 2px 8px rgba(5, 150, 105, 0.3)' : '0 2px 10px rgba(28, 97, 228, 0.28)',
                        transition: 'all 0.15s ease'
                      }}
                      onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
                      onMouseLeave={e => e.currentTarget.style.transform = 'none'}
                    >
                      {appliedPromo ? <Check size={14} /> : <Zap size={14} />}
                      <span>{appliedPromo ? "Claimed ✓" : "Claim now"}</span>
                    </button>

                    {/* Copyable Promo Code Badge */}
                    <div
                      onClick={() => handleCopyPromo('DRYCLEAN10')}
                      title="Click to copy voucher code"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        backgroundColor: '#F8FAFC',
                        border: '1.5px dashed #93C5FD',
                        padding: '0.5rem 0.75rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = '#1C61E4';
                        e.currentTarget.style.backgroundColor = '#EFF6FF';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = '#93C5FD';
                        e.currentTarget.style.backgroundColor = '#F8FAFC';
                      }}
                    >
                      <span style={{ color: '#64748B', fontSize: '0.72rem', textTransform: 'uppercase', fontWeight: 700 }}>
                        Code:
                      </span>
                      <span style={{ color: '#1E3A8A', fontFamily: 'monospace', fontWeight: 800, fontSize: '0.85rem', letterSpacing: '0.04em' }}>
                        DRYCLEAN10
                      </span>
                      {copiedPromo ? (
                        <Check size={13} color="#059669" />
                      ) : (
                        <Copy size={13} color="#94A3B8" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Column: 48-Point Sunburst Medallion Graphic */}
                <div
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    cursor: 'pointer',
                    transition: 'transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)'
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'none'}
                  onClick={() => handleClaimPromo('DRYCLEAN10')}
                  title="10% Off Mixed Wash & Fold - Click to Claim"
                >
                  <ProfessionalSunburstMedallion size={125} percent="10%" topText="SAVE" bottomText="OFF" />
                </div>
              </div>
            </div>

            {/* WIDGET 3: Buy prepaid packs (100% Realtime from Firestore 'prepaid_packs') */}
            <div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.85rem'
              }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0f172a', margin: 0, fontFamily: "'Outfit', sans-serif" }}>
                  Buy prepaid packs
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('prepaid')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#1C61E4',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    padding: 0
                  }}
                >
                  See all
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {(prepaidPacks && prepaidPacks.length > 0 ? prepaidPacks.slice(0, 3) : []).map((pack) => {
                  const style = getPackStyle(pack.name || pack.id);
                  const opt = pack.discounts?.[1] || pack.discounts?.[0] || {};
                  const price = parseFloat(opt.new) || 0;
                  const count = opt.count || '';
                  const label = opt.label || 'items';

                  return (
                    <div
                      key={pack.id}
                      onClick={() => {
                        addToCart({
                          id: `${pack.id}-${count}`,
                          name: `${pack.name} (${count} ${label})`,
                          price: price,
                          category: 'Prepaid Pack',
                          quantity: 1
                        });
                        showToast(`Added ${pack.name} (${count} ${label}) to basket!`);
                      }}
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1.5px solid #e2e8f0',
                        borderRadius: '16px',
                        padding: '0.95rem 1.15rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                        transition: 'all 0.18s ease',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.02)'
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor = '#1C61E4';
                        e.currentTarget.style.transform = 'translateY(-1px)';
                        e.currentTarget.style.boxShadow = '0 6px 16px rgba(28, 97, 228, 0.08)';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor = '#e2e8f0';
                        e.currentTarget.style.transform = 'none';
                        e.currentTarget.style.boxShadow = '0 2px 6px rgba(0,0,0,0.02)';
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.95rem' }}>
                        <div style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '12px',
                          background: style.gradient,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                          padding: '6px'
                        }}>
                          {style.iconImg ? (
                            <img
                              src={style.iconImg}
                              alt={pack.name}
                              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = style.assetImg;
                              }}
                            />
                          ) : (
                            style.icon
                          )}
                        </div>

                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2px' }}>
                            <span style={{ fontSize: '0.96rem', fontWeight: 800, color: '#0f172a' }}>
                              {pack.name}
                            </span>
                            {opt.off && (
                              <span style={{
                                backgroundColor: style.saveBg,
                                color: style.saveColor,
                                fontSize: '0.7rem',
                                fontWeight: 800,
                                padding: '0.12rem 0.45rem',
                                borderRadius: '4px'
                              }}>
                                Save {opt.off}
                              </span>
                            )}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                            {count}x {label} • £{price.toFixed(2)}
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontWeight: 900, fontSize: '0.94rem', color: '#073B1B' }}>
                          £{price.toFixed(2)}
                        </span>
                        <ChevronRight size={18} color="#94a3b8" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* WIDGET 4: DrycleanPlus+ Membership Card (Exact Replica of Mobile App's Home Screen Card 3) */}
            <div style={{
              backgroundColor: '#1245B5',
              borderRadius: '24px',
              border: '1.5px solid #FFC107',
              padding: '1.5rem 1.4rem 1.5rem 1.65rem',
              color: '#ffffff',
              boxShadow: '0 10px 28px rgba(18, 69, 181, 0.28), 0 4px 12px rgba(0, 0, 0, 0.16)',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.15rem'
            }}>
              {/* Background Ambient Sparkles */}
              <div style={{
                position: 'absolute',
                right: '-20px',
                top: '-20px',
                width: '120px',
                height: '120px',
                background: 'radial-gradient(circle, rgba(255, 193, 7, 0.15) 0%, transparent 70%)',
                pointerEvents: 'none'
              }} />

              {/* Left Column Content */}
              <div style={{ flex: 1, minWidth: 0, position: 'relative', zIndex: 2 }}>
                {/* VIP Club Membership Pill Badge */}
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  backgroundColor: 'rgba(255, 193, 7, 0.18)',
                  color: '#FFD54F',
                  border: '1px solid rgba(255, 193, 7, 0.45)',
                  padding: '3px 10px',
                  borderRadius: '9999px',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  marginBottom: '0.65rem'
                }}>
                  <Crown size={12} color="#FFD54F" />
                  <span>VIP CLUB MEMBERSHIP</span>
                </div>

                {/* Brand Logo: Cursive DrycleanPlus+ matching mobile app AppLogo */}
                <div style={{ display: 'flex', alignItems: 'baseline', lineHeight: 1, marginBottom: '0.45rem' }}>
                  <span style={{
                    fontFamily: "'Satisfy', cursive",
                    fontSize: '1.85rem',
                    fontWeight: 600,
                    fontStyle: 'italic',
                    color: '#ffffff',
                    letterSpacing: '0.01em'
                  }}>
                    Dryclean
                  </span>
                  <span style={{
                    fontFamily: "'Satisfy', cursive",
                    fontSize: '1.85rem',
                    fontWeight: 600,
                    fontStyle: 'italic',
                    color: '#EF4444',
                    marginLeft: '2px'
                  }}>
                    Plus
                  </span>
                  <span style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '1.55rem',
                    fontWeight: 900,
                    color: '#EF4444',
                    marginLeft: '1px'
                  }}>
                    +
                  </span>
                </div>

                {/* Tagline */}
                <p style={{
                  fontSize: '0.88rem',
                  color: 'rgba(255, 255, 255, 0.92)',
                  lineHeight: 1.42,
                  margin: '0 0 0.85rem 0'
                }}>
                  Skip the service fee for just <strong style={{ color: '#FFD54F' }}>£3.99 / month</strong> <span style={{ fontSize: '0.75rem', opacity: 0.82 }}>(or £2.99/mo billed annually)</span>
                </p>

                {/* Member Benefits List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.15rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.8rem', color: '#ffffff' }}>
                    <Check size={14} color="#8CF0BC" strokeWidth={2.5} />
                    <span>Free doorstep collection & delivery on every order</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.8rem', color: '#ffffff' }}>
                    <Check size={14} color="#8CF0BC" strokeWidth={2.5} />
                    <span>15% VIP discount on all dry cleaning & alterations</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.8rem', color: '#ffffff' }}>
                    <Check size={14} color="#8CF0BC" strokeWidth={2.5} />
                    <span>Priority morning & evening electric van slots</span>
                  </div>
                </div>

                {/* White Pill CTA Button (Matching app home screen: "Join now") */}
                <button
                  onClick={() => {
                    setIsPlusMember(!isPlusMember);
                    showToast(isPlusMember ? "DryClean Plus+ cancelled" : "Welcome to DryClean Plus+ VIP Club!");
                  }}
                  style={{
                    backgroundColor: '#ffffff',
                    color: isPlusMember ? '#10B981' : '#0F5BC4',
                    border: 'none',
                    padding: '0.62rem 1.65rem',
                    borderRadius: '22px',
                    fontWeight: 800,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(255, 255, 255, 0.35)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    transition: 'all 0.18s ease'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 6px 18px rgba(255, 255, 255, 0.5)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = '0 4px 14px rgba(255, 255, 255, 0.35)';
                  }}
                >
                  {isPlusMember ? (
                    <>
                      <Check size={15} color="#10B981" strokeWidth={3} />
                      <span>Active VIP Member</span>
                    </>
                  ) : (
                    <>
                      <Crown size={15} color="#0F5BC4" />
                      <span>Join now</span>
                    </>
                  )}
                </button>
              </div>

              {/* Right Graphic: Animated Washing Machine matching Mobile App Home Screen */}
              <div style={{ flexShrink: 0, position: 'relative', zIndex: 2 }}>
                <DrycleanWashingMachineGraphic width={120} height={136} />
              </div>
            </div>

          </div>

        </div>

      </main>

      {/* 3. MINIMAL SUB-FOOTER (Screenshot 4) */}
      <footer style={{
        borderTop: '1px solid #f1f5f9',
        padding: '1.75rem 1.5rem',
        backgroundColor: '#ffffff',
        fontSize: '0.82rem',
        color: '#64748b'
      }}>
        <div style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }} className="dash-footer-row">
          
          {/* Left Legal & Notice */}
          <div>
            <div style={{ marginBottom: '0.2rem', color: '#475569' }}>
              All rights reserved. © DryClean Plus 2026.
            </div>
            <div>
              By visiting this page you agree to our{' '}
              <a href="#" onClick={e => e.preventDefault()} style={{ color: '#0f172a', textDecoration: 'underline' }}>
                privacy policy
              </a>{' '}
              and{' '}
              <a href="#" onClick={e => e.preventDefault()} style={{ color: '#0f172a', textDecoration: 'underline' }}>
                terms & conditions
              </a>
            </div>
          </div>

          {/* Right Country Selector */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setIsCountryOpen(!isCountryOpen)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                backgroundColor: '#ffffff',
                border: '1px solid #cbd5e1',
                padding: '0.45rem 0.95rem',
                borderRadius: '9999px',
                fontSize: '0.82rem',
                fontWeight: 700,
                color: '#1e293b',
                cursor: 'pointer'
              }}
            >
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                backgroundColor: '#1E3A8A',
                color: '#ffffff',
                fontSize: '0.62rem',
                fontWeight: 900
              }}>UK</span>
              <span>{activeCountry}</span>
              <ChevronDown size={14} />
            </button>

            {isCountryOpen && (
              <div style={{
                position: 'absolute',
                bottom: '115%',
                right: 0,
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '10px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.12)',
                padding: '0.35rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.2rem',
                minWidth: '165px',
                zIndex: 10
              }}>
                {['United Kingdom', 'United States', 'Ireland', 'United Arab Emirates'].map((c, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setActiveCountry(c);
                      setIsCountryOpen(false);
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '0.45rem 0.75rem',
                      borderRadius: '6px',
                      border: 'none',
                      backgroundColor: activeCountry === c ? '#ecfdf5' : 'transparent',
                      color: activeCountry === c ? '#073B1B' : '#334155',
                      fontWeight: activeCountry === c ? 800 : 500,
                      cursor: 'pointer',
                      fontSize: '0.82rem'
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
          </div>

        </div>
      </footer>

      {/* 4. SLIDE-OUT RIGHT DRAWER MENU (Exact Match with Screenshot 1) */}
      {isDrawerOpen && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.45)',
            backdropFilter: 'blur(3px)',
            zIndex: 9999,
            display: 'flex',
            justifyContent: 'flex-end',
            animation: 'fadeIn 0.15s ease'
          }}
          onClick={() => setIsDrawerOpen(false)}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              width: '360px',
              maxWidth: '85vw',
              height: '100%',
              backgroundColor: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              padding: '1.75rem 1.5rem',
              boxShadow: '-10px 0 35px rgba(0,0,0,0.15)',
              animation: 'slideLeft 0.22s ease forwards',
              overflowY: 'auto'
            }}
          >
            {/* Top Close Button */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
              <button
                onClick={() => setIsDrawerOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#0f172a',
                  cursor: 'pointer',
                  padding: '4px'
                }}
                aria-label="Close Menu"
              >
                <X size={24} />
              </button>
            </div>

            {/* User Greeting with Avatar & Email */}
            <div style={{ marginBottom: '2rem', paddingLeft: '0.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.75rem' }}>
                {user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || user.name || "Customer"}
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid #FDE047',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                    }}
                  />
                ) : (
                  <div style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    backgroundColor: '#073B1B',
                    color: '#FDE047',
                    fontWeight: 900,
                    fontSize: '1.2rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 8px rgba(7, 59, 27, 0.25)'
                  }}>
                    {(user?.displayName || user?.name || user?.email || 'U')[0].toUpperCase()}
                  </div>
                )}
                <div>
                  <div style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 500 }}>
                    Hi,
                  </div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0f172a', fontFamily: "'Outfit', sans-serif" }}>
                    {user?.displayName || user?.name || "Customer"}
                  </div>
                  {user?.email && (
                    <div style={{ fontSize: '0.76rem', color: '#64748b' }}>
                      {user.email}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Main Menu Links (Screenshot 1) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', flex: 1 }}>
              
              {/* My Orders (Active Link) */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  setActiveTab('orders');
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  padding: '0.75rem 0.85rem',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: activeTab === 'orders' ? '#EFF6FF' : '#f8fafc',
                  color: activeTab === 'orders' ? '#1C61E4' : '#0f172a',
                  fontWeight: 800,
                  fontSize: '0.96rem',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <ShieldCheck size={20} color={activeTab === 'orders' ? '#1C61E4' : '#64748b'} />
                <span>My orders</span>
              </button>

              {/* Prices & Services */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  setActiveTab('services');
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  padding: '0.75rem 0.85rem',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: activeTab === 'services' ? '#EFF6FF' : 'transparent',
                  color: activeTab === 'services' ? '#1C61E4' : '#334155',
                  fontWeight: activeTab === 'services' ? 800 : 600,
                  fontSize: '0.96rem',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <Tag size={20} color={activeTab === 'services' ? '#1C61E4' : '#64748b'} />
                <span>Prices & Services</span>
              </button>

              {/* Repeat orders */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  openBookingWizard();
                  showToast("Re-ordered previous bag preferences!");
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  padding: '0.75rem 0.85rem',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: '#334155',
                  fontWeight: 600,
                  fontSize: '0.96rem',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <RotateCcw size={20} color="#64748b" />
                <span>Repeat orders</span>
              </button>

              {/* Section Subtitle */}
              <div style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                color: '#94a3b8',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginTop: '1.25rem',
                marginBottom: '0.35rem',
                paddingLeft: '0.85rem'
              }}>
                MEMBERSHIP & SAVINGS
              </div>

              {/* Subscriptions / VIP Club Membership */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  setIsVipModalOpen(true);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  padding: '0.75rem 0.85rem',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: isPlusMember ? '#FEF08A' : 'transparent',
                  color: isPlusMember ? '#073B1B' : '#334155',
                  fontWeight: isPlusMember ? 800 : 600,
                  fontSize: '0.96rem',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <Crown size={20} color={isPlusMember ? '#073B1B' : '#F59E0B'} />
                <span>{isPlusMember ? "VIP Plus+ (Active)" : "VIP Club Membership"}</span>
              </button>

              {/* Prepaid packs */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  setActiveTab('prepaid');
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  padding: '0.75rem 0.85rem',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: activeTab === 'prepaid' ? '#EFF6FF' : 'transparent',
                  color: activeTab === 'prepaid' ? '#1C61E4' : '#334155',
                  fontWeight: activeTab === 'prepaid' ? 800 : 600,
                  fontSize: '0.96rem',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <Package size={20} color={activeTab === 'prepaid' ? '#1C61E4' : '#64748b'} />
                <span>Prepaid packs</span>
              </button>

              {/* Promotions */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  setIsPromoModalOpen(true);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  padding: '0.75rem 0.85rem',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: '#334155',
                  fontWeight: 600,
                  fontSize: '0.96rem',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <Percent size={20} color="#64748b" />
                <span>Promotions & Vouchers</span>
              </button>

              {/* Section Subtitle */}
              <div style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                color: '#94a3b8',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginTop: '1.25rem',
                marginBottom: '0.35rem',
                paddingLeft: '0.85rem'
              }}>
                SUPPORT & POLICIES
              </div>

              {/* Help & FAQs */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  setIsFaqModalOpen(true);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  padding: '0.75rem 0.85rem',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: '#334155',
                  fontWeight: 600,
                  fontSize: '0.96rem',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <HelpCircle size={20} color="#64748b" />
                <span>Help & FAQs</span>
              </button>

              {/* Driver Support & Live Dispatch */}
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  setIsSupportModalOpen(true);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  padding: '0.75rem 0.85rem',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: '#334155',
                  fontWeight: 600,
                  fontSize: '0.96rem',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <Truck size={20} color="#64748b" />
                <span>Driver Support & Contact</span>
              </button>

            </div>

            {/* Bottom Log out Button */}
            <div style={{ paddingTop: '1.25rem', borderTop: '1px solid #f1f5f9', marginTop: '1rem' }}>
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  logoutUser();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem 0.85rem',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: '#fee2e2',
                  color: '#991b1b',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  width: '100%'
                }}
              >
                <LogOut size={18} />
                <span>Log out</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* PROMOTIONS & VOUCHERS MODAL (Triggered by 'See all') */}
      {isPromoModalOpen && (
        <div 
          onClick={() => setIsPromoModalOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.6)',
            backdropFilter: 'blur(4px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              padding: '2rem',
              maxWidth: '540px',
              width: '100%',
              boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.25)',
              border: '1px solid #E2E8F0',
              position: 'relative',
              maxHeight: '90vh',
              overflowY: 'auto'
            }}
          >
            {/* Modal Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.35rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  backgroundColor: '#FEF3C7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid #FDE68A'
                }}>
                  <Tag size={20} color="#D97706" />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.28rem', fontWeight: 900, color: '#0F172A', fontFamily: "'Outfit', sans-serif" }}>
                    Active Promotions & Vouchers
                  </h3>
                  <p style={{ margin: '0.15rem 0 0 0', fontSize: '0.82rem', color: '#64748B' }}>
                    Click any voucher to copy code and apply directly to your bag
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsPromoModalOpen(false)}
                style={{
                  background: '#F1F5F9',
                  border: 'none',
                  borderRadius: '50%',
                  width: '34px',
                  height: '34px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#64748B',
                  transition: 'background 0.15s ease'
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#E2E8F0'}
                onMouseLeave={e => e.currentTarget.style.background = '#F1F5F9'}
                aria-label="Close Promotions Modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Vouchers List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
              
              {/* Promo 1: DRYCLEAN10 */}
              <div style={{
                backgroundColor: '#F8FAFC',
                borderRadius: '16px',
                padding: '1.25rem',
                border: '1.5px solid #DBEAFE',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem'
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: '#FEF3C7', color: '#B45309', padding: '2px 8px', borderRadius: '999px', fontSize: '0.68rem', fontWeight: 800, marginBottom: '0.4rem' }}>
                    <Sparkles size={10} color="#D97706" />
                    <span>POPULAR OFFER</span>
                  </div>
                  <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '1.08rem', fontWeight: 900, color: '#0F172A' }}>
                    10% Off Mixed Wash & Fold
                  </h4>
                  <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.82rem', color: '#64748B' }}>
                    Valid on collection orders over £20. Code: <strong style={{ color: '#0F172A', fontFamily: 'monospace' }}>DRYCLEAN10</strong>
                  </p>
                </div>
                <button
                  onClick={() => {
                    handleClaimPromo('DRYCLEAN10');
                    setIsPromoModalOpen(false);
                  }}
                  style={{
                    backgroundColor: appliedPromo ? '#059669' : '#1C61E4',
                    color: '#ffffff',
                    border: 'none',
                    padding: '0.55rem 1.15rem',
                    borderRadius: '8px',
                    fontWeight: 800,
                    fontSize: '0.84rem',
                    cursor: 'pointer',
                    flexShrink: 0,
                    boxShadow: '0 2px 8px rgba(28, 97, 228, 0.25)'
                  }}
                >
                  {appliedPromo ? "Applied ✓" : "Apply to Bag"}
                </button>
              </div>

              {/* Promo 2: VIP 15% */}
              <div style={{
                backgroundColor: '#F8FAFC',
                borderRadius: '16px',
                padding: '1.25rem',
                border: '1.5px solid #E2E8F0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem'
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: '#EFF6FF', color: '#1C61E4', padding: '2px 8px', borderRadius: '999px', fontSize: '0.68rem', fontWeight: 800, marginBottom: '0.4rem' }}>
                    <Crown size={10} color="#1C61E4" />
                    <span>VIP CLUB EXCLUSIVE</span>
                  </div>
                  <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '1.08rem', fontWeight: 900, color: '#0F172A' }}>
                    15% Off All Dry Cleaning & Tailoring
                  </h4>
                  <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.82rem', color: '#64748B' }}>
                    Automatic 15% discount across all services for Plus+ members.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsPlusMember(true);
                    showToast("DryClean Plus+ 15% VIP discount activated!");
                    setIsPromoModalOpen(false);
                  }}
                  style={{
                    backgroundColor: '#0F172A',
                    color: '#ffffff',
                    border: 'none',
                    padding: '0.55rem 1.15rem',
                    borderRadius: '8px',
                    fontWeight: 800,
                    fontSize: '0.84rem',
                    cursor: 'pointer',
                    flexShrink: 0
                  }}
                >
                  {isPlusMember ? "Active VIP ✓" : "Activate VIP"}
                </button>
              </div>

              {/* Promo 3: Referral Discount */}
              <div style={{
                backgroundColor: '#FFF1F2',
                borderRadius: '16px',
                padding: '1.25rem',
                border: '1.5px solid #FFE4E6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem'
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: '#FFE4E6', color: '#E11D48', padding: '2px 8px', borderRadius: '999px', fontSize: '0.68rem', fontWeight: 800, marginBottom: '0.4rem' }}>
                    <Gift size={10} color="#E11D48" />
                    <span>FRIEND REFERRAL</span>
                  </div>
                  <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '1.08rem', fontWeight: 900, color: '#0F172A' }}>
                    Give 15%, Earn £15.00
                  </h4>
                  <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.82rem', color: '#64748B' }}>
                    Code: <strong style={{ color: '#1E3A8A', fontFamily: 'monospace' }}>{referralCode}</strong> — £15 credit credited on first order.
                  </p>
                </div>
                <button
                  onClick={() => {
                    handleCopyReferral();
                    setIsPromoModalOpen(false);
                  }}
                  style={{
                    backgroundColor: '#E11D48',
                    color: '#ffffff',
                    border: 'none',
                    padding: '0.55rem 1.15rem',
                    borderRadius: '8px',
                    fontWeight: 800,
                    fontSize: '0.84rem',
                    cursor: 'pointer',
                    flexShrink: 0
                  }}
                >
                  Copy & Share
                </button>
              </div>

            </div>

            {/* Bottom info */}
            <div style={{ marginTop: '1.35rem', textAlign: 'center' }}>
              <p style={{ margin: 0, fontSize: '0.78rem', color: '#94A3B8' }}>
                All claimed promo codes are automatically locked and calculated in your checkout bag.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* VIP CLUB MEMBERSHIP MODAL */}
      {isVipModalOpen && (
        <div 
          onClick={() => setIsVipModalOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(4px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          <div 
            onClick={e => e.stopPropagation()}
            style={{
              background: 'linear-gradient(135deg, #071A45 0%, #0F2B6B 60%, #1553D6 100%)',
              borderRadius: '24px',
              padding: '2rem',
              maxWidth: '500px',
              width: '100%',
              boxShadow: '0 25px 50px -12px rgba(2, 12, 40, 0.45)',
              border: '1.5px solid rgba(253, 224, 71, 0.35)',
              position: 'relative',
              color: '#ffffff'
            }}
          >
            {/* Top Close Button */}
            <button
              onClick={() => setIsVipModalOpen(false)}
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                background: 'rgba(255, 255, 255, 0.12)',
                border: 'none',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#ffffff'
              }}
            >
              <X size={18} />
            </button>

            {/* Header Badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              backgroundColor: 'rgba(253, 224, 71, 0.18)',
              color: '#FDE047',
              border: '1px solid rgba(253, 224, 71, 0.4)',
              padding: '0.25rem 0.75rem',
              borderRadius: '9999px',
              fontSize: '0.74rem',
              fontWeight: 800,
              letterSpacing: '0.06em',
              marginBottom: '0.85rem'
            }}>
              <Crown size={14} color="#FDE047" />
              <span>VIP CLUB MEMBERSHIP</span>
            </div>

            <h3 style={{ fontSize: '1.65rem', fontWeight: 900, margin: '0 0 0.45rem 0', fontFamily: "'Outfit', sans-serif" }}>
              DryClean Plus+
            </h3>

            <p style={{ fontSize: '0.9rem', color: '#E0F2FE', margin: '0 0 1.25rem 0', lineHeight: 1.5 }}>
              Skip service fees and enjoy effortless garment care for just <strong style={{ color: '#FDE047' }}>£3.99 / month</strong>.
            </p>

            {/* Benefits List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.86rem', color: '#ffffff' }}>
                <Check size={16} color="#8CF0BC" />
                <span>Free doorstep collection & delivery on every order</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.86rem', color: '#ffffff' }}>
                <Check size={16} color="#8CF0BC" />
                <span>15% VIP discount across all dry cleaning & laundry</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.86rem', color: '#ffffff' }}>
                <Check size={16} color="#8CF0BC" />
                <span>Priority morning & evening electric van dispatch slots</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.86rem', color: '#ffffff' }}>
                <Check size={16} color="#8CF0BC" />
                <span>Dedicated VIP concierge hotline & 24h turnaround</span>
              </div>
            </div>

            {/* Action CTA */}
            <button
              onClick={() => {
                setIsPlusMember(!isPlusMember);
                showToast(isPlusMember ? "VIP Plus+ membership cancelled" : "Welcome to DryClean Plus+ VIP Club!");
                setIsVipModalOpen(false);
              }}
              style={{
                width: '100%',
                backgroundColor: isPlusMember ? '#8CF0BC' : '#FDE047',
                color: '#073B1B',
                border: 'none',
                padding: '0.85rem',
                borderRadius: '12px',
                fontWeight: 900,
                fontSize: '0.96rem',
                cursor: 'pointer',
                boxShadow: '0 4px 16px rgba(0,0,0,0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                transition: 'all 0.15s ease'
              }}
            >
              {isPlusMember ? <Check size={17} /> : <Crown size={17} />}
              <span>{isPlusMember ? "Active Member (Click to Cancel)" : "Join VIP Club (£3.99/mo)"}</span>
            </button>
          </div>
        </div>
      )}

      {/* HELP & FAQS MODAL */}
      {isFaqModalOpen && (
        <div 
          onClick={() => setIsFaqModalOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(4px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          <div 
            onClick={e => e.stopPropagation()}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              padding: '2rem',
              maxWidth: '560px',
              width: '100%',
              boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.25)',
              border: '1px solid #E2E8F0',
              maxHeight: '88vh',
              overflowY: 'auto'
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <HelpCircle size={22} color="#1C61E4" />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 900, color: '#0F172A', fontFamily: "'Outfit', sans-serif" }}>
                    Frequently Asked Questions
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748B' }}>
                    Everything you need to know about DryClean Plus collections
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsFaqModalOpen(false)}
                style={{ background: '#F1F5F9', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#64748B' }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Q&A Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ backgroundColor: '#F8FAFC', padding: '1rem 1.15rem', borderRadius: '14px', border: '1px solid #E2E8F0' }}>
                <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#0F172A', marginBottom: '0.35rem' }}>
                  How does 1-Tap Quick Bag Booking work?
                </div>
                <div style={{ fontSize: '0.84rem', color: '#475569', lineHeight: 1.5 }}>
                  You don't need to count or select clothes in advance. Just select your pickup time! Our electric van collects your bag, and our London facility counts, inspects under HD cameras, and tags each item before generating your itemized invoice.
                </div>
              </div>

              <div style={{ backgroundColor: '#F8FAFC', padding: '1rem 1.15rem', borderRadius: '14px', border: '1px solid #E2E8F0' }}>
                <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#0F172A', marginBottom: '0.35rem' }}>
                  What is your delivery turnaround time?
                </div>
                <div style={{ fontSize: '0.84rem', color: '#475569', lineHeight: 1.5 }}>
                  Standard turnaround is 24 hours for everyday wash, iron and formal dry cleaning. Luxury items, large duvets and leather care are returned within 48 to 72 hours.
                </div>
              </div>

              <div style={{ backgroundColor: '#F8FAFC', padding: '1rem 1.15rem', borderRadius: '14px', border: '1px solid #E2E8F0' }}>
                <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#0F172A', marginBottom: '0.35rem' }}>
                  What payment options do you support?
                </div>
                <div style={{ fontSize: '0.84rem', color: '#475569', lineHeight: 1.5 }}>
                  You can pay our van driver on doorstep delivery using Chip & PIN / Contactless, or authorize your card online securely with £0 pre-authorization hold.
                </div>
              </div>

              <div style={{ backgroundColor: '#F8FAFC', padding: '1rem 1.15rem', borderRadius: '14px', border: '1px solid #E2E8F0' }}>
                <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#0F172A', marginBottom: '0.35rem' }}>
                  Which postcodes in London are covered?
                </div>
                <div style={{ fontSize: '0.84rem', color: '#475569', lineHeight: 1.5 }}>
                  We cover all Greater London postcodes including E, EC, N, NW, SE, SW, W, WC, BR, CR, DA, EN, HA, IG, KT, RM, SM, TW, and UB.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DRIVER SUPPORT & DISPATCH MODAL */}
      {isSupportModalOpen && (
        <div 
          onClick={() => setIsSupportModalOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(4px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          <div 
            onClick={e => e.stopPropagation()}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              padding: '2rem',
              maxWidth: '500px',
              width: '100%',
              boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.25)',
              border: '1px solid #E2E8F0'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Truck size={22} color="#059669" />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 900, color: '#0F172A', fontFamily: "'Outfit', sans-serif" }}>
                    Driver & Customer Dispatch
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748B' }}>
                    Live support for active van collections and route assistance
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsSupportModalOpen(false)}
                style={{ background: '#F1F5F9', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#64748B' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* Phone dispatch */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', backgroundColor: '#F8FAFC', borderRadius: '14px', border: '1px solid #E2E8F0' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '50%', backgroundColor: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Phone size={20} color="#1C61E4" />
                </div>
                <div>
                  <div style={{ fontSize: '0.76rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>Dispatch Hotline</div>
                  <a href="tel:02080642468" style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0F172A', textDecoration: 'none' }}>
                    020 8064 2468
                  </a>
                </div>
              </div>

              {/* Operating hours */}
              <div style={{ padding: '1rem', backgroundColor: '#F8FAFC', borderRadius: '14px', border: '1px solid #E2E8F0' }}>
                <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#0F172A', marginBottom: '0.25rem' }}>
                  Electric Van Operating Hours
                </div>
                <div style={{ fontSize: '0.84rem', color: '#64748B' }}>
                  Monday – Sunday: 07:00 – 22:00 (London Central Time)
                </div>
              </div>

              {/* Facility address */}
              <div style={{ padding: '1rem', backgroundColor: '#F8FAFC', borderRadius: '14px', border: '1px solid #E2E8F0' }}>
                <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#0F172A', marginBottom: '0.25rem' }}>
                  Central London Cleaning Facility
                </div>
                <div style={{ fontSize: '0.84rem', color: '#64748B' }}>
                  Unit 4, Falcon Business Centre, London, United Kingdom
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CSS Animations and Responsiveness */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideLeft {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes spinSunburst {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .sunburst-rays-spin {
          animation: spinSunburst 28s linear infinite;
        }

        @media (max-width: 860px) {
          .dash-grid-layout {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .dash-header-hide-sm {
            display: none !important;
          }
          .dash-main-container {
            padding: 1.5rem 1.15rem 3rem 1.15rem !important;
          }
          .dash-footer-row {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
            gap: 0.85rem !important;
          }
        }
      `}</style>

    </div>
  );
}
