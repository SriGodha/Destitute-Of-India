import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-links">
          <Link to="/disclaimer" className="footer-link">Disclaimer</Link>
          <Link to="/privacy" className="footer-link">Privacy Policy</Link>
          <Link to="/terms" className="footer-link">Terms of Use</Link>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 YugaYatra Retail (Opc) Pvt Ltd. All rights reserved.</p>
          <p>Developed by YugaYatra Retail (Opc) Pvt Ltd</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 