const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const Destination = require('./Destination');
const Booking = require('./Booking');
const User = require('./User');
const Blog = require('./Blog');
const Message = require('./Message');
const Review = require('./Review');

const Tour = require('./Tour');
const jwt = require('jsonwebtoken');
const JWT_SECRET = 'your_jwt_secret'; // Use a strong secret in production!


const app = express();
const PORT = 5000;

// Replace with your MongoDB connection string
const MONGODB_URI = 'mongodb+srv://gaganvirdi18:CglhG00BqQBehORD@final-exam.2wrkhwz.mongodb.net/?retryWrites=true&w=majority&appName=Final-Exam';

app.use(cors());
app.use(express.json());

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, '../public/Images/') // Save to frontend public/Images directory
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// ============ BLOG ENDPOINTS ============

// Get all published blogs with pagination
app.get('/api/blogs', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const category = req.query.category;
    
    const query = { published: true };
    if (category) query.category = category;
    
    const blogs = await Blog.find(query)
      .sort({ publishedAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('author', 'name email');
    
    const total = await Blog.countDocuments(query);
    
    res.json({
      blogs,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single blog post by ID
app.get('/api/blogs/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ error: 'Blog not found' });
    
    // Increment view count
    blog.views += 1;
    await blog.save();
    
    res.json(blog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get blog categories with counts
app.get('/api/blogs/categories/all', async (req, res) => {
  try {
    const categories = await Blog.aggregate([
      { $match: { published: true } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get recent blog posts
app.get('/api/blogs/recent/posts', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 4;
    const recent = await Blog.find({ published: true })
      .sort({ publishedAt: -1 })
      .limit(limit)
      .select('title image publishedAt');
    res.json(recent);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin Blog Routes
app.get('/api/admin/blogs', adminMiddleware, async (req, res) => {
    try {
        const blogs = await Blog.find()
            .sort({ createdAt: -1 });

        res.json(blogs);
    } catch (error) {
        console.error('Error fetching admin blogs:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

app.post('/api/admin/blogs', adminMiddleware, async (req, res) => {
    try {
        const { title, excerpt, content, image, category, tags, published } = req.body;

        // Get the admin user details
        const adminUser = await User.findById(req.user.id);
        if (!adminUser) {
            return res.status(404).json({ message: 'Admin user not found' });
        }

        const blog = new Blog({
            title,
            excerpt,
            content,
            image,
            category,
            tags,
            published: published || false,
            author: {
                name: adminUser.name,
                email: adminUser.email,
                avatar: adminUser.avatar || '/assets/blog-author.jpeg'
            }
        });

        await blog.save();

        res.status(201).json(blog);
    } catch (error) {
        console.error('Error creating blog:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

app.put('/api/admin/blogs/:id', adminMiddleware, async (req, res) => {
    try {
        const { title, excerpt, content, image, category, tags, published } = req.body;

        const blog = await Blog.findByIdAndUpdate(
            req.params.id,
            {
                title,
                excerpt,
                content,
                image,
                category,
                tags,
                published,
                updatedAt: Date.now()
            },
            { new: true }
        );

        if (!blog) {
            return res.status(404).json({ message: 'Blog not found' });
        }

        res.json(blog);
    } catch (error) {
        console.error('Error updating blog:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

app.delete('/api/admin/blogs/:id', adminMiddleware, async (req, res) => {
    try {
        const blog = await Blog.findByIdAndDelete(req.params.id);

        if (!blog) {
            return res.status(404).json({ message: 'Blog not found' });
        }

        res.json({ message: 'Blog deleted successfully' });
    } catch (error) {
        console.error('Error deleting blog:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

app.patch('/api/admin/blogs/:id/publish', adminMiddleware, async (req, res) => {
    try {
        const { published } = req.body;

        const blog = await Blog.findByIdAndUpdate(
            req.params.id,
            { 
                published,
                updatedAt: Date.now()
            },
            { new: true }
        );

        if (!blog) {
            return res.status(404).json({ message: 'Blog not found' });
        }

        res.json(blog);
    } catch (error) {
        console.error('Error updating blog publish status:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Add comment to blog post
app.post('/api/blogs/:id/comments', async (req, res) => {
  try {
    const { user, email, comment } = req.body;
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ error: 'Blog not found' });
    
    blog.comments.push({ user, email, comment });
    await blog.save();
    res.status(201).json(blog.comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Like a blog post
app.post('/api/blogs/:id/like', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ error: 'Blog not found' });
    
    blog.likes += 1;
    await blog.save();
    res.json({ likes: blog.likes });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ ADMIN BLOG ENDPOINTS ============

// Get all blogs (including unpublished) for admin
app.get('/api/admin/blogs', adminMiddleware, async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create new blog post
app.post('/api/admin/blogs', adminMiddleware, async (req, res) => {
  try {
    const blog = new Blog(req.body);
    await blog.save();
    res.status(201).json(blog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update blog post
app.put('/api/admin/blogs/:id', adminMiddleware, async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!blog) return res.status(404).json({ error: 'Blog not found' });
    res.json(blog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete blog post
app.delete('/api/admin/blogs/:id', adminMiddleware, async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) return res.status(404).json({ error: 'Blog not found' });
    res.json({ message: 'Blog deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Publish/unpublish blog post
app.patch('/api/admin/blogs/:id/publish', adminMiddleware, async (req, res) => {
  try {
    const { published } = req.body;
    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      { published, publishedAt: published ? new Date() : null },
      { new: true }
    );
    if (!blog) return res.status(404).json({ error: 'Blog not found' });
    res.json(blog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ EXISTING ENDPOINTS ============

// Get all destinations
app.get('/api/destinations', async (req, res) => {
  try {
    const destinations = await Destination.find();
    res.json(destinations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get a destination by id
app.get('/api/destinations/:id', async (req, res) => {
  try {
    const destination = await Destination.findOne({ id: parseInt(req.params.id) });
    if (!destination) return res.status(404).json({ error: 'Not found' });
    res.json(destination);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a booking
app.post('/api/bookings', async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).json({ message: 'Booking successful', booking });
  } catch (err) {
    res.status(500).json({ message: 'Booking failed', error: err });
  }
});

// Check if user has booked a specific tour
app.get('/api/bookings/check/:tourId/:userEmail', async (req, res) => {
  try {
    const { tourId, userEmail } = req.params;
    const booking = await Booking.findOne({ 
      tourId: parseInt(tourId), 
      userEmail: userEmail 
    });
    res.json({ isBooked: !!booking, booking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user's bookings
app.get('/api/user/bookings/:userEmail', async (req, res) => {
  try {
    const bookings = await Booking.find({ userEmail: req.params.userEmail });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a review to a destination
app.post('/api/destinations/:id/reviews', async (req, res) => {
  try {
    const { user, rating, comment } = req.body;
    const destination = await Destination.findOne({ id: parseInt(req.params.id) });
    if (!destination) return res.status(404).json({ error: 'Destination not found' });

    destination.reviews.push({ user, rating, comment });
    await destination.save();
    res.status(201).json(destination.reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all reviews for a destination
app.get('/api/destinations/:id/reviews', async (req, res) => {
  try {
    const destination = await Destination.findOne({ id: parseInt(req.params.id) });
    if (!destination) return res.status(404).json({ error: 'Destination not found' });

    res.json(destination.reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (await User.findOne({ email })) return res.status(400).json({ message: 'Email already exists' });
    
    // Make the first user an admin (for development)
    const userCount = await User.countDocuments();
    const isAdmin = userCount === 0 || email === 'admin@test.com';
    
    const user = new User({ name, email, password, isAdmin });
    await user.save();
    res.status(201).json({ message: 'Registered successfully', isAdmin });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password)))
      return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id, email: user.email, isAdmin: user.isAdmin }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin } });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
});

// Debug endpoint to check user status
app.get('/api/auth/me', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ 
      id: user._id, 
      name: user.name, 
      email: user.email, 
      isAdmin: user.isAdmin,
      tokenData: req.user
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Development endpoint to make user admin (remove in production)
app.post('/api/auth/make-admin', async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOneAndUpdate(
      { email },
      { isAdmin: true },
      { new: true }
    );
    if (!user) {
      // Show available users for debugging
      const users = await User.find({}, 'email');
      return res.status(404).json({ 
        message: 'User not found',
        availableUsers: users.map(u => u.email)
      });
    }
    res.json({ message: `User ${email} is now an admin` });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update user', error: err.message });
  }
});

// Debug endpoint - Get all destinations with their IDs
app.get('/api/debug/destinations', async (req, res) => {
  try {
    const destinations = await Destination.find({}).select('id _id name');
    console.log('All destinations:', destinations);
    res.json(destinations);
  } catch (err) {
    console.error('Error fetching destinations for debug:', err);
    res.status(500).json({ error: err.message });
  }
});

// Debug endpoint - Get user favorites raw data
app.get('/api/debug/user-favorites', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('favorites');
    if (!user) return res.status(404).json({ error: 'User not found' });
    console.log('User favorites raw:', user.favorites);
    res.json(user.favorites);
  } catch (err) {
    console.error('Error fetching user favorites for debug:', err);
    res.status(500).json({ error: err.message });
  }
});

// Get user favorites with full destination data
app.get('/api/user/favorites', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    console.log('User favorites:', user.favorites); // Debug log
    
    // Get full destination data for each favorited destination
    const favoriteDestinations = [];
    for (const favorite of user.favorites) {
      console.log('Looking for destination with id:', favorite.destinationId); // Debug log
      
      // Try both id field and _id field
      let destination = await Destination.findOne({ id: favorite.destinationId });
      if (!destination) {
        destination = await Destination.findById(favorite.destinationId);
      }
      
      if (destination) {
        console.log('Found destination:', destination.name); // Debug log
        favoriteDestinations.push({
          ...destination.toObject(),
          addedToFavoritesAt: favorite.addedAt
        });
      } else {
        console.log('Destination not found for id:', favorite.destinationId); // Debug log
      }
    }
    
    console.log('Returning favorites:', favoriteDestinations.length); // Debug log
    res.json(favoriteDestinations);
  } catch (err) {
    console.error('Error fetching favorites:', err);
    res.status(500).json({ error: err.message });
  }
});

// Add to favorites
app.post('/api/user/favorites/:id', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    const destinationId = parseInt(req.params.id);
    
    // Check if destination exists
    const destination = await Destination.findOne({ id: destinationId });
    if (!destination) return res.status(404).json({ error: 'Destination not found' });
    
    // Check if already in favorites
    const existingFavorite = user.favorites.find(fav => fav.destinationId === destinationId);
    if (existingFavorite) {
      return res.status(400).json({ error: 'Destination already in favorites' });
    }
    
    // Add to favorites
    user.favorites.push({
      destinationId: destinationId,
      addedAt: new Date()
    });
    await user.save();
    
    // Return the added destination with full data
    res.json({
      message: 'Added to favorites',
      destination: {
        ...destination.toObject(),
        addedToFavoritesAt: new Date()
      }
    });
  } catch (err) {
    console.error('Error adding to favorites:', err);
    res.status(500).json({ error: err.message });
  }
});

// Remove from favorites
app.delete('/api/user/favorites/:id', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    const destinationId = parseInt(req.params.id);
    
    // Remove from favorites array
    const initialLength = user.favorites.length;
    user.favorites = user.favorites.filter(fav => fav.destinationId !== destinationId);
    
    if (user.favorites.length === initialLength) {
      return res.status(404).json({ error: 'Destination not found in favorites' });
    }
    
    await user.save();
    
    res.json({ 
      message: 'Removed from favorites',
      remainingFavorites: user.favorites.length 
    });
  } catch (err) {
    console.error('Error removing from favorites:', err);
    res.status(500).json({ error: err.message });
  }
});

// Check if destination is in favorites
app.get('/api/user/favorites/check/:id', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    const destinationId = parseInt(req.params.id);
    const isFavorite = user.favorites.some(fav => fav.destinationId === destinationId);
    
    res.json({ isFavorite });
  } catch (err) {
    console.error('Error checking favorite status:', err);
    res.status(500).json({ error: err.message });
  }
});

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'No token provided' });
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
}

// Admin middleware (check if user is admin)
function adminMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'No token provided' });
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (!decoded.isAdmin) return res.status(403).json({ message: 'Admin privileges required' });
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
}

// Admin - Get all bookings
app.get('/api/admin/bookings', adminMiddleware, async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin - Get statistics
app.get('/api/admin/stats', adminMiddleware, async (req, res) => {
  try {
    const totalDestinations = await Destination.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalBlogs = await Blog.countDocuments();
    const totalRevenue = await Booking.aggregate([
      { $group: { _id: null, total: { $sum: "$total" } } }
    ]);
    
    res.json({
      destinations: totalDestinations,
      bookings: totalBookings,
      users: totalUsers,
      blogs: totalBlogs,
      revenue: totalRevenue[0]?.total || 0
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin - Add destination
app.post('/api/admin/destinations', adminMiddleware, async (req, res) => {
  try {
    // Get the highest ID and increment it
    const lastDestination = await Destination.findOne({}, {}, { sort: { 'id': -1 } });
    const newId = lastDestination ? lastDestination.id + 1 : 1;
    
    const destinationData = {
      ...req.body,
      id: newId,
      reviews: []
    };
    
    const destination = new Destination(destinationData);
    await destination.save();
    res.status(201).json(destination);
  } catch (err) {
    console.error('Error adding destination:', err);
    res.status(500).json({ error: err.message });
  }
});

// Admin - Update destination
app.put('/api/admin/destinations/:id', adminMiddleware, async (req, res) => {
  try {
    const destination = await Destination.findOneAndUpdate(
      { id: parseInt(req.params.id) },
      req.body,
      { new: true }
    );
    if (!destination) return res.status(404).json({ error: 'Destination not found' });
    res.json(destination);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin - Delete destination
app.delete('/api/admin/destinations/:id', adminMiddleware, async (req, res) => {
  try {
    const destination = await Destination.findOneAndDelete({ id: parseInt(req.params.id) });
    if (!destination) return res.status(404).json({ error: 'Destination not found' });
    res.json({ message: 'Destination deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin - Get all users
app.get('/api/admin/users', adminMiddleware, async (req, res) => {
  try {
    const users = await User.find().select('-password'); // Don't send passwords
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin - Update user status
app.put('/api/admin/users/:id/status', adminMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).select('-password');
    
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin - Toggle user admin status
app.put('/api/admin/users/:id/admin', adminMiddleware, async (req, res) => {
  try {
    const { isAdmin } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isAdmin },
      { new: true }
    ).select('-password');
    
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin - Delete user
app.delete('/api/admin/users/:id', adminMiddleware, async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ REVIEW ENDPOINTS ============

// Get all reviews for a specific item (destination/tour)
app.get('/api/reviews/:itemType/:itemId', async (req, res) => {
  try {
    const { itemType, itemId } = req.params;
    const reviews = await Review.find({ 
      itemType, 
      itemId: parseInt(itemId),
      status: 'approved'
    }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new review
app.post('/api/reviews', authMiddleware, async (req, res) => {
  try {
    const { itemType, itemId, itemName, rating, title, comment, visitDate, photos } = req.body;
    
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });

    // Check if user already reviewed this item
    const existingReview = await Review.findOne({
      userId: req.user.id,
      itemType,
      itemId: parseInt(itemId)
    });

    if (existingReview) {
      return res.status(400).json({ error: 'You have already reviewed this item' });
    }

    // Generate next ID
    const lastReview = await Review.findOne({}, {}, { sort: { 'id': -1 } });
    const nextId = lastReview ? lastReview.id + 1 : 1;

    const review = new Review({
      id: nextId,
      userId: req.user.id,
      userEmail: user.email,
      userName: user.name,
      itemType,
      itemId: parseInt(itemId),
      itemName,
      rating: parseInt(rating),
      title,
      comment,
      visitDate: visitDate ? new Date(visitDate) : null,
      photos: photos || []
    });

    await review.save();
    res.status(201).json({ message: 'Review added successfully', review });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user's reviews
app.get('/api/user/reviews', authMiddleware, async (req, res) => {
  try {
    const reviews = await Review.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update review helpful count
app.put('/api/reviews/:id/helpful', async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { $inc: { helpful: 1 } },
      { new: true }
    );
    if (!review) return res.status(404).json({ error: 'Review not found' });
    res.json(review);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get review statistics for an item
app.get('/api/reviews/:itemType/:itemId/stats', async (req, res) => {
  try {
    const { itemType, itemId } = req.params;
    const reviews = await Review.find({ 
      itemType, 
      itemId: parseInt(itemId),
      status: 'approved'
    });

    if (reviews.length === 0) {
      return res.json({
        totalReviews: 0,
        averageRating: 0,
        ratingBreakdown: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
      });
    }

    const totalReviews = reviews.length;
    const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews;
    
    const ratingBreakdown = reviews.reduce((breakdown, review) => {
      breakdown[review.rating] = (breakdown[review.rating] || 0) + 1;
      return breakdown;
    }, { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 });

    res.json({
      totalReviews,
      averageRating: Math.round(averageRating * 10) / 10,
      ratingBreakdown
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin - Get all reviews
app.get('/api/admin/reviews', adminMiddleware, async (req, res) => {
  try {
    const { status, itemType } = req.query;
    const filter = {};
    
    if (status) filter.status = status;
    if (itemType) filter.itemType = itemType;
    
    const reviews = await Review.find(filter).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin - Update review status
app.put('/api/admin/reviews/:id/status', adminMiddleware, async (req, res) => {
  try {
    const { status, adminResponse } = req.body;
    
    const updateData = { status };
    if (adminResponse) updateData.adminResponse = adminResponse;

    const review = await Review.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );
    
    if (!review) return res.status(404).json({ error: 'Review not found' });
    res.json(review);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete review (admin only)
app.delete('/api/admin/reviews/:id', adminMiddleware, async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) return res.status(404).json({ error: 'Review not found' });
    res.json({ message: 'Review deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ MESSAGE/SUPPORT ENDPOINTS ============

// Submit support ticket
app.post('/api/support/tickets', async (req, res) => {
  try {
    const { userEmail, userName, subject, message, category, relatedBookingId } = req.body;
    
    const ticket = new Message({
      userEmail,
      userName,
      subject,
      message,
      category,
      relatedBookingId
    });
    
    await ticket.save();
    res.status(201).json({ 
      message: 'Support ticket created successfully', 
      ticketId: ticket.ticketId 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user's support tickets
app.get('/api/support/tickets/:userEmail', async (req, res) => {
  try {
    const tickets = await Message.find({ userEmail: req.params.userEmail })
      .sort({ createdAt: -1 });
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single ticket
app.get('/api/support/ticket/:ticketId', async (req, res) => {
  try {
    const ticket = await Message.findOne({ ticketId: req.params.ticketId });
    if (!ticket) return res.status(404).json({ error: 'Ticket not found' });
    res.json(ticket);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add response to ticket
app.post('/api/support/ticket/:ticketId/response', async (req, res) => {
  try {
    const { responder, message, isAdminResponse } = req.body;
    
    const ticket = await Message.findOne({ ticketId: req.params.ticketId });
    if (!ticket) return res.status(404).json({ error: 'Ticket not found' });

    ticket.responses.push({
      responder,
      message,
      isAdminResponse: isAdminResponse || false
    });

    if (isAdminResponse && ticket.status === 'Open') {
      ticket.status = 'In Progress';
    }

    await ticket.save();
    res.json(ticket);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin - Get all support tickets
app.get('/api/admin/support/tickets', adminMiddleware, async (req, res) => {
  try {
    const { status, priority } = req.query;
    const filter = {};
    
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    
    const tickets = await Message.find(filter).sort({ createdAt: -1 });
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin - Update ticket status
app.put('/api/admin/support/ticket/:ticketId/status', adminMiddleware, async (req, res) => {
  try {
    const { status, assignedTo, resolvedBy } = req.body;
    
    const updateData = { status };
    if (assignedTo) updateData.assignedTo = assignedTo;
    if (status === 'Resolved' || status === 'Closed') {
      updateData.resolvedAt = new Date();
      if (resolvedBy) updateData.resolvedBy = resolvedBy;
    }

    const ticket = await Message.findOneAndUpdate(
      { ticketId: req.params.ticketId },
      updateData,
      { new: true }
    );
    
    if (!ticket) return res.status(404).json({ error: 'Ticket not found' });
    res.json(ticket);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});