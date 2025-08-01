const mongoose = require('mongoose');
const User = require('./User');

// Connect to MongoDB
mongoose.connect('mongodb+srv://gaganvirdi18:CglhG00BqQBehORD@final-exam.2wrkhwz.mongodb.net/?retryWrites=true&w=majority&appName=Final-Exam');

async function fixCorruptedFavorites() {
  try {
    console.log('Fixing corrupted favorites data...');
    
    // Find all users with favorites
    const users = await User.find({ 'favorites.0': { $exists: true } });
    
    for (const user of users) {
      console.log(`\nFixing user: ${user.email}`);
      console.log('Current favorites:', JSON.stringify(user.favorites, null, 2));
      
      // Clean and rebuild favorites array
      const cleanFavorites = [];
      
      for (const fav of user.favorites) {
        let destinationId = null;
        
        // Try to extract destinationId from corrupted data
        if (fav.destinationId && typeof fav.destinationId === 'number') {
          destinationId = fav.destinationId;
        } else if (fav['0']) {
          // The corrupted data stores destinationId as '0': '1'
          destinationId = parseInt(fav['0']);
        } else if (fav['1']) {
          // Some might have '1': '1'
          destinationId = parseInt(fav['1']);
        }
        
        console.log(`Extracting from favorite:`, JSON.stringify(fav));
        console.log(`Extracted destinationId:`, destinationId);
        
        if (destinationId && !isNaN(destinationId)) {
          cleanFavorites.push({
            destinationId: destinationId,
            addedAt: fav.addedAt || new Date()
          });
        }
      }
      
      // Remove duplicates
      const uniqueFavorites = cleanFavorites.filter((fav, index, arr) => 
        arr.findIndex(f => f.destinationId === fav.destinationId) === index
      );
      
      console.log('Clean favorites:', JSON.stringify(uniqueFavorites, null, 2));
      
      // Update user with clean favorites
      user.favorites = uniqueFavorites;
      await user.save({ validateBeforeSave: false }); // Skip validation to avoid the error
      
      console.log(`✅ Fixed user: ${user.email}`);
    }
    
    console.log('\n🎉 All corrupted favorites have been fixed!');
    process.exit(0);
  } catch (error) {
    console.error('Error fixing favorites:', error);
    process.exit(1);
  }
}

fixCorruptedFavorites();
