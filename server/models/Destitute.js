const mongoose = require('mongoose');

const destituteSchema = new mongoose.Schema({
  image: {
    type: String,
    required: true
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      required: true
    },
    address: {
      type: String,
      required: true
    },
    city: String,
    state: String,
    country: {
      type: String,
      default: 'India'
    }
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  description: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['active', 'resolved', 'pending'],
    default: 'active'
  },
  reportedBy: {
    type: String,
    default: 'Anonymous'
  }
}, {
  timestamps: true
});

// Index for geospatial queries
destituteSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Destitute', destituteSchema); 