import express from 'express';

import {
  createBooking,
  getAllBookings,
  getBookingById,
  getMyBookings,
  approveBooking,
  rejectBooking,
  cancelBooking
} from '../controllers/bookingController.js';

import { protect }  from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, createBooking);
router.get('/my', protect, getMyBookings);
router.get('/', protect,  getAllBookings);
router.get('/:id', protect, getBookingById);
router.put('/:id/approve', protect, approveBooking);
router.put('/:id/reject', protect, rejectBooking);
router.put('/:id/cancel',protect,  cancelBooking);

export default router;