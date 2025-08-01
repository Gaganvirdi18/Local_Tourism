const mongoose = require('mongoose');
const Blog = require('./Blog');

const MONGODB_URI = 'mongodb+srv://gaganvirdi18:CglhG00BqQBehORD@final-exam.2wrkhwz.mongodb.net/?retryWrites=true&w=majority&appName=Final-Exam';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    return seedBlogs();
  })
  .then(() => {
    console.log('Blog data seeded successfully');
    mongoose.disconnect();
  })
  .catch(err => {
    console.error('Error:', err);
    mongoose.disconnect();
  });

async function seedBlogs() {
  // Sample blog posts
  const blogs = [
    {
      title: "Island Hopping And Weather Tips",
      content: `
        <p>Embarking on an island hopping adventure requires careful planning and preparation. Weather conditions can change rapidly between islands, making it essential to pack appropriately and stay informed about local forecasts.</p>
        
        <h3>Essential Weather Preparation</h3>
        <p>Before setting off on your island hopping journey, check the weather patterns for each destination. Pack layers that can be easily added or removed as conditions change. Don't forget waterproof gear and sun protection.</p>
        
        <h3>Best Islands for Beginners</h3>
        <p>Start with well-connected islands that have reliable weather reporting and good infrastructure. This will help you gain experience while minimizing risks associated with unpredictable weather.</p>
        
        <h3>Safety Tips</h3>
        <ul>
          <li>Always inform someone of your travel plans</li>
          <li>Carry emergency communication devices</li>
          <li>Check local weather updates regularly</li>
          <li>Have backup plans for each destination</li>
        </ul>
      `,
      excerpt: "Essential tips and weather considerations for your next island hopping adventure. Learn how to prepare for changing conditions and make the most of your tropical getaway.",
      image: "/assets/blog1.webp",
      author: {
        name: "Sarah Johnson",
        email: "sarah@travel.com",
        avatar: "/assets/blog-author.jpeg"
      },
      category: "Adventure",
      tags: ["islands", "weather", "travel tips", "adventure"],
      published: true,
      publishedAt: new Date('2024-05-11'),
      views: 245,
      likes: 18
    },
    {
      title: "Beach Days, Long Hikes, And Mountain Views",
      content: `
        <p>Combining beach relaxation with mountain hiking creates the perfect balanced vacation. This guide will help you plan an itinerary that satisfies both your need for relaxation and adventure.</p>
        
        <h3>Planning Your Multi-Terrain Adventure</h3>
        <p>The key to a successful beach and mountain vacation is strategic planning. Consider staying in coastal areas with nearby mountain access, allowing you to enjoy both environments without long travel times.</p>
        
        <h3>Essential Gear for Both Environments</h3>
        <p>Pack versatile clothing that works well in both beach and mountain settings. Lightweight, quick-dry materials are ideal for transitioning between activities.</p>
        
        <h3>Best Destinations for Combined Adventures</h3>
        <p>Look for destinations that offer both coastal and mountainous terrain within a reasonable distance. Many Mediterranean and Pacific coast regions provide excellent options for this type of vacation.</p>
      `,
      excerpt: "Discover how to perfectly balance beach relaxation with mountain adventures. Tips for planning the ultimate multi-terrain vacation experience.",
      image: "/assets/blog2.webp",
      author: {
        name: "Mike Chen",
        email: "mike@travel.com",
        avatar: "/assets/blog-author.jpeg"
      },
      category: "Nature",
      tags: ["beach", "mountains", "hiking", "relaxation"],
      published: true,
      publishedAt: new Date('2024-05-15'),
      views: 189,
      likes: 23
    },
    {
      title: "Experience the World with Our Travel Company",
      content: `
        <p>Travel opens doors to new cultures, experiences, and perspectives. Our travel company specializes in creating unforgettable journeys that go beyond typical tourist experiences.</p>
        
        <h3>Our Approach to Travel</h3>
        <p>We believe in responsible tourism that benefits local communities while providing authentic experiences for our travelers. Every trip is carefully curated to offer meaningful interactions with local culture.</p>
        
        <h3>Sustainable Tourism Practices</h3>
        <p>Our commitment to sustainability ensures that your travel experiences contribute positively to the destinations you visit. We work with local partners to minimize environmental impact.</p>
        
        <h3>Customized Experiences</h3>
        <p>No two travelers are alike, and neither should their journeys be. We work closely with each client to create personalized itineraries that match their interests, budget, and travel style.</p>
      `,
      excerpt: "Discover authentic travel experiences with our expert team. We create personalized journeys that connect you with local cultures and sustainable tourism practices.",
      image: "/assets/blog3.webp",
      author: {
        name: "Emma Rodriguez",
        email: "emma@travel.com",
        avatar: "/assets/blog-author.jpeg"
      },
      category: "Culture",
      tags: ["travel company", "authentic experiences", "sustainable tourism"],
      published: true,
      publishedAt: new Date('2024-05-20'),
      views: 312,
      likes: 35
    },
    {
      title: "Urban Adventures: City Tours That Inspire",
      content: `
        <p>Cities are living museums filled with stories waiting to be discovered. Our urban adventure tours reveal the hidden gems and local secrets that make each city unique.</p>
        
        <h3>Beyond Tourist Attractions</h3>
        <p>While famous landmarks are important, the real character of a city lies in its neighborhoods, local markets, and community spaces. Our tours focus on authentic urban experiences.</p>
        
        <h3>Local Guides Make the Difference</h3>
        <p>Our local guides are passionate residents who share personal stories and insider knowledge that you won't find in guidebooks. They transform ordinary walks into extraordinary adventures.</p>
        
        <h3>Culinary Discoveries</h3>
        <p>Food is the gateway to understanding local culture. Our city tours include stops at authentic local eateries, markets, and food vendors that locals actually frequent.</p>
      `,
      excerpt: "Explore cities like a local with our guided urban adventures. Discover hidden gems, authentic cuisine, and local stories that bring each destination to life.",
      image: "/assets/blog4.webp",
      author: {
        name: "David Park",
        email: "david@travel.com",
        avatar: "/assets/blog-author.jpeg"
      },
      category: "City Tours",
      tags: ["urban exploration", "local guides", "city tours", "culture"],
      published: true,
      publishedAt: new Date('2024-05-25'),
      views: 156,
      likes: 12
    },
    {
      title: "Assertively Iterate Resource Maximizing Adventures",
      content: `
        <p>Maximizing your travel resources doesn't mean compromising on quality. Learn how to get the most value from your travel budget while creating unforgettable experiences.</p>
        
        <h3>Smart Budget Planning</h3>
        <p>Effective trip planning starts with understanding where to allocate your budget for maximum impact. Focus spending on experiences that matter most to you.</p>
        
        <h3>Off-Season Advantages</h3>
        <p>Traveling during shoulder seasons offers significant savings while often providing better weather and fewer crowds. Research the best times to visit your chosen destinations.</p>
        
        <h3>Local Transportation Tips</h3>
        <p>Using local transportation methods not only saves money but also provides authentic cultural experiences. From local buses to traditional boats, embrace the journey.</p>
        
        <h3>Accommodation Strategies</h3>
        <p>Consider a mix of accommodation types to balance comfort and cost. Sometimes a night in a luxury hotel can be offset by budget-friendly local guesthouses.</p>
      `,
      excerpt: "Learn smart strategies to maximize your travel budget without sacrificing quality experiences. Expert tips for getting the most value from every adventure.",
      image: "/assets/blog5.webp",
      author: {
        name: "Lisa Thompson",
        email: "lisa@travel.com",
        avatar: "/assets/blog-author.jpeg"
      },
      category: "Adventure",
      tags: ["budget travel", "travel tips", "value maximizing", "planning"],
      published: true,
      publishedAt: new Date('2024-05-30'),
      views: 203,
      likes: 19
    }
  ];

  for (const blogData of blogs) {
    const existing = await Blog.findOne({ title: blogData.title });
    if (!existing) {
      await Blog.create(blogData);
      console.log(`Created blog post: ${blogData.title}`);
    } else {
      console.log(`Blog post already exists: ${blogData.title}`);
    }
  }
}
