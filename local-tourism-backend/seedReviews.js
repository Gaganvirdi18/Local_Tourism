const mongoose = require('mongoose');
const Review = require('./Review');
const User = require('./User');
const Destination = require('./Destination');

// Connect to MongoDB
mongoose.connect('mongodb+srv://deepakguptag89:Deepak12%24@cluster0.k4vv1.mongodb.net/local_tourism?retryWrites=true&writeConcern=majority')
  .then(() => {
    console.log('Connected to MongoDB Atlas');
    seedReviews();
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

async function seedReviews() {
  try {
    // Clear existing reviews
    await Review.deleteMany({});
    console.log('Cleared existing reviews');

    // Get some users for realistic reviews
    const users = await User.find().limit(5);
    if (users.length === 0) {
      console.log('No users found. Please create some users first.');
      return;
    }

    // Get destinations for reviews
    const destinations = await Destination.find().limit(5);
    
    const sampleReviews = [
      {
        userId: users[0]._id,
        userEmail: users[0].email,
        userName: users[0].name,
        itemType: 'destination',
        itemId: destinations[0]?.id || 1,
        itemName: destinations[0]?.name || 'Sample Destination',
        rating: 5,
        title: 'Amazing Experience!',
        comment: 'Had the most wonderful time visiting this place. The scenery was breathtaking and the local guides were extremely knowledgeable. Would definitely recommend to anyone looking for an authentic cultural experience.',
        isVerified: true,
        helpful: 12,
        visitDate: new Date('2024-12-15'),
        status: 'approved'
      },
      {
        userId: users[1]._id,
        userEmail: users[1].email,
        userName: users[1].name,
        itemType: 'destination',
        itemId: destinations[1]?.id || 2,
        itemName: destinations[1]?.name || 'Another Destination',
        rating: 4,
        title: 'Great for families',
        comment: 'Perfect destination for a family vacation. Kids loved the interactive exhibits and there were plenty of activities for all ages. Only minor issue was the parking situation.',
        isVerified: true,
        helpful: 8,
        visitDate: new Date('2024-11-20'),
        status: 'approved'
      },
      {
        userId: users[2]._id,
        userEmail: users[2].email,
        userName: users[2].name,
        itemType: 'destination',
        itemId: destinations[0]?.id || 1,
        itemName: destinations[0]?.name || 'Sample Destination',
        rating: 4,
        title: 'Beautiful place, crowded though',
        comment: 'The location itself is stunning with amazing photo opportunities. However, it gets quite crowded during peak hours. I recommend visiting early morning or late afternoon.',
        isVerified: true,
        helpful: 5,
        visitDate: new Date('2024-10-10'),
        status: 'approved'
      },
      {
        userId: users[3]._id,
        userEmail: users[3].email,
        userName: users[3].name,
        itemType: 'destination',
        itemId: destinations[2]?.id || 3,
        itemName: destinations[2]?.name || 'Third Destination',
        rating: 5,
        title: 'Exceeded expectations',
        comment: 'This place completely exceeded my expectations. The natural beauty combined with rich history makes it a must-visit. Staff was friendly and facilities were clean.',
        isVerified: true,
        helpful: 15,
        visitDate: new Date('2024-09-25'),
        status: 'approved'
      },
      {
        userId: users[4]._id,
        userEmail: users[4].email,
        userName: users[4].name,
        itemType: 'destination',
        itemId: destinations[1]?.id || 2,
        itemName: destinations[1]?.name || 'Another Destination',
        rating: 3,
        title: 'Okay experience',
        comment: 'It was an okay experience. The place has potential but needs better maintenance. The tour guide was good but some facilities need upgrading.',
        isVerified: false,
        helpful: 2,
        visitDate: new Date('2024-08-15'),
        status: 'approved'
      },
      {
        userId: users[0]._id,
        userEmail: users[0].email,
        userName: users[0].name,
        itemType: 'tour',
        itemId: 1,
        itemName: 'Heritage Walking Tour',
        rating: 5,
        title: 'Best tour ever!',
        comment: 'This heritage walking tour was absolutely fantastic! Our guide was incredibly knowledgeable about the local history and culture. The pace was perfect and we got to see hidden gems.',
        isVerified: true,
        helpful: 20,
        visitDate: new Date('2024-12-01'),
        status: 'approved'
      },
      {
        userId: users[1]._id,
        userEmail: users[1].email,
        userName: users[1].name,
        itemType: 'tour',
        itemId: 2,
        itemName: 'Nature Adventure Tour',
        rating: 4,
        title: 'Great adventure',
        comment: 'Had an amazing time on this nature adventure tour. Saw lots of wildlife and the hiking trails were well-maintained. Good value for money.',
        isVerified: true,
        helpful: 7,
        visitDate: new Date('2024-11-15'),
        status: 'approved'
      },
      {
        userId: users[2]._id,
        userEmail: users[2].email,
        userName: users[2].name,
        itemType: 'tour',
        itemId: 1,
        itemName: 'Heritage Walking Tour',
        rating: 4,
        title: 'Very informative',
        comment: 'Learned so much about the local history and culture. The guide was passionate and made the tour very engaging. Would do it again!',
        isVerified: true,
        helpful: 6,
        visitDate: new Date('2024-10-20'),
        status: 'approved'
      }
    ];

    // Insert reviews with proper IDs
    for (let i = 0; i < sampleReviews.length; i++) {
      const review = new Review({
        ...sampleReviews[i],
        id: i + 1
      });
      await review.save();
    }

    console.log(`✅ Successfully seeded ${sampleReviews.length} reviews`);
    
    // Show statistics
    const totalReviews = await Review.countDocuments();
    const averageRating = await Review.aggregate([
      { $group: { _id: null, avgRating: { $avg: "$rating" } } }
    ]);
    
    console.log(`📊 Total reviews: ${totalReviews}`);
    console.log(`⭐ Average rating: ${averageRating[0]?.avgRating.toFixed(1) || 0}`);
    
    mongoose.connection.close();
    console.log('Database connection closed');
    
  } catch (error) {
    console.error('Error seeding reviews:', error);
    mongoose.connection.close();
  }
}
