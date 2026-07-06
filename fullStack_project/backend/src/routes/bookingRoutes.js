const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const { requireAuth } = require('../middlewares/authMiddleware');

router.post('/', requireAuth, bookingController.createBooking);
router.get('/', requireAuth, bookingController.getUserBookings);
router.get('/:id', requireAuth, bookingController.getBookingById);

module.exports = router;
