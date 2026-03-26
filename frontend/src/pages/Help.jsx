import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

const MessagePopup = ({ message, onClose }) => (
  <div className="popup-overlay" onClick={onClose}>
    <div className="popup-content" onClick={e => e.stopPropagation()}>
      <div className="popup-icon" style={{ background: 'var(--text-main)' }}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
      </div>
      <div className="popup-text" style={{ textAlign: 'center', fontSize: '1.2rem', color: 'var(--text-main)' }}>{message}</div>
      <button className="btn btn-primary" onClick={onClose} style={{ marginTop: '16px', padding: '10px 24px', width: 'auto' }}>Close</button>
    </div>
  </div>
);

const Help = () => {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="page-container">
      <Navbar />
      <div className="content-wrapper">
        <div className="glass-panel text-center">
          <h1 className="dash-title">How can we help you?</h1>
          <p className="subtitle" style={{ fontSize: '1.1rem' }}>Whether you're looking to donate, volunteer, or partner with us, everything you need is right here.</p>

          <div className="help-grid">
            <div className="help-card">
              <div className="help-icon">💸</div>
              <h3>Make a Donation</h3>
              <p>
                Our secure digital platform allows fast and easy contributions via <b>US Dollar Cards</b> and <b>eSewa (NPR)</b>.
                Every cent goes directly to verified community projects.
              </p>
              <Link to="/donate" className="btn btn-primary" style={{ marginTop: '24px', display: 'inline-flex', padding: '12px 24px', width: 'auto' }}>Go to Donate Gateway</Link>
            </div>

            <div className="help-card">
              <div className="help-icon">🤝</div>
              <h3>Volunteer With Us</h3>
              <p>
                Join our robust network of 340+ active volunteers! Participate in local disaster-relief, food drives,
                and remote educational seminars for the youth.
              </p>
              <button 
                onClick={() => setShowPopup(true)} 
                className="btn btn-primary" 
                style={{ marginTop: '24px', display: 'inline-flex', padding: '12px 24px', width: 'auto', cursor: 'pointer' }}
              >
                Contact Operations
              </button>
            </div>

            <div className="help-card">
              <div className="help-icon">🏢</div>
              <h3>Corporate Partnerships</h3>
              <p>
                Are you a business? Partner with us to scale our impact. We offer API integrations and joint PR campaigns
                to showcase your incredible social responsibility.
              </p>
              <a 
                href="https://mail.google.com/mail/?view=cm&fs=1&to=partners@sahayog.org" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-primary" 
                style={{ marginTop: '24px', display: 'inline-flex', padding: '12px 24px', width: 'auto' }}
              >
                Email Directors
              </a>
            </div>
          </div>

          <div className="faq-section">
            <h2 style={{ fontSize: '2rem', marginBottom: '24px', color: 'var(--text-main)', textAlign: 'center' }}>Frequently Asked Questions</h2>

            <div className="faq-item">
              <div className="faq-question"><span>❓</span> Is my donation tax-deductible?</div>
              <div className="faq-answer">Yes! SAHAYOG is a registered 501(c)(3) equivalent organization. You will receive a receipt instantly upon creating a successful donation that can be used for tax filing.</div>
            </div>

            <div className="faq-item">
              <div className="faq-question"><span>❓</span> How do I track where my money goes?</div>
              <div className="faq-answer">100% Transparency is our guarantee. Once you donate, you will receive monthly email reports tracking the exact projects funded by your batch of donations, along with photos and analytics.</div>
            </div>

            <div className="faq-item">
              <div className="faq-question"><span>❓</span> Can I donate cryptocurrency?</div>
              <div className="faq-answer">Currently, we only accept standard Credit/Debit cards and eSewa. However, our technical team is working relentlessly to integrate a secure web3 portal in Q4 2026.</div>
            </div>
          </div>

        </div>
      </div>
      {showPopup && <MessagePopup message="Sorry! Volunteer seat full for now" onClose={() => setShowPopup(false)} />}
    </div>
  );
};

export default Help;
