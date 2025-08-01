const mongoose = require('mongoose');
const Destination = require('./Destination');
const User = require('./User');
const Booking = require('./Booking');

const MONGODB_URI = 'mongodb+srv://gaganvirdi18:CglhG00BqQBehORD@final-exam.2wrkhwz.mongodb.net/?retryWrites=true&w=majority&appName=Final-Exam';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    return seedData();
  })
  .then(() => {
    console.log('Database seeded successfully');
    mongoose.disconnect();
  })
  .catch(err => {
    console.error('Error:', err);
    mongoose.disconnect();
  });

async function seedData() {
  // Clear existing data (optional)
  // await Destination.deleteMany({});
  // await User.deleteMany({});
  // await Booking.deleteMany({});

  // Add destinations
  const destinations = [
    {
      id: 1,
      name: "Heart Lake Conservation Area",
      image: "/Images/heart-lake-brampton.jpg",
      days: "1 Day",
      price: "$35",
      location: "Brampton, Ontario",
      pere: "Beautiful lake with walking trails, picnic areas, and scenic views. Perfect for a day out with family.",
      activity: "Nature Walk",
      tripType: "Standard"
    },
    {
      id: 2,
      name: "David Dunlap Observatory",
      image: "/Images/david-dunlap-observatory.jpg",
      days: "Half Day",
      price: "$25",
      location: "Richmond Hill, Ontario",
      pere: "Historic observatory offering stargazing experiences and educational programs about astronomy.",
      activity: "Stargazing",
      tripType: "Premium"
    },
    {
      id: 3,
      name: "PAMA Brampton",
      image: "/Images/pama-brampton.jpg",
      days: "2 Hours",
      price: "$20",
      location: "Brampton, Ontario",
      pere: "Peel Art Gallery, Museum and Archives showcasing local history and contemporary art.",
      activity: "Museum Tour",
      tripType: "Standard"
    },
    {
      id: 4,
      name: "Gage Park",
      image: "/Images/Gagepark.jpg",
      days: "Half Day",
      price: "$15",
      location: "Brampton, Ontario",
      pere: "Beautiful park with gardens, walking paths, and recreational facilities.",
      activity: "Park Visit",
      tripType: "Standard"
    },
    {
      id: 5,
      name: "Richmond Green Park",
      image: "/Images/richmond-green-park.jpg",
      days: "1 Day",
      price: "$30",
      location: "Richmond Hill, Ontario",
      pere: "Large recreational park with sports facilities, trails, and family activities.",
      activity: "Recreation",
      tripType: "Standard"
    }
  ];

  for (const dest of destinations) {
    const existing = await Destination.findOne({ id: dest.id });
    if (!existing) {
      await Destination.create(dest);
      console.log(`Created destination: ${dest.name}`);
    } else {
      console.log(`Destination already exists: ${dest.name}`);
    }
  }

  // Add sample users
  const users = [
    {
      name: "Admin User",
      email: "admin@test.com",
      password: "admin123",
      isAdmin: true,
      status: "active"
    },
    {
      name: "John Doe",
      email: "john@example.com",
      password: "password123",
      isAdmin: false,
      status: "active"
    },
    {
      name: "Jane Smith",
      email: "jane@example.com",
      password: "password123",
      isAdmin: false,
      status: "active"
    }
  ];

  for (const userData of users) {
    const existing = await User.findOne({ email: userData.email });
    if (!existing) {
      await User.create(userData);
      console.log(`Created user: ${userData.name}`);
    } else {
      console.log(`User already exists: ${userData.name}`);
    }
  }

  // Add sample bookings
  const bookings = [
    {
      tourId: 1,
      tourName: "Heart Lake Conservation Area",
      userName: "John Doe",
      userEmail: "john@example.com",
      adults: 2,
      children: 1,
      total: 105
    },
    {
      tourId: 2,
      tourName: "David Dunlap Observatory",
      userName: "Jane Smith",
      userEmail: "jane@example.com",
      adults: 1,
      children: 0,
      total: 25
    },
    {
      tourId: 3,
      tourName: "PAMA Brampton",
      userName: "John Doe",
      userEmail: "john@example.com",
      adults: 2,
      children: 2,
      total: 80
    }
  ];

  for (const bookingData of bookings) {
    await Booking.create(bookingData);
    console.log(`Created booking for: ${bookingData.tourName}`);
  }
}
