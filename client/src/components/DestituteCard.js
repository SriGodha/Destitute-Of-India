import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaClock, FaCalendar, FaExternalLinkAlt } from 'react-icons/fa';
import './DestituteCard.css';

const DestituteCard = ({ destitute, onDelete }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const openInMaps = () => {
    const [lng, lat] = destitute.location.coordinates;
    window.open(`https://www.google.com/maps?q=${lat},${lng}`, '_blank');
  };

  return (
    <motion.div 
      className="destitute-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
    >
      <div className="card-image-container">
        <img 
          src={destitute.image} 
          alt="Destitute person" 
          className="card-image"
          loading="lazy"
        />
        <div className="card-overlay">
          <button 
            className="map-btn"
            onClick={openInMaps}
            title="Open in Google Maps"
          >
            <FaExternalLinkAlt />
          </button>
        </div>
      </div>

      <div className="card-content">
        <div className="location-info">
          <div className="location-header">
            <FaMapMarkerAlt className="location-icon" />
            <h3 className="location-title">Location</h3>
          </div>
          <p className="location-address">{destitute.location.address}</p>
          <div className="location-details">
            <span className="location-city">{destitute.location.city}</span>
            <span className="location-state">{destitute.location.state}</span>
          </div>
        </div>

        <div className="time-info">
          <div className="time-item">
            <FaCalendar className="time-icon" />
            <span>{formatDate(destitute.timestamp)}</span>
          </div>
          <div className="time-item">
            <FaClock className="time-icon" />
            <span>{formatTime(destitute.timestamp)}</span>
          </div>
        </div>

        {destitute.description && (
          <div className="description">
            <p>{destitute.description}</p>
          </div>
        )}

        <div className="card-footer">
          <span className="reported-by">
            Reported by: {destitute.reportedBy}
          </span>
          <span className="status-badge">
            {destitute.status}
          </span>
          {/* Delete Button */}
          {onDelete && (
            <button
              className="delete-btn"
              onClick={() => onDelete(destitute._id)}
              style={{ background: 'red', color: 'white', marginTop: '10px', border: 'none', borderRadius: '6px', padding: '8px 16px', cursor: 'pointer' }}
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default DestituteCard; 