// Booking Controller 
const Booking = require('../models/Booking');

exports.createBooking = async (req, res) => {
  try {
    const { expert, name, email, phone, date, timeSlot, notes } = req.body;
    
    const newBooking = await Booking.create({
      expert, name, email, phone, date, timeSlot, notes
    });

    // Notify all clients about the new booking in real-time
    req.io.emit('slotBooked', { expertId: expert, date, timeSlot });

    res.status(201).json(newBooking);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'This slot is already booked!' });
    }
    res.status(400).json({ message: error.message });
  }
};

exports.getBookingsByEmail = async (req, res) => {
  try {
    const bookings = await Booking.find({ email: req.query.email }).populate('expert');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateBookingStatus = async (req, res) => {
  try {
    const updated = await Booking.findByIdAndUpdate(
      req.params.id, 
      { status: req.body.status }, 
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getBookedSlots = async (req, res) => {
  try {
    const bookings = await Booking.find({ expert: req.params.expertId });
    // We only need the date and timeSlot to disable the buttons on frontend
    const bookedData = bookings.map(b => ({ date: b.date, timeSlot: b.timeSlot }));
    res.json(bookedData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};