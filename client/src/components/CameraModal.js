import React, { useState, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCamera, FaMapMarkerAlt, FaTimes, FaUpload, FaLocationArrow } from 'react-icons/fa';
import axios from 'axios';
import './CameraModal.css';

const CameraModal = ({ onClose, onPhotoUploaded }) => {
  const [capturedImage, setCapturedImage] = useState(null);
  const [location, setLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [description, setDescription] = useState('');
  
  const webcamRef = useRef(null);
  const fileInputRef = useRef(null);

  const getLocation = useCallback(async () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by this browser.');
      return;
    }

    setIsLoading(true);
    setLocationError(null);

    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        });
      });

      const { latitude, longitude } = position.coords;
      
      // Get address from coordinates using reverse geocoding
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`
        );
        const data = await response.json();
        
        setLocation({
          coordinates: [longitude, latitude],
          address: data.display_name,
          city: data.address?.city || data.address?.town || data.address?.village || 'Unknown',
          state: data.address?.state || 'Unknown',
          country: data.address?.country || 'India'
        });
      } catch (error) {
        // Fallback if reverse geocoding fails
        setLocation({
          coordinates: [longitude, latitude],
          address: `Location at ${latitude.toFixed(6)}, ${longitude.toFixed(6)}`,
          city: 'Unknown',
          state: 'Unknown',
          country: 'India'
        });
      }
    } catch (error) {
      setLocationError('Location access denied. Please enable location services to continue.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const capturePhoto = useCallback(() => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      setCapturedImage(imageSrc);
    }
  }, []);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setCapturedImage(reader.result); // base64 string
    };
    reader.readAsDataURL(file);
  };

  const retakePhoto = () => {
    setCapturedImage(null);
    setLocation(null);
    setLocationError(null);
    setDescription('');
  };

  const handlePost = async () => {
    if (!capturedImage || !location) {
      alert('Please capture a photo and enable location access.');
      return;
    }

    setUploading(true);

    try {
      const destituteData = {
        image: capturedImage,
        location: {
          type: 'Point',
          coordinates: location.coordinates,
          address: location.address,
          city: location.city,
          state: location.state,
          country: location.country
        },
        description: description.trim(),
        timestamp: new Date().toISOString()
      };

      await axios.post('/api/destitutes', destituteData);
      
      onPhotoUploaded();
      alert('Photo posted successfully!');
    } catch (error) {
      console.error('Error posting photo:', error);
      alert('Failed to post photo. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const openInMaps = () => {
    if (location) {
      const [lng, lat] = location.coordinates;
      window.open(`https://www.google.com/maps?q=${lat},${lng}`, '_blank');
    }
  };

  return (
    <AnimatePresence>
      <motion.div 
        className="camera-modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div 
          className="camera-modal"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="camera-modal-header">
            <h2>Take Photo</h2>
            <button className="close-btn" onClick={onClose}>
              <FaTimes />
            </button>
          </div>

          <div className="camera-modal-content">
            {!capturedImage ? (
              <div className="camera-section">
                <Webcam
                  ref={webcamRef}
                  screenshotFormat="image/jpeg"
                  className="webcam"
                  videoConstraints={{
                    width: 640,
                    height: 480,
                    facingMode: "environment"
                  }}
                />
                <button 
                  className="btn btn-primary capture-btn"
                  onClick={capturePhoto}
                >
                  <FaCamera /> Capture Photo
                </button>
                {/* Upload from Device Button */}
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                />
                <button
                  className="btn btn-secondary"
                  style={{ marginTop: '10px' }}
                  onClick={() => fileInputRef.current.click()}
                >
                  <FaUpload /> Upload from Device
                </button>
              </div>
            ) : (
              <div className="preview-section">
                <img 
                  src={capturedImage} 
                  alt="Captured" 
                  className="captured-image"
                />
                
                <div className="location-section">
                  {!location && !locationError && (
                    <button 
                      className="btn btn-secondary location-btn"
                      onClick={getLocation}
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <div className="loading"></div>
                          Getting Location...
                        </>
                      ) : (
                        <>
                          <FaLocationArrow />
                          Enable Location
                        </>
                      )}
                    </button>
                  )}

                  {locationError && (
                    <div className="location-error">
                      <p>{locationError}</p>
                      <button 
                        className="btn btn-secondary"
                        onClick={getLocation}
                      >
                        Try Again
                      </button>
                    </div>
                  )}

                  {location && (
                    <div className="location-info">
                      <h4><FaMapMarkerAlt /> Location Details</h4>
                      <p><strong>Address:</strong> {location.address}</p>
                      <p><strong>City:</strong> {location.city}</p>
                      <p><strong>State:</strong> {location.state}</p>
                      <button 
                        className="btn btn-secondary"
                        onClick={openInMaps}
                      >
                        Open in Google Maps
                      </button>
                    </div>
                  )}
                </div>

                <div className="description-section">
                  <label htmlFor="description">Description (Optional):</label>
                  <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Add any additional details about the situation..."
                    rows="3"
                  />
                </div>

                <div className="action-buttons">
                  <button 
                    className="btn btn-secondary"
                    onClick={retakePhoto}
                  >
                    Retake Photo
                  </button>
                  <button 
                    className="btn btn-primary"
                    onClick={handlePost}
                    disabled={!location || uploading}
                  >
                    {uploading ? (
                      <>
                        <div className="loading"></div>
                        Posting...
                      </>
                    ) : (
                      <>
                        <FaUpload />
                        Post it
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CameraModal; 