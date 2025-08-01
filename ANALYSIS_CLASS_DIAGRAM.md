# Analysis/Domain Level Class Diagram - Local Tourism System

## 🏗️ **Domain Level Class Diagram (Business Focus)**

```mermaid
classDiagram
    %% ===== DOMAIN ENTITIES (BUSINESS CONCEPTS) =====
    
    class User {
        -name: String
        -email: String
        -password: String
        -favorites: Array
        -isAdmin: Boolean
        -status: String
        +comparePassword(candidatePassword)
        +addToFavorites(destinationId)
        +removeFromFavorites(destinationId)
    }

    class Destination {
        -id: Integer
        -name: String
        -image: String
        -days: String
        -price: String
        -location: String
        -pere: String
        -activity: String
        -tripType: String
        -reviews: Array
        +addReview(review)
        +calculateAverageRating()
    }

    class Booking {
        -bookingId: String
        -tourId: Integer
        -tourName: String
        -userName: String
        -userEmail: String
        -adults: Integer
        -children: Integer
        -total: Integer
        -date: Date
        -status: String
        +generateBookingId()
        +calculateTotal(adults, children, price)
        +updateStatus(newStatus)
    }

    class Tour {
        -name: String
        -location: String
        -activity: String
        -tripType: String
        -image: String
        -days: String
        +bookTour(adults, children)
        +checkAvailability()
    }

    class Review {
        -user: String
        -rating: Integer
        -comment: String
        -date: Date
        +submitReview(rating, comment)
        +validateRating()
    }

    class Blog {
        -title: String
        -content: String
        -excerpt: String
        -image: String
        -author: Object
        -category: String
        -tags: Array
        -published: Boolean
        -publishedAt: Date
        -views: Integer
        -likes: Integer
        -comments: Array
        +publish()
        +incrementViews()
        +addComment(user, comment)
    }

    class SupportTicket {
        -subject: String
        -description: String
        -priority: String
        -status: String
        -createdAt: Date
        +createTicket(subject, description)
        +updateStatus(newStatus)
    }

    class Favorite {
        -destinationId: Integer
        -addedAt: Date
        +toggleFavorite(destinationId)
        +checkFavoriteStatus(destinationId)
    }

    %% ===== BUSINESS RELATIONSHIPS =====
    
    %% Core business relationships
    User ————————o{ Booking : "makes"
    User ————————o{ Review : "writes"  
    User ————————o{ Favorite : "maintains"
    
    Destination ————————o{ Tour : "offers"
    Destination ————————o{ Review : "receives"
    Destination ————————o{ Favorite : "can_be"
    
    Tour ————————o{ Booking : "is_booked_as"
    
    LoginComponent ————————> User : "authenticates"
    FavoriteButton ————————> Favorite : "manages"
    ToursDetails ————————> Booking : "creates"
    ToursDetails ————————> Tour : "displays"
    
    class LoginComponent {
        -email: String
        -password: String
        -error: String
        +handleSubmit(e)
        +setEmail(email)
        +setPassword(password)
        +setError(error)
    }

    class FavoriteButton {
        -isFavorite: Boolean
        -loading: Boolean
        -destinationId: Integer
        +checkFavoriteStatus()
        +toggleFavorite()
        +setIsFavorite(status)
        +setLoading(status)
    }

    class ToursDetails {
        -userName: String
        -userEmail: String
        -adultCount: Integer
        -childCount: Integer
        -tour: Object
        -loading: Boolean
        -bookingSuccess: String
        +setUserName(name)
        +setUserEmail(email)
        +setAdultCount(count)
        +setChildCount(count)
        +calculateTotal(adults, children, price)
    }
```

## 🎯 **Domain Level Characteristics:**

### **✅ What's Included (Business Focus):**
- **Core business entities**: User, Destination, Booking, Tour, Review
- **Essential business operations**: login(), createBooking(), submitReview()
- **Business relationships**: User makes Bookings, Destination offers Tours
- **Domain concepts**: Favorites, Support Tickets, Blog management

### **❌ What's Removed (Technical Details):**
- **Technical methods**: save(), findById(), validateData()
- **UI methods**: displayForm(), showMessage(), setLoading()
- **Database operations**: CRUD operations, queries
- **Implementation details**: HTTP requests, state management

### **🏗️ Business Rules Captured:**
1. **Users** can make multiple **Bookings**
2. **Destinations** offer **Tours** that can be booked
3. **Users** write **Reviews** for destinations they visited
4. **Admins** manage content (Blogs, Destinations) and handle support
5. **Users** maintain **Favorites** lists of preferred destinations

## 📋 **Domain vs Design Comparison:**

| **Aspect** | **Domain Level** | **Design Level** |
|------------|------------------|------------------|
| **Purpose** | Understanding business | Implementation planning |
| **Methods** | Business operations only | All technical methods |
| **Detail** | High-level concepts | Low-level implementation |
| **Audience** | Business stakeholders | Developers |
| **Focus** | What the system does | How the system works |

## 🏆 **Perfect for Analysis Phase:**

This domain-level diagram shows:
- ✅ **Business understanding** of your tourism system
- ✅ **Core entities** and their purposes  
- ✅ **Essential operations** users and admins perform
- ✅ **Business relationships** without technical complexity
- ✅ **Domain expertise** in tourism industry

## 💡 **When to Use Each:**

- **Domain Level**: Requirements analysis, stakeholder communication, capstone analysis phase
- **Design Level**: Implementation planning, developer handoff, detailed system design

Your instinct was correct - for **Analysis/Domain level**, we focus on **business concepts** rather than technical implementation details! 🎓✨
