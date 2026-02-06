import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCamera, FaMapMarkerAlt, FaClock, FaCalendar } from 'react-icons/fa';
import CameraModal from '../components/CameraModal';
import DestituteCard from '../components/DestituteCard';
import axios from 'axios';
import './Home.css';

const Home = () => {
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [destitutes, setDestitutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDestitutes();
  }, []);

  const fetchDestitutes = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/destitutes');
      setDestitutes(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load destitute reports');
      console.error('Error fetching destitutes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCameraOpen = () => {
    setIsCameraOpen(true);
  };

  const handleCameraClose = () => {
    setIsCameraOpen(false);
  };

  const handlePhotoUploaded = () => {
    fetchDestitutes(); // Refresh the list
    setIsCameraOpen(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this report?')) return;
    try {
      await axios.delete(`/api/destitutes/${id}`);
      setDestitutes(destitutes.filter(d => d._id !== id));
    } catch (err) {
      alert('Failed to delete report.');
    }
  };

  return (
    <div className="home">
      <div className="container">
        {/* Hero Section */}
        <motion.div 
          className="hero-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="hero-title">Meet The Destitutes of India</h1>
          <p className="hero-subtitle">
            Help us identify and support those in need across India
          </p>
        </motion.div>

        {/* Main Action Card */}
        <motion.div 
          className="action-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="action-card-content">
            <div className="camera-icon">
              <FaCamera />
            </div>
            <h2 className="action-title">FOUND A DESTITUTE - Take Picture</h2>
            <p className="action-description">
              Click the button below to open your camera and take a picture of a destitute person. 
              Your location will be automatically captured to help with assistance.
            </p>
            <button 
              className="btn btn-primary action-btn"
              onClick={handleCameraOpen}
            >
              <FaCamera /> Open Camera
            </button>
          </div>
        </motion.div>

        {/* Destitutes Gallery */}
        <div className="destitutes-section">
          <h2 className="section-title">Recent Reports</h2>
          
          {loading && (
            <div className="loading-container">
              <div className="loading"></div>
              <p>Loading reports...</p>
            </div>
          )}

          {error && (
            <div className="error-message">
              <p>{error}</p>
              <button 
                className="btn btn-secondary"
                onClick={fetchDestitutes}
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && destitutes.length === 0 && (
            <div className="empty-state">
              <p>No destitute reports found. Be the first to help!</p>
            </div>
          )}

          {!loading && !error && destitutes.length > 0 && (
            <div className="destitutes-grid">
              {destitutes.map((destitute) => (
                <DestituteCard 
                  key={destitute._id} 
                  destitute={destitute}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Camera Modal */}
      {isCameraOpen && (
        <CameraModal
          onClose={handleCameraClose}
          onPhotoUploaded={handlePhotoUploaded}
        />
      )}
    </div>
  );
};

export default Home; 