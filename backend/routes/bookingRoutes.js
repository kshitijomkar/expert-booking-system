const express = require('express');
const router = express.Router();
const { createBooking, getBookingsByEmail, updateBookingStatus, getBookedSlots } = require('../controllers/bookingController');

router.post('/', createBooking);
router.get('/', getBookingsByEmail);
router.get('/expert/:expertId', getBookedSlots); // <-- NEW ROUTE ADDED
router.patch('/:id/status', updateBookingStatus);

module.exports = router;