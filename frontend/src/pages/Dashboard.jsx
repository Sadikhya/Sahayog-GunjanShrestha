import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const donors = [
  { id: 1, name: 'TechCorp Nepal', contribution: '$50,000+', logo: '🏢' },
  { id: 2, name: 'Global Aid Solutions', contribution: '$35,000+', logo: '🌍' },
  { id: 3, name: 'Himalayan Trust', contribution: '$25,000+', logo: '🏔️' },
  { id: 4, name: 'Eco Builders', contribution: '$20,000+', logo: '🏗️' },
  { id: 5, name: 'Bright Future Org', contribution: '$15,000+', logo: '🌟' },
];

// Handle local development where scanning a QR code with 'localhost' from a phone would fail
const qrBaseUrl = window.location.hostname === 'localhost' ? 'http://192.168.40.250:5173' : window.location.origin;
const qrDataUrl = encodeURIComponent(qrBaseUrl + '/gallery');

const QRPopup = ({ onClose, onNavigate }) => {
  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-content" onClick={e => e.stopPropagation()} style={{ padding: '40px', maxWidth: '500px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '24px' }}>Scan to Discover</h2>
        <div style={{ background: 'white', padding: '16px', borderRadius: '12px', display: 'inline-block', marginBottom: '24px' }}>
          <img 
            src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${qrDataUrl}`} 
            alt="Expanded QR Code" 
            style={{ width: '250px', height: '250px', display: 'block' }} 
          />
        </div>
        <button 
          onClick={onNavigate} 
          className="btn btn-primary" 
          style={{ width: '100%', padding: '16px', fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '1px' }}
        >
          Open the QR Code
        </button>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const [liveDonors, setLiveDonors] = useState([]);
  const [siteSettings, setSiteSettings] = useState({
    lives_reached: '12,500+',
    total_raised: '$245,000',
    active_volunteers: '340',
    projects_completed: '42'
  });
  const [showQRModal, setShowQRModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://${window.location.hostname}:5000/api/settings`)
      .then(res => res.json())
      .then(data => {
        if (data.lives_reached) setSiteSettings(data);
      })
      .catch(err => console.error('Failed to fetch settings:', err));

    fetch(`http://${window.location.hostname}:5000/api/donations`)
      .then(res => res.json())
      .then(data => {
        if (data.donations) setLiveDonors(data.donations);
      })
      .catch(err => console.error('Failed to fetch live donors:', err));
  }, []);

  return (
    <div className="page-container">
      <Navbar />
      <div className="content-wrapper">
        <header className="hero-section glass-panel" style={{ textAlign: 'center' }}>
          <h1 className="dash-title">Welcome to SAHAYOG</h1>
          <p className="hero-text">
            SAHAYOG is a premier non-profit organization dedicated to bringing hope and resources to distressed communities across Nepal.
            By connecting generous donors with local volunteers, we facilitate immediate relief and long-term development initiatives.
            Our platform bridges the gap between those who want to help and those who desperately need it.
          </p>

          <div style={{ 
            marginTop: '32px', 
            padding: '24px', 
            background: 'rgba(203, 203, 203, 0.2)', 
            borderRadius: '16px',
            border: '1px solid rgba(74, 74, 74, 0.1)',
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}>
            <div style={{ background: 'white', padding: '8px', borderRadius: '8px', marginBottom: '16px' }}>
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${qrDataUrl}`} 
                alt="Mini QR Code" 
                style={{ width: '100px', height: '100px', display: 'block' }} 
              />
            </div>
            <button 
              onClick={() => setShowQRModal(true)} 
              className="link" 
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.1rem', padding: '0', textTransform: 'uppercase', fontWeight: '800' }}
            >
              View QR
            </button>
          </div>
        </header>

        <div className="dashboard-grid" style={{ marginTop: '48px' }}>
          <section className="analytics-section glass-panel">
            <h2>Our Impact (Analytics)</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Lives Reached</h3>
                <p className="stat-value">{siteSettings.lives_reached}</p>
              </div>
              <div className="stat-card">
                <h3>Total Raised</h3>
                <p className="stat-value">{siteSettings.total_raised}</p>
              </div>
              <div className="stat-card">
                <h3>Active Volunteers</h3>
                <p className="stat-value">{siteSettings.active_volunteers}</p>
              </div>
              <div className="stat-card">
                <h3>Projects Completed</h3>
                <p className="stat-value">{siteSettings.projects_completed}</p>
              </div>
            </div>
          </section>

          <section className="donors-section glass-panel">
            <h2>Top Donor Companies</h2>
            <div className="donors-list">
              {donors.map(donor => (
                <div key={donor.id} className="donor-card">
                  <div className="donor-logo">{donor.logo}</div>
                  <div className="donor-info">
                    <h4>{donor.name}</h4>
                    <span className="contribution">{donor.contribution}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="live-donors-section glass-panel" style={{ marginTop: '32px' }}>
          <h2>Individual Donors (Live)</h2>
          {liveDonors.length === 0 ? (
            <p className="text-muted" style={{ marginTop: '16px', color: 'var(--text-muted)' }}>No individual donations yet. Be the first to donate!</p>
          ) : (
            <div className="live-donors-list" style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '24px' }}>
              {liveDonors.map(donor => (
                <div key={donor.id} className="live-donor-card" style={{ padding: '20px', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div className="live-donor-info">
                    <h4 style={{ margin: '0 0 8px 0', fontSize: '1.2rem' }}>{donor.name}</h4>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>📍 {donor.address}</span>
                  </div>
                  <div className="live-donor-amount" style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--secondary)' }}>
                    {donor.currency === '$' ? '$' : 'NPR '} {donor.amount}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
      
      {showQRModal && (
        <QRPopup 
          onClose={() => setShowQRModal(false)} 
          onNavigate={() => {
            setShowQRModal(false);
            navigate('/gallery');
          }} 
        />
      )}
    </div>
  );
};

export default Dashboard;
