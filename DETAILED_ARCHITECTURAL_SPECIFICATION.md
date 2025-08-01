# Detailed Architectural Specification Diagram
## Local Tourism System - Complete Technical Architecture

---

## 🏛️ **SYSTEM ARCHITECTURE OVERVIEW**

### **Architecture Pattern:** 3-Tier MVC with Microservices-Ready Design
### **Technology Stack:** MERN (MongoDB, Express.js, React, Node.js)
### **Deployment Pattern:** Container-Ready with Cloud Database
### **Security Model:** JWT-Based Authentication with Role-Based Access Control

---

## 📊 **DETAILED COMPONENT SPECIFICATIONS**

### **TIER 1: PRESENTATION LAYER (CLIENT-SIDE)**

#### **🖥️ Frontend Application Server**
```
┌─────────────────────────────────────────────────────────────────┐
│                    REACT FRONTEND APPLICATION                   │
│                         (Port 3000)                            │
├─────────────────────────────────────────────────────────────────┤
│ Framework: React 19.0.0 + Vite Build System                   │
│ State Management: Context API (Auth + Favorites)               │
│ Routing: React Router DOM 7.5.2                               │
│ Styling: Bootstrap 5.3.5 + Custom CSS                        │
│ Animation: Framer Motion 12.9.2 + GSAP 3.12.7                │
└─────────────────────────────────────────────────────────────────┘
```

#### **📱 Component Architecture**
```
┌─────────────────────────────────────────────────────────────────┐
│                      COMPONENT HIERARCHY                        │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  │
│ │   PUBLIC PAGES  │  │  PROTECTED PAGES │  │  ADMIN PAGES    │  │
│ │                 │  │                  │  │                 │  │
│ │ • Index.jsx     │  │ • Tours.jsx      │  │ • AdminDashboard│  │
│ │ • About.jsx     │  │ • Destinations   │  │ • AdminTours    │  │
│ │ • Blog.jsx      │  │ • Favorites.jsx  │  │ • AdminUsers    │  │
│ │ • Contact.jsx   │  │ • MyBookings     │  │ • AdminBlogs    │  │
│ │ • Login.jsx     │  │ • Support.jsx    │  │ • AdminSupport  │  │
│ │ • Register.jsx  │  │ • ToursDetails   │  │ • ViewBookings  │  │
│ └─────────────────┘  └─────────────────┘  └─────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│                    SHARED COMPONENTS                            │
│ • Nav.jsx (Navigation)     • Footer.jsx (Footer)               │
│ • FavoriteButton.jsx       • Common UI Components              │
└─────────────────────────────────────────────────────────────────┘
```

#### **🔐 Authentication Architecture**
```
┌─────────────────────────────────────────────────────────────────┐
│                   AUTHENTICATION SYSTEM                         │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  │
│ │  AuthContext    │  │ ProtectedRoute  │  │   AdminRoute    │  │
│ │                 │  │                 │  │                 │  │
│ │ • User State    │  │ • Token Check   │  │ • Admin Check   │  │
│ │ • Login/Logout  │  │ • Redirect      │  │ • Role Verify   │  │
│ │ • Token Storage │  │ • Auth Guard    │  │ • Access Control│  │
│ └─────────────────┘  └─────────────────┘  └─────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

### **TIER 2: BUSINESS LOGIC LAYER (SERVER-SIDE)**

#### **🚀 Backend API Server**
```
┌─────────────────────────────────────────────────────────────────┐
│                   NODE.JS EXPRESS SERVER                        │
│                         (Port 5000)                            │
├─────────────────────────────────────────────────────────────────┤
│ Runtime: Node.js Latest LTS                                    │
│ Framework: Express.js 5.1.0                                   │
│ Authentication: JSON Web Token (JWT) 9.0.2                    │
│ Password Security: bcryptjs 3.0.2                             │
│ File Upload: Multer 2.0.2                                     │
│ CORS: cors 2.8.5                                              │
│ Database ODM: Mongoose 8.15.1                                 │
└─────────────────────────────────────────────────────────────────┘
```

#### **🛡️ Middleware Architecture**
```
┌─────────────────────────────────────────────────────────────────┐
│                      MIDDLEWARE STACK                           │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  │
│ │ CORS Middleware │  │ Auth Middleware │  │ Admin Middleware│  │
│ │                 │  │                 │  │                 │  │
│ │ • Cross-Origin  │  │ • JWT Verify    │  │ • Role Check    │  │
│ │ • Headers       │  │ • Token Extract │  │ • Admin Access  │  │
│ │ • Methods       │  │ • User Attach   │  │ • Permission    │  │
│ └─────────────────┘  └─────────────────┘  └─────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  │
│ │ File Upload     │  │ Error Handler   │  │ Request Logger  │  │  
│ │                 │  │                 │  │                 │  │
│ │ • Image Upload  │  │ • Error Catch   │  │ • API Logging   │  │
│ │ • File Validate │  │ • Status Codes  │  │ • Debug Info    │  │
│ │ • Storage Path  │  │ • Error Response│  │ • Performance   │  │
│ └─────────────────┘  └─────────────────┘  └─────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

#### **📍 Complete API Endpoint Specification**
```
┌─────────────────────────────────────────────────────────────────┐
│                        API ENDPOINTS                            │
├─────────────────────────────────────────────────────────────────┤
│ AUTHENTICATION ENDPOINTS                                        │
│ POST   /api/auth/register        - User Registration            │
│ POST   /api/auth/login          - User Login                   │
│ GET    /api/auth/me             - Get Current User [AUTH]      │
│ POST   /api/auth/make-admin     - Grant Admin Role             │
├─────────────────────────────────────────────────────────────────┤
│ BLOG MANAGEMENT ENDPOINTS                                       │
│ GET    /api/blogs               - Get Published Blogs          │
│ GET    /api/blogs/:id           - Get Single Blog              │
│ GET    /api/blogs/categories/all - Get Blog Categories         │
│ GET    /api/blogs/recent/posts  - Get Recent Posts             │
│ POST   /api/blogs/:id/comments  - Add Blog Comment             │
│ POST   /api/blogs/:id/like      - Like Blog Post               │
├─────────────────────────────────────────────────────────────────┤
│ DESTINATION & TOUR ENDPOINTS                                    │
│ GET    /api/destinations        - Get All Destinations         │
│ GET    /api/destinations/:id    - Get Single Destination       │
│ POST   /api/destinations/:id/reviews - Add Destination Review  │
│ GET    /api/destinations/:id/reviews - Get Destination Reviews │
├─────────────────────────────────────────────────────────────────┤
│ BOOKING SYSTEM ENDPOINTS                                        │
│ POST   /api/bookings           - Create New Booking            │
│ GET    /api/bookings/check/:tourId/:userEmail - Check Booking  │
│ GET    /api/user/bookings/:userEmail - Get User Bookings       │
├─────────────────────────────────────────────────────────────────┤
│ FAVORITES SYSTEM ENDPOINTS                                      │
│ GET    /api/user/favorites     - Get User Favorites [AUTH]     │
│ POST   /api/user/favorites/:id - Add to Favorites [AUTH]       │
│ DELETE /api/user/favorites/:id - Remove from Favorites [AUTH]  │
│ GET    /api/user/favorites/check/:id - Check Favorite [AUTH]   │
├─────────────────────────────────────────────────────────────────┤
│ REVIEW SYSTEM ENDPOINTS                                         │
│ GET    /api/reviews/:itemType/:itemId - Get Item Reviews       │
│ POST   /api/reviews            - Create Review [AUTH]          │
│ GET    /api/user/reviews       - Get User Reviews [AUTH]       │
│ PUT    /api/reviews/:id/helpful - Mark Review Helpful          │
│ GET    /api/reviews/:itemType/:itemId/stats - Review Stats     │
├─────────────────────────────────────────────────────────────────┤
│ SUPPORT SYSTEM ENDPOINTS                                        │
│ POST   /api/support/tickets    - Create Support Ticket         │
│ GET    /api/support/tickets/:userEmail - Get User Tickets      │
│ GET    /api/support/ticket/:ticketId - Get Single Ticket       │
├─────────────────────────────────────────────────────────────────┤
│ ADMIN ENDPOINTS [ADMIN REQUIRED]                                │
│ GET    /api/admin/stats        - Dashboard Statistics          │
│ GET    /api/admin/bookings     - All Bookings Management       │
│ GET    /api/admin/users        - User Management               │
│ PUT    /api/admin/users/:id/status - Update User Status        │
│ PUT    /api/admin/users/:id/admin - Grant/Revoke Admin         │
│ DELETE /api/admin/users/:id    - Delete User Account           │
│ GET    /api/admin/blogs        - Blog Management               │
│ POST   /api/admin/blogs        - Create Blog Post              │
│ PUT    /api/admin/blogs/:id    - Update Blog Post              │
│ DELETE /api/admin/blogs/:id    - Delete Blog Post              │
│ POST   /api/admin/destinations - Create Destination            │
│ PUT    /api/admin/destinations/:id - Update Destination        │
│ DELETE /api/admin/destinations/:id - Delete Destination        │
│ GET    /api/admin/reviews      - Review Management             │
│ PUT    /api/admin/reviews/:id/status - Update Review Status    │
│ DELETE /api/admin/reviews/:id  - Delete Review                 │
└─────────────────────────────────────────────────────────────────┘
```

### **TIER 3: DATA PERSISTENCE LAYER**

#### **🗄️ Database Architecture**
```
┌─────────────────────────────────────────────────────────────────┐
│                    MONGODB ATLAS CLUSTER                        │
│              Cloud Database (Production Ready)                  │
├─────────────────────────────────────────────────────────────────┤
│ Connection: mongodb+srv://[cluster]/[database]                  │
│ ODM: Mongoose 8.15.1 with Schema Validation                   │
│ Backup: Automated Point-in-Time Recovery                      │
│ Security: SSL/TLS Encryption + Authentication                 │
└─────────────────────────────────────────────────────────────────┘
```

#### **📊 Complete Database Schema**
```
┌─────────────────────────────────────────────────────────────────┐
│                      DATABASE COLLECTIONS                       │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  │
│ │     USERS       │  │  DESTINATIONS   │  │     TOURS       │  │
│ │                 │  │                 │  │                 │  │
│ │ • _id (ObjectId)│  │ • id (Number)   │  │ • _id (ObjectId)│  │
│ │ • name (String) │  │ • name (String) │  │ • name (String) │  │
│ │ • email (String)│  │ • image (String)│  │ • location (Str)│  │
│ │ • password (Hash│  │ • days (String) │  │ • activity (Str)│  │
│ │ • isAdmin (Bool)│  │ • price (String)│  │ • tripType (Str)│  │
│ │ • status (String│  │ • location (Str)│  │ • image (String)│  │
│ │ • favorites []  │  │ • pere (String) │  │ • days (String) │  │
│ │ • createdAt     │  │ • activity (Str)│  │ • createdAt     │  │
│ │ • updatedAt     │  │ • tripType (Str)│  │ • updatedAt     │  │
│ └─────────────────┘  │ • reviews []    │  └─────────────────┘  │
│                      │ • createdAt     │                       │
│                      │ • updatedAt     │                       │
│                      └─────────────────┘                       │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  │
│ │    BOOKINGS     │  │      BLOGS      │  │    REVIEWS      │  │
│ │                 │  │                 │  │                 │  │
│ │ • bookingId (Str│  │ • _id (ObjectId)│  │ • id (Number)   │  │
│ │ • tourId (Num)  │  │ • title (String)│  │ • userId (ObjId)│  │
│ │ • tourName (Str)│  │ • content (Text)│  │ • userEmail (Str│  │
│ │ • userName (Str)│  │ • excerpt (Str) │  │ • userName (Str)│  │
│ │ • userEmail(Str)│  │ • image (String)│  │ • itemType (Str)│  │
│ │ • adults (Num)  │  │ • author (Obj)  │  │ • itemId (Num)  │  │
│ │ • children (Num)│  │ • category (Str)│  │ • itemName (Str)│  │
│ │ • total (Number)│  │ • tags (Array)  │  │ • rating (1-5)  │  │
│ │ • date (Date)   │  │ • published(Boo)│  │ • title (String)│  │
│ │ • status (String│  │ • publishedAt   │  │ • comment (Text)│  │
│ │ • createdAt     │  │ • views (Number)│  │ • isVerified    │  │
│ │ • updatedAt     │  │ • likes (Number)│  │ • helpful (Num) │  │
│ └─────────────────┘  │ • comments []   │  │ • photos []     │  │
│                      │ • createdAt     │  │ • visitDate     │  │
│                      │ • updatedAt     │  │ • status (String│  │
│                      └─────────────────┘  │ • createdAt     │  │
│                                           │ • updatedAt     │  │
│                                           └─────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │                       MESSAGES                              │ │
│ │                   (Support Tickets)                        │ │
│ │                                                             │ │
│ │ • ticketId (String, Unique)    • category (Enum):          │ │
│ │ • userEmail (String)           - Booking Issue             │ │
│ │ • userName (String)            - Payment Problem           │ │
│ │ • subject (String)             - General Inquiry           │ │
│ │ • message (Text)               - Technical Support         │ │
│ │ • priority (Enum):             - Complaint                 │ │
│ │   - Low, Medium, High, Urgent  - Feedback                  │ │
│ │ • status (Enum):               • assignedTo (String)       │ │
│ │   - Open, In Progress, Closed  • responses (Array)         │ │
│ │ • createdAt (Date)             • resolutionNotes (Text)    │ │
│ │ • updatedAt (Date)             • closedAt (Date)           │ │
│ └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

#### **💾 File Storage System**
```
┌─────────────────────────────────────────────────────────────────┐
│                      FILE STORAGE ARCHITECTURE                  │
├─────────────────────────────────────────────────────────────────┤
│ Storage Location: /public/Images/                              │
│ Upload Handler: Multer 2.0.2                                  │
│ File Types: JPG, PNG, GIF, WebP                               │
│ Max File Size: 5MB per file                                   │
│ Naming Convention: timestamp-random-originalext               │
│ Security: File type validation + size limits                  │
│                                                                │
│ ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐ │
│ │ Blog Images     │  │ Review Photos   │  │ Destination Img │ │
│ │                 │  │                 │  │                 │ │
│ │ • Featured Imgs │  │ • User Photos   │  │ • Location Pics │ │
│ │ • Content Imgs  │  │ • Experience    │  │ • Attraction    │ │
│ │ • Thumbnails    │  │ • Verification  │  │ • Gallery       │ │
│ └─────────────────┘  └─────────────────┘  └─────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

## 🔐 **SECURITY ARCHITECTURE**

#### **🛡️ Comprehensive Security Model**
```
┌─────────────────────────────────────────────────────────────────┐
│                        SECURITY LAYERS                          │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  │
│ │ Authentication  │  │   Authorization │  │ Data Protection │  │
│ │                 │  │                 │  │                 │  │
│ │ • JWT Tokens    │  │ • Role-Based    │  │ • Password Hash │  │
│ │ • bcrypt Hash   │  │ • Admin Check   │  │ • Input Valid   │  │
│ │ • Session Mgmt  │  │ • Route Guard   │  │ • SQL Injection │  │
│ │ • Token Expiry  │  │ • Permission    │  │ • XSS Protection│  │
│ └─────────────────┘  └─────────────────┘  └─────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  │
│ │ Network Security│  │ File Security   │  │ API Security    │  │
│ │                 │  │                 │  │                 │  │
│ │ • CORS Config   │  │ • Upload Valid  │  │ • Rate Limiting │  │
│ │ • HTTPS Ready   │  │ • File Size Lim │  │ • Input Sanitiz │  │
│ │ • Header Secure │  │ • Type Check    │  │ • Error Handling│  │
│ │ • SSL/TLS       │  │ • Path Traverse │  │ • Audit Logging │  │
│ └─────────────────┘  └─────────────────┘  └─────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

## 🚀 **DEPLOYMENT ARCHITECTURE**

#### **🌐 Production Deployment Stack**
```
┌─────────────────────────────────────────────────────────────────┐
│                     DEPLOYMENT CONFIGURATION                    │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  │
│ │ Frontend Deploy │  │ Backend Deploy  │  │ Database Host   │  │
│ │                 │  │                 │  │                 │  │
│ │ • Static Build  │  │ • Node.js Server│  │ • MongoDB Atlas │  │
│ │ • Vite Bundler  │  │ • PM2 Process   │  │ • Cloud Hosted  │  │
│ │ • CDN Ready     │  │ • Load Balancer │  │ • Auto Backup   │  │
│ │ • NGINX/Apache  │  │ • SSL Cert      │  │ • High Avail    │  │
│ │ • HTTP/2        │  │ • Environment   │  │ • Monitoring    │  │
│ └─────────────────┘  └─────────────────┘  └─────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│                      ENVIRONMENT VARIABLES                      │
│ • NODE_ENV=production                                          │
│ • MONGODB_URI=mongodb+srv://[credentials]                      │
│ • JWT_SECRET=[secure-random-string]                            │
│ • PORT=5000                                                    │
│ • CORS_ORIGIN=[frontend-domain]                                │
│ • UPLOAD_PATH=/public/Images/                                  │
└─────────────────────────────────────────────────────────────────┘
```

## 📊 **PERFORMANCE & MONITORING**

#### **⚡ Performance Specifications**
```
┌─────────────────────────────────────────────────────────────────┐
│                    PERFORMANCE BENCHMARKS                       │
├─────────────────────────────────────────────────────────────────┤
│ Frontend Performance:                                           │
│ • Initial Load Time: < 3 seconds                              │
│ • Route Navigation: < 500ms                                   │
│ • Component Render: < 100ms                                   │
│ • Bundle Size: < 2MB total                                    │
│ • Lighthouse Score: > 90/100                                  │
├─────────────────────────────────────────────────────────────────┤
│ Backend Performance:                                            │
│ • API Response Time: < 200ms average                          │
│ • Database Query: < 100ms average                             │
│ • File Upload: < 5 seconds for 5MB                           │
│ • Concurrent Users: 100+ simultaneous                         │
│ • Memory Usage: < 512MB steady state                          │
├─────────────────────────────────────────────────────────────────┤
│ Database Performance:                                           │
│ • Query Response: < 50ms indexed queries                      │
│ • Throughput: 1000+ operations/sec                           │
│ • Storage: Scalable cloud storage                             │
│ • Backup: Daily automated backups                             │
│ • Availability: 99.9% uptime SLA                              │
└─────────────────────────────────────────────────────────────────┘
```

## 🔄 **DATA FLOW ARCHITECTURE**

#### **📈 Complete System Data Flow**
```
┌─────────────────────────────────────────────────────────────────┐
│                        DATA FLOW DIAGRAM                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                │
│ ┌─────────────┐    HTTP/HTTPS    ┌─────────────┐              │
│ │   Browser   │ ←──────────────→ │   React     │              │
│ │   Client    │   JSON Data      │  Frontend   │              │
│ └─────────────┘                  └─────────────┘              │
│                                         │                      │
│                                    REST API                    │
│                                  (JSON Payload)                │
│                                         │                      │
│                                         ▼                      │
│                                  ┌─────────────┐              │
│                                  │   Express   │              │
│                                  │   Server    │              │
│                                  │  (Node.js)  │              │
│                                  └─────────────┘              │
│                                         │                      │
│                                  Mongoose ODM                  │
│                                  (Schema Valid)                │
│                                         │                      │
│                                         ▼                      │
│                                  ┌─────────────┐              │
│                                  │  MongoDB    │              │
│                                  │   Atlas     │              │
│                                  │  (Cloud DB) │              │
│ ┌─────────────┐                  └─────────────┘              │
│ │ File System │ ←─── Multer Upload ───┘                       │
│ │(/public/img)│      (Images/Files)                           │
│ └─────────────┘                                               │
└─────────────────────────────────────────────────────────────────┘
```

## 🏗️ **INTEGRATION ARCHITECTURE**

#### **🔗 External Integration Points**
```
┌─────────────────────────────────────────────────────────────────┐
│                    EXTERNAL INTEGRATIONS                        │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  │
│ │ CDN Services    │  │ Future Payment  │  │ Email Services  │  │
│ │                 │  │                 │  │                 │  │
│ │ • Bootstrap CDN │  │ • Stripe API    │  │ • SendGrid      │  │
│ │ • Font CDN      │  │ • PayPal SDK    │  │ • Mailgun       │  │
│ │ • Icon Libraries│  │ • Square API    │  │ • AWS SES       │  │
│ │ • Static Assets │  │ • Bank APIs     │  │ • Notification  │  │
│ └─────────────────┘  └─────────────────┘  └─────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  │
│ │ Map Services    │  │ Analytics       │  │ Monitoring      │  │
│ │                 │  │                 │  │                 │  │
│ │ • Google Maps   │  │ • Google Analy  │  │ • New Relic     │  │
│ │ • Mapbox        │  │ • Hotjar        │  │ • DataDog       │  │
│ │ • Location APIs │  │ • Mixpanel      │  │ • Sentry        │  │
│ │ • Geolocation   │  │ • User Tracking │  │ • Error Track   │  │
│ └─────────────────┘  └─────────────────┘  └─────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🎯 **ARCHITECTURE QUALITY ATTRIBUTES**

### **✅ Scalability**
- Horizontal scaling ready with load balancers
- Database clustering support with MongoDB
- Microservices-ready component separation
- CDN integration for static asset delivery

### **✅ Reliability**
- Automated database backups and recovery
- Error handling and graceful degradation
- Health checks and monitoring endpoints
- Redundant deployment capabilities

### **✅ Security**
- Multi-layer security implementation
- Industry-standard authentication (JWT)
- Data encryption at rest and in transit
- Input validation and sanitization

### **✅ Maintainability**
- Modular component architecture
- Clear separation of concerns
- Comprehensive API documentation
- Version control and deployment automation

### **✅ Performance**
- Optimized database queries with indexing
- Frontend code splitting and lazy loading
- Efficient file upload handling
- Caching strategies for static content

### **✅ Usability**
- Responsive design for all devices
- Accessibility standards compliance
- Intuitive user interface design
- Progressive web app capabilities

---

**Architecture Version:** 1.0  
**Last Updated:** January 29, 2025  
**Architecture Owner:** Local Tourism Development Team  
**Review Cycle:** Monthly  
**Next Review:** February 29, 2025

---

*This architectural specification is proprietary and confidential. Distribution limited to authorized personnel only.*
