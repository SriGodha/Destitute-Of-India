import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaQrcode, FaHandHoldingHeart, FaUsers, FaGlobe } from 'react-icons/fa';
import './Donate.css';

const Donate = () => {
  const [showQRScanner, setShowQRScanner] = useState(false);

  const handleQRScan = (data) => {
    if (data) {
      // Handle QR code data - could be a payment link
      console.log('QR Code scanned:', data);
      alert('QR Code scanned successfully! Redirecting to payment...');
      setShowQRScanner(false);
    }
  };

  const handleQRError = (err) => {
    console.error('QR Scan error:', err);
  };

  return (
    <div className="donate">
      <div className="container">
        <motion.div 
          className="donate-hero"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="donate-title">Support Our Mission</h1>
          <p className="donate-subtitle">
            Your donation helps us identify and support destitute individuals across India
          </p>
        </motion.div>

        <div className="donate-content">
          <motion.div 
            className="donation-info"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2>Why Donate?</h2>
            <p>
              Your generous contributions enable us to maintain and expand our platform, 
              ensuring that more destitute individuals receive the help they need. 
              Every rupee makes a difference in someone's life.
            </p>

            <div className="impact-stats">
              <div className="stat-item">
                <div className="stat-icon">
                  <FaUsers />
                </div>
                <div className="stat-content">
                  <h3>1000+</h3>
                  <p>Lives Impacted</p>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon">
                  <FaGlobe />
                </div>
                <div className="stat-content">
                  <h3>25+</h3>
                  <p>Cities Covered</p>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon">
                  <FaHandHoldingHeart />
                </div>
                <div className="stat-content">
                  <h3>₹50L+</h3>
                  <p>Funds Raised</p>
                </div>
              </div>
            </div>

            <div className="donation-options">
              <h3>How Your Donation Helps</h3>
              <div className="options-grid">
                <div className="option-card">
                  <h4>Technology Development</h4>
                  <p>Improve our mobile app and web platform for better user experience</p>
                </div>
                <div className="option-card">
                  <h4>Field Operations</h4>
                  <p>Support our field teams who verify and assist destitute individuals</p>
                </div>
                <div className="option-card">
                  <h4>Partnership Programs</h4>
                  <p>Expand our network of NGOs and government agencies</p>
                </div>
                <div className="option-card">
                  <h4>Emergency Response</h4>
                  <p>Provide immediate assistance to destitute individuals in crisis</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="donation-form"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2>Make a Donation</h2>
            <p>
              Choose your preferred donation method. Every contribution, 
              no matter how small, makes a significant impact.
            </p>

            <div className="qr-section">
              <div className="qr-info">
                <h3><FaQrcode /> Scan QR Code</h3>
                <p>
                  Scan the QR code below to make a quick donation using 
                  UPI, Paytm, or any other digital payment method.
                </p>
                <button 
                  className="btn btn-primary qr-btn"
                  onClick={() => setShowQRScanner(true)}
                >
                  <FaQrcode /> Scan QR Code
                </button>
              </div>
              
              <div className="qr-code">
                <div className="qr-placeholder">
                  <FaQrcode />
                  <p>QR Code for Donation</p>
                  <small>UPI: yugayatra@upi</small>
                </div>
              </div>
            </div>

            <div className="bank-details">
              <h3>Bank Transfer Details</h3>
              <div className="bank-info">
                <div className="info-row">
                  <span className="label">Account Name:</span>
                  <span className="value">YugaYatra Retail (Opc) Pvt Ltd</span>
                </div>
                <div className="info-row">
                  <span className="label">Account Number:</span>
                  <span className="value">1234567890</span>
                </div>
                <div className="info-row">
                  <span className="label">IFSC Code:</span>
                  <span className="value">SBIN0001234</span>
                </div>
                <div className="info-row">
                  <span className="label">Bank Name:</span>
                  <span className="value">State Bank of India</span>
                </div>
                <div className="info-row">
                  <span className="label">Branch:</span>
                  <span className="value">Mumbai Main Branch</span>
                </div>
              </div>
            </div>

            <div className="donation-amounts">
              <h3>Suggested Donation Amounts</h3>
              <div className="amount-grid">
                <button className="amount-btn">₹100</button>
                <button className="amount-btn">₹500</button>
                <button className="amount-btn">₹1000</button>
                <button className="amount-btn">₹2500</button>
                <button className="amount-btn">₹5000</button>
                <button className="amount-btn">Custom</button>
              </div>
            </div>

            <div className="transparency-note">
              <h4><FaHeart /> Transparency Promise</h4>
              <p>
                We maintain complete transparency in how your donations are used. 
                Regular reports are published showing the impact of your contributions.
              </p>
            </div>
          </motion.div>
        </div>

        {showQRScanner && (
          <motion.div 
            className="qr-scanner-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="scanner-content">
              <h3>Scan QR Code</h3>
              <p>Point your camera at the QR code to make a donation</p>
              <div className="scanner-placeholder">
                <FaQrcode />
                <p>QR Scanner Interface</p>
                <small>Camera access required</small>
              </div>
              <button 
                className="btn btn-secondary"
                onClick={() => setShowQRScanner(false)}
              >
                Close Scanner
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Donate; 