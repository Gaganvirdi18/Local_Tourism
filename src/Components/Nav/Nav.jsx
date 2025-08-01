import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from "../../context/AuthContext";


function Nav() {

  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  // Check if we're on an admin page
  const isAdminPage = location.pathname.startsWith('/admin');
  
  // Check if we're on the favorites page
  const isFavoritesPage = location.pathname === '/favorites';



  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  

  return (
    <>
    
      <nav 
        className={`navbar navbar-expand-lg custom-nav position-fixed w-100 ${
          isAdminPage 
            ? "admin-theme" 
            : isFavoritesPage
              ? "black-theme"
              : scrolled 
                ? "black-theme" 
                : "white-theme"
        }`}
        style={isAdminPage ? {
          backgroundColor: 'rgba(0, 0, 0, 0.9)',
          color: 'white'
        } : isFavoritesPage ? {
          backgroundColor: 'rgba(0, 0, 0, 0.9)',
          color: 'white'
        } : {}}
      >
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <Link to='/' className="logo navbar-brand">The<span>Innovators</span></Link>

          <div className="d-flex align-items-center">
            <i className="bi bi-search search-icon me-2 " type="button" data-bs-toggle="modal" data-bs-target="#searchModal"></i>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>
        </div>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav align-items-center" style={(isAdminPage || isFavoritesPage) ? {color: 'white'} : {}}>
            <li className="nav-item"><Link to="/" style={(isAdminPage || isFavoritesPage) ? {color: 'white'} : scrolled ? {color: 'black'} : {}}>Home</Link></li>
            <li className="nav-item"><Link to='/about' style={(isAdminPage || isFavoritesPage) ? {color: 'white'} : scrolled ? {color: 'black'} : {}}>About</Link></li>
            <li className="nav-item"><Link to='/tours' style={(isAdminPage || isFavoritesPage) ? {color: 'white'} : scrolled ? {color: 'black'} : {}}>Tour</Link></li>
            <li className="nav-item"><Link to='/blog' style={(isAdminPage || isFavoritesPage) ? {color: 'white'} : scrolled ? {color: 'black'} : {}}>Blog</Link></li>
            <li className="nav-item"><Link to='contact' style={(isAdminPage || isFavoritesPage) ? {color: 'white'} : scrolled ? {color: 'black'} : {}}>Contact</Link></li>
            <li className="nav-item"> <Link to="/favorites" style={(isAdminPage || isFavoritesPage) ? {color: 'white'} : scrolled ? {color: 'black'} : {}}><i className="bi bi-heart-fill text-danger"></i> Favorites </Link></li>
            <li className="nav-item"> <Link to="/my-bookings" style={(isAdminPage || isFavoritesPage) ? {color: 'white'} : scrolled ? {color: 'black'} : {}}><i className="bi bi-calendar-check text-info"></i> My Bookings </Link></li>
            <li className="nav-item"> <Link to="/support" style={(isAdminPage || isFavoritesPage) ? {color: 'white'} : scrolled ? {color: 'black'} : {}}><i className="bi bi-headset text-warning"></i> Support </Link></li>
            {user && user.isAdmin && <li className="nav-item"> <Link to="/admin" style={(isAdminPage || isFavoritesPage) ? {color: 'white'} : scrolled ? {color: 'black'} : {}}><i className="bi bi-gear-fill"></i> Admin </Link></li>}
          </ul>
          {user ? (
  <>
    <span style={(isAdminPage || isFavoritesPage) ? {color: 'white'} : scrolled ? {color: 'black'} : {color: 'white'}}>Welcome, {user.name} {user.isAdmin && '(Admin)'}</span>
    <button className={(isAdminPage || isFavoritesPage) ? "btn btn-outline-light ms-2" : "btn btn-outline-light ms-2"} onClick={logout}>Logout</button>
  </>
) : (
  <>
    <Link to="/login" className={(isAdminPage || isFavoritesPage) ? "btn btn-outline-light me-2" : "btn btn-outline-light me-2"}>Login</Link>
    <Link to="/register" className={(isAdminPage || isFavoritesPage) ? "btn btn-light" : "btn btn-primary"}>Register</Link>
  </>
)}
        </div>
      </nav>
      {/* Searching */}
      <div className="modal fade" id="searchModal" tabIndex="-1" aria-labelledby="searchModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content bg-dark text-white">
            <div className="modal-header border-0">
              <h5 className="modal-title" id="searchModalLabel">Search</h5>
              <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <div className="input-group modal-input">
                <input type="text" className="form-control" placeholder="Search here..." />
                <span className="input-group-text bg-white"><i className="bi bi-search text-dark"></i></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Nav;
