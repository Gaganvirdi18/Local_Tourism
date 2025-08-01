-- ====================================================================
-- LOCAL TOURISM DATABASE SCHEMA
-- Complete SQL schema for ER Diagram generation
-- Compatible with PostgreSQL (pgAdmin)
-- ====================================================================

-- Drop existing tables (in reverse order due to foreign keys)
DROP TABLE IF EXISTS reviews CASCADE;
DROP TABLE IF EXISTS messages CASCADE;
DROP TABLE IF EXISTS bookings CASCADE;
DROP TABLE IF EXISTS blogs CASCADE;
DROP TABLE IF EXISTS tours CASCADE;
DROP TABLE IF EXISTS destinations CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Drop existing types if they exist
DROP TYPE IF EXISTS user_role CASCADE;
DROP TYPE IF EXISTS difficulty_level CASCADE;
DROP TYPE IF EXISTS booking_status CASCADE;
DROP TYPE IF EXISTS payment_status CASCADE;
DROP TYPE IF EXISTS review_type CASCADE;
DROP TYPE IF EXISTS blog_status CASCADE;
DROP TYPE IF EXISTS message_type CASCADE;
DROP TYPE IF EXISTS message_status CASCADE;
DROP TYPE IF EXISTS message_priority CASCADE;

-- Create custom types for PostgreSQL
CREATE TYPE user_role AS ENUM ('user', 'admin');
CREATE TYPE difficulty_level AS ENUM ('easy', 'moderate', 'hard');
CREATE TYPE booking_status AS ENUM ('pending', 'confirmed', 'cancelled', 'completed');
CREATE TYPE payment_status AS ENUM ('pending', 'paid', 'refunded', 'failed');
CREATE TYPE review_type AS ENUM ('tour', 'destination');
CREATE TYPE blog_status AS ENUM ('draft', 'published', 'archived');
CREATE TYPE message_type AS ENUM ('general', 'booking_inquiry', 'complaint', 'suggestion', 'support');
CREATE TYPE message_status AS ENUM ('new', 'read', 'replied', 'resolved', 'closed');
CREATE TYPE message_priority AS ENUM ('low', 'medium', 'high', 'urgent');

-- ====================================================================
-- USERS TABLE
-- ====================================================================
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    role user_role DEFAULT 'user',
    favorites JSONB, -- Store array of favorite destination IDs
    profile_image VARCHAR(255),
    email_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for users table
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_created ON users(created_at);

-- ====================================================================
-- DESTINATIONS TABLE
-- ====================================================================
CREATE TABLE destinations (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    location VARCHAR(200) NOT NULL,
    category VARCHAR(50) NOT NULL, -- e.g., 'park', 'museum', 'historical', 'nature'
    city VARCHAR(100) NOT NULL,
    province VARCHAR(50) NOT NULL DEFAULT 'Ontario',
    country VARCHAR(50) NOT NULL DEFAULT 'Canada',
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    image_url VARCHAR(255),
    gallery_images JSONB, -- Array of image URLs
    entry_fee DECIMAL(10, 2) DEFAULT 0.00,
    opening_hours JSONB, -- Store opening hours for each day
    contact_info JSONB, -- Phone, website, etc.
    facilities JSONB, -- Available facilities
    rating DECIMAL(3, 2) DEFAULT 0.00,
    review_count INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for destinations table
CREATE INDEX idx_destinations_city ON destinations(city);
CREATE INDEX idx_destinations_category ON destinations(category);
CREATE INDEX idx_destinations_rating ON destinations(rating);
CREATE INDEX idx_destinations_featured ON destinations(featured);
CREATE INDEX idx_destinations_location ON destinations(latitude, longitude);

-- ====================================================================
-- TOURS TABLE
-- ====================================================================
CREATE TABLE tours (
    id SERIAL PRIMARY KEY,
    destination_id INTEGER NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    duration VARCHAR(50) NOT NULL, -- e.g., '2 hours', '1 day', '3 days'
    price DECIMAL(10, 2) NOT NULL,
    max_participants INTEGER NOT NULL,
    difficulty_level difficulty_level DEFAULT 'easy',
    tour_type VARCHAR(50) NOT NULL, -- e.g., 'walking', 'cycling', 'driving', 'guided'
    includes JSONB, -- What's included in the tour
    excludes JSONB, -- What's not included
    itinerary JSONB, -- Detailed schedule
    meeting_point VARCHAR(255),
    tour_guide VARCHAR(100),
    image_url VARCHAR(255),
    gallery_images JSONB,
    available_dates JSONB, -- Array of available dates
    seasonal BOOLEAN DEFAULT FALSE,
    rating DECIMAL(3, 2) DEFAULT 0.00,
    review_count INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add foreign key constraint
ALTER TABLE tours ADD CONSTRAINT fk_tours_destination 
    FOREIGN KEY (destination_id) REFERENCES destinations(id) ON DELETE CASCADE;

-- Create indexes for tours table
CREATE INDEX idx_tours_destination ON tours(destination_id);
CREATE INDEX idx_tours_price ON tours(price);
CREATE INDEX idx_tours_rating ON tours(rating);
CREATE INDEX idx_tours_type ON tours(tour_type);
CREATE INDEX idx_tours_featured ON tours(featured);

-- ====================================================================
-- BOOKINGS TABLE
-- ====================================================================
CREATE TABLE bookings (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    tour_id INTEGER NOT NULL,
    booking_date DATE NOT NULL,
    participants INTEGER NOT NULL DEFAULT 1,
    total_price DECIMAL(10, 2) NOT NULL,
    booking_status booking_status DEFAULT 'pending',
    payment_status payment_status DEFAULT 'pending',
    payment_method VARCHAR(50), -- e.g., 'credit_card', 'paypal', 'cash'
    transaction_id VARCHAR(100),
    special_requests TEXT,
    customer_details JSONB, -- Name, phone, emergency contact, etc.
    confirmation_code VARCHAR(50) UNIQUE,
    cancellation_reason TEXT,
    refund_amount DECIMAL(10, 2) DEFAULT 0.00,
    booking_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add foreign key constraints
ALTER TABLE bookings ADD CONSTRAINT fk_bookings_user 
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;
ALTER TABLE bookings ADD CONSTRAINT fk_bookings_tour 
    FOREIGN KEY (tour_id) REFERENCES tours(id) ON DELETE CASCADE;

-- Create indexes for bookings table
CREATE INDEX idx_bookings_user ON bookings(user_id);
CREATE INDEX idx_bookings_tour ON bookings(tour_id);
CREATE INDEX idx_bookings_date ON bookings(booking_date);
CREATE INDEX idx_bookings_status ON bookings(booking_status);
CREATE INDEX idx_bookings_payment ON bookings(payment_status);
CREATE INDEX idx_bookings_confirmation ON bookings(confirmation_code);

-- ====================================================================
-- REVIEWS TABLE
-- ====================================================================
CREATE TABLE reviews (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    tour_id INTEGER,
    destination_id INTEGER,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title VARCHAR(200),
    comment TEXT NOT NULL,
    visit_date DATE,
    review_type review_type NOT NULL,
    helpful_count INTEGER DEFAULT 0,
    is_verified BOOLEAN DEFAULT FALSE, -- Verified purchase/visit
    is_approved BOOLEAN DEFAULT TRUE,
    response_from_admin TEXT,
    images JSONB, -- Array of review image URLs
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Constraints
    CHECK (
        (review_type = 'tour' AND tour_id IS NOT NULL AND destination_id IS NULL) OR
        (review_type = 'destination' AND destination_id IS NOT NULL AND tour_id IS NULL)
    )
);

-- Add foreign key constraints
ALTER TABLE reviews ADD CONSTRAINT fk_reviews_user 
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;
ALTER TABLE reviews ADD CONSTRAINT fk_reviews_tour 
    FOREIGN KEY (tour_id) REFERENCES tours(id) ON DELETE CASCADE;
ALTER TABLE reviews ADD CONSTRAINT fk_reviews_destination 
    FOREIGN KEY (destination_id) REFERENCES destinations(id) ON DELETE CASCADE;

-- Create indexes for reviews table
CREATE INDEX idx_reviews_user ON reviews(user_id);
CREATE INDEX idx_reviews_tour ON reviews(tour_id);
CREATE INDEX idx_reviews_destination ON reviews(destination_id);
CREATE INDEX idx_reviews_rating ON reviews(rating);
CREATE INDEX idx_reviews_type ON reviews(review_type);
CREATE INDEX idx_reviews_approved ON reviews(is_approved);

-- ====================================================================
-- BLOGS TABLE
-- ====================================================================
CREATE TABLE blogs (
    id SERIAL PRIMARY KEY,
    author_id INTEGER NOT NULL,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    excerpt TEXT,
    content TEXT NOT NULL,
    featured_image VARCHAR(255),
    gallery_images JSONB,
    category VARCHAR(50) NOT NULL, -- e.g., 'travel_tips', 'destination_guide', 'local_culture'
    tags JSONB, -- Array of tags
    meta_title VARCHAR(255),
    meta_description TEXT,
    status blog_status DEFAULT 'draft',
    is_featured BOOLEAN DEFAULT FALSE,
    view_count INTEGER DEFAULT 0,
    reading_time INTEGER, -- Estimated reading time in minutes
    related_destinations JSONB, -- Array of destination IDs
    related_tours JSONB, -- Array of tour IDs
    published_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add foreign key constraint
ALTER TABLE blogs ADD CONSTRAINT fk_blogs_author 
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE;

-- Create indexes for blogs table
CREATE INDEX idx_blogs_author ON blogs(author_id);
CREATE INDEX idx_blogs_category ON blogs(category);
CREATE INDEX idx_blogs_status ON blogs(status);
CREATE INDEX idx_blogs_featured ON blogs(is_featured);
CREATE INDEX idx_blogs_published ON blogs(published_at);
CREATE INDEX idx_blogs_slug ON blogs(slug);

-- ====================================================================
-- MESSAGES TABLE (Contact/Support)
-- ====================================================================
CREATE TABLE messages (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(20),
    subject VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    message_type message_type DEFAULT 'general',
    status message_status DEFAULT 'new',
    priority message_priority DEFAULT 'medium',
    assigned_to INTEGER, -- Admin user ID
    admin_response TEXT,
    internal_notes TEXT,
    user_id INTEGER, -- If logged in user sends message
    related_booking_id INTEGER, -- If related to a booking
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add foreign key constraints
ALTER TABLE messages ADD CONSTRAINT fk_messages_user 
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL;
ALTER TABLE messages ADD CONSTRAINT fk_messages_assigned 
    FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL;
ALTER TABLE messages ADD CONSTRAINT fk_messages_booking 
    FOREIGN KEY (related_booking_id) REFERENCES bookings(id) ON DELETE SET NULL;

-- Create indexes for messages table
CREATE INDEX idx_messages_email ON messages(email);
CREATE INDEX idx_messages_status ON messages(status);
CREATE INDEX idx_messages_type ON messages(message_type);
CREATE INDEX idx_messages_priority ON messages(priority);
CREATE INDEX idx_messages_assigned ON messages(assigned_to);
CREATE INDEX idx_messages_user ON messages(user_id);

-- ====================================================================
-- SAMPLE DATA INSERTION
-- ====================================================================

-- Insert sample users
INSERT INTO users (name, email, password, phone, role) VALUES
('John Smith', 'john@example.com', '$2b$10$hashedpassword1', '416-555-0101', 'user'),
('Sarah Johnson', 'sarah@example.com', '$2b$10$hashedpassword2', '416-555-0102', 'user'),
('Admin User', 'admin@localtourism.com', '$2b$10$hashedpassword3', '416-555-0103', 'admin'),
('Mike Wilson', 'mike@example.com', '$2b$10$hashedpassword4', '416-555-0104', 'user'),
('Lisa Chen', 'lisa@example.com', '$2b$10$hashedpassword5', '416-555-0105', 'user');

-- Insert sample destinations
INSERT INTO destinations (name, description, location, category, city, latitude, longitude, entry_fee, rating) VALUES
('Gage Park', 'Beautiful community park with gardens, playground, and walking trails perfect for families.', '1001 Main St E, Hamilton, ON', 'park', 'Hamilton', 43.2481, -79.8711, 0.00, 4.2),
('Heart Lake Conservation Area', 'Scenic conservation area offering hiking trails, picnic areas, and lake activities.', '1380 Heart Lake Rd, Brampton, ON', 'nature', 'Brampton', 43.7315, -79.8204, 5.00, 4.5),
('David Dunlap Observatory', 'Historic observatory offering stargazing programs and educational tours.', '123 Hillsview Dr, Richmond Hill, ON', 'historical', 'Richmond Hill', 43.8561, -79.4253, 15.00, 4.3),
('PAMA Peel Art Gallery Museum', 'Contemporary art gallery and museum showcasing local and regional artists.', '9 Wellington St E, Brampton, ON', 'museum', 'Brampton', 43.6832, -79.7570, 8.00, 4.1),
('Richmond Green Sports Centre', 'Modern sports complex with facilities for various recreational activities.', '1300 Elgin Mills Rd E, Richmond Hill, ON', 'recreation', 'Richmond Hill', 43.8442, -79.3739, 10.00, 4.0);

-- Insert sample tours
INSERT INTO tours (destination_id, title, description, duration, price, max_participants, tour_type, meeting_point) VALUES
(1, 'Gage Park Family Walking Tour', 'Explore the beautiful gardens and learn about local flora and history.', '2 hours', 25.00, 15, 'walking', 'Main entrance of Gage Park'),
(2, 'Heart Lake Nature Trail Adventure', 'Guided hiking tour through scenic trails with wildlife spotting opportunities.', '3 hours', 35.00, 12, 'hiking', 'Heart Lake Conservation Area entrance'),
(3, 'Stargazing Experience at David Dunlap', 'Evening astronomy session with telescope viewing and expert guidance.', '2.5 hours', 45.00, 20, 'educational', 'Observatory main building'),
(4, 'PAMA Art and Culture Tour', 'Guided tour of current exhibitions with art history insights.', '1.5 hours', 20.00, 10, 'cultural', 'PAMA main entrance'),
(5, 'Richmond Green Sports Experience', 'Try various sports activities with professional instruction.', '2 hours', 30.00, 8, 'recreational', 'Sports Centre main lobby');

-- Insert sample bookings
INSERT INTO bookings (user_id, tour_id, booking_date, participants, total_price, booking_status, confirmation_code) VALUES
(1, 1, '2025-08-15', 2, 50.00, 'confirmed', 'TGP001'),
(2, 3, '2025-08-20', 1, 45.00, 'confirmed', 'DDO002'),
(4, 2, '2025-08-25', 3, 105.00, 'pending', 'HLC003'),
(5, 4, '2025-09-01', 2, 40.00, 'confirmed', 'PAM004');

-- Insert sample reviews
INSERT INTO reviews (user_id, tour_id, destination_id, rating, title, comment, review_type) VALUES
(1, 1, NULL, 5, 'Amazing family experience!', 'The guide was knowledgeable and the park is beautiful. Kids loved it!', 'tour'),
(2, 3, NULL, 4, 'Great stargazing night', 'Clear skies and excellent equipment. Learned so much about astronomy.', 'tour'),
(4, NULL, 2, 5, 'Perfect nature escape', 'Heart Lake is absolutely stunning. Great trails and peaceful atmosphere.', 'destination'),
(5, 4, NULL, 4, 'Interesting art collection', 'Nice variety of local artists. The building itself is also beautiful.', 'tour');

-- Insert sample blogs
INSERT INTO blogs (author_id, title, slug, excerpt, content, category, status, published_at) VALUES
(3, 'Top 5 Family-Friendly Destinations in Brampton', 'top-5-family-destinations-brampton', 'Discover the best places to visit with your family in Brampton.', 'Full article content about family destinations...', 'destination_guide', 'published', '2025-07-15 10:00:00'),
(3, 'Planning Your Perfect Local Day Trip', 'planning-perfect-local-day-trip', 'Tips for making the most of your local tourism adventures.', 'Complete guide to day trip planning...', 'travel_tips', 'published', '2025-07-10 14:30:00'),
(3, 'Hidden Gems of Ontario You Must Visit', 'hidden-gems-ontario-must-visit', 'Explore lesser-known but amazing destinations in Ontario.', 'Detailed exploration of hidden gems...', 'destination_guide', 'published', '2025-07-05 09:15:00');

-- Insert sample messages
INSERT INTO messages (name, email, subject, message, message_type, status) VALUES
('Emily Davis', 'emily@example.com', 'Booking inquiry for group tour', 'Hi, I would like to book a tour for a group of 15 people. What are your group rates?', 'booking_inquiry', 'new'),
('Robert Brown', 'robert@example.com', 'Suggestion for new tour', 'Have you considered adding a food tour of local restaurants? I think it would be very popular.', 'suggestion', 'read'),
('Jennifer Lee', 'jennifer@example.com', 'Technical issue with website', 'I am having trouble completing my booking online. The payment page keeps timing out.', 'support', 'new');

-- ====================================================================
-- TRIGGERS FOR UPDATING RATINGS
-- ====================================================================

-- Function to update destination rating
CREATE OR REPLACE FUNCTION update_destination_rating()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.destination_id IS NOT NULL THEN
        UPDATE destinations 
        SET rating = (
            SELECT COALESCE(AVG(rating), 0) 
            FROM reviews 
            WHERE destination_id = NEW.destination_id 
            AND is_approved = TRUE
        ),
        review_count = (
            SELECT COUNT(*) 
            FROM reviews 
            WHERE destination_id = NEW.destination_id 
            AND is_approved = TRUE
        )
        WHERE id = NEW.destination_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function to update tour rating
CREATE OR REPLACE FUNCTION update_tour_rating()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.tour_id IS NOT NULL THEN
        UPDATE tours 
        SET rating = (
            SELECT COALESCE(AVG(rating), 0) 
            FROM reviews 
            WHERE tour_id = NEW.tour_id 
            AND is_approved = TRUE
        ),
        review_count = (
            SELECT COUNT(*) 
            FROM reviews 
            WHERE tour_id = NEW.tour_id 
            AND is_approved = TRUE
        )
        WHERE id = NEW.tour_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers
CREATE TRIGGER trigger_update_destination_rating 
    AFTER INSERT OR UPDATE ON reviews 
    FOR EACH ROW 
    EXECUTE FUNCTION update_destination_rating();

CREATE TRIGGER trigger_update_tour_rating 
    AFTER INSERT OR UPDATE ON reviews 
    FOR EACH ROW 
    EXECUTE FUNCTION update_tour_rating();

-- ====================================================================
-- VIEWS FOR COMMON QUERIES
-- ====================================================================

-- View for popular destinations
CREATE VIEW popular_destinations AS
SELECT 
    d.*,
    COUNT(b.id) as total_bookings,
    COALESCE(AVG(r.rating), 0) as avg_rating
FROM destinations d
LEFT JOIN tours t ON d.id = t.destination_id
LEFT JOIN bookings b ON t.id = b.tour_id
LEFT JOIN reviews r ON d.id = r.destination_id
WHERE d.is_active = TRUE
GROUP BY d.id
ORDER BY total_bookings DESC, avg_rating DESC;

-- View for user booking history
CREATE VIEW user_booking_history AS
SELECT 
    u.name as user_name,
    u.email,
    b.*,
    t.title as tour_title,
    d.name as destination_name
FROM bookings b
JOIN users u ON b.user_id = u.id
JOIN tours t ON b.tour_id = t.id
JOIN destinations d ON t.destination_id = d.id
ORDER BY b.created_at DESC;

-- ====================================================================
-- INDEXES FOR PERFORMANCE OPTIMIZATION
-- ====================================================================

-- Composite indexes for common queries
CREATE INDEX idx_reviews_tour_rating ON reviews(tour_id, rating, is_approved);
CREATE INDEX idx_reviews_destination_rating ON reviews(destination_id, rating, is_approved);
CREATE INDEX idx_bookings_user_status ON bookings(user_id, booking_status);
CREATE INDEX idx_tours_destination_active ON tours(destination_id, is_active);
CREATE INDEX idx_blogs_status_published ON blogs(status, published_at);

-- ====================================================================
-- COMMENTS AND DOCUMENTATION
-- ====================================================================

-- Table descriptions for ER diagram documentation
COMMENT ON TABLE users IS 'User accounts for customers and administrators';
COMMENT ON TABLE destinations IS 'Tourist destinations and attractions';
COMMENT ON TABLE tours IS 'Guided tours available for destinations';
COMMENT ON TABLE bookings IS 'Tour reservations and bookings by users';
COMMENT ON TABLE reviews IS 'User reviews and ratings for tours and destinations';
COMMENT ON TABLE blogs IS 'Blog articles about local tourism and travel tips';
COMMENT ON TABLE messages IS 'Contact messages and support inquiries';

-- Column comments for better documentation
COMMENT ON COLUMN users.favorites IS 'JSONB array storing favorite destination IDs';
COMMENT ON COLUMN destinations.gallery_images IS 'JSONB array of image URLs for destination gallery';
COMMENT ON COLUMN tours.includes IS 'JSONB array of what is included in the tour package';
COMMENT ON COLUMN tours.excludes IS 'JSONB array of what is not included in the tour package';
COMMENT ON COLUMN bookings.customer_details IS 'JSONB object with customer information and emergency contacts';
COMMENT ON COLUMN reviews.images IS 'JSONB array of review image URLs uploaded by users';
COMMENT ON COLUMN blogs.tags IS 'JSONB array of blog post tags for categorization';

-- ====================================================================
-- END OF SCHEMA
-- ====================================================================
