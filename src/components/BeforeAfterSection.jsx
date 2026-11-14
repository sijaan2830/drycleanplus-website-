import React, { useState, useRef } from 'react';
import { Sparkles, ArrowLeftRight, CheckCircle2, ShieldCheck, Clock } from 'lucide-react';
import { beforeAfterComparison } from '../data/servicesData';
import { useCart } from '../context/CartContext';

export default function BeforeAfterSection() {
  const { openBookingWizard } = useCart();
  const [selectedCaseIdx, setSelectedCaseIdx] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const isDragging = useRef(false);
  const containerRef = useRef(null);

  const currentCase = beforeAfterComparison[selectedCaseIdx];

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    percentage = Math.max(0, Math.min(100, percentage));
    setSliderPosition(percentage);
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <section 
      id="before-after" 
      style={{ 
        background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
        padding: '3.5rem 0',
        borderTop: '1px solid #e2e8f0',
        borderBottom: '1px solid #e2e8f0'
      }}
    >
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 1.85rem auto' }}>
          <div className="section-badge emerald" style={{ marginBottom: '0.65rem' }}>
            <Sparkles size={13} /> Proven Results
          </div>
          <h2 className="section-title" style={{ fontSize: 'clamp(26px, 3.2vw, 38px)', marginBottom: '0.5rem' }}>
            Stain Removal & Garment Restoration
          </h2>
          <p className="section-subtitle" style={{ fontSize: '0.95rem', margin: 0 }}>
            Slide left/right to inspect how our 100% perc-free enzyme treatments restore fabrics to showroom condition.
          </p>
        </div>

        {/* Case Selector Tabs */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.5rem',
          flexWrap: 'wrap',
          marginBottom: '1.5rem'
        }}>
          {beforeAfterComparison.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => {
                setSelectedCaseIdx(idx);
                setSliderPosition(50);
              }}
              style={{
                padding: '0.65rem 1.15rem',
                borderRadius: 'var(--radius-full)',
                border: selectedCaseIdx === idx ? '2px solid #0284c7' : '1px solid #e2e8f0',
                backgroundColor: selectedCaseIdx === idx ? '#f0f9ff' : '#ffffff',
                color: selectedCaseIdx === idx ? '#0369a1' : '#475569',
                fontWeight: 700,
                fontSize: '0.88rem',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Comparison Interactive Box */}
        <div style={{
          maxWidth: '840px',
          margin: '0 auto',
          backgroundColor: '#ffffff',
          borderRadius: '20px',
          padding: '1.25rem',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid #e2e8f0'
        }}>
          
          {/* Header Info */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem',
            marginBottom: '1rem',
            paddingBottom: '0.85rem',
            borderBottom: '1px solid #f1f5f9'
          }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>
                {currentCase.title}
              </h3>
              <div style={{ fontSize: '0.82rem', color: '#0284c7', fontWeight: 600 }}>
                Treatment: {currentCase.service}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="badge badge-emerald">
                <Clock size={11} /> {currentCase.turnaround}
              </span>
              <span className="badge badge-blue">
                <ShieldCheck size={11} /> Zero Fabric Stress
              </span>
            </div>
          </div>

          {/* Interactive Dragging Slider Container */}
          <div
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchStart={(e) => {
              isDragging.current = true;
              if (e.touches.length > 0) handleMove(e.touches[0].clientX);
            }}
            onTouchEnd={() => { isDragging.current = false; }}
            onTouchMove={handleTouchMove}
            style={{
              position: 'relative',
              width: '100%',
              height: 'clamp(260px, 50vw, 380px)',
              borderRadius: '14px',
              overflow: 'hidden',
              userSelect: 'none',
              cursor: 'ew-resize',
              touchAction: 'none'
            }}
          >
            {/* After Image */}
            <div style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
              <img
                src={currentCase.afterImg}
                alt="After Professional Cleaning"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
              <div style={{
                position: 'absolute',
                top: '0.85rem',
                right: '0.85rem',
                backgroundColor: 'rgba(5, 150, 105, 0.92)',
                color: '#ffffff',
                backdropFilter: 'blur(6px)',
                padding: '0.3rem 0.75rem',
                borderRadius: '6px',
                fontSize: '0.75rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                <CheckCircle2 size={13} /> AFTER: Restored
              </div>
            </div>

            {/* Before Image (Clipped) */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              bottom: 0,
              width: `${sliderPosition}%`,
              overflow: 'hidden',
              borderRight: '3px solid #ffffff'
            }}>
              <div style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%', height: '100%' }}>
                <img
                  src={currentCase.beforeImg}
                  alt="Before Cleaning"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'sepia(30%) brightness(88%)'
                  }}
                />
              </div>

              <div style={{
                position: 'absolute',
                top: '0.85rem',
                left: '0.85rem',
                backgroundColor: 'rgba(225, 29, 72, 0.92)',
                color: '#ffffff',
                backdropFilter: 'blur(6px)',
                padding: '0.3rem 0.75rem',
                borderRadius: '6px',
                fontSize: '0.75rem',
                fontWeight: 700
              }}>
                BEFORE: Deep Stain
              </div>
            </div>

            {/* Divider Handle */}
            <div style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${sliderPosition}%`,
              transform: 'translateX(-50%)',
              width: '4px',
              backgroundColor: '#ffffff',
              boxShadow: '0 0 10px rgba(0,0,0,0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none'
            }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: '#ffffff',
                boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0284c7',
                border: '2px solid #0284c7'
              }}>
                <ArrowLeftRight size={16} />
              </div>
            </div>

          </div>

          {/* Slider Helper & CTA */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '1.25rem',
            paddingTop: '1rem',
            borderTop: '1px solid #f1f5f9',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600 }}>
              ← Slide left to view AFTER • Slide right for BEFORE →
            </div>

            <button
              onClick={() => openBookingWizard()}
              className="btn btn-primary btn-sm"
              style={{ fontWeight: 700, padding: '0.55rem 1.15rem' }}
            >
              Restore Your Garments
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
