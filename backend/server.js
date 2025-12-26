const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const app = express();
const port = 5000;

// الاتصال بـ MongoDB
mongoose.connect('mongodb://localhost:27017/tourly', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('MongoDB connected');
}).catch((err) => {
  console.log('MongoDB connection error:', err);
});

// استخدم هذا الكود إذا كان ملف index.html في مجلد frontend
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// هذا الكود يعرض ملف index.html عند زيارة المسار /
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

// إضافة مثال لعملية حفظ بيانات الحجز
const bookingSchema = new mongoose.Schema({
  Destination: String,
  TripType: String,
  CheckIn: Date,
  CheckOut: Date,
  Adults: Number,
  Children: Number,
  Budget: Number
});

const Booking = mongoose.model('Booking', bookingSchema);

// نقطة API لحفظ بيانات الحجز في MongoDB
app.post('/api/book', express.json(), async (req, res) => {
  const { Destination, TripType, CheckIn, CheckOut, Adults, Children, Budget } = req.body;

  try {
    const newBooking = new Booking({
      Destination,
      TripType,
      CheckIn,
      CheckOut,
      Adults,
      Children,
      Budget,
    });
    await newBooking.save();
    res.status(201).json({ message: 'Booking saved successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error saving booking', error: err });
  }
});

// إضافة جزء الـ Contact Us
const contactSchema = new mongoose.Schema({
  Name: String,
  Email: String,
  Subject: String,
  Message: String
});

const Contact = mongoose.model('Contact', contactSchema);

// نقطة API لحفظ بيانات الاتصال في MongoDB
app.post('/api/contact', express.json(), async (req, res) => {
  const { Name, Email, Subject, Message } = req.body;

  try {
    const newContact = new Contact({
      Name,
      Email,
      Subject,
      Message
    });
    await newContact.save();
    res.status(201).json({ message: 'Your message has been sent successfully!' });
  } catch (err) {
    res.status(500).json({ message: 'Error saving contact message', error: err });
  }
});

// بدء السيرفر
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
