const mongoose = require('mongoose');
const Tour = require('./Tour');


const MONGODB_URI = 'mongodb+srv://gaganvirdi18:CglhG00BqQBehORD@final-exam.2wrkhwz.mongodb.net/?retryWrites=true&w=majority&appName=Final-Exam';

mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');
   
  })

const tours = [
  {
    name: "Lake Boating Adventure",
    location: "Local Lake",
    activity: "Boating",
    tripType: "Premium",
    image: "/Images/lake-boating.jpg",
    days: "2 Days"
  },
  {
    name: "City Walking Tour",
    location: "Downtown",
    activity: "City Tour",
    tripType: "Standard",
    image: "/Images/city-tour.jpg",
    days: "1 Day"
  }
];

Tour.insertMany(tours).then(() => {
  console.log("Tours seeded");
  mongoose.disconnect();
});