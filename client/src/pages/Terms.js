import React from 'react';
import { motion } from 'framer-motion';
import { FaFileContract, FaUserCheck, FaBan, FaGavel } from 'react-icons/fa';
import './Legal.css';

const Terms = () => {
  return (
    <div className="legal">
      <div className="container">
        <motion.div 
          className="legal-hero"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="legal-title">Terms of Use</h1>
          <p className="legal-subtitle">
            Terms and conditions for using our platform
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
              <FaFileContract className="section-icon" />
              <h2>Acceptance of Terms</h2>
            </div>
            <p>
              By accessing and using this platform, you accept and agree to be bound by the terms 
              and provision of this agreement. If you do not agree to abide by the above, please 
              do not use this platform.
            </p>
          </div>

          <div className="legal-section">
            <div className="section-header">
              <FaUserCheck className="section-icon" />
              <h2>User Eligibility</h2>
            </div>
            <p>To use our platform, you must:</p>
            <ul>
              <li>Be at least 18 years of age or have parental consent</li>
              <li>Have the legal capacity to enter into agreements</li>
              <li>Provide accurate and truthful information</li>
              <li>Comply with all applicable laws and regulations</li>
              <li>Use the platform for its intended humanitarian purposes</li>
            </ul>
          </div>

          <div className="legal-section">
            <div className="section-header">
              <FaBan className="section-icon" />
              <h2>Prohibited Activities</h2>
            </div>
            <p>You agree not to:</p>
            <ul>
              <li>Use the platform for any illegal or unauthorized purpose</li>
              <li>Upload false, misleading, or harmful information</li>
              <li>Harass, abuse, or harm other users or individuals</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Use automated tools to access the platform</li>
              <li>Share inappropriate or offensive content</li>
              <li>Violate the privacy or dignity of destitute individuals</li>
              <li>Use the platform for commercial purposes without permission</li>
            </ul>
          </div>

          <div className="legal-section">
            <div className="section-header">
              <FaGavel className="section-icon" />
              <h2>User Responsibilities</h2>
            </div>
            <p>As a user of our platform, you are responsible for:</p>
            <ul>
              <li>Ensuring the accuracy of information you provide</li>
              <li>Respecting the dignity and privacy of destitute individuals</li>
              <li>Following local laws regarding photography and privacy</li>
              <li>Maintaining the security of your account</li>
              <li>Reporting any misuse or abuse of the platform</li>
              <li>Not interfering with the platform's operation</li>
              <li>Providing assistance when possible to those in need</li>
            </ul>
          </div>

          <div className="legal-section">
            <h2>Content Guidelines</h2>
            <p>When uploading content to our platform:</p>
            <ul>
              <li>Ensure photographs are respectful and dignified</li>
              <li>Obtain consent when possible before taking photographs</li>
              <li>Provide accurate location and description information</li>
              <li>Do not upload content that could harm or exploit individuals</li>
              <li>Respect cultural and religious sensitivities</li>
              <li>Do not upload content that violates privacy rights</li>
            </ul>
          </div>

          <div className="legal-section">
            <h2>Intellectual Property</h2>
            <p>
              The platform and its original content, features, and functionality are owned by 
              YugaYatra Retail (Opc) Pvt Ltd and are protected by international copyright, 
              trademark, patent, trade secret, and other intellectual property laws.
            </p>
            <p>
              By uploading content to our platform, you grant us a non-exclusive, worldwide, 
              royalty-free license to use, reproduce, and distribute your content for the 
              purpose of providing our humanitarian services.
            </p>
          </div>

          <div className="legal-section">
            <h2>Privacy and Data Protection</h2>
            <p>
              Your privacy is important to us. Our collection and use of personal information 
              is governed by our Privacy Policy, which is incorporated into these Terms of Use 
              by reference.
            </p>
            <p>
              By using our platform, you consent to the collection and use of your information 
              as described in our Privacy Policy.
            </p>
          </div>

          <div className="legal-section">
            <h2>Service Availability</h2>
            <p>
              We strive to maintain the platform's availability, but we do not guarantee that 
              the platform will be available at all times. We may suspend or discontinue the 
              platform at any time without notice.
            </p>
            <p>
              We are not responsible for any interruptions or delays in service due to factors 
              beyond our control, including but not limited to technical issues, maintenance, 
              or third-party service disruptions.
            </p>
          </div>

          <div className="legal-section">
            <h2>Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, YugaYatra Retail (Opc) Pvt Ltd shall not 
              be liable for any indirect, incidental, special, consequential, or punitive damages, 
              including but not limited to loss of profits, data, or other intangible losses.
            </p>
            <p>
              Our total liability to you for any claims arising from the use of our platform 
              shall not exceed the amount you paid us, if any, for using the platform.
            </p>
          </div>

          <div className="legal-section">
            <h2>Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless YugaYatra Retail (Opc) Pvt Ltd, its 
              officers, directors, employees, and agents from any claims, damages, losses, or 
              expenses arising from your use of the platform or violation of these terms.
            </p>
          </div>

          <div className="legal-section">
            <h2>Termination</h2>
            <p>
              We may terminate or suspend your access to the platform immediately, without prior 
              notice or liability, for any reason, including if you breach these Terms of Use.
            </p>
            <p>
              Upon termination, your right to use the platform will cease immediately, and we may 
              delete your account and any associated data.
            </p>
          </div>

          <div className="legal-section">
            <h2>Governing Law</h2>
            <p>
              These Terms of Use shall be governed by and construed in accordance with the laws 
              of India. Any disputes arising from these terms shall be subject to the exclusive 
              jurisdiction of the courts in Mumbai, India.
            </p>
          </div>

          <div className="legal-section">
            <h2>Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms of Use at any time. We will notify users 
              of any material changes by posting the new terms on our platform and updating the 
              "Last Updated" date.
            </p>
            <p>
              Your continued use of the platform after changes constitutes acceptance of the modified terms.
            </p>
          </div>

          <div className="legal-section">
            <h2>Contact Information</h2>
            <p>
              If you have any questions about these Terms of Use, please contact us at:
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
              These Terms of Use constitute the entire agreement between you and YugaYatra Retail 
              (Opc) Pvt Ltd regarding the use of our platform.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Terms; 