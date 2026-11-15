import React, { useState } from 'react';
import { Sparkles, Share2, Copy, Check, MessageCircle, ShoppingBag, Wallet } from 'lucide-react';
import { useCart } from '../../context/CartContext';

/* Signature realistic 3D glossy gift box (kept from the original DrycleanPlus dashboard) */
function GiftBox3D({ size = 125 }) {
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

export default function ReferralCard() {
  const { user, showToast } = useCart();
  const code = user?.referralCode || 'DC-LPU2';
  const [copied, setCopied] = useState(false);
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const msg = `Get 15% off your first DrycleanPlus order with my code ${code}!`;

  const copy = async () => {
    try { await navigator.clipboard?.writeText(code); } catch (e) { /* clipboard blocked */ }
    setCopied(true); showToast(`Referral code ${code} copied`); setTimeout(() => setCopied(false), 2200);
  };
  const share = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: 'DrycleanPlus', text: msg, url: origin }); return; } catch (e) { if (e?.name === 'AbortError') return; }
    }
    copy();
  };

  return (
    <section className="dc-ref" aria-label="Refer a friend">
      <div className="dc-ref-top">
        <div>
          <span className="dc-pill" style={{ background: '#fff', color: '#E11D48', border: '1px solid #FECDD3', display: 'inline-flex', alignItems: 'center', gap: 5 }}><Sparkles size={12} />Give 15%, Get £15</span>
          <h3>Refer a friend</h3>
          <p>Your friend gets <b style={{ color: '#0f172a' }}>15% off</b> with <b style={{ color: '#1E3A8A' }}>{code}</b> — you earn <b style={{ color: '#E11D48' }}>£15.00</b> on their first order!</p>
        </div>
        <div className="dc-ref-art"><GiftBox3D size={128} /></div>
      </div>

      <div className="dc-ref-steps">
        {[[Share2, 'Share your code'], [ShoppingBag, 'Friend gets 15% off'], [Wallet, 'You earn £15']].map(([I, t], i) => (
          <div key={t}><i><I size={15} color="#E11D48" /></i>{i + 1}. {t}</div>))}
      </div>

      <div className="dc-ref-code" role="button" tabIndex={0} onClick={copy} onKeyDown={(e) => e.key === 'Enter' && copy()} title="Tap to copy your referral code">
        <div><small>YOUR REFERRAL CODE</small><b>{code}</b></div>
        <span className="dc-btn" style={{ padding: '.5rem .9rem', background: copied ? '#059669' : undefined }}>{copied ? <Check size={15} /> : <Copy size={15} />}{copied ? 'Copied' : 'Copy'}</span>
      </div>

      <div className="dc-ref-actions">
        <button className="dc-btn" style={{ background: 'linear-gradient(135deg,#1E3A8A,#1245B5)' }} onClick={share}><Share2 size={16} />Invite friends</button>
        <a className="dc-btn" style={{ background: 'linear-gradient(135deg,#22c55e,#16a34a)', textDecoration: 'none', boxShadow: '0 6px 16px rgba(22,163,74,.3)' }} href={`https://wa.me/?text=${encodeURIComponent(`${msg} ${origin}`)}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} />WhatsApp</a>
      </div>
    </section>
  );
}
