import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import esewaLogo from '../assets/Esewa Logo.jpg';

const SuccessPopup = ({ message }) => (
  <div className="popup-overlay" style={{ zIndex: 10000 }}>
    <div className="popup-content">
      <div className="popup-icon" style={{ background: 'var(--primary)', color: 'var(--background)' }}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
      <div className="popup-text" style={{ color: 'var(--text-main)' }}>{message}</div>
    </div>
  </div>
);

const Donate = () => {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    amount: '',
    currency: '$',
    cardNumber: '',
    cardPin: '',
    esewaPhone: '',
    esewaPin: ''
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    let { name, value } = e.target;

    if (name === 'cardNumber') {
      value = value.replace(/\D/g, ''); 
      value = value.substring(0, 16); 
      value = value.match(/.{1,4}/g)?.join(' ') || value; 
    } else if (name === 'esewaPhone') {
      value = value.replace(/\D/g, '');
      value = value.substring(0, 10);
    }

    setFormData({ ...formData, [name]: value });

    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleDonate = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name) newErrors.name = 'Full Name is required';
    if (!formData.address) newErrors.address = 'Address is required';
    if (!formData.amount) newErrors.amount = 'Amount is required';

    if (formData.currency === '$') {
      if (!formData.cardNumber) {
        newErrors.cardNumber = 'Card Number is required';
      } else if (formData.cardNumber.replace(/\s/g, '').length !== 16) {
        newErrors.cardNumber = 'Card number must be exactly 16 digits';
      }

      if (!formData.cardPin) {
        newErrors.cardPin = 'PIN is required';
      } else if (!/^\d+$/.test(formData.cardPin)) {
        newErrors.cardPin = 'PIN can only be numbers';
      }
    } else if (formData.currency === 'NPR') {
      if (!formData.esewaPhone) {
        newErrors.esewaPhone = 'eSewa Phone is required';
      } else if (!formData.esewaPhone.startsWith('98') && !formData.esewaPhone.startsWith('97')) {
        newErrors.esewaPhone = 'Number must start with 97 or 98';
      } else if (formData.esewaPhone.length !== 10) {
        newErrors.esewaPhone = 'Number must be exactly 10 digits';
      }
      if (!formData.esewaPin) {
        newErrors.esewaPin = 'PIN is required';
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      await fetch(`http://${window.location.hostname}:5000/api/donations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          address: formData.address,
          amount: formData.amount,
          currency: formData.currency
        })
      });
    } catch (err) {
      console.error('Failed to save donation backend:', err);
    }

    setErrors({});
    setSuccess('Donated Successfully!');
    setTimeout(() => {
      setSuccess('');
      setFormData({
        name: '',
        address: '',
        amount: '',
        currency: '$',
        cardNumber: '',
        cardPin: '',
        esewaPhone: '',
        esewaPin: ''
      });
    }, 2500);
  };

  return (
    <div className="page-container">
      <Navbar />
      <div className="content-wrapper" style={{ padding: '64px 24px' }}>
        
        {success && <SuccessPopup message={success} />}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '64px', alignItems: 'center', maxWidth: '1200px', margin: '0 auto' }}>
          
          {/* Left Column: Inspiring Content & Trust Indicators */}
          <div style={{ flex: '1 1 450px', padding: '32px 0' }}>
            <div style={{ display: 'inline-block', padding: '6px 16px', background: 'rgba(109, 129, 150, 0.1)', color: 'var(--primary)', borderRadius: '20px', fontWeight: '800', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '24px' }}>
              Make a Lasting Impact
            </div>
            <h1 className="dash-title" style={{ fontSize: '4rem', lineHeight: '1.1', marginBottom: '24px', textAlign: 'left' }}>
              Your Kindness <br />
              <span style={{ color: 'var(--primary)' }}>Saves Lives.</span>
            </h1>
            <p className="hero-text" style={{ textAlign: 'left', fontSize: '1.25rem', marginBottom: '48px', color: 'var(--text-main)', opacity: '0.8' }}>
              We believe in 100% transparency. Every dollar or rupee you send is directly tracked and distributed to fully-vetted community projects across the country.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                <div style={{ width: '56px', height: '56px', flexShrink: 0, borderRadius: '16px', background: 'rgba(109, 129, 150, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', color: 'var(--primary)' }}>
                  🌍
                </div>
                <div>
                  <h4 style={{ margin: '0 0 6px 0', fontSize: '1.2rem', color: 'var(--text-main)' }}>Global Reach</h4>
                  <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.5' }}>Securely contribute from anywhere in the world using our state-of-the-art gateways.</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                <div style={{ width: '56px', height: '56px', flexShrink: 0, borderRadius: '16px', background: 'rgba(109, 129, 150, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', color: 'var(--primary)' }}>
                  🛡️
                </div>
                <div>
                  <h4 style={{ margin: '0 0 6px 0', fontSize: '1.2rem', color: 'var(--text-main)' }}>Bank-Grade Security</h4>
                  <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '1rem', lineHeight: '1.5' }}>Encrypted pathways ensure your sensitive financial data remains completely invisible and safe.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Form Card */}
          <div style={{ 
            flex: '1 1 450px', 
            padding: '48px 40px', 
            backgroundColor: 'rgba(203, 203, 203, 0.4)', 
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(74, 74, 74, 0.1)', 
            borderRadius: '32px', 
            boxShadow: '0 30px 60px -15px rgba(74, 74, 74, 0.25)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Decorative blurs */}
            <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '200px', height: '200px', background: 'var(--primary)', borderRadius: '50%', opacity: '0.15', filter: 'blur(40px)', pointerEvents: 'none' }}></div>
            <div style={{ position: 'absolute', bottom: '-60px', left: '-60px', width: '200px', height: '200px', background: 'var(--text-main)', borderRadius: '50%', opacity: '0.08', filter: 'blur(40px)', pointerEvents: 'none' }}></div>
            
            <h2 style={{ fontSize: '2rem', color: 'var(--text-main)', marginBottom: '32px', textAlign: 'center', fontWeight: '800' }}>Secure Checkout</h2>

            <form onSubmit={handleDonate} className="donate-form" noValidate style={{ position: 'relative', zIndex: 1 }}>

              <div className="form-group" style={{ marginBottom: '24px' }}>
                <label className="form-label" style={{ fontSize: '0.9rem', marginBottom: '10px' }}>Full Name</label>
                {errors.name && <div className="field-error" style={{ marginBottom: '10px' }}>{errors.name}</div>}
                <input
                  type="text"
                  name="name"
                  className={`form-input ${errors.name ? 'input-error' : ''}`}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  style={{ padding: '16px 20px', fontSize: '1.05rem', backgroundColor: 'rgba(255, 255, 227, 0.6)' }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '24px' }}>
                <label className="form-label" style={{ fontSize: '0.9rem', marginBottom: '10px' }}>Address</label>
                {errors.address && <div className="field-error" style={{ marginBottom: '10px' }}>{errors.address}</div>}
                <input
                  type="text"
                  name="address"
                  className={`form-input ${errors.address ? 'input-error' : ''}`}
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Kathmandu, Nepal"
                  style={{ padding: '16px 20px', fontSize: '1.05rem', backgroundColor: 'rgba(255, 255, 227, 0.6)' }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '24px' }}>
                <label className="form-label" style={{ fontSize: '0.9rem', marginBottom: '10px' }}>Currency / Payment Method</label>
                <select
                  name="currency"
                  className="form-input"
                  value={formData.currency}
                  onChange={handleChange}
                  style={{ padding: '16px 20px', fontSize: '1.05rem', cursor: 'pointer', backgroundColor: 'rgba(255, 255, 227, 0.6)' }}
                >
                  <option value="$">US Dollar ($) - Credit/Debit Card</option>
                  <option value="NPR">Nepalese Rupee (NPR) - eSewa</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: '32px' }}>
                <label className="form-label" style={{ fontSize: '0.9rem', marginBottom: '10px' }}>Donation Amount ({formData.currency})</label>
                {errors.amount && <div className="field-error" style={{ marginBottom: '10px' }}>{errors.amount}</div>}
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', fontSize: '1.2rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                    {formData.currency === '$' ? '$' : 'रु'}
                  </span>
                  <input
                    type="number"
                    name="amount"
                    className={`form-input ${errors.amount ? 'input-error' : ''}`}
                    value={formData.amount}
                    onChange={handleChange}
                    placeholder="Enter amount"
                    min="1"
                    style={{ padding: '16px 20px 16px 48px', fontSize: '1.2rem', fontWeight: '800', color: 'var(--primary)', backgroundColor: 'rgba(255, 255, 227, 0.6)' }}
                  />
                </div>
              </div>

              {/* Conditional Payment Details */}
              <div style={{ 
                padding: '24px', 
                background: 'rgba(255, 255, 227, 0.3)', 
                borderRadius: '20px', 
                border: '1px solid rgba(74, 74, 74, 0.08)',
                marginBottom: '32px' 
              }}>
                <h4 style={{ margin: '0 0 20px 0', color: 'var(--text-main)', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                  Payment Information
                </h4>
                
                {formData.currency === '$' && (
                  <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label" style={{ fontSize: '0.85rem', marginBottom: '8px' }}>Card Number</label>
                      <input
                        type="text"
                        name="cardNumber"
                        className={`form-input ${errors.cardNumber ? 'input-error' : ''}`}
                        value={formData.cardNumber}
                        onChange={handleChange}
                        placeholder="1234 5678 9101 1121"
                        style={{ backgroundColor: 'rgba(255, 255, 227, 0.6)' }}
                      />
                      {errors.cardNumber && <div className="field-error" style={{ marginTop: '8px', fontSize: '0.75rem' }}>{errors.cardNumber}</div>}
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label" style={{ fontSize: '0.85rem', marginBottom: '8px' }}>PIN</label>
                      <input
                        type="password"
                        name="cardPin"
                        className={`form-input ${errors.cardPin ? 'input-error' : ''}`}
                        value={formData.cardPin}
                        onChange={handleChange}
                        placeholder="••••"
                        style={{ backgroundColor: 'rgba(255, 255, 227, 0.6)' }}
                      />
                      {errors.cardPin && <div className="field-error" style={{ marginTop: '8px', fontSize: '0.75rem' }}>{errors.cardPin}</div>}
                    </div>
                  </div>
                )}

                {formData.currency === 'NPR' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
                      <img src={esewaLogo} alt="eSewa Logo" style={{ height: '40px', objectFit: 'contain', borderRadius: '8px' }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' }}>
                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label" style={{ fontSize: '0.85rem', marginBottom: '8px' }}>eSewa Phone</label>
                        <input
                          type="text"
                          name="esewaPhone"
                          className={`form-input ${errors.esewaPhone ? 'input-error' : ''}`}
                          value={formData.esewaPhone}
                          onChange={handleChange}
                          placeholder="98XXXXXXXX"
                          style={{ backgroundColor: 'rgba(255, 255, 227, 0.6)' }}
                        />
                        {errors.esewaPhone && <div className="field-error" style={{ marginTop: '8px', fontSize: '0.75rem' }}>{errors.esewaPhone}</div>}
                      </div>
                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label" style={{ fontSize: '0.85rem', marginBottom: '8px' }}>eSewa PIN</label>
                        <input
                          type="password"
                          name="esewaPin"
                          className={`form-input ${errors.esewaPin ? 'input-error' : ''}`}
                          value={formData.esewaPin}
                          onChange={handleChange}
                          placeholder="••••"
                          style={{ backgroundColor: 'rgba(255, 255, 227, 0.6)' }}
                        />
                        {errors.esewaPin && <div className="field-error" style={{ marginTop: '8px', fontSize: '0.75rem' }}>{errors.esewaPin}</div>}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <button 
                type="submit" 
                className="btn btn-primary" 
                style={{ 
                  width: '100%', 
                  padding: '20px', 
                  fontSize: '1.25rem', 
                  fontWeight: '800', 
                  textTransform: 'uppercase', 
                  letterSpacing: '2px',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '12px'
                }}
              >
                Complete Donation
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Donate;
