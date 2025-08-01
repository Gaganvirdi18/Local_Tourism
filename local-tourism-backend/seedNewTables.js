const mongoose = require('mongoose');
const Attraction = require('./Attraction');
const Message = require('./Message');

const MONGODB_URI = 'mongodb+srv://gaganvirdi18:CglhG00BqQBehORD@final-exam.2wrkhwz.mongodb.net/?retryWrites=true&w=majority&appName=Final-Exam';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    return seedNewData();
  })
  .then(() => {
    console.log('New data seeded successfully');
    mongoose.disconnect();
  })
  .catch(err => {
    console.error('Error:', err);
    mongoose.disconnect();
  });

async function seedNewData() {
  // Clear existing data
  await Attraction.deleteMany({});
  await Message.deleteMany({});
  
  console.log('Seeding attractions...');

  // Sample attractions for different destinations
  const attractions = [
    // Heart Lake Conservation Area (destinationId: 1)
    {
      id: 1,
      name: "Heart Lake Beach",
      destinationId: 1,
      category: "Nature",
      description: "Sandy beach area perfect for swimming and sunbathing during summer months.",
      image: "/Images/heart-lake-beach.jpg",
      address: "Heart Lake Conservation Area, Brampton, ON",
      ticketPrice: { adult: 5, child: 3, senior: 4 },
      amenities: ["Swimming", "Beach Volleyball", "Picnic Tables", "Washrooms"],
      contactInfo: { phone: "(905) 123-4567", email: "info@heartlake.ca" }
    },
    {
      id: 2,
      name: "Heart Lake Trail",
      destinationId: 1,
      category: "Nature",
      description: "Scenic walking trail around the lake with beautiful views and wildlife spotting opportunities.",
      image: "/Images/heart-lake-trail.jpg",
      address: "Heart Lake Conservation Area, Brampton, ON",
      ticketPrice: { adult: 0, child: 0, senior: 0 },
      amenities: ["Walking Trail", "Bird Watching", "Photography Spots", "Benches"],
      contactInfo: { phone: "(905) 123-4567", email: "trails@heartlake.ca" }
    },

    // David Dunlap Observatory (destinationId: 2)
    {
      id: 3,
      name: "Main Observatory Dome",
      destinationId: 2,
      category: "Cultural",
      description: "Historic observatory with massive telescope for stargazing and astronomy programs.",
      image: "/Images/observatory-dome.jpg",
      address: "123 Hillsview Dr, Richmond Hill, ON",
      ticketPrice: { adult: 15, child: 10, senior: 12 },
      amenities: ["Telescope Viewing", "Guided Tours", "Gift Shop", "Parking"],
      contactInfo: { phone: "(905) 884-2112", website: "https://dunlap.utoronto.ca" }
    },
    {
      id: 4,
      name: "Astronomy Education Center",
      destinationId: 2,
      category: "Cultural",
      description: "Interactive learning center with exhibits about space, planets, and astronomy.",
      image: "/Images/astronomy-center.jpg",
      address: "123 Hillsview Dr, Richmond Hill, ON",
      ticketPrice: { adult: 8, child: 5, senior: 6 },
      amenities: ["Interactive Exhibits", "Planetarium Shows", "Educational Programs", "Accessibility Features"],
      contactInfo: { phone: "(905) 884-2112", email: "education@dunlap.utoronto.ca" }
    },

    // PAMA Brampton (destinationId: 3)
    {
      id: 5,
      name: "Art Gallery",
      destinationId: 3,
      category: "Cultural",
      description: "Contemporary art gallery featuring local and international artists' works.",
      image: "/Images/pama-gallery.jpg",
      address: "9 Wellington St E, Brampton, ON",
      ticketPrice: { adult: 12, child: 6, senior: 10 },
      amenities: ["Art Exhibitions", "Guided Tours", "Workshop Space", "Accessibility Features"],
      contactInfo: { phone: "(905) 874-2909", website: "https://pama.peelregion.ca" }
    },
    {
      id: 6,
      name: "Local History Museum",
      destinationId: 3,
      category: "Museum",
      description: "Explore the rich history of Brampton and Peel Region through interactive exhibits.",
      image: "/Images/pama-museum.jpg",
      address: "9 Wellington St E, Brampton, ON",
      ticketPrice: { adult: 10, child: 5, senior: 8 },
      amenities: ["Historical Exhibits", "Archive Research", "Educational Programs", "Gift Shop"],
      contactInfo: { phone: "(905) 874-2909", email: "info@pama.peelregion.ca" }
    },

    // Gage Park (destinationId: 4)
    {
      id: 7,
      name: "Rose Garden",
      destinationId: 4,
      category: "Park",
      description: "Beautiful rose garden with over 100 varieties of roses, perfect for photography.",
      image: "/Images/gage-park-roses.jpg",
      address: "Gage Park, Brampton, ON",
      ticketPrice: { adult: 0, child: 0, senior: 0 },
      amenities: ["Rose Garden", "Photography", "Benches", "Walking Paths"],
      contactInfo: { phone: "(905) 874-2000", email: "parks@brampton.ca" }
    },
    {
      id: 8,
      name: "Playground Area",
      destinationId: 4,
      category: "Park",
      description: "Large playground with modern equipment suitable for children of all ages.",
      image: "/Images/gage-park-playground.jpg",
      address: "Gage Park, Brampton, ON",
      ticketPrice: { adult: 0, child: 0, senior: 0 },
      amenities: ["Playground Equipment", "Safety Features", "Picnic Tables", "Washrooms"],
      contactInfo: { phone: "(905) 874-2000" }
    },

    // Richmond Green Park (destinationId: 5)
    {
      id: 9,
      name: "Sports Complex",
      destinationId: 5,
      category: "Sports",
      description: "Multi-purpose sports facility with tennis courts, basketball courts, and soccer fields.",
      image: "/Images/richmond-sports.jpg",
      address: "1300 Elgin Mills Rd E, Richmond Hill, ON",
      ticketPrice: { adult: 15, child: 8, senior: 10 },
      amenities: ["Tennis Courts", "Basketball Courts", "Soccer Fields", "Equipment Rental"],
      contactInfo: { phone: "(905) 771-8800", website: "https://richmondhill.ca" }
    },
    {
      id: 10,
      name: "Nature Trail",
      destinationId: 5,
      category: "Nature",
      description: "Peaceful walking trail through natural woodland areas with interpretive signs.",
      image: "/Images/richmond-trail.jpg",
      address: "1300 Elgin Mills Rd E, Richmond Hill, ON",
      ticketPrice: { adult: 0, child: 0, senior: 0 },
      amenities: ["Walking Trail", "Nature Interpretation", "Bird Watching", "Rest Areas"],
      contactInfo: { email: "parks@richmondhill.ca" }
    }
  ];

  // Insert attractions
  for (const attraction of attractions) {
    try {
      await Attraction.create(attraction);
      console.log(`✓ Added attraction: ${attraction.name}`);
    } catch (error) {
      console.error(`Error adding attraction ${attraction.name}:`, error.message);
    }
  }

  console.log('Seeding sample support messages...');

  // Sample support messages
  const messages = [
    {
      userEmail: "john@example.com",
      userName: "John Doe",
      subject: "Booking Issue - Unable to Complete Payment",
      message: "Hi, I'm having trouble completing my payment for booking ID BK1234567. The payment page keeps timing out. Can you help?",
      category: "Payment Problem",
      priority: "High"
    },
    {
      userEmail: "jane@example.com",
      userName: "Jane Smith", 
      subject: "Question about Heart Lake Tour",
      message: "I'd like to know more about what's included in the Heart Lake tour. Is lunch provided? What should I bring?",
      category: "General Inquiry",
      priority: "Medium"
    },
    {
      userEmail: "mike@example.com",
      userName: "Mike Johnson",
      subject: "Great Experience!",
      message: "Just wanted to say thank you for the amazing tour at David Dunlap Observatory. The guide was fantastic and very knowledgeable!",
      category: "Feedback",
      priority: "Low"
    }
  ];

  // Insert messages
  for (const message of messages) {
    try {
      await Message.create(message);
      console.log(`✓ Added support message from: ${message.userName}`);
    } catch (error) {
      console.error(`Error adding message from ${message.userName}:`, error.message);
    }
  }

  console.log('\n🎉 Successfully seeded:');
  console.log(`   - ${attractions.length} attractions`);
  console.log(`   - ${messages.length} support messages`);
  console.log('\n📊 Database now has 7 collections total:');
  console.log('   1. users');
  console.log('   2. destinations');
  console.log('   3. bookings');
  console.log('   4. blogs');
  console.log('   5. tours');
  console.log('   6. attractions ✨ NEW');
  console.log('   7. messages ✨ NEW');
}
