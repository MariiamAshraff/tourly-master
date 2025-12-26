const Booking = require('../models/Booking');

// Save booking details to database
const saveBookingDetails = async (req, res) => {
  const { Destination, TripType, CheckIn, CheckOut, Adults, Children,Budget} = req.body;

  const newBooking = new Booking({
    Destination,
    TripType,
    CheckIn,
    CheckOut,
    Adults,
    Children,
    Budget ,
  });

  try {
    await newBooking.save();
    res.status(201).json({ message: 'Booking details saved successfully!' });
  } catch (error) {
    res.status(500).json({ message: 'Error saving booking details.' });
  }
};

// Get popular destinations
const getPopularDestinations = (req, res) => {
  const destinations = [
    { name: "Paris", country: "France", imageUrl: "https://images.unsplash.com/photo-1431274172761-fca41d930114?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60", price: 799 },
    { name: "Tokyo", country: "Japan", imageUrl: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60", price: 799 },
    { name: "New York", country: "USA", imageUrl: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60", price: 699 },
    { name: "Rome", country: "Italy", imageUrl: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60", price: 899 }
  ];

  res.status(200).json(destinations);
};

module.exports = { saveBookingDetails, getPopularDestinations };