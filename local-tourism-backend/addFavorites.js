const mongoose = require('mongoose');
const User = require('./User');

// Connect to MongoDB
mongoose.connect('mongodb+srv://gaganvirdi18:CglhG00BqQBehORD@final-exam.2wrkhwz.mongodb.net/?retryWrites=true&w=majority&appName=Final-Exam');

async function addSampleFavorites() {
  try {
    console.log('Adding sample favorites...');
    
    // Find the user
    const user = await User.findOne({ email: 'gagandeeps3922@gmail.com' });
    if (!user) {
      console.log('User not found');
      process.exit(1);
    }
    
    // Clear existing favorites and add proper ones
    user.favorites = [
      {
        destinationId: 1,
        addedAt: new Date()
      },
      {
        destinationId: 7,
        addedAt: new Date()
      }
    ];
    
    await user.save();
    console.log('✅ Sample favorites added successfully!');
    console.log('User favorites:', user.favorites);
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

addSampleFavorites();
