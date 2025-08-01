# Deployment Guide

## About Local Tourism

**Local Tourism** is a comprehensive web application designed for discovering and booking local tourism experiences in Ontario, Canada. This full-stack MERN application connects travelers with authentic local destinations, tours, and experiences while providing seamless booking management, user reviews, and personalized favorites functionality. Perfect for tourists seeking genuine local experiences and tour operators looking to showcase their offerings to a broader audience.

## Quick Start

To get the Local Tourism application running quickly on your development machine:

1. **Clone the repository** to your local machine
2. **Install Node.js** (version 18 or higher)
3. **Install MongoDB** or use MongoDB Atlas (cloud)
4. **Navigate to backend folder**: `cd local-tourism-backend`
5. **Install backend dependencies**: `npm install`
6. **Start backend server**: `npm start` (runs on port 5000)
7. **Open new terminal** and navigate to root folder
8. **Install frontend dependencies**: `npm install`
9. **Start frontend development server**: `npm run dev` (runs on port 3000)
10. **Access application** at `http://localhost:3000`

## Deployment Instructions

### How to Create the Database

Since this application uses **MongoDB** (NoSQL database) instead of Microsoft SQL Server, follow these database setup options:

#### Option 1: MongoDB Atlas (Cloud Database - Recommended)
1. **Create MongoDB Atlas account** at https://cloud.mongodb.com
2. **Create a new cluster** (free tier available)
3. **Create database user** with read/write permissions
4. **Get connection string** from Atlas dashboard
5. **Update connection string** in `local-tourism-backend/server.js`:
   ```javascript
   const MONGODB_URI = 'your_mongodb_atlas_connection_string';
   ```

#### Option 2: Local MongoDB Installation
1. **Download MongoDB Community Server** from https://www.mongodb.com/try/download/community
2. **Install MongoDB** on your server computer
3. **Start MongoDB service**:
   - Windows: `net start MongoDB`
   - Linux/Mac: `sudo systemctl start mongod`
4. **Create database** named `local-tourism`
5. **Update connection string** in `local-tourism-backend/server.js`:
   ```javascript
   const MONGODB_URI = 'mongodb://localhost:27017/local-tourism';
   ```

#### Database Collections Setup
The application will automatically create these collections:
- `users` - User accounts and authentication
- `destinations` - Tourism destinations data
- `tours` - Tour packages information
- `bookings` - Booking transactions
- `blogs` - Blog posts and content
- `reviews` - User reviews and ratings with photos
- `messages` - Support tickets and user inquiries
- `attractions` - Additional attraction data

### How to Install and Configure The Application

#### Deploy to Windows Laptop Computer

**Prerequisites:**
- Windows 10/11
- Node.js 18+ installed
- Git installed
- MongoDB (local or Atlas connection)

**Installation Steps:**
1. **Clone repository**:
   ```powershell
   git clone [your-repository-url]
   cd Local_Tourism
   ```

2. **Setup Backend**:
   ```powershell
   cd local-tourism-backend
   npm install
   ```

3. **Configure Environment**:
   - Open `server.js`
   - Update `MONGODB_URI` with your database connection
   - Update `JWT_SECRET` with a secure secret key
   - Verify port settings (default: 5000)

4. **Setup Frontend**:
   ```powershell
   cd ..
   npm install
   ```

5. **Start Application**:
   ```powershell
   # Terminal 1 - Backend
   cd local-tourism-backend
   npm start
   
   # Terminal 2 - Frontend (runs on port 3000)
   cd ..
   npm run dev
   ```

#### Deploy to IIS on Server Computer

**Prerequisites:**
- Windows Server with IIS installed
- Node.js 18+ installed on server
- MongoDB connection available

**Production Deployment Steps:**

1. **Prepare Production Build**:
   ```powershell
   # Build frontend for production
   npm run build
   ```

2. **Install IISNode**:
   - Download and install IISNode from https://github.com/Azure/iisnode
   - This enables Node.js applications to run on IIS

3. **Configure IIS Site**:
   - Open IIS Manager
   - Create new site pointing to your application folder
   - Set application pool to "No Managed Code"

4. **Create web.config** in root directory:
   ```xml
   <?xml version="1.0" encoding="utf-8"?>
   <configuration>
     <system.webServer>
       <handlers>
         <add name="iisnode" path="local-tourism-backend/server.js" verb="*" modules="iisnode"/>
       </handlers>
       <rewrite>
         <rules>
           <rule name="DynamicContent">
             <match url="/*" />
             <conditions>
               <add input="{REQUEST_FILENAME}" matchType="IsFile" negate="True"/>
             </conditions>
             <action type="Rewrite" url="local-tourism-backend/server.js"/>
           </rule>
         </rules>
       </rewrite>
       <security>
         <requestFiltering>
           <hiddenSegments>
             <remove segment="bin"/>
           </hiddenSegments>
         </requestFiltering>
       </security>
       <httpErrors existingResponse="PassThrough" />
     </system.webServer>
   </configuration>
   ```

5. **Configure Production Settings**:
   - Update `MONGODB_URI` for production database
   - Set strong `JWT_SECRET`
   - Configure CORS settings for production domain
   - Update API endpoints in frontend build

**How to Access the Application

**Development Environment:**
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Documentation**: http://localhost:5000/api (various endpoints)

**Production Environment:**
- Access via your configured domain/server IP
- Ensure firewall allows HTTP/HTTPS traffic
- SSL certificate recommended for production

**Application Features:**
- **Browse Destinations**: View Ontario tourism locations
- **User Registration/Login**: Secure authentication with protected routes
- **Tour Booking**: Reserve tours with guest management and invoice generation
- **Reviews & Ratings**: User feedback system with photo uploads and verification
- **Favorites**: Save preferred destinations with personal notes
- **Blog System**: Tourism content and tips with categories and tags
- **Support Tickets**: User inquiry system with priority and status tracking
- **Admin Panel**: Comprehensive management for destinations, tours, bookings, blogs, and users
- **Attractions Management**: Additional location data and features

**Default Admin Access:**
- Create admin user through database or registration
- Set `isAdmin: true` in user document
- Access admin features through application interface

**Technical Specifications:**
- **Frontend**: React 19.0.0 with Vite build system (configured for port 3000)
- **Backend**: Node.js with Express 5.1.0 (runs on port 5000)
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT with bcryptjs encryption
- **File Upload**: Multer for image and photo handling
- **Styling**: Bootstrap 5.3.5 with Bootstrap Icons and Remix Icons
- **Additional Models**: Message (Support Tickets), Review (with photo uploads), Attraction
- **Context Management**: AuthContext and FavoritesContext for state management
- **Admin Features**: Complete CRUD operations for all entities
- **Environment**: .env file support for configuration

## Mentor Waiver

The undersigned permit Conestoga College Information Technology faculty to use the finished application and other deliverables for classroom demonstrations and the marketing of Conestoga College Information Technology programs. Conestoga College Information Technology faculty agree to use the source code only for marking purposes, and not to disclose or distribute the source code to any third party.

**Signature:** _______________________________

**Date:** January 27, 2025
