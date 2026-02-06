import React from 'react';
import { motion } from 'framer-motion';
import { FaTarget, FaEye, FaLightbulb, FaRocket, FaHandsHelping, FaGlobeAsia } from 'react-icons/fa';
import './Mission.css';

const Mission = () => {
  return (
    <div className="mission">
      <div className="container">
        <motion.div 
          className="mission-hero"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="mission-title">Mission & Vision</h1>
          <p className="mission-subtitle">
            Building a compassionate and connected India through technology
          </p>
        </motion.div>

        <div className="mission-content">
          <motion.div 
            className="mission-section"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="section-header">
              <div className="section-icon">
                <FaTarget />
              </div>
              <h2>Our Mission</h2>
            </div>
            <div className="section-content">
              <p>
                To create a comprehensive digital platform that connects compassionate 
                individuals with destitute people across India, ensuring that no one 
                remains invisible or without access to help. We strive to bridge the 
                gap between those who need assistance and those who want to provide it, 
                using technology as a force for social good.
              </p>
              <div className="mission-points">
                <div className="point">
                  <h4>Digital Identification</h4>
                  <p>Use mobile technology to identify and document destitute individuals with precise geolocation.</p>
                </div>
                <div className="point">
                  <h4>Community Connection</h4>
                  <p>Connect local communities with those in need through our platform.</p>
                </div>
                <div className="point">
                  <h4>Resource Coordination</h4>
                  <p>Coordinate with NGOs, government agencies, and volunteers to provide timely assistance.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="vision-section"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="section-header">
              <div className="section-icon">
                <FaEye />
              </div>
              <h2>Our Vision</h2>
            </div>
            <div className="section-content">
              <p>
                To transform India into a country where every destitute individual 
                is visible, supported, and has access to the help they need. We 
                envision a future where technology serves as a bridge between 
                compassion and action, creating a more inclusive and caring society.
              </p>
              <div className="vision-goals">
                <div className="goal">
                  <div className="goal-icon">
                    <FaGlobeAsia />
                  </div>
                  <h4>Pan-India Coverage</h4>
                  <p>Extend our platform to cover every district and village across India.</p>
                </div>
                <div className="goal">
                  <div className="goal-icon">
                    <FaHandsHelping />
                  </div>
                  <h4>Real-time Response</h4>
                  <p>Ensure immediate response and assistance within hours of identification.</p>
                </div>
                <div className="goal">
                  <div className="goal-icon">
                    <FaLightbulb />
                  </div>
                  <h4>Innovation Hub</h4>
                  <p>Become a center for social innovation and technology-driven humanitarian work.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="objectives-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="section-header">
              <div className="section-icon">
                <FaRocket />
              </div>
              <h2>Strategic Objectives</h2>
            </div>
            <div className="objectives-grid">
              <div className="objective-card">
                <h3>Technology Excellence</h3>
                <p>Develop and maintain cutting-edge mobile and web technologies that make it easy for anyone to report and respond to destitute situations.</p>
              </div>
              <div className="objective-card">
                <h3>Partnership Development</h3>
                <p>Build strong partnerships with NGOs, government agencies, and community organizations to ensure comprehensive support systems.</p>
              </div>
              <div className="objective-card">
                <h3>Data-Driven Impact</h3>
                <p>Use analytics and reporting to measure our impact and continuously improve our services and response times.</p>
              </div>
              <div className="objective-card">
                <h3>Community Empowerment</h3>
                <p>Empower local communities to take action and become active participants in helping those in need.</p>
              </div>
              <div className="objective-card">
                <h3>Sustainability</h3>
                <p>Create a sustainable model that can operate effectively and expand to serve more people over time.</p>
              </div>
              <div className="objective-card">
                <h3>Transparency & Trust</h3>
                <p>Maintain complete transparency in all operations and build trust with all stakeholders.</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="impact-vision"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <h2>Our Impact Vision</h2>
            <div className="impact-timeline">
              <div className="timeline-item">
                <div className="timeline-year">2024</div>
                <div className="timeline-content">
                  <h4>Foundation Phase</h4>
                  <p>Launch platform in major cities, establish partnerships, and build user base.</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">2025</div>
                <div className="timeline-content">
                  <h4>Expansion Phase</h4>
                  <p>Extend to 50+ cities, integrate with government systems, and improve response times.</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">2026</div>
                <div className="timeline-content">
                  <h4>Scale Phase</h4>
                  <p>Cover all major districts, implement AI-powered analytics, and achieve 24-hour response times.</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-year">2027+</div>
                <div className="timeline-content">
                  <h4>Transformation Phase</h4>
                  <p>Become the leading platform for destitute assistance in India, with international expansion potential.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Mission; 