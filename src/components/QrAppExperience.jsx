import React, { useEffect, useMemo } from 'react';
import DrycleanPlusLogo from './DrycleanPlusLogo';
import { useCart } from '../context/CartContext';

const APP_STORE_URL = 'https://apps.apple.com/app/id6797293315';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.drycleanplus.service.uk.app';

function detectMobileOS() {
  if (typeof navigator === 'undefined') return 'other';
  const ua = navigator.userAgent || '';
  if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
    return 'ios';
  }
  if (/Android/i.test(ua)) return 'android';
  return 'other';
}

export default function QrAppExperience() {
  const { navigateTo } = useCart();
  const platform = useMemo(() => detectMobileOS(), []);

  useEffect(() => {
    if (platform === 'ios') {
      window.location.replace(APP_STORE_URL);
    } else if (platform === 'android') {
      window.location.replace(PLAY_STORE_URL);
    }
  }, [platform]);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(160deg, #092168 0%, #1553D6 100%)',
        padding: '24px',
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '410px',
          background: '#ffffff',
          borderRadius: '28px',
          padding: '32px 24px',
          textAlign: 'center',
          boxShadow: '0 24px 60px rgba(4, 15, 48, 0.38)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '18px' }}>
          <DrycleanPlusLogo size="md" />
        </div>
        <h1 style={{ margin: '0 0 8px', fontSize: '22px', fontWeight: 800, color: '#0B1F5B', fontFamily: 'Outfit, sans-serif' }}>
          Get the DrycleanPlus+ App
        </h1>
        <p style={{ margin: '0 0 24px', fontSize: '14px', color: '#475569', lineHeight: 1.5 }}>
          {platform === 'ios'
            ? 'Opening the Apple App Store…'
            : platform === 'android'
            ? 'Opening Google Play Store…'
            : 'Choose your device below to download the official DrycleanPlus+ mobile app.'}
        </p>
        <div style={{ display: 'grid', gap: '12px' }}>
          <a
            href={APP_STORE_URL}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '52px',
              borderRadius: '14px',
              background: '#0B132B',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: '15px',
              textDecoration: 'none',
            }}
          >
             Download on the App Store
          </a>
          <a
            href={PLAY_STORE_URL}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '52px',
              borderRadius: '14px',
              background: '#1553D6',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: '15px',
              textDecoration: 'none',
            }}
          >
            ▶ Get it on Google Play
          </a>
        </div>
        <button
          type="button"
          onClick={() => navigateTo('home')}
          style={{
            marginTop: '20px',
            border: 0,
            background: 'none',
            color: '#64748B',
            fontSize: '13px',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Visit www.drycleanplus.co.uk →
        </button>
      </div>
    </div>
  );
}
