import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaHandshake, FaUsers, FaGlobe } from 'react-icons/fa';
import './About.css';

const About = () => {
  return (
    <div className="about">
      <div className="container">
        <motion.div 
          className="about-hero"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="about-title">About YugaYatra Retail</h1>
          <p className="about-subtitle">
            Empowering communities to help those in need across India
          </p>
        </motion.div>

        <div className="about-content">
          <motion.div 
            className="company-section"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2>Our Story</h2>
            <p>
              YugaYatra Retail (Opc) Pvt Ltd was founded with a vision to bridge the gap 
              between those who need help and those who want to help. We believe that 
              technology can be a powerful tool for social good, and our platform serves 
              as a digital bridge connecting compassionate individuals with destitute 
              people across India.
            </p>
            <p>
              Our journey began with a simple observation: many people want to help 
              those in need, but they often don't know how or where to start. 
              Similarly, destitute individuals often remain invisible to the systems 
              designed to help them. We created this platform to solve both problems.
            </p>
          </motion.div>

          <motion.div 
            className="values-section"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <div className="value-icon">
                  <FaHeart />
                </div>
                <h3>Compassion</h3>
                <p>We approach every situation with empathy and understanding, recognizing the dignity of every individual.</p>
              </div>
              
              <div className="value-card">
                <div className="value-icon">
                  <FaHandshake />
                </div>
                <h3>Collaboration</h3>
                <p>We believe in the power of community and work together with individuals, organizations, and government bodies.</p>
              </div>
              
              <div className="value-card">
                <div className="value-icon">
                  <FaUsers />
                </div>
                <h3>Inclusivity</h3>
                <p>We ensure our platform is accessible to everyone, regardless of their background or circumstances.</p>
              </div>
              
              <div className="value-card">
                <div className="value-icon">
                  <FaGlobe />
                </div>
                <h3>Transparency</h3>
                <p>We maintain complete transparency in our operations and how we use the information and resources.</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="impact-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <h2>Our Impact</h2>
            <div className="impact-stats">
              <div className="stat-card">
                <h3>1000+</h3>
                <p>Destitute individuals identified</p>
              </div>
              <div className="stat-card">
                <h3>500+</h3>
                <p>Compassionate volunteers</p>
              </div>
              <div className="stat-card">
                <h3>25+</h3>
                <p>Cities covered across India</p>
              </div>
              <div className="stat-card">
                <h3>100%</h3>
                <p>Geolocation accuracy</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="team-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <h2>Our Team</h2>
            <p>
              Our team consists of passionate individuals from diverse backgrounds - 
              technology experts, social workers, and community leaders who share a 
              common vision of creating a more compassionate and connected society.
            </p>
            <p>
              We work closely with local NGOs, government agencies, and community 
              organizations to ensure that the destitute individuals identified through 
              our platform receive the help they need.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About; 