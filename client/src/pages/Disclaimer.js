import React from 'react';
import { motion } from 'framer-motion';
import { FaExclamationTriangle, FaShieldAlt, FaInfoCircle } from 'react-icons/fa';
import './Legal.css';

const Disclaimer = () => {
  return (
    <div className="legal">
      <div className="container">
        <motion.div 
          className="legal-hero"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="legal-title">Disclaimer</h1>
          <p className="legal-subtitle">
            Important information about our platform and services
          </p>
        </motion.div>

        <motion.div 
          className="legal-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="legal-section">
            <div className="section-header">
              <FaExclamationTriangle className="section-icon" />
              <h2>General Disclaimer</h2>
            </div>
            <p>
              The information provided on this platform is for general informational purposes only. 
              While we strive to keep the information up to date and correct, we make no representations 
              or warranties of any kind, express or implied, about the completeness, accuracy, reliability, 
              suitability, or availability of the information, products, services, or related graphics 
              contained on the platform for any purpose.
            </p>
          </div>

          <div className="legal-section">
            <div className="section-header">
              <FaShieldAlt className="section-icon" />
              <h2>User Responsibility</h2>
            </div>
            <p>
              Users of this platform are responsible for:
            </p>
            <ul>
              <li>Ensuring the accuracy of information they provide</li>
              <li>Respecting the privacy and dignity of individuals they photograph</li>
              <li>Following local laws and regulations regarding photography and privacy</li>
              <li>Not using the platform for any illegal or harmful purposes</li>
              <li>Reporting any misuse or abuse of the platform</li>
            </ul>
          </div>

          <div className="legal-section">
            <div className="section-header">
              <FaInfoCircle className="section-icon" />
              <h2>Limitation of Liability</h2>
            </div>
            <p>
              YugaYatra Retail (Opc) Pvt Ltd shall not be liable for any direct, indirect, incidental, 
              special, or consequential damages, including but not limited to loss of profits, data, or 
              other intangible losses, resulting from the use or inability to use our platform or services.
            </p>
            <p>
              We do not guarantee that our platform will be uninterrupted, secure, or error-free, or that 
              any defects will be corrected.
            </p>
          </div>

          <div className="legal-section">
            <h2>Third-Party Services</h2>
            <p>
              Our platform may integrate with third-party services such as mapping services, payment 
              gateways, and social media platforms. We are not responsible for the content, privacy 
              policies, or practices of any third-party services.
            </p>
          </div>

          <div className="legal-section">
            <h2>Accuracy of Information</h2>
            <p>
              While we strive to maintain accurate and up-to-date information about destitute individuals 
              and their locations, we cannot guarantee the accuracy of all information provided by users. 
              Users should verify information independently before taking any action based on the data 
              provided through our platform.
            </p>
          </div>

          <div className="legal-section">
            <h2>Emergency Situations</h2>
            <p>
              This platform is not intended for emergency situations. In case of emergencies, please 
              contact local emergency services immediately. Our platform is designed for non-emergency 
              assistance and support coordination.
            </p>
          </div>

          <div className="legal-section">
            <h2>Changes to Disclaimer</h2>
            <p>
              We reserve the right to modify this disclaimer at any time. Changes will be effective 
              immediately upon posting on our platform. Continued use of our services after changes 
              constitutes acceptance of the modified disclaimer.
            </p>
          </div>

          <div className="legal-section">
            <h2>Contact Information</h2>
            <p>
              If you have any questions about this disclaimer, please contact us at:
            </p>
            <div className="contact-info">
              <p><strong>Email:</strong> legal@yugayatra.com</p>
              <p><strong>Phone:</strong> +91 98765 43210</p>
              <p><strong>Address:</strong> YugaYatra Retail (Opc) Pvt Ltd, Mumbai, Maharashtra, India</p>
            </div>
          </div>

          <div className="legal-footer">
            <p>
              <strong>Last Updated:</strong> December 2024
            </p>
            <p>
              This disclaimer is governed by the laws of India. Any disputes arising from the use of 
              our platform shall be subject to the exclusive jurisdiction of the courts in Mumbai, India.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Disclaimer; 