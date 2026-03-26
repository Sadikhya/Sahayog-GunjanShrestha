import React from 'react';
import Navbar from '../components/Navbar';

const Gallery = () => {
  const images = [
    '/src/assets/suffer1.jpg',
    '/src/assets/suffer2.jpg',
    '/src/assets/suffer3.jpg',
    '/src/assets/suffer4.jpg',
    '/src/assets/suffer5.jpg',
    '/src/assets/suffer6.jpg',
    '/src/assets/suffer7.jpg',
    '/src/assets/suffer8.jpg',
    '/src/assets/suffer9.jpg'
  ];

  return (
    <div className="page-container">
      <Navbar />
      <div className="content-wrapper">
        <div className="glass-panel text-center" style={{ padding: '40px' }}>
          <h1 className="dash-title" style={{ fontSize: '3rem', textTransform: 'uppercase', marginBottom: '40px' }}>
            WORLD IS SUFFERING
          </h1>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '24px',
            marginTop: '32px'
          }}>
            {images.map((src, index) => (
              <div 
                key={index} 
                style={{
                  aspectRatio: '1',
                  background: 'rgba(203, 203, 203, 0.3)',
                  border: '1px solid rgba(74, 74, 74, 0.1)',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden'
                }}
              >
                {src ? (
                  <img 
                    src={src} 
                    alt={`Suffering image ${index + 1}`} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                ) : (
                  <span style={{ color: 'var(--text-muted)' }}>Empty Slot</span>
                )}
              </div>
            ))}
          </div>

          <div style={{ marginTop: '48px', padding: '0 24px' }}>
            <p style={{ 
              fontSize: '1.2rem', 
              lineHeight: '1.8', 
              color: 'var(--text-main)', 
              fontWeight: '400',
              fontStyle: 'italic',
              maxWidth: '900px',
              margin: '0 auto'
            }}>
              "Every small act of kindness has the power to change a life, and your donation can be that turning point for someone in need. Imagine being the reason a child gets an education, a family finds shelter, or a patient receives life-saving care. When you give, you’re not just offering money—you’re offering hope, dignity, and a chance for a better future. The impact of your generosity reaches far beyond what you can see, creating a ripple effect of compassion and positive change. You don’t need to give a lot to make a difference—what matters is the intention to help. Today, you have the opportunity to be someone’s miracle."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
