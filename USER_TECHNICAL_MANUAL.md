# User Technical Manual

**Local Tourism Web Application**

---

**Prepared By:** Local Tourism Development Team  
**Department:** Information Technology  
**Version:** 1.0  
**Date:** January 27, 2025

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [System Requirements](#2-system-requirements)
3. [Application Architecture Overview](#3-application-architecture-overview)
4. [Installation and Setup](#4-installation-and-setup)
5. [User Authentication and Authorization](#5-user-authentication-and-authorization)
6. [Navigating the Web Application](#6-navigating-the-web-application)
7. [System Administration](#7-system-administration)
8. [Troubleshooting and Error Handling](#8-troubleshooting-and-error-handling)
9. [Security Considerations](#9-security-considerations)
10. [Backup and Recovery Procedures](#10-backup-and-recovery-procedures)
11. [Version Control and Deployment](#11-version-control-and-deployment)
12. [Appendix](#12-appendix)

---

## 1. Introduction

### Purpose of the Document
This User Technical Manual provides comprehensive instructions for installing, configuring, and using the Local Tourism Web Application. It serves as a complete reference guide for administrators, end users, and technical support staff to effectively utilize all system features and resolve common issues.

### Overview of the Web Application
The Local Tourism Web Application is a full-stack MERN (MongoDB, Express.js, React, Node.js) application designed to promote and manage local tourism experiences in Ontario, Canada. The platform enables users to:

- Discover authentic local destinations and attractions
- Browse and book tourism packages and tours
- Read and write reviews with photo uploads
- Save favorite destinations for future reference
- Access tourism blogs and local insights
- Submit support tickets for assistance
- Manage bookings with detailed invoicing

For administrators, the system provides comprehensive management tools for destinations, tours, user accounts, content management, and customer support.

### Target Audience
This manual is designed for:
- **End Users**: Tourists and local residents seeking tourism experiences
- **System Administrators**: Personnel responsible for system management and user support
- **Content Managers**: Staff managing destinations, tours, and blog content
- **IT Support Staff**: Technical personnel providing system maintenance and troubleshooting
- **Business Stakeholders**: Management personnel overseeing system operations

---

## 2. System Requirements

### Hardware Requirements

**Minimum Requirements:**
- **Processor**: Intel Core i3 or AMD equivalent (2.0 GHz)
- **RAM**: 4 GB
- **Storage**: 2 GB available disk space
- **Network**: Broadband internet connection (minimum 5 Mbps)

**Recommended Requirements:**
- **Processor**: Intel Core i5 or AMD equivalent (2.5 GHz or higher)
- **RAM**: 8 GB or more
- **Storage**: 5 GB available disk space
- **Network**: High-speed broadband internet connection (25 Mbps or higher)

### Software Requirements

**Client-Side Requirements:**
- **Operating System**: Windows 10/11, macOS 10.14+, or Linux (Ubuntu 18.04+)
- **Web Browser**: Latest versions of Chrome, Firefox, Safari, or Edge
- **JavaScript**: Must be enabled
- **Cookies**: Must be enabled for authentication

**Server-Side Requirements (For Deployment):**
- **Runtime**: Node.js version 18.0 or higher
- **Database**: MongoDB 5.0+ or MongoDB Atlas
- **Process Manager**: PM2 (recommended for production)

### Supported Platforms and Browsers

**Desktop Platforms:**
- Windows 10/11
- macOS 10.14 (Mojave) or later
- Linux distributions (Ubuntu, CentOS, Debian)

**Mobile Platforms:**
- iOS 13+ (Safari)
- Android 8.0+ (Chrome)

**Supported Web Browsers:**
- Google Chrome 90+
- Mozilla Firefox 88+
- Safari 14+
- Microsoft Edge 90+
- Opera Browser 76+

**Browser Requirements:**
- JavaScript enabled
- Cookies enabled
- Local Storage support
- CSS3 and HTML5 support

---

## 3. Application Architecture Overview

### High-Level Architecture Diagram

The Local Tourism application follows a three-tier architecture pattern:

```
┌─────────────────────────────────────────────────────────────┐
│                    PRESENTATION TIER                        │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌────────┐ │
│  │   Desktop   │ │   Mobile    │ │   Tablet    │ │  Admin │ │
│  │   Browser   │ │   Browser   │ │   Browser   │ │ Portal │ │
│  └─────────────┘ └─────────────┘ └─────────────┘ └────────┘ │
└─────────────────────────────────────────────────────────────┘
                           │
┌─────────────────────────────────────────────────────────────┐
│                    BUSINESS TIER                            │
│  ┌─────────────┐            ┌─────────────┐                 │
│  │ React Frontend         │ │   Node.js   │                 │
│  │ (Port 3000)    ←──────→ │   Backend   │                 │
│  │ - Components           │ │ (Port 5000) │                 │
│  │ - Context              │ │ - Express   │                 │
│  │ - Routing              │ │ - JWT Auth  │                 │
│  └─────────────┘            └─────────────┘                 │
└─────────────────────────────────────────────────────────────┘
                           │
┌─────────────────────────────────────────────────────────────┐
│                      DATA TIER                              │
│            ┌─────────────────────────────────┐              │
│            │        MongoDB Database         │              │
│            │  ┌─────────┐ ┌─────────────┐   │              │
│            │  │  Users  │ │Destinations │   │              │
│            │  │  Tours  │ │  Bookings   │   │              │
│            │  │  Blogs  │ │  Reviews    │   │              │
│            │  │Messages │ │ Attractions │   │              │
│            │  └─────────┘ └─────────────┘   │              │
│            └─────────────────────────────────┘              │
└─────────────────────────────────────────────────────────────┘
```

### Description of Components

**Frontend Layer (React Application):**
- **Components**: Modular UI components for different features
- **Pages**: Complete page views (Home, Tours, Destinations, Admin)
- **Context Providers**: State management for authentication and favorites
- **Routing**: Client-side navigation with protected routes
- **Styling**: Bootstrap 5.3.5 with custom CSS

**Backend Layer (Node.js/Express API):**
- **Express Server**: RESTful API endpoints for all operations
- **Authentication Middleware**: JWT-based user authentication
- **File Upload Handler**: Multer for image and photo uploads
- **Database Layer**: Mongoose ODM for MongoDB interactions
- **CORS Configuration**: Cross-origin resource sharing setup

**Database Layer (MongoDB):**
- **User Management**: Authentication, profiles, and preferences
- **Content Management**: Destinations, tours, blogs, and reviews
- **Booking System**: Reservations, payments, and invoicing
- **Support System**: Tickets, messages, and customer service

### Integration Points with Other Systems

**External Integrations:**
- **MongoDB Atlas**: Cloud database service for data persistence
- **CDN Services**: Bootstrap, Icons, and external font libraries
- **Email Services**: (Can be integrated for notifications)
- **Payment Gateways**: (Ready for integration with Stripe/PayPal)

**Internal API Endpoints:**
- Authentication: `/api/auth/*`
- User Management: `/api/user/*`
- Tours & Destinations: `/api/tours/*`, `/api/destinations/*`
- Bookings: `/api/bookings/*`
- Reviews: `/api/reviews/*`
- Blog Management: `/api/blogs/*`
- Support System: `/api/support/*`

### Technology Stack

**Frontend Technologies:**
- **React 19.0.0**: Component-based UI framework
- **React Router DOM 7.5.2**: Client-side routing
- **Bootstrap 5.3.5**: CSS framework for responsive design
- **Vite**: Build tool and development server
- **Framer Motion 12.9.2**: Animation library
- **GSAP 3.12.7**: Advanced animations
- **Splide**: Carousel and slider components

**Backend Technologies:**
- **Node.js**: Runtime environment
- **Express 5.1.0**: Web application framework
- **MongoDB 6.16.0**: NoSQL database
- **Mongoose 8.15.1**: MongoDB ODM
- **JSON Web Token 9.0.2**: Authentication
- **bcryptjs 3.0.2**: Password hashing
- **Multer 2.0.2**: File upload handling
- **CORS 2.8.5**: Cross-origin resource sharing

---

## 4. Installation and Setup

For complete installation and deployment instructions, please refer to the **[DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)** document included with this application. The deployment guide provides:

- Quick start instructions for development environment
- Database setup procedures (MongoDB/MongoDB Atlas)
- Step-by-step installation for Windows laptops
- IIS deployment instructions for server environments
- Production configuration guidelines
- Environment variable setup
- Troubleshooting common installation issues

**Quick Development Setup:**
1. Ensure Node.js 18+ is installed
2. Navigate to `local-tourism-backend` folder
3. Run `npm install` to install backend dependencies
4. Run `npm start` to start backend server (port 5000)
5. Navigate to root folder
6. Run `npm install` to install frontend dependencies
7. Run `npm run dev` to start frontend server (port 3000)
8. Access application at `http://localhost:3000`

---

## 5. User Authentication and Authorization

### User Roles and Permissions

The Local Tourism application implements a role-based access control system with two primary user roles:

**Regular User Permissions:**
- Create account and manage personal profile
- Browse destinations and tours without restrictions
- View blog content and published articles
- **Authenticated User Additional Permissions:**
  - Book tours and manage reservations
  - Add/remove destinations from favorites
  - Write and submit reviews with photo uploads
  - Access personal booking history with invoices
  - Submit support tickets and track status
  - Access protected pages (Tours, Destinations, Favorites, My Bookings)

**Administrator Permissions:**
- All regular user permissions, plus:
- **User Management**: View, edit, and manage user accounts
- **Content Management**: Create, edit, and delete destinations and tours
- **Blog Management**: Create, edit, publish, and delete blog posts
- **Booking Management**: View and manage all user bookings
- **Support Management**: Handle support tickets and customer inquiries
- **System Analytics**: Access dashboard with system statistics

### Login Process

**Step-by-Step Login Instructions:**

1. **Access Login Page**
   - Navigate to the application homepage
   - Click "Login" in the navigation menu
   - Or visit `/login` directly

2. **Enter Credentials**
   - Enter your registered email address
   - Enter your password
   - Both fields are required and validated

3. **Authentication Process**
   - Click "Login" button
   - System validates credentials against database
   - JWT token is generated for authenticated sessions

4. **Post-Login Experience**
   - Successful login redirects to homepage
   - Navigation menu updates to show user-specific options
   - Protected routes become accessible
   - User context is established for the session

**Registration Process:**

1. **New User Registration**
   - Click "Register" from homepage or login page
   - Fill out registration form:
     - Full Name (required)
     - Email Address (required, must be unique)
     - Password (required, minimum security requirements)
     - Confirm Password (must match)

2. **Account Creation**
   - System validates email uniqueness
   - Password is securely hashed using bcryptjs
   - User account is created with default "regular user" role
   - Automatic login after successful registration

**Session Management:**
- JWT tokens are stored securely in browser's local storage
- Tokens expire after predetermined time period
- Inactive sessions are automatically logged out
- Users can manually logout from any page

---

## 6. Navigating the Web Application

### Go to Navigation Diagram
Please refer to the **[WEBSITE_NAVIGATION_DIAGRAM.md](./WEBSITE_NAVIGATION_DIAGRAM.md)** document for complete visual navigation structure and user flow diagrams.

### Step-by-Step Guide on Using Core Features

#### A. Homepage and General Navigation

**Homepage Features:**
1. **Hero Section**: Featured destinations and promotional content
2. **Quick Navigation**: Direct access to major sections
3. **Featured Content**: Highlighted tours and destinations
4. **Blog Preview**: Latest tourism articles and tips

**Navigation Menu Structure:**
- **Home**: Return to main landing page
- **About**: Information about the platform
- **Tours**: Browse available tour packages (login required)
- **Destinations**: Explore tourism locations (login required)
- **Blog**: Read tourism articles and insights
- **Contact**: Contact information and form

**Authenticated User Additional Menu Items:**
- **Favorites**: Saved destinations and tours
- **My Bookings**: Booking history and management
- **Support**: Submit and track support tickets
- **Logout**: End current session

#### B. User Registration and Authentication

**Creating a New Account:**

1. **Registration Process**
   ```
   Navigate to Homepage → Click "Register" → Fill Registration Form → Submit
   ```
   - **Required Information:**
     - Full Name
     - Email Address (must be unique)
     - Password (minimum 6 characters)
     - Password Confirmation

2. **Login Process**
   ```
   Navigate to Homepage → Click "Login" → Enter Credentials → Submit
   ```
   - Email and password validation
   - Error messages for invalid credentials
   - Automatic redirection after successful login

#### C. Browsing and Booking Tours

**Tour Discovery:**

1. **Accessing Tours Section**
   - Login required to access tours
   - Navigate to "Tours" from main menu
   - Browse available tour packages

2. **Tour Details Page**
   - Click on any tour to view details
   - View tour information, pricing, and photos
   - Read existing reviews and ratings
   - Check availability and book

3. **Booking Process**
   ```
   Select Tour → Review Details → Choose Guests (Adults/Children) → 
   Enter Contact Information → Confirm Booking → Payment → Confirmation
   ```

   **Detailed Booking Steps:**
   - **Guest Selection**: Use +/- buttons to select number of adults and children
   - **Price Calculation**: Real-time total calculation based on guest count
   - **User Information**: Name and email auto-populated from profile
   - **Booking Confirmation**: Unique booking ID generated
   - **Invoice Generation**: Downloadable invoice created

#### D. Managing Favorites

**Adding to Favorites:**

1. **From Destinations Page**
   - Browse destinations (login required)
   - Click heart icon on any destination card
   - Confirmation message appears

2. **From Destination Details**
   - Visit specific destination detail page
   - Click "Add to Favorites" button
   - Icon changes to filled heart when added

**Managing Favorites:**

1. **Viewing Favorites**
   - Navigate to "Favorites" from user menu
   - View all saved destinations
   - Access quick links to destination details

2. **Removing from Favorites**
   - Click heart icon again to remove
   - Or use "Remove" button from favorites page
   - Confirmation message appears

#### E. Writing and Managing Reviews

**Submitting Reviews:**

1. **Review Submission Process**
   ```
   Visit Destination/Tour → Scroll to Reviews Section → 
   Click "Write Review" → Rate (1-5 stars) → Write Comment → 
   Upload Photos (optional) → Submit
   ```

2. **Review Requirements**
   - Must be logged in
   - Star rating (1-5 stars required)
   - Written comment (minimum length)
   - Optional photo uploads
   - Email verification for review authenticity

**Review Features:**
- Photo upload capability (multiple images)
- Helpful voting system for other users
- Review moderation (admin approval)
- Edit and delete own reviews

#### F. Booking Management

**Accessing My Bookings:**

1. **Booking History**
   - Navigate to "My Bookings" from user menu
   - View all current and past bookings
   - See booking status and details

2. **Booking Details**
   - Click on any booking for full details
   - View tour information, dates, and pricing
   - Access booking invoice

3. **Invoice Management**
   ```
   My Bookings → Select Booking → View Invoice → 
   Print/Download Options Available
   ```

#### G. Support System

**Submitting Support Tickets:**

1. **Support Ticket Creation**
   ```
   Navigate to Support → Fill Support Form → 
   Select Category and Priority → Submit Ticket
   ```

2. **Ticket Categories**
   - Booking Issues
   - Payment Problems
   - General Inquiries
   - Technical Support
   - Complaints
   - Feedback

3. **Priority Levels**
   - Low: General questions
   - Medium: Standard issues
   - High: Urgent problems
   - Critical: System failures

**Tracking Support Tickets:**
- Unique ticket ID generated
- Status tracking (Open, In Progress, Resolved)
- Email notifications for updates
- Response history viewing

### Accessibility Features

**Keyboard Navigation:**
- Tab navigation through all interactive elements
- Enter key activation for buttons and links
- Escape key for closing modals and dropdowns

**Visual Accessibility:**
- High contrast color schemes
- Scalable fonts and UI elements
- Clear visual indicators for form validation
- Responsive design for various screen sizes

**Screen Reader Support:**
- Semantic HTML structure
- Alt text for all images
- ARIA labels for complex interactions
- Descriptive link text and button labels

**Mobile Accessibility:**
- Touch-friendly interface design
- Optimized for mobile browsers
- Responsive layout across devices
- Mobile-specific navigation patterns

---

## 7. System Administration

### User Management

**Accessing User Management:**
1. Login with administrator credentials
2. Navigate to `/admin` dashboard
3. Select "User Management" from admin menu

**Creating User Accounts:**

1. **Admin User Creation**
   ```
   Admin Dashboard → Users → Add New User → 
   Fill User Details → Assign Role → Save
   ```

2. **Required User Information**
   - Full Name
   - Email Address (must be unique)
   - Initial Password
   - User Role (Regular User/Administrator)
   - Account Status (Active/Inactive)

**Editing User Accounts:**

1. **User Profile Management**
   ```
   Admin Dashboard → Users → Select User → Edit → 
   Update Information → Save Changes
   ```

2. **Editable User Fields**
   - Personal information (name, email)
   - Account status (active/disabled)
   - User role and permissions
   - Password reset (generate new temporary password)

**Deleting User Accounts:**

1. **Account Deletion Process**
   ```
   Admin Dashboard → Users → Select User → Delete → 
   Confirm Deletion → Account Permanently Removed
   ```

2. **Data Handling**
   - User bookings are preserved for record-keeping
   - Reviews are maintained but marked as "deleted user"
   - Favorites and support tickets are removed

### Managing Roles and Permissions

**Role Assignment:**

1. **Changing User Roles**
   ```
   User Management → Select User → Edit Role → 
   Choose Role (Regular/Admin) → Apply Changes
   ```

2. **Permission Verification**
   - Regular users: Limited to personal data and bookings
   - Administrators: Full system access and management
   - Role changes take effect immediately

**Administrative Permissions:**
- **Content Management**: Create, edit, delete destinations and tours
- **User Oversight**: Manage user accounts and permissions
- **Booking Administration**: View and manage all bookings
- **Support Management**: Handle customer support tickets
- **Blog Management**: Create and publish blog content
- **System Analytics**: Access dashboard statistics and reports

### Configuration Settings

**System Configuration Access:**
```
Admin Dashboard → Settings → System Configuration
```

**Configurable Settings:**

1. **Application Settings**
   - Site title and branding
   - Contact information
   - Business hours and support availability
   - Email notification preferences

2. **Booking Configuration**
   - Default booking terms and conditions
   - Cancellation policies
   - Payment processing settings
   - Invoice generation preferences

3. **Content Management**
   - Blog publishing workflows
   - Review moderation settings
   - Photo upload restrictions
   - Content approval processes

4. **User Experience**
   - Registration requirements
   - Password policies
   - Session timeout settings
   - Default user permissions

### Audit Logs and Monitoring

**Accessing System Logs:**
- Server logs available in `/local-tourism-backend/logs/`
- Browser console logs for frontend debugging
- Database query logs in MongoDB

**Monitoring Capabilities:**

1. **User Activity Monitoring**
   - Login/logout events
   - Booking creation and modifications
   - Review submissions and changes
   - Support ticket activities

2. **System Performance**
   - Server response times
   - Database query performance
   - Error rates and exceptions
   - Resource utilization metrics

3. **Security Monitoring**
   - Failed login attempts
   - Unauthorized access attempts
   - Data modification activities
   - Administrative actions log

**Dashboard Analytics:**
- User registration trends
- Booking statistics and revenue
- Popular destinations and tours
- Customer satisfaction metrics
- Support ticket resolution times

---

## 8. Troubleshooting and Error Handling

### Common Issues and Solutions

#### Authentication Issues

**Problem: Users cannot log in with correct credentials**

*Possible Causes and Solutions:*

1. **Server Connection Issues**
   - *Symptom*: "Network Error" or timeout messages
   - *Solution*: Verify backend server is running on port 5000
   - *Check*: Navigate to `http://localhost:5000` to confirm server status

2. **Database Connection Problems**
   - *Symptom*: "Internal Server Error" messages
   - *Solution*: Check MongoDB connection string in `server.js`
   - *Verification*: Review server console for database connection errors

3. **JWT Token Issues**
   - *Symptom*: Immediate logout or "Authentication Failed" errors
   - *Solution*: Clear browser local storage and cookies
   - *Steps*: Browser DevTools → Application → Local Storage → Clear

**Problem: Admin users cannot access admin features**

*Solutions:*
1. **Verify Admin Status**
   - Check user record in database
   - Ensure `isAdmin` field is set to `true` (boolean)
   - Common issue: String "true" vs boolean `true`

2. **Clear Authentication Cache**
   - Logout and login again
   - Clear browser cache and local storage
   - Verify admin role in user profile

#### Booking System Issues

**Problem: Booking creation fails**

*Common Solutions:*

1. **Form Validation Errors**
   - Ensure all required fields are completed
   - Verify guest count is greater than 0
   - Check name and email format validation

2. **Database Write Issues**
   - Verify MongoDB connection
   - Check server logs for database errors
   - Ensure sufficient database storage

3. **Price Calculation Problems**
   - Verify tour pricing data integrity
   - Check JavaScript console for calculation errors
   - Ensure guest count values are numeric

**Problem: Invoice generation not working**

*Solutions:*
1. Check booking ID exists and is valid
2. Verify user permissions for invoice access
3. Clear browser cache and retry
4. Check server logs for PDF generation errors

#### File Upload Issues

**Problem: Photo uploads failing for reviews or blogs**

*Solutions:*

1. **File Size Restrictions**
   - Maximum file size: 5MB per image
   - Supported formats: JPG, PNG, GIF, WebP
   - Compress large images before upload

2. **Server Configuration**
   - Verify Multer middleware configuration
   - Check upload directory permissions
   - Ensure sufficient server disk space

3. **Network Issues**
   - Check internet connection stability
   - Retry upload with smaller files
   - Use wired connection for large uploads

#### Performance Issues

**Problem: Application loading slowly**

*Solutions:*

1. **Frontend Performance**
   - Clear browser cache and cookies
   - Disable browser extensions temporarily
   - Check internet connection speed

2. **Backend Performance**
   - Monitor server resource usage
   - Check database query performance
   - Review server logs for bottlenecks

3. **Database Optimization**
   - Ensure proper database indexing
   - Monitor MongoDB Atlas performance metrics
   - Consider database query optimization

### Error Messages and Their Meanings

| Error Message | Meaning | Solution |
|---------------|---------|----------|
| "Authentication failed" | Invalid login credentials or expired session | Re-enter credentials or re-login |
| "Access denied" | Insufficient permissions for requested action | Verify user role and permissions |
| "Network error" | Cannot connect to backend server | Check server status and internet connection |
| "Booking failed" | Error during booking creation process | Verify form data and try again |
| "File upload failed" | Image upload error | Check file size and format requirements |
| "Invalid token" | JWT authentication token expired/invalid | Logout and login again |
| "Database connection error" | Cannot connect to MongoDB | Check database server status |
| "Validation error" | Form data doesn't meet requirements | Review and correct form inputs |
| "Internal server error" | Unexpected server-side error | Check server logs and contact support |
| "Payment processing failed" | Error in payment system | Verify payment details and retry |

### Logging and Debugging

**Frontend Debugging:**

1. **Browser Developer Tools**
   - Open with F12 or right-click → "Inspect"
   - Check Console tab for JavaScript errors
   - Review Network tab for API request failures
   - Use React Developer Tools extension

2. **Common Frontend Issues**
   - Component rendering errors
   - State management problems
   - API request failures
   - Routing issues

**Backend Debugging:**

1. **Server Console Logs**
   - Monitor terminal running `npm start`
   - Look for error messages and stack traces
   - Check database connection status
   - Review API endpoint responses

2. **Log Files**
   - Server logs: Check terminal output
   - Database logs: MongoDB Atlas provides query logs
   - Application logs: Custom logging in `server.js`

**Database Debugging:**

1. **MongoDB Atlas Dashboard**
   - Monitor cluster performance
   - Review slow query logs
   - Check connection statistics
   - Analyze storage usage

2. **Data Integrity Checks**
   - Verify collection schemas
   - Check for orphaned records
   - Validate data relationships
   - Monitor index performance

### Contacting Support

**Internal Support Channels:**

1. **Technical Support Team**
   - **Email**: techsupport@localtourism.com
   - **Response Time**: Within 24 hours for standard issues
   - **Escalation**: Critical issues within 4 hours

2. **System Administrator**
   - **Email**: admin@localtourism.com
   - **Phone**: +1 (555) 123-4567
   - **Emergency Hotline**: +1 (555) 911-HELP

**Support Ticket System:**

1. **Creating Support Tickets**
   ```
   Login → Support → Create New Ticket → 
   Select Category → Describe Issue → Submit
   ```

2. **Priority Guidelines**
   - **Critical**: System down, data loss, security breaches
   - **High**: Major functionality broken, multiple users affected
   - **Medium**: Feature not working, minor bugs
   - **Low**: Questions, enhancement requests

**External Vendor Support:**

1. **MongoDB Atlas Support**
   - Atlas Console → Support → Create Ticket
   - Documentation: https://docs.atlas.mongodb.com/

2. **Hosting Provider Support**
   - Contact your hosting provider's technical support
   - Provide server logs and error details

**Information to Include in Support Requests:**

- **User Information**: Username, email, role
- **Issue Description**: Detailed explanation of the problem
- **Steps to Reproduce**: Exact steps that trigger the issue
- **Browser/Environment**: Browser version, operating system
- **Screenshots**: Visual evidence of the problem
- **Error Messages**: Exact error text and codes
- **Time of Occurrence**: When the issue first appeared

---

## 9. Security Considerations

### Data Encryption

**Data at Rest:**
- **Database Encryption**: MongoDB Atlas provides encryption at rest
- **File Storage**: Uploaded images stored with secure naming conventions
- **Configuration Files**: Sensitive configuration data protected
- **Backup Encryption**: Database backups encrypted during storage

**Data in Transit:**
- **HTTPS Enforcement**: All production traffic encrypted with SSL/TLS
- **API Communications**: JWT tokens transmitted securely
- **File Uploads**: Images uploaded over encrypted connections
- **Database Connections**: MongoDB connections use SSL/TLS encryption

**Password Security:**
- **Hashing Algorithm**: bcryptjs with salt rounds for password protection
- **Password Policy**: Minimum length and complexity requirements
- **Password Storage**: Never stored in plain text
- **Password Reset**: Secure token-based reset process

### Secure API Endpoints

**Authentication Middleware:**
```javascript
// JWT Token Verification
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  // Token validation logic
};
```

**Protected Endpoints:**
- `/api/user/*` - User profile management (requires authentication)
- `/api/bookings/*` - Booking operations (user-specific access)
- `/api/reviews/*` - Review submission (authenticated users only)
- `/api/admin/*` - Administrative functions (admin role required)

**Input Validation:**
- **Data Sanitization**: All user inputs validated and sanitized
- **SQL Injection Prevention**: Mongoose ODM provides protection
- **XSS Protection**: Input validation prevents script injection
- **File Upload Security**: File type and size validation

### User Session Management

**Session Configuration:**
- **JWT Expiration**: Tokens expire after predetermined time period
- **Token Refresh**: Automatic token refresh for active sessions
- **Session Storage**: Secure token storage in browser local storage
- **Logout Process**: Complete token invalidation and cleanup

**Session Security Features:**
- **Automatic Logout**: Inactive sessions terminated after timeout
- **Concurrent Sessions**: Multiple device login monitoring
- **Session Hijacking Prevention**: Token validation on each request
- **Secure Headers**: HTTP security headers implemented

### Compliance with Security Standards

**General Security Practices:**
- **OWASP Guidelines**: Following OWASP Top 10 security practices
- **Code Security**: Regular security audits and vulnerability scanning
- **Dependency Management**: Regular updates of security-sensitive packages
- **Error Handling**: Secure error messages that don't expose system details

**Privacy Protection:**
- **Personal Data**: User information protected and access controlled
- **Data Minimization**: Only necessary data collected and stored
- **User Consent**: Clear privacy policy and user agreements
- **Data Retention**: Policies for data storage and deletion

**Audit Trail:**
- **User Activities**: Login/logout and significant actions logged
- **Administrative Actions**: All admin operations tracked
- **Data Changes**: Modification history for critical data
- **Security Events**: Failed login attempts and security violations logged

---

## 10. Backup and Recovery Procedures

### Scheduling Backups

**Database Backup Strategy:**

1. **MongoDB Atlas Automatic Backups**
   - **Frequency**: Continuous backup with point-in-time recovery
   - **Retention**: 7-day retention for free tier, customizable for paid tiers
   - **Schedule**: Automated daily snapshots
   - **Location**: Multiple geographic regions for redundancy

2. **Manual Backup Procedures**
   ```bash
   # MongoDB Export Command
   mongoexport --host <host> --db <database> --collection <collection> --out backup.json
   
   # Full Database Backup
   mongodump --host <host> --db <database> --out /backup/directory
   ```

**Application File Backups:**

1. **Source Code Repository**
   - **Git Repository**: Complete version history maintained
   - **Branching Strategy**: Production, staging, and development branches
   - **Remote Backup**: GitHub/GitLab repository serves as backup
   - **Frequency**: Continuous with each commit

2. **Uploaded Files Backup**
   - **User Images**: Regular backup of uploaded photos and documents
   - **Schedule**: Weekly backup of file storage directories
   - **Location**: Secondary storage location or cloud service
   - **Verification**: Integrity checks on backed-up files

### Restoring from Backup

**Database Restoration:**

1. **MongoDB Atlas Point-in-Time Recovery**
   ```
   Atlas Console → Clusters → Backup → 
   Select Recovery Point → Restore to New Cluster → 
   Update Application Connection String
   ```

2. **Manual Database Restoration**
   ```bash
   # Restore from MongoDB Dump
   mongorestore --host <host> --db <database> /backup/directory
   
   # Import Collection from JSON
   mongoimport --host <host> --db <database> --collection <collection> --file backup.json
   ```

**Application Restoration:**

1. **Source Code Restoration**
   ```bash
   # Clone from Repository
   git clone <repository-url>
   cd local-tourism
   
   # Install Dependencies
   npm install
   cd local-tourism-backend
   npm install
   ```

2. **File Upload Restoration**
   - Copy backed-up files to `public/uploads/` directory
   - Verify file permissions and ownership
   - Test file access through application

**Configuration Restoration:**
- Restore environment variables and configuration files
- Update database connection strings
- Verify API keys and external service configurations
- Test all integrations after restoration

### Disaster Recovery Plan

**Recovery Time Objectives (RTO):**
- **Critical Systems**: 4 hours maximum downtime
- **Standard Systems**: 24 hours maximum downtime
- **Non-Critical Systems**: 72 hours maximum downtime

**Recovery Point Objectives (RPO):**
- **User Data**: Maximum 1 hour data loss
- **Content Data**: Maximum 24 hours data loss
- **System Logs**: Maximum 1 week data loss

**Disaster Recovery Steps:**

1. **Immediate Response (0-2 hours)**
   - Assess extent of system failure
   - Activate disaster recovery team
   - Communicate with stakeholders
   - Begin emergency restoration procedures

2. **System Recovery (2-24 hours)**
   - Deploy backup infrastructure if needed
   - Restore database from most recent backup
   - Redeploy application code
   - Verify system functionality

3. **Full Restoration (24-72 hours)**
   - Complete data integrity checks
   - Restore all user files and uploads
   - Verify all integrations and services
   - Conduct comprehensive system testing

**Emergency Contacts:**
- **System Administrator**: admin@localtourism.com
- **Database Administrator**: dba@localtourism.com
- **Development Team Lead**: dev-lead@localtourism.com
- **Business Continuity Manager**: bcm@localtourism.com

---

## 11. Version Control and Deployment

### Version Control Workflow

**Git Repository Structure:**
```
main/production branch    ← Production-ready code
├── staging branch        ← Pre-production testing
├── development branch    ← Active development
└── feature branches      ← Individual feature development
```

**Branching Strategy:**

1. **Feature Development**
   ```bash
   # Create feature branch
   git checkout -b feature/booking-system
   
   # Develop and commit changes
   git add .
   git commit -m "Add booking functionality"
   
   # Push feature branch
   git push origin feature/booking-system
   ```

2. **Code Review Process**
   - Create pull request from feature branch to development
   - Peer review required before merging
   - Automated testing runs on pull requests
   - Approval from team lead required

3. **Integration Workflow**
   ```
   Feature Branch → Development → Staging → Production
   ```

**Version Tagging:**
```bash
# Tag release versions
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0
```

### Deployment Strategies

**Development Deployment:**
- **Local Development**: `npm run dev` for frontend, `npm start` for backend
- **Hot Reloading**: Automatic browser refresh during development
- **Development Database**: Separate MongoDB database for testing

**Staging Deployment:**
1. **Staging Environment Setup**
   - Mirror production environment configuration
   - Use staging database with production-like data
   - Deploy development branch for testing

2. **Staging Deployment Process**
   ```bash
   # Build production assets
   npm run build
   
   # Deploy to staging server
   rsync -avz dist/ staging-server:/var/www/staging/
   
   # Update staging backend
   pm2 restart staging-backend
   ```

**Production Deployment:**

1. **Production Build Process**
   ```bash
   # Frontend production build
   npm run build
   
   # Backend preparation
   cd local-tourism-backend
   npm install --only=production
   ```

2. **Server Deployment**
   ```bash
   # Deploy frontend assets
   rsync -avz dist/ production-server:/var/www/html/
   
   # Deploy backend application
   pm2 start server.js --name "tourism-backend"
   pm2 save
   ```

### Rolling Back Changes

**Immediate Rollback Procedures:**

1. **Frontend Rollback**
   ```bash
   # Rollback to previous build
   git checkout v1.0.0
   npm run build
   rsync -avz dist/ server:/var/www/html/
   ```

2. **Backend Rollback**
   ```bash
   # Stop current version
   pm2 stop tourism-backend
   
   # Deploy previous version
   git checkout v1.0.0
   npm install
   pm2 start server.js
   ```

3. **Database Rollback**
   - Use MongoDB Atlas point-in-time recovery
   - Restore from specific backup timestamp
   - Update application configuration

**Emergency Rollback Plan:**
- Keep last 3 versions readily deployable
- Automated rollback scripts for critical failures
- Database migration rollback procedures
- Communication plan for service interruptions

### Continuous Integration and Continuous Deployment (CI/CD) Overview

**CI/CD Pipeline Structure:**

1. **Continuous Integration**
   ```
   Code Commit → Automated Testing → Build Process → 
   Integration Testing → Code Quality Checks
   ```

2. **Automated Testing**
   - Unit tests for backend API endpoints
   - Integration tests for database operations
   - Frontend component testing
   - End-to-end user journey testing

3. **Deployment Pipeline**
   ```
   Development → Staging → Production
        ↓           ↓          ↓
   Auto Deploy  Manual Review  Manual Deploy
   ```

**CI/CD Tools and Practices:**
- **Version Control**: Git with feature branch workflow
- **Automated Testing**: Jest for unit testing, Cypress for E2E testing
- **Build Automation**: Vite for frontend builds, npm scripts for backend
- **Deployment Automation**: PM2 for process management
- **Monitoring**: Application performance monitoring post-deployment

**Quality Gates:**
- All tests must pass before deployment
- Code review approval required
- Security vulnerability scanning
- Performance benchmarking validation

---

## 12. Appendix

### Glossary of Terms

**API (Application Programming Interface)**: Set of protocols and tools for building software applications, defining how components should interact.

**Authentication**: Process of verifying user identity through credentials like username and password.

**Authorization**: Process of determining what actions an authenticated user is permitted to perform.

**Backend**: Server-side of the application that handles data processing, storage, and business logic.

**CORS (Cross-Origin Resource Sharing)**: Security feature that allows web pages to make requests to a different domain than the one serving the page.

**Frontend**: Client-side of the application that users interact with directly through their web browser.

**JWT (JSON Web Token)**: Compact, URL-safe means of representing claims to be transferred between parties for authentication.

**MERN Stack**: Technology stack consisting of MongoDB, Express.js, React, and Node.js.

**Middleware**: Software that acts as a bridge between different applications or components, often handling cross-cutting concerns.

**NoSQL**: Type of database that provides a mechanism for storage and retrieval of data that is modeled differently than relational databases.

**ODM (Object Document Mapper)**: Programming technique for converting data between incompatible type systems in object-oriented programming languages.

**REST (Representational State Transfer)**: Architectural style for designing networked applications, particularly web services.

**SPA (Single Page Application)**: Web application that loads a single HTML page and dynamically updates content as user interacts with the app.

**SSL/TLS**: Cryptographic protocols that provide communications security over computer networks.

### Acronyms and Abbreviations

| Acronym | Full Form | Definition |
|---------|-----------|------------|
| API | Application Programming Interface | Set of protocols for building software applications |
| CORS | Cross-Origin Resource Sharing | Web security feature for cross-domain requests |
| CSS | Cascading Style Sheets | Stylesheet language for describing presentation |
| CRUD | Create, Read, Update, Delete | Basic operations for persistent storage |
| HTML | HyperText Markup Language | Standard markup language for web pages |
| HTTP | HyperText Transfer Protocol | Foundation of data communication for WWW |
| HTTPS | HTTP Secure | HTTP over SSL/TLS encryption |
| JWT | JSON Web Token | Compact token format for secure information transmission |
| MERN | MongoDB, Express.js, React, Node.js | Full-stack JavaScript technology stack |
| MVC | Model-View-Controller | Architectural pattern for developing applications |
| NoSQL | Not Only SQL | Non-relational database management systems |
| ODM | Object Document Mapper | Technique for converting data between type systems |
| REST | Representational State Transfer | Architectural style for web services |
| SPA | Single Page Application | Web app that loads single HTML page |
| SQL | Structured Query Language | Domain-specific language for managing data |
| SSL | Secure Sockets Layer | Cryptographic protocol for secure communication |
| TLS | Transport Layer Security | Cryptographic protocol successor to SSL |
| UI | User Interface | Space where interactions between humans and machines occur |
| URL | Uniform Resource Locator | Reference to web resource and its location |
| UX | User Experience | Overall experience of person using a product |

### References and Related Documents

**Internal Documentation:**
- [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) - Complete installation and deployment instructions
- [WEBSITE_NAVIGATION_DIAGRAM.md](./WEBSITE_NAVIGATION_DIAGRAM.md) - Visual navigation structure
- [UNIT_TEST_PLAN.md](./UNIT_TEST_PLAN.md) - Testing procedures and test cases
- [ANALYSIS_CLASS_DIAGRAM.md](./ANALYSIS_CLASS_DIAGRAM.md) - System architecture analysis

**Technology Documentation:**
- [React Documentation](https://reactjs.org/docs/) - React framework official documentation
- [Node.js Documentation](https://nodejs.org/docs/) - Node.js runtime official documentation
- [Express.js Guide](https://expressjs.com/guide/) - Express web framework documentation
- [MongoDB Manual](https://docs.mongodb.com/manual/) - MongoDB database documentation
- [Mongoose Documentation](https://mongoosejs.com/docs/) - MongoDB ODM documentation

**Third-Party Services:**
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/) - Cloud database service
- [Bootstrap Documentation](https://getbootstrap.com/docs/) - CSS framework documentation
- [Vite Documentation](https://vitejs.dev/guide/) - Build tool documentation

**Security Resources:**
- [OWASP Top 10](https://owasp.org/www-project-top-ten/) - Web application security risks
- [JWT.io](https://jwt.io/) - JSON Web Token information and tools
- [bcrypt Documentation](https://www.npmjs.com/package/bcryptjs) - Password hashing library

**Development Tools:**
- [Git Documentation](https://git-scm.com/doc) - Version control system
- [PM2 Documentation](https://pm2.keymetrics.io/docs/) - Process manager for Node.js
- [VSCode Documentation](https://code.visualstudio.com/docs) - Code editor documentation

**Support and Community:**
- [Stack Overflow](https://stackoverflow.com/) - Developer community for technical questions
- [GitHub](https://github.com/) - Code repository and collaboration platform
- [NPM Registry](https://www.npmjs.com/) - Node.js package repository

---

**Document Version**: 1.0  
**Last Updated**: January 27, 2025  
**Document Owner**: Local Tourism Development Team  
**Review Schedule**: Quarterly  
**Next Review Date**: April 27, 2025

---

*This document is proprietary and confidential. Unauthorized distribution is prohibited.*
