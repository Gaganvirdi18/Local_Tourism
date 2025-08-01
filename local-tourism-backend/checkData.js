const mongoose = require('mongoose');
const User = require('./User');
const Destination = require('./Destination');

// Connect to MongoDB
mongoose.connect('mongodb+srv://gaganvirdi18:CglhG00BqQBehORD@final-exam.2wrkhwz.mongodb.net/?retryWrites=true&w=majority&appName=Final-Exam');

async function checkData() {
  try {
    console.log('Checking available destinations...');
    const destinations = await Destination.find({}).select('id name').limit(10);
    console.log('Available destinations:', destinations);
    
    console.log('\nChecking users with favorites...');
    const users = await User.find({ 'favorites.0': { $exists: true } });
    for (const user of users) {
      console.log(`\nUser: ${user.email}`);
      console.log('Current favorites:', JSON.stringify(user.favorites, null, 2));
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkData();
