const express = require('express');
const router = express.Router();

// Handle image upload (base64)
router.post('/', async (req, res) => {
  try {
    const { image } = req.body;
    
    if (!image) {
      return res.status(400).json({ message: 'Image is required' });
    }

    // For now, we'll accept base64 images directly
    // In production, you might want to store images in cloud storage
    res.json({ 
      message: 'Image uploaded successfully',
      imageUrl: image // Return the base64 image
    });
  } catch (error) {
    res.status(500).json({ message: 'Upload failed', error: error.message });
  }
});

module.exports = router; 