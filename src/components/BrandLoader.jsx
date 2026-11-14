import React, { useState, useEffect } from 'react';

export default function BrandLoader({ message = "Loading organic detergent ..." }) {
  const [currentText, setCurrentText] = useState(message);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentText("Preparing your clean experience ...");
    }, 1250);
    return () => clearTimeout(timer);
  }, [message]);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: '#ffffff',
      zIndex: 99999,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      animation: 'fadeInLoader 0.25s ease forwards'
    }}>
      
      {/* Animated Brand DC Shape Loader (Exact Benchmark Style) */}
      <div style={{ position: 'relative', width: '100px', height: '100px', marginBottom: '2.25rem' }}>
        
        {/* Outline Base Shape */}
        <div style={{
          width: '100%',
          height: '100%',
          borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
          border: '5px solid #1C61E4', // Royal Blue brand outline matching DrycleanPlus app
          backgroundColor: 'transparent',
          position: 'relative',
          overflow: 'hidden',
          animation: 'pulseScale 1.8s ease-in-out infinite',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 10px 30px rgba(28, 97, 228, 0.25)'
        }}>
          {/* Liquid Wave Filling Effect */}
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '100%',
            background: 'linear-gradient(180deg, rgba(125, 220, 255, 0.6) 0%, rgba(28, 97, 228, 0.95) 100%)',
            animation: 'fillLiquid 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite alternate',
            borderRadius: '25% 65% 65% 25% / 25% 25% 65% 65%'
          }} />

          {/* Center DC Mark */}
          <span style={{
            position: 'relative',
            zIndex: 3,
            fontSize: '1.85rem',
            fontWeight: 900,
            fontFamily: 'Inter, sans-serif',
            color: '#ffffff',
            letterSpacing: '-0.04em',
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)'
          }}>
            DC
          </span>
        </div>

        {/* Ambient Ring Glow */}
        <div style={{
          position: 'absolute',
          top: '-10px',
          left: '-10px',
          right: '-10px',
          bottom: '-10px',
          borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
          border: '2.5px solid rgba(28, 97, 228, 0.35)',
          animation: 'ringPulse 1.8s ease-out infinite',
          pointerEvents: 'none'
        }} />
      </div>

      {/* Loading Detergent Text with Animated Ellipsis */}
      <div style={{
        fontSize: '1.25rem',
        fontWeight: 700,
        color: '#0f172a',
        fontFamily: 'var(--font-heading)',
        letterSpacing: '-0.01em',
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        transition: 'opacity 0.2s ease'
      }}>
        <span>{currentText}</span>
      </div>

      {/* CSS Keyframe Animations */}
      <style>{`
        @keyframes fadeInLoader {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes pulseScale {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        @keyframes ringPulse {
          0% {
            transform: scale(1);
            opacity: 0.8;
          }
          100% {
            transform: scale(1.3);
            opacity: 0;
          }
        }
        @keyframes fillLiquid {
          0% {
            transform: translateY(75%);
          }
          100% {
            transform: translateY(15%);
          }
        }
      `}</style>
    </div>
  );
}
