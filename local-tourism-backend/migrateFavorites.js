const mongoose = require('mongoose');
const User = require('./User');

const MONGODB_URI = 'mongodb+srv://gaganvirdi18:CglhG00BqQBehORD@final-exam.2wrkhwz.mongodb.net/?retryWrites=true&w=majority&appName=Final-Exam';

async function migrateFavorites() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Find all users with old-style favorites (array of strings)
    const users = await User.find({
      favorites: { $exists: true, $type: 'array', $ne: [] }
    });

    console.log(`Found ${users.length} users with favorites to migrate`);

    for (const user of users) {
      let needsUpdate = false;
      const newFavorites = [];

      for (const favorite of user.favorites) {
        // Check if it's old format (string) or new format (object)
        if (typeof favorite === 'string' || typeof favorite === 'number') {
          // Convert old format to new format
          newFavorites.push({
            destinationId: parseInt(favorite),
            addedAt: new Date() // Use current date as we don't have the original date
          });
          needsUpdate = true;
        } else if (favorite.destinationId) {
          // Already in new format
          newFavorites.push(favorite);
        }
      }

      if (needsUpdate) {
        user.favorites = newFavorites;
        await user.save();
        console.log(`Updated favorites for user: ${user.email}`);
      }
    }

    console.log('Migration completed successfully!');
  } catch (error) {
    console.error('Migration failed:', error);
  } finally {
    await mongoose.disconnect();
  }
}

// Run migration if called directly
if (require.main === module) {
  migrateFavorites();
}

module.exports = migrateFavorites;
