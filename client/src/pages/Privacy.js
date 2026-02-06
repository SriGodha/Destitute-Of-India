import React from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaUserSecret, FaDatabase, FaLock } from 'react-icons/fa';
import './Legal.css';

const Privacy = () => {
  return (
    <div className="legal">
      <div className="container">
        <motion.div 
          className="legal-hero"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="legal-title">Privacy Policy</h1>
          <p className="legal-subtitle">
            How we collect, use, and protect your information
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
              <FaShieldAlt className="section-icon" />
              <h2>Information We Collect</h2>
            </div>
            <p>
              We collect information that you provide directly to us, including:
            </p>
            <ul>
              <li>Photographs of destitute individuals (with consent where possible)</li>
              <li>Location data (GPS coordinates and address information)</li>
              <li>Device information (browser type, operating system)</li>
              <li>Usage data (how you interact with our platform)</li>
              <li>Contact information (if you choose to provide it)</li>
            </ul>
          </div>

          <div className="legal-section">
            <div className="section-header">
              <FaUserSecret className="section-icon" />
              <h2>How We Use Your Information</h2>
            </div>
            <p>We use the collected information for:</p>
            <ul>
              <li>Providing and maintaining our platform services</li>
              <li>Identifying and assisting destitute individuals</li>
              <li>Coordinating with NGOs and government agencies</li>
              <li>Improving our platform functionality</li>
              <li>Communicating with users about our services</li>
              <li>Ensuring platform security and preventing abuse</li>
            </ul>
          </div>

          <div className="legal-section">
            <div className="section-header">
              <FaDatabase className="section-icon" />
              <h2>Data Storage and Security</h2>
            </div>
            <p>
              We implement appropriate security measures to protect your information:
            </p>
            <ul>
              <li>Encryption of data in transit and at rest</li>
              <li>Secure servers and databases</li>
              <li>Regular security audits and updates</li>
              <li>Access controls and authentication</li>
              <li>Backup and disaster recovery procedures</li>
            </ul>
          </div>

          <div className="legal-section">
            <div className="section-header">
              <FaLock className="section-icon" />
              <h2>Data Sharing and Disclosure</h2>
            </div>
            <p>
              We may share your information in the following circumstances:
            </p>
            <ul>
              <li>With NGOs and government agencies for assistance coordination</li>
              <li>With law enforcement when required by law</li>
              <li>With service providers who help us operate our platform</li>
              <li>With your explicit consent</li>
              <li>To protect our rights, property, or safety</li>
            </ul>
            <p>
              We do not sell, rent, or trade your personal information to third parties.
            </p>
          </div>

          <div className="legal-section">
            <h2>Location Data</h2>
            <p>
              Our platform requires location access to accurately identify and assist destitute individuals. 
              Location data is used solely for:
            </p>
            <ul>
              <li>Precise identification of destitute individuals</li>
              <li>Coordination with local assistance providers</li>
              <li>Mapping and visualization of cases</li>
              <li>Emergency response coordination</li>
            </ul>
            <p>
              You can control location access through your device settings.
            </p>
          </div>

          <div className="legal-section">
            <h2>Photographs and Media</h2>
            <p>
              Photographs uploaded to our platform are used for:
            </p>
            <ul>
              <li>Documentation of destitute individuals</li>
              <li>Coordination with assistance providers</li>
              <li>Training and awareness purposes</li>
              <li>Platform improvement and research</li>
            </ul>
            <p>
              We encourage users to respect the dignity of individuals when taking photographs 
              and to obtain consent when possible.
            </p>
          </div>

          <div className="legal-section">
            <h2>Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your data</li>
              <li>Withdraw consent for data processing</li>
              <li>File a complaint with relevant authorities</li>
            </ul>
          </div>

          <div className="legal-section">
            <h2>Cookies and Tracking</h2>
            <p>
              We use cookies and similar technologies to:
            </p>
            <ul>
              <li>Remember your preferences</li>
              <li>Analyze platform usage</li>
              <li>Improve user experience</li>
              <li>Ensure platform security</li>
            </ul>
            <p>
              You can control cookie settings through your browser preferences.
            </p>
          </div>

          <div className="legal-section">
            <h2>Children's Privacy</h2>
            <p>
              Our platform is not intended for children under 13 years of age. We do not knowingly 
              collect personal information from children under 13. If you believe we have collected 
              information from a child under 13, please contact us immediately.
            </p>
          </div>

          <div className="legal-section">
            <h2>International Data Transfers</h2>
            <p>
              Your information may be transferred to and processed in countries other than your own. 
              We ensure that such transfers comply with applicable data protection laws and implement 
              appropriate safeguards to protect your information.
            </p>
          </div>

          <div className="legal-section">
            <h2>Changes to Privacy Policy</h2>
            <p>
              We may update this privacy policy from time to time. We will notify users of any 
              material changes by posting the new policy on our platform and updating the "Last Updated" date.
            </p>
          </div>

          <div className="legal-section">
            <h2>Contact Us</h2>
            <p>
              If you have any questions about this privacy policy, please contact us at:
            </p>
            <div className="contact-info">
              <p><strong>Email:</strong> privacy@yugayatra.com</p>
              <p><strong>Phone:</strong> +91 98765 43210</p>
              <p><strong>Address:</strong> YugaYatra Retail (Opc) Pvt Ltd, Mumbai, Maharashtra, India</p>
            </div>
          </div>

          <div className="legal-footer">
            <p>
              <strong>Last Updated:</strong> December 2024
            </p>
            <p>
              This privacy policy is governed by the laws of India and complies with applicable 
              data protection regulations.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Privacy; 