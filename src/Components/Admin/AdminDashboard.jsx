import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

function AdminDashboard() {
  const { token } = useAuth();
  const [stats, setStats] = useState({
    totalTours: 0,
    totalBookings: 0,
    totalUsers: 0,
    totalBlogs: 0,
    loading: true
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/admin/stats', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          const data = await response.json();
          setStats({
            totalTours: data.destinations || 0,
            totalBookings: data.bookings || 0,
            totalUsers: data.users || 0,
            totalBlogs: data.blogs || 0,
            loading: false
          });
        } else {
          setStats(prev => ({ ...prev, loading: false }));
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
        setStats(prev => ({ ...prev, loading: false }));
      }
    };

    fetchStats();
  }, [token]);

  return (
    <div 
      className="container my-5" 
      style={{ 
        paddingTop: '120px',
        backgroundColor: '#ffffff',
        color: '#000000',
        minHeight: '100vh',
        position: 'relative',
        zIndex: 10
      }}
    >
      <div style={{ 
        padding: '30px', 
        backgroundColor: '#ffffff', 
        borderRadius: '10px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        border: '1px solid #e3e6f0'
      }}>
        <h2 style={{ 
          color: '#2c3e50', 
          fontWeight: 'bold',
          marginBottom: '30px',
          textAlign: 'center'
        }}>Admin Dashboard</h2>

        {/* Statistics Cards */}
        <div className="row mb-5">
          <div className="col-md-3 mb-4">
            <div 
              className="card text-center" 
              style={{ 
                border: '2px solid #007bff',
                borderRadius: '10px',
                backgroundColor: '#f8f9fa'
              }}
            >
              <div className="card-body">
                <i 
                  className="bi bi-map-fill" 
                  style={{ fontSize: '2.5rem', color: '#007bff', marginBottom: '15px' }}
                ></i>
                <h5 style={{ color: '#2c3e50', fontWeight: '600' }}>Total Tours</h5>
                <h3 style={{ color: '#007bff', fontWeight: 'bold', margin: 0 }}>
                  {stats.loading ? '...' : stats.totalTours}
                </h3>
              </div>
            </div>
          </div>
          
          <div className="col-md-3 mb-4">
            <div 
              className="card text-center" 
              style={{ 
                border: '2px solid #28a745',
                borderRadius: '10px',
                backgroundColor: '#f8f9fa'
              }}
            >
              <div className="card-body">
                <i 
                  className="bi bi-calendar-check-fill" 
                  style={{ fontSize: '2.5rem', color: '#28a745', marginBottom: '15px' }}
                ></i>
                <h5 style={{ color: '#2c3e50', fontWeight: '600' }}>Total Bookings</h5>
                <h3 style={{ color: '#28a745', fontWeight: 'bold', margin: 0 }}>
                  {stats.loading ? '...' : stats.totalBookings}
                </h3>
              </div>
            </div>
          </div>
          
          <div className="col-md-3 mb-4">
            <div 
              className="card text-center" 
              style={{ 
                border: '2px solid #dc3545',
                borderRadius: '10px',
                backgroundColor: '#f8f9fa'
              }}
            >
              <div className="card-body">
                <i 
                  className="bi bi-people-fill" 
                  style={{ fontSize: '2.5rem', color: '#dc3545', marginBottom: '15px' }}
                ></i>
                <h5 style={{ color: '#2c3e50', fontWeight: '600' }}>Total Users</h5>
                <h3 style={{ color: '#dc3545', fontWeight: 'bold', margin: 0 }}>
                  {stats.loading ? '...' : stats.totalUsers}
                </h3>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div 
              className="card text-center" 
              style={{ 
                border: '2px solid #ffc107',
                borderRadius: '10px',
                backgroundColor: '#f8f9fa'
              }}
            >
              <div className="card-body">
                <i 
                  className="bi bi-journal-text" 
                  style={{ fontSize: '2.5rem', color: '#ffc107', marginBottom: '15px' }}
                ></i>
                <h5 style={{ color: '#2c3e50', fontWeight: '600' }}>Blog Posts</h5>
                <h3 style={{ color: '#ffc107', fontWeight: 'bold', margin: 0 }}>
                  {stats.loading ? '...' : stats.totalBlogs}
                </h3>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="row">
          <div className="col-12">
            <h4 style={{ 
              color: '#2c3e50', 
              fontWeight: '600',
              marginBottom: '20px'
            }}>Quick Actions</h4>
            
            <div className="row">
              <div className="col-md-6 mb-3">
                <Link 
                  to="/admin/tours" 
                  className="btn btn-primary btn-lg w-100"
                  style={{ 
                    backgroundColor: '#007bff', 
                    borderColor: '#007bff',
                    padding: '15px'
                  }}
                >
                  <i className="bi bi-gear-fill me-2"></i>Manage Tours
                </Link>
              </div>
              
              <div className="col-md-6 mb-3">
                <Link 
                  to="/admin/add-tour" 
                  className="btn btn-success btn-lg w-100"
                  style={{ 
                    backgroundColor: '#28a745', 
                    borderColor: '#28a745',
                    padding: '15px'
                  }}
                >
                  <i className="bi bi-plus-circle-fill me-2"></i>Add New Tour
                </Link>
              </div>
            </div>

            <div className="row mt-3">
              <div className="col-md-6 mb-3">
                <Link 
                  to="/admin/blogs" 
                  className="btn btn-warning btn-lg w-100"
                  style={{ 
                    backgroundColor: '#ffc107', 
                    borderColor: '#ffc107',
                    color: '#000',
                    padding: '15px'
                  }}
                >
                  <i className="bi bi-journal-text me-2"></i>Manage Blogs
                </Link>
              </div>
              
              <div className="col-md-6 mb-3">
                <Link 
                  to="/admin/blogs/add" 
                  className="btn btn-outline-warning btn-lg w-100"
                  style={{ 
                    borderColor: '#ffc107',
                    color: '#ffc107',
                    padding: '15px'
                  }}
                >
                  <i className="bi bi-plus-circle me-2"></i>Add New Blog
                </Link>
              </div>
            </div>

            <div className="row mt-3">
              <div className="col-md-6 mb-3">
                <Link 
                  to="/admin/bookings" 
                  className="btn btn-info btn-lg w-100"
                  style={{ 
                    backgroundColor: '#17a2b8', 
                    borderColor: '#17a2b8',
                    padding: '15px'
                  }}
                >
                  <i className="bi bi-list-check me-2"></i>View Bookings
                </Link>
              </div>
              
              <div className="col-md-6 mb-3">
                <Link 
                  to="/admin/support" 
                  className="btn btn-primary btn-lg w-100"
                  style={{ 
                    backgroundColor: '#6f42c1', 
                    borderColor: '#6f42c1',
                    padding: '15px'
                  }}
                >
                  <i className="bi bi-headset me-2"></i>Support Tickets
                </Link>
              </div>
            </div>

            <div className="row mt-3">
              <div className="col-md-6 mb-3">
                <Link 
                  to="/" 
                  className="btn btn-secondary btn-lg w-100"
                  style={{ 
                    backgroundColor: '#6c757d', 
                    borderColor: '#6c757d',
                    padding: '15px'
                  }}
                >
                  <i className="bi bi-house-fill me-2"></i>Back to Website
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
