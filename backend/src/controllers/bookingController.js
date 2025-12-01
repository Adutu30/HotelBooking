import Booking from '../models/Booking.js';

export const createBooking = async (req, res) => {
  try {
    const { hotelId, checkIn, checkOut, guests } = req.body;
    const userId = req.user.userId;

    const booking = new Booking({
      user: userId,
      hotelId,
      checkIn,
      checkOut,
      guests
    });

    await booking.save();
    res.status(201).json({ message: 'Booking created', booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getUserBookings = async (req, res) => {
  try {
    const userId = req.user.userId;
    const bookings = await Booking.find({ user: userId });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};