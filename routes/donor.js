const express = require('express');
const router = express.Router();
const {
  createDonorProfile,
  getDonorProfile,
  updateDonorProfile,
  searchDonors,
  toggleAvailability
} = require('../controllers/donorController');
const { protect } = require('../middleware/auth');

router.post('/profile', protect, createDonorProfile);
router.get('/profile', protect, getDonorProfile);
router.put('/profile', protect, updateDonorProfile);
router.get('/search', searchDonors);
router.put('/toggle-availability', protect, toggleAvailability);

module.exports = router;