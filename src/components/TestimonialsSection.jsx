import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';

export default function TestimonialsSection() {
  const scrollRef = useRef(null);

  const reviews = [
    {
      rating: 5,
      verified: true,
      title: "Excellent service!",
      snippet: "Excellent service! So easy to organise collection. Great driver communication and fresh smell.",
      author: "Kathryn",
      timeAgo: "2 days ago"
    },
    {
      rating: 5,
      verified: true,
      title: "Flawless shirt pressing",
      snippet: "Washed & ironed 10 work shirts. Creases were razor sharp and delivered on wooden hangers within 24h.",
      author: "Delia",
      timeAgo: "2 days ago"
    },
    {
      rating: 5,
      verified: true,
      title: "Very efficient service",
      snippet: "Very efficient service. Everything clean, spotless king duvet and zero chemical odor.",
      author: "Daniel Purchase",
      timeAgo: "3 days ago"
    },
    {
      rating: 5,
      verified: true,
      title: "Impressed!",
      snippet: "The laundry always comes clean, folded so nicely and stacked neatly in the smart eco bag.",
      author: "Hillside Neighborhood",
      timeAgo: "3 days ago"
    },
    {
      rating: 5,
      verified: true,
      title: "Super fast turnaround",
      snippet: "The service was a lot faster than I thought. 6-hour express collection saved my weekend trip.",
      author: "Consumer",
      timeAgo: "3 days ago"
    },
    {
      rating: 5,
      verified: true,
      title: "Best dry cleaners in town",
      snippet: "Took out a tough red wine stain from my designer silk dress. Truly artisan master care.",
      author: "Marcus V.",
      timeAgo: "4 days ago"
    },
    {
      rating: 5,
      verified: true,
      title: "Eco friendly & hassle free",
      snippet: "Love that they use zero-emission electric vans and organic wet cleaning instead of toxic chemicals.",
      author: "Sarah Jenkins",
      timeAgo: "5 days ago"
    },
    {
      rating: 5,
      verified: true,
      title: "Great communication",
      snippet: "Live SMS updates and GPS tracking of the driver made the collection completely effortless.",
      author: "Tom H.",
      timeAgo: "6 days ago"
    }
  ];

  const handleScrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -240, behavior: 'smooth' });
    }
  };

  const handleScrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 240, behavior: 'smooth' });
    }
  };

  return (
    <section id="testimonials" style={{ backgroundColor: '#ffffff', padding: '2.75rem 0 3rem 0' }}>
      <div className="container" style={{ maxWidth: '1240px' }}>
        
        {/* Section Heading */}
        <h2 style={{
          textAlign: 'center',
          fontSize: 'clamp(22px, 2.5vw, 30px)',
          fontWeight: 900,
          color: '#0f172a',
          lineHeight: 1.2,
          marginBottom: '1.5rem',
          fontFamily: 'var(--font-heading)'
        }}>
          Trustpilot reviews
        </h2>

        {/* Smooth Horizontal Scroll Track with Controls */}
        <div style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          marginBottom: '1.5rem'
        }}>
          
          {/* Left Arrow Button */}
          <button
            onClick={handleScrollLeft}
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              backgroundColor: '#ffffff',
              border: '1.5px solid #cbd5e1',
              color: '#334155',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)',
              transition: 'all 0.15s ease',
              zIndex: 2
            }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = '#073B1B';
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.borderColor = '#073B1B';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = '#ffffff';
              e.currentTarget.style.color = '#334155';
              e.currentTarget.style.borderColor = '#cbd5e1';
            }}
            aria-label="Scroll reviews left"
          >
            <ChevronLeft size={18} strokeWidth={2.5} />
          </button>

          {/* Smooth Scrollable Cards Container */}
          <div
            ref={scrollRef}
            style={{
              display: 'flex',
              gap: '0.75rem',
              overflowX: 'auto',
              scrollSnapType: 'x mandatory',
              scrollBehavior: 'smooth',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              padding: '4px 2px'
            }}
            className="trustpilot-scroll-container"
          >
            {reviews.map((item, idx) => (
              <div
                key={idx}
                style={{
                  flex: '0 0 225px',
                  scrollSnapAlign: 'start',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '10px',
                  padding: '0.85rem 0.95rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '135px',
                  boxShadow: '0 2px 5px rgba(0, 0, 0, 0.02)',
                  transition: 'all 0.15s ease'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = '#ffffff';
                  e.currentTarget.style.borderColor = '#073B1B';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(7, 59, 27, 0.06)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = '#f8fafc';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.02)';
                }}
              >
                <div>
                  {/* Top 5 Green Square Stars + Verified Badge */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                    <div style={{ display: 'flex', gap: '2px' }}>
                      {[...Array(item.rating)].map((_, i) => (
                        <div
                          key={i}
                          style={{
                            width: '15px',
                            height: '15px',
                            backgroundColor: '#00b67a',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: '2px'
                          }}
                        >
                          <svg width="9" height="9" viewBox="0 0 24 24" fill="#ffffff">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                          </svg>
                        </div>
                      ))}
                    </div>

                    {item.verified && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '2px', fontSize: '0.68rem', color: '#64748b', fontWeight: 600 }}>
                        <div style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          backgroundColor: '#cbd5e1',
                          color: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <Check size={7} strokeWidth={3} />
                        </div>
                        <span>Verified</span>
                      </div>
                    )}
                  </div>

                  {/* Title */}
                  <h4 style={{
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    color: '#0f172a',
                    margin: 0,
                    marginBottom: '0.25rem',
                    lineHeight: 1.25,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}>
                    {item.title}
                  </h4>

                  {/* Snippet (2-line clamped compact text) */}
                  <p style={{
                    fontSize: '0.74rem',
                    color: '#475569',
                    lineHeight: 1.35,
                    margin: 0,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}>
                    "{item.snippet}"
                  </p>
                </div>

                {/* Author & Time */}
                <div style={{
                  fontSize: '0.68rem',
                  color: '#94a3b8',
                  fontWeight: 500,
                  borderTop: '1px solid #f1f5f9',
                  paddingTop: '0.35rem',
                  marginTop: '0.35rem'
                }}>
                  {item.author}, {item.timeAgo}
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={handleScrollRight}
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              backgroundColor: '#ffffff',
              border: '1.5px solid #cbd5e1',
              color: '#334155',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)',
              transition: 'all 0.15s ease',
              zIndex: 2
            }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = '#073B1B';
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.borderColor = '#073B1B';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = '#ffffff';
              e.currentTarget.style.color = '#334155';
              e.currentTarget.style.borderColor = '#cbd5e1';
            }}
            aria-label="Scroll reviews right"
          >
            <ChevronRight size={18} strokeWidth={2.5} />
          </button>
        </div>

        {/* Bottom Trustpilot Rating Attribution */}
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: '0.78rem',
            color: '#475569',
            marginBottom: '0.2rem'
          }}>
            Rated <strong style={{ color: '#0f172a' }}>4.9 / 5</strong> based on <span style={{ textDecoration: 'underline', color: '#0f172a', fontWeight: 700 }}>13,844 reviews</span>. Showing our 4 & 5 star reviews.
          </div>

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.3rem',
            fontSize: '0.88rem',
            fontWeight: 800,
            color: '#00b67a'
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#00b67a">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span style={{ color: '#0f172a', letterSpacing: '-0.02em', fontFamily: 'var(--font-heading)' }}>Trustpilot</span>
          </div>
        </div>

      </div>

      <style>{`
        .trustpilot-scroll-container::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
