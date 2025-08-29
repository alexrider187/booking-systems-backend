import Booking from '../models/Booking.js';
import Resource from '../models/Resource.js';

//api/bookings
//post/api/bookings
export const createBooking = async ( req, res ) => {
  try {
    const { resourceId, date } = req.body;

    if(!resourceId || !date ) {
      return res.status(403).json({ message: 'Resource and date are required '});
    }  

    const resource = await Resource.findById(resourceId);
    if(!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    const existBooking = await Booking.findOne({ resource: resourceId, date, status: 'booked' });
    if(existBooking) {
      return res.status(400).json({ message: 'Resource already booked at this date' });
    }

    const booking = new Booking({
      user: req.user._id,
      resource: resourceId,
      date
    });
    await booking.save();

    return res.status(201).json({
      message: 'Booking created successfully',
      booking
    });
  } catch(err) {
    console.error('Create booking error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

//get/bookings/my
//get/api/bookings/my
export const getMyBookings = async ( req, res ) => {
  try {
    const bookings = await Booking.find({ user: req.user._id})
    .populate('resource', 'name  description' )
    .sort({ createdAt: -1});

    res.json({
      message: 'My booking retrieved successfully',
      bookings
    });
  } catch(err) {
    console.error('Get my bookings error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

//get/Allbookings
//get/api/bookings
export const getAllBookings = async ( req, res ) => {
  try {

    if(req.user.role !=='admin') {
      return res.status(403).json({ message: 'Not authorized only admin can view all bookings'});
    }

    const bookings = await Booking.find()
    .populate('user', 'fullName email')
    .populate('resource', 'name description')
    .sort({ createdAt: -1});

    res.json({
      message: 'All booking retrieved successfully',
      bookings
    });
  } catch(err) {
    console.error('Get booking error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

//get/bookingbyid
//get/api/bookings/:id
export const getBookingById = async ( req, res ) => {
  try {
    const booking = await Booking.findById(req.params.id)
    .populate('resource', 'name description')
    .populate('user', 'fullName email');

    if(!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if(booking.user._id.toString() !==req.user._id.toString() && req.user.role !=='admin') {
      return res.status(403).json({ message: 'Not authorized to view this booking' });
    }

    res.json(booking);
  } catch(err) {
    console.error('Get booking by Id error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

//approve bookings
//put/api/:id/approve
export const approveBooking = async (req, res ) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if(req.user.role !=='admin') {
      return res.status(403).json({ message: 'Only admin can approve booking' });
    }

    if(!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    booking.status ='approved';
    await booking.save();

    res.json({
      message: 'Booking approved successfully',
      booking
    });
  } catch(err) {
    console.error('Approve booking error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

//reject booking
//put/api/:id/reject
export const rejectBooking = async ( req, res ) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if(req.user.role !=='admin') {
      return res.status(403).json({ message: 'Not authorized, only admin can reject bookings' });
    }

    if(!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    booking.status ='rejected';
    booking.rejectionReason = req.body.reason || 'No reason provided';
    
    await booking.save();

    res.json({
      message: 'Booking rejected successfully',
      booking
    });
  } catch(err) {
    return res.status(500).json({ message: 'Server error' });
  }
};

//cancel bookings
//put/api/:id/cancel
export const cancelBooking = async ( req, res ) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if(!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if(booking.user.toString() !== req.user._id.toString() && req.user.role !=='admin') {
      return res.status(403).json({ message: 'Not athorized to cancel booking only admin' });
    }

    booking.status = 'cancelled'
    await booking.save();

    res.json({
      message: 'Booking cancelled sucessfully',
      booking
    });

  } catch(err) {
    console.error('Cancel boking error:', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};