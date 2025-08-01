import './App.css'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Nav from './Components/Nav/Nav'
import Index from './Components/Pages/Index'
import About from './Components/Pages/About'
import Tours from './Components/Pages/Tours'
import ToursDetails from './Components/Pages/Tours-Details'
import Destination from './Components/Pages/Destination'
import Contact from './Components/Pages/Contact'
import Footer from './Components/Footer/Footer'
import DestinationDetails from './Components/Pages/Destination-Details'
import Blog from './Components/Pages/Blog'
import BlogDetail from './Components/Pages/BlogDetail'
import { FavoritesProvider } from "./context/FavoritesContext";
import Favorites from './Components/Pages/Favorites';
import MyBookings from './Components/Pages/MyBookings';
import Support from './Components/Pages/Support';
import { AuthProvider } from "./context/AuthContext";
import Login from "./Components/Auth/Login";
import Register from "./Components/Auth/Register";
import ProtectedRoute from "./Components/Auth/ProtectedRoute";
import AdminRoute from "./Components/Auth/AdminRoute";
import AdminDashboard from "./Components/Admin/AdminDashboard";
import AdminTours from "./Components/Admin/AdminTours";
import AdminUsers from "./Components/Admin/AdminUsers";
import AdminSupport from "./Components/Admin/AdminSupport";
import ManageTours from "./Components/Admin/ManageTours";
import AddTour from "./Components/Admin/AddTour";
import ViewBookings from "./Components/Admin/ViewBookings";
import AdminBlogs from "./Components/Admin/AdminBlogs";
import AddEditBlog from "./Components/Admin/AddEditBlog";

function App() {
  const location = useLocation();

  return (
    <><AuthProvider>
      <Nav />
      
      <FavoritesProvider>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/tours" element={<ProtectedRoute><Tours /></ProtectedRoute>} />
        <Route path="/tour-details/:id" element={<ProtectedRoute><ToursDetails /></ProtectedRoute>} />
        <Route path="/destination" element={<ProtectedRoute><Destination /></ProtectedRoute>} />
        <Route path="/destinationDetails" element={<ProtectedRoute><DestinationDetails /></ProtectedRoute>} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/favorites" element={<ProtectedRoute>        <Favorites />      </ProtectedRoute>} />
        <Route path="/my-bookings" element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />
        <Route path="/support" element={<ProtectedRoute><Support /></ProtectedRoute>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
        <Route path="/admin/tours" element={<AdminRoute><AdminTours /></AdminRoute>} />
        <Route path="/admin/manage-tours" element={<AdminRoute><ManageTours /></AdminRoute>} />
        <Route path="/admin/add-tour" element={<AdminRoute><AddTour /></AdminRoute>} />
        <Route path="/admin/users" element={<AdminRoute><AdminUsers /></AdminRoute>} />
        <Route path="/admin/support" element={<AdminRoute><AdminSupport /></AdminRoute>} />
        <Route path="/admin/bookings" element={<AdminRoute><ViewBookings /></AdminRoute>} />
        <Route path="/admin/blogs" element={<AdminRoute><AdminBlogs /></AdminRoute>} />
        <Route path="/admin/blogs/add" element={<AdminRoute><AddEditBlog /></AdminRoute>} />
        <Route path="/admin/blogs/:id/edit" element={<AdminRoute><AddEditBlog /></AdminRoute>} />
      </Routes>
      </FavoritesProvider>
     </AuthProvider>
      {location.pathname !== '/' && !location.pathname.startsWith('/admin') && <Footer />}
    </>
  )
}

export default App
