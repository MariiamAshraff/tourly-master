const express = require('express');
const { saveBookingDetails, getPopularDestinations } = require('../controllers/travelController');

const router = express.Router();

// Save booking details
router.post('/save-booking', saveBookingDetails);

// Get popular destinations
router.get('/popular-destinations', getPopularDestinations);

module.exports = router;