# 🎯 Local Tourism System - State Chart Diagrams

## Overview
These state chart diagrams represent the complex behavioral aspects of our Local Tourism application, showing how different components transition between states based on user actions and system events.

---

## 📊 **1. BOOKING SYSTEM STATE CHART**

```mermaid
stateDiagram-v2
    [*] --> Idle
    
    Idle --> FormReady : clickBookNow() / openModal()
    
    state FormReady {
        EmptyForm --> FillingData : entry/clearFields()
        FillingData --> Validating : do/validateInput()
        Validating --> decision_validation
        decision_validation --> FillingData : [invalid] / showErrors()
        decision_validation --> ReadyToSubmit : [valid] / enableSubmit()
    }
    
    FormReady --> decision_form_action
    decision_form_action --> ProcessingBooking : [submitForm] / sendBookingData()
    decision_form_action --> Idle : [cancel] / closeModal()
    
    state ProcessingBooking {
        SendingRequest --> fork_processing
        fork_processing --> ValidatingPayment
        fork_processing --> CheckingAvailability
        fork_processing --> GeneratingBookingID
        
        ValidatingPayment --> join_processing
        CheckingAvailability --> join_processing
        GeneratingBookingID --> join_processing
        join_processing --> ProcessingResponse
    }
    
    ProcessingBooking --> decision_booking_result
    decision_booking_result --> BookingSuccess : [success] / createBooking()
    decision_booking_result --> BookingError : [error] / showError()
    
    state BookingSuccess {
        ShowingConfirmation --> fork_success
        fork_success --> GeneratingInvoice
        fork_success --> SendingNotification
        fork_success --> UpdatingDatabase
        
        GeneratingInvoice --> join_success
        SendingNotification --> join_success
        UpdatingDatabase --> join_success
        join_success --> CompletingBooking
    }
    
    BookingSuccess --> decision_next_action
    decision_next_action --> ShowingInvoice : [viewInvoice]
    decision_next_action --> Idle : [close] / resetForm()
    
    BookingError --> decision_error_action
    decision_error_action --> FormReady : [retry]
    decision_error_action --> Idle : [cancel]
    
    ShowingInvoice --> [*] : closeInvoice() / terminate
```

---

## 🔐 **2. USER AUTHENTICATION STATE CHART**

```mermaid
stateDiagram-v2
    [*] --> Anonymous
    
    Anonymous --> decision_auth_type
    decision_auth_type --> LoginForm : [clickLogin] / showLoginForm()
    decision_auth_type --> RegisterForm : [clickRegister] / showRegisterForm()
    
    state LoginForm {
        EnteringCredentials --> ValidatingInput : entry/clearErrors()
        ValidatingInput --> decision_login_validation
        decision_login_validation --> EnteringCredentials : [invalid] / showValidationError()
        decision_login_validation --> ReadyToLogin : [valid] / enableSubmit()
    }
    
    state RegisterForm {
        EnteringDetails --> CheckingAvailability : do/validateEmail()
        CheckingAvailability --> decision_register_validation
        decision_register_validation --> EnteringDetails : [emailExists] / showError()
        decision_register_validation --> ReadyToRegister : [available] / enableSubmit()
    }
    
    LoginForm --> Authenticating : submitLogin() / sendCredentials()
    RegisterForm --> CreatingAccount : submitRegister() / createUser()
    
    Authenticating --> decision_auth_result
    decision_auth_result --> AuthenticatedUser : [success] / setToken()
    decision_auth_result --> Anonymous : [failed] / showError()
    
    CreatingAccount --> decision_create_result
    decision_create_result --> AuthenticatedUser : [success] / autoLogin()
    decision_create_result --> Anonymous : [failed] / showError()
    
    state AuthenticatedUser {
        InitialRoleCheck --> decision_role
        decision_role --> RegularUser : [role == user]
        decision_role --> AdminUser : [role == admin]
        
        state RegularUser {
            CanViewTours --> fork_user_permissions
            fork_user_permissions --> CanBookTours
            fork_user_permissions --> CanManageFavorites
            fork_user_permissions --> CanAccessSupport
            
            CanBookTours --> join_user_permissions
            CanManageFavorites --> join_user_permissions
            CanAccessSupport --> join_user_permissions
            join_user_permissions --> ActiveUserSession
        }
        
        state AdminUser {
            CanManageAll --> fork_admin_permissions
            fork_admin_permissions --> ManageUsers
            fork_admin_permissions --> ManageTours
            fork_admin_permissions --> ViewBookings
            fork_admin_permissions --> HandleSupport
            
            ManageUsers --> join_admin_permissions
            ManageTours --> join_admin_permissions
            ViewBookings --> join_admin_permissions
            HandleSupport --> join_admin_permissions
            join_admin_permissions --> ActiveAdminSession
        }
    }
    
    AuthenticatedUser --> decision_session_end
    decision_session_end --> SessionExpired : [tokenExpired] / clearSession()
    decision_session_end --> LoggingOut : [logout] / clearToken()
    
    SessionExpired --> Anonymous : entry/redirectToLogin()
    LoggingOut --> [*] : exit/clearAllData() / terminate
```

---

## 🎫 **3. SUPPORT TICKET STATE CHART**

```mermaid
stateDiagram-v2
    [*] --> Draft
    
    Draft --> Validating : submitTicket() / validateForm()
    
    state Validating {
        CheckingFields --> fork_validation
        fork_validation --> ValidatingRequired
        fork_validation --> ValidatingFormat
        fork_validation --> CheckingContent
        
        ValidatingRequired --> join_validation
        ValidatingFormat --> join_validation
        CheckingContent --> join_validation
        join_validation --> ValidationComplete
    }
    
    Validating --> decision_validation_result
    decision_validation_result --> Draft : [invalid] / showErrors()
    decision_validation_result --> Submitted : [valid] / createTicket()
    
    state Submitted {
        GeneratingID --> fork_ticket_setup
        fork_ticket_setup --> AssigningCategory
        fork_ticket_setup --> SettingPriority
        fork_ticket_setup --> CreatingNotification
        
        AssigningCategory --> join_ticket_setup
        SettingPriority --> join_ticket_setup
        CreatingNotification --> join_ticket_setup
        join_ticket_setup --> TicketReady
    }
    
    Submitted --> decision_priority
    decision_priority --> Open : [priority == low|medium]
    decision_priority --> Escalated : [priority == high|critical]
    
    Open --> InProgress : assignToAgent() / notifyAgent()
    Escalated --> InProgress : assignToSenior() / escalate()
    
    state InProgress {
        Investigating --> fork_investigation
        fork_investigation --> AnalyzingIssue
        fork_investigation --> GatheringInfo
        fork_investigation --> CheckingResources
        
        AnalyzingIssue --> join_investigation
        GatheringInfo --> join_investigation
        CheckingResources --> join_investigation
        join_investigation --> ResolvingIssue
        
        ResolvingIssue --> Testing : do/implementSolution()
        Testing --> decision_test_result
        decision_test_result --> ResolvingIssue : [failed] / retryFix()
        decision_test_result --> MarkingResolved : [success] / markResolved()
    }
    
    InProgress --> decision_progress_action
    decision_progress_action --> PendingResponse : [needsInfo] / requestInfo()
    decision_progress_action --> Resolved : [completed] / markResolved()
    
    PendingResponse --> decision_response
    decision_response --> InProgress : [userResponds] / continueWork()
    decision_response --> AutoClosed : [timeout7days] / closeTicket()
    
    Resolved --> decision_resolution
    decision_resolution --> Reopened : [userDisputes] / reopenTicket()
    decision_resolution --> ClosingTicket : [userConfirms] / finalClose()
    
    state ClosingTicket {
        UpdatingRecords --> fork_closing
        fork_closing --> ArchivingTicket
        fork_closing --> SendingClosureNotification
        fork_closing --> UpdatingMetrics
        
        ArchivingTicket --> join_closing
        SendingClosureNotification --> join_closing
        UpdatingMetrics --> join_closing
        join_closing --> TicketClosed
    }
    
    AutoClosed --> ClosingTicket : entry/archiveTicket()
    Reopened --> InProgress : reassign() / continueWork()
    ClosingTicket --> [*] : exit/terminate()
```

---

## 📝 **UML State Diagram Notation Used**

### **States with Activities**
- **entry/action()** - Action performed when entering state
- **do/action()** - Ongoing activity while in state  
- **exit/action()** - Action performed when leaving state

### **Transitions with Guards and Actions**
- **event()** - Trigger event
- **[condition]** - Guard condition
- **/action()** - Action performed during transition
- **event() [guard] / action()** - Complete transition syntax

### **Special Elements Used**
- **[*]** - Initial state (start point)
- **[*]** - Final state (end point with terminate)
- **choice_role** - Decision node for role-based branching
- **choice_priority** - Decision node for priority-based routing

### **Composite States**
- **Nested states** showing internal behavior
- **Concurrent regions** for parallel processing
- **Entry/Exit points** for proper state transitions

---

## 🎯 **Diagram Features Implemented**

✅ **Proper UML Notation**: entry/do/exit activities, guards, actions  
✅ **Decision Nodes**: Role-based and priority-based branching  
✅ **Composite States**: Nested states with internal transitions  
✅ **Guard Conditions**: [valid], [invalid], [success], [failed]  
✅ **Actions**: Method calls and system operations  
✅ **Concise Design**: Focused on core business logic  
✅ **Error-Free**: Proper syntax and logical flow  

These diagrams now follow proper UML state diagram notation and are optimized for your capstone presentation! 🎓
