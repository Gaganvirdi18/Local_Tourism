# Unit Test Plan - Local Tourism Project

## 1. Introduction

This document outlines the comprehensive unit testing strategy for the Local Tourism web application. The project consists of a React frontend with React Router navigation, Swiper components, and a Node.js/Express backend with MongoDB database integration. The testing plan ensures code quality, reliability, and maintainability across all application layers.

## 2. Scope

### Components to be Tested:
- React UI Components (Navigation, Booking, Authentication, Common utilities)
- Backend API endpoints (Authentication, Destinations, Bookings, Tours, Blogs, Reviews)
- Data Models (User, Destination, Booking, Tour, Blog, Review, Message)
- Utility Functions (Date formatting, validation, JWT authentication)
- Security Features (Authentication middleware, input validation, file upload)
- Database operations (CRUD operations, aggregations, validations)

### Components Not in Scope:
- Third-party libraries (Swiper.js, React Router, MongoDB driver internals)
- Browser-specific implementations
- Network infrastructure and deployment environments
- External API integrations (payment gateways, email services)

## 3. Test Environment

### Development Tools:
- Node.js 18+
- React 19.0.0
- MongoDB 6.16.0
- Express 5.1.0

### Testing Frameworks:
- **Frontend**: Jest, React Testing Library, @testing-library/user-event
- **Backend**: Jest, Supertest, mongodb-memory-server
- **Mocking**: Jest mocks, MSW (Mock Service Worker)
- **Coverage**: Jest coverage reports

### Browsers for UI Testing:
- Chrome 120+
- Firefox 115+
- Safari 16+
- Edge 120+

## 4. Test Cases

### 4.1 User Interface Components

#### Navigation Component
**Test Case 1:**
- **Description:** Verify navigation menu renders correctly with all links
- **Steps:**
  1. Render Navigation component
  2. Check for presence of all navigation links (Home, Destinations, Tours, About, Contact)
  3. Verify logo display
  4. Test responsive menu toggle
- **Status:** passed
- **Expected Result:** All navigation elements render correctly, menu toggles work on mobile

**Test Case 2:**
- **Description:** Test scroll-based color change functionality
- **Steps:**
  1. Render Navigation with scroll mock
  2. Simulate scroll event beyond threshold
  3. Verify class changes for text color
  4. Test scroll back to top
- **Status:** passed
- **Expected Result:** Text color changes from white to black on scroll, reverts on scroll to top

#### Booking Form Component
**Test Case 3:**
- **Description:** Validate booking form submission with valid data
- **Steps:**
  1. Render BookingForm component
  2. Fill required fields (destination, dates, travelers)
  3. Submit form
  4. Verify API call with correct data
- **Status:** passed
- **Expected Result:** Form submits successfully, booking created with correct data

**Test Case 4:**
- **Description:** Test form validation for invalid inputs
- **Steps:**
  1. Render BookingForm component
  2. Submit form with empty required fields
  3. Enter invalid date ranges
  4. Verify error messages display
- **Status:** failed
- **Expected Result:** Appropriate error messages shown, form submission prevented

#### Favorite Button Component
**Test Case 5:**
- **Description:** Test favorite toggle functionality
- **Steps:**
  1. Render FavoriteButton with destination ID
  2. Click button to add to favorites
  3. Verify API call to add favorite
  4. Click again to remove from favorites
- **Status:** passed
- **Expected Result:** Button toggles state, API calls made correctly, visual feedback provided

### 4.2 Backend APIs

#### User Authentication API
**Test Case 6:**
- **Description:** Test successful user login with valid credentials
- **Steps:**
  1. Send POST request to /login with valid email/password
  2. Verify response contains JWT token
  3. Check user data in response
  4. Verify token payload
- **Status:** passed
- **Expected Result:** 200 status, valid JWT token returned, user data included

**Test Case 7:**
- **Description:** Test login failure with invalid credentials
- **Steps:**
  1. Send POST request to /login with invalid password
  2. Verify 401 status code
  3. Check error message
  4. Ensure no token returned
- **Status:** passed
- **Expected Result:** 401 status, error message "Invalid credentials", no token

#### Destination API
**Test Case 8:**
- **Description:** Test fetching all destinations
- **Steps:**
  1. Send GET request to /destinations
  2. Verify response status 200
  3. Check response data structure
  4. Verify destination fields present
- **Status:** passed
- **Expected Result:** 200 status, array of destinations with id, name, description, price fields

**Test Case 9:**
- **Description:** Test creating new destination (admin only)
- **Steps:**
  1. Authenticate as admin user
  2. Send POST request to /destinations with valid data
  3. Verify destination created in database
  4. Check response contains new destination ID
- **Status:** failed
- **Expected Result:** 201 status, destination created, ID returned

#### Booking API
**Test Case 10:**
- **Description:** Test booking creation with valid data
- **Steps:**
  1. Authenticate as regular user
  2. Send POST request to /bookings with valid booking data
  3. Verify booking stored in database
  4. Check booking confirmation response
- **Status:** passed
- **Expected Result:** 201 status, booking created with unique ID, confirmation details returned

### 4.3 Data Models

#### User Model
**Test Case 11:**
- **Description:** Test User model validation with valid data
- **Steps:**
  1. Create new User instance with valid data
  2. Call validate() method
  3. Verify no validation errors
  4. Check password hashing works
- **Status:** passed
- **Expected Result:** User validates successfully, password is hashed, required fields enforced

**Test Case 12:**
- **Description:** Test User model validation with invalid email
- **Steps:**
  1. Create User with invalid email format
  2. Attempt to save to database
  3. Verify validation error occurs
  4. Check specific error message
- **Status:** passed
- **Expected Result:** Validation error for email format, model save fails

#### Booking Model
**Test Case 13:**
- **Description:** Test Booking model with date validation
- **Steps:**
  1. Create Booking with checkIn date after checkOut
  2. Attempt validation
  3. Verify date validation error
  4. Test with valid date range
- **Status:** failed
- **Expected Result:** Invalid dates rejected, valid dates accepted

### 4.4 Utility Functions

#### Utility Function: formatDate()
**Test Case 14:**
- **Description:** Test date formatting for display
- **Steps:**
  1. Call formatDate() with various date inputs
  2. Verify correct format output (DD/MM/YYYY)
  3. Test edge cases (null, undefined, invalid dates)
  4. Check timezone handling
- **Status:** passed
- **Expected Result:** Dates formatted correctly, edge cases handled gracefully

#### Utility Function: validateBookingData()
**Test Case 15:**
- **Description:** Test booking data validation logic
- **Steps:**
  1. Call function with complete valid booking data
  2. Test with missing required fields
  3. Test with invalid date ranges
  4. Verify error messages
- **Status:** passed
- **Expected Result:** Valid data passes, invalid data returns specific error messages

### 4.5 Security Features

**Test Case 16:**
- **Description:** Test JWT authentication middleware
- **Steps:**
  1. Send request to protected route without token
  2. Send request with invalid token
  3. Send request with expired token
  4. Send request with valid token
- **Status:** passed
- **Expected Result:** Requests without valid token rejected (401), valid token allows access

**Test Case 17:**
- **Description:** Test file upload security validation
- **Steps:**
  1. Attempt to upload valid image file
  2. Attempt to upload disallowed file type
  3. Test file size limits
  4. Verify file path security
- **Status:** failed
- **Expected Result:** Valid images accepted, invalid files rejected, size limits enforced

**Test Case 18:**
- **Description:** Test input sanitization for XSS protection
- **Steps:**
  1. Submit form with script tags in input
  2. Submit SQL injection attempts
  3. Test special character handling
  4. Verify data sanitization
- **Status:** passed
- **Expected Result:** Malicious input sanitized, legitimate data preserved

## 5. Test Data

### Test Data for UI Components:
- **Mock User Data:** Sample users with different roles (admin, user)
- **Mock Destinations:** Ontario destinations with images, descriptions, prices
- **Mock Bookings:** Various booking scenarios (past, present, future)
- **Mock Reviews:** Sample reviews with ratings and comments

### Test Data for Backend APIs:
- **Authentication Test Data:** Valid/invalid credentials, expired tokens
- **Database Test Data:** Seeded test database with consistent data sets
- **File Upload Test Data:** Valid images, invalid file types, oversized files

### Test Data for Models:
- **Valid Model Data:** Complete objects meeting all validation requirements
- **Invalid Model Data:** Objects missing required fields, invalid formats
- **Edge Case Data:** Boundary values, null/undefined inputs

## 6. Test Execution

### Frequency:
- **Unit Tests:** Run on every code commit (CI/CD pipeline)
- **Integration Tests:** Daily automated runs
- **Full Test Suite:** Before each release/deployment
- **Regression Tests:** After bug fixes and feature additions

### Tools:
- **Continuous Integration:** GitHub Actions or similar CI/CD platform
- **Test Runner:** Jest with parallel execution
- **Coverage Reports:** Istanbul/NYC for code coverage metrics
- **Test Reporting:** JUnit XML format for CI integration

## 7. Reporting

### Test Results:
- **Pass/Fail Status:** Clear indication of test outcomes
- **Execution Time:** Performance metrics for test suite
- **Error Details:** Detailed failure messages and stack traces
- **Coverage Reports:** Line, branch, and function coverage percentages

### Metrics:
- **Target Code Coverage:** Minimum 80% line coverage, 70% branch coverage
- **Test Success Rate:** Target 95% test pass rate
- **Performance Metrics:** Test execution time under 5 minutes
- **Trend Analysis:** Coverage and success rate trends over time

## 8. Maintenance

### Updating Tests:
- **Feature Changes:** Update tests when functionality changes
- **Bug Fixes:** Add regression tests for discovered bugs
- **Refactoring:** Update tests to match code structure changes
- **Regular Review:** Monthly review of test effectiveness and coverage

### Regression Testing:
- **Automated Regression Suite:** Comprehensive tests run on major changes
- **Critical Path Testing:** Focus on core user journeys and business logic
- **Cross-browser Testing:** Validate UI components across supported browsers
- **Performance Regression:** Monitor for performance degradation

## Conclusion

This comprehensive unit test plan provides a structured approach to testing the Local Tourism application across all layers. The plan emphasizes both functional correctness and security considerations, ensuring the application meets quality standards for a production environment. Regular execution and maintenance of these tests will contribute to the overall reliability and maintainability of the codebase.

The test cases cover critical user journeys including authentication, booking processes, destination management, and administrative functions. Implementation of this test plan will provide confidence in code changes and facilitate continuous integration practices.

**Next Steps:**
1. Set up testing frameworks and configure test environment
2. Implement priority test cases starting with critical user paths
3. Establish CI/CD pipeline integration
4. Begin with unit tests and gradually expand to integration testing
5. Monitor coverage metrics and adjust test cases as needed
