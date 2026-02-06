const express = require('express');
const router = express.Router();
const Destitute = require('../models/Destitute');

// Get all destitutes
router.get('/', async (req, res) => {
  try {
    const destitutes = await Destitute.find({ status: 'active' })
      .sort({ timestamp: -1 })
      .limit(50);
    res.json(destitutes);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Post new destitute
router.post('/', async (req, res) => {
  try {
    const { image, location, description, reportedBy } = req.body;

    if (!image || !location || !location.coordinates) {
      return res.status(400).json({ message: 'Image and location are required' });
    }

    const destitute = new Destitute({
      image,
      location,
      description: description || '',
      reportedBy: reportedBy || 'Anonymous'
    });

    const savedDestitute = await destitute.save();
    res.status(201).json(savedDestitute);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get destitute by ID
router.get('/:id', async (req, res) => {
  try {
    const destitute = await Destitute.findById(req.params.id);
    if (!destitute) {
      return res.status(404).json({ message: 'Destitute not found' });
    }
    res.json(destitute);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update destitute status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const destitute = await Destitute.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!destitute) {
      return res.status(404).json({ message: 'Destitute not found' });
    }
    res.json(destitute);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete destitute by ID
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Destitute.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Destitute not found' });
    }
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router; 