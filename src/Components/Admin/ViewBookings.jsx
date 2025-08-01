import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';

function ViewBookings() {
  const { token } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = useCallback(async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/bookings', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log('Fetched bookings:', data); // Debug log
        setBookings(data);
      } else {
        console.error('Failed to fetch bookings');
        // Set mock data for testing
        setBookings([
          {
            _id: '1',
            tourId: 1,
            tourName: 'Heart Lake Conservation Area',
            userName: 'John Doe',
            userEmail: 'john@example.com',
            adults: 2,
            children: 1,
            total: 105,
            date: new Date()
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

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
          marginBottom: '30px'
        }}>View Bookings</h2>

        {/* Summary Cards */}
        <div className="row mb-4">
          <div className="col-md-4">
            <div className="card bg-info text-white">
              <div className="card-body text-center">
                <h4>{bookings.length}</h4>
                <p className="mb-0">Total Bookings</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card bg-success text-white">
              <div className="card-body text-center">
                <h4>${bookings.reduce((sum, booking) => sum + (booking.total || 0), 0)}</h4>
                <p className="mb-0">Total Revenue</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card bg-primary text-white">
              <div className="card-body text-center">
                <h4>{bookings.reduce((sum, booking) => sum + (booking.adults || 0) + (booking.children || 0), 0)}</h4>
                <p className="mb-0">Total Guests</p>
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-4">
            <p style={{ color: '#2c3e50', fontSize: '18px' }}>Loading bookings...</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table 
              className="table table-striped" 
              style={{ 
                backgroundColor: '#ffffff',
                border: '1px solid #dee2e6'
              }}
            >
              <thead style={{ backgroundColor: '#f8f9fa' }}>
                <tr>
                  <th style={{ color: '#2c3e50', fontWeight: '600' }}>ID</th>
                  <th style={{ color: '#2c3e50', fontWeight: '600' }}>Customer</th>
                  <th style={{ color: '#2c3e50', fontWeight: '600' }}>Tour Name</th>
                  <th style={{ color: '#2c3e50', fontWeight: '600' }}>Adults</th>
                  <th style={{ color: '#2c3e50', fontWeight: '600' }}>Children</th>
                  <th style={{ color: '#2c3e50', fontWeight: '600' }}>Total Guests</th>
                  <th style={{ color: '#2c3e50', fontWeight: '600' }}>Amount</th>
                  <th style={{ color: '#2c3e50', fontWeight: '600' }}>Status</th>
                  <th style={{ color: '#2c3e50', fontWeight: '600' }}>Booking Date</th>
                </tr>
              </thead>
              <tbody style={{ backgroundColor: '#ffffff' }}>
                {bookings.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="text-center py-4" style={{ color: '#6c757d' }}>
                      No bookings found.
                    </td>
                  </tr>
                ) : (
                  bookings.map((booking, index) => (
                    <tr key={booking._id || index}>
                      <td style={{ color: '#2c3e50' }}>{index + 1}</td>
                      <td style={{ color: '#2c3e50', fontWeight: '500' }}>
                        {booking.userName || 'N/A'}
                        <br />
                        <small style={{ color: '#6c757d' }}>{booking.userEmail || ''}</small>
                      </td>
                      <td style={{ color: '#2c3e50' }}>
                        {booking.tourName || 'N/A'}
                      </td>
                      <td style={{ color: '#2c3e50', textAlign: 'center' }}>
                        {booking.adults || 0}
                      </td>
                      <td style={{ color: '#2c3e50', textAlign: 'center' }}>
                        {booking.children || 0}
                      </td>
                      <td style={{ color: '#2c3e50', textAlign: 'center', fontWeight: '600' }}>
                        {(booking.adults || 0) + (booking.children || 0)}
                      </td>
                      <td style={{ color: '#28a745', fontWeight: 'bold', fontSize: '16px' }}>
                        ${booking.total || 0}
                      </td>
                      <td>
                        <span 
                          className="badge"
                          style={{ 
                            backgroundColor: '#6c757d',
                            color: 'white',
                            padding: '5px 10px'
                          }}
                        >
                          pending
                        </span>
                      </td>
                      <td style={{ color: '#2c3e50' }}>
                        {booking.date ? formatDate(booking.date) : 'N/A'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-4">
          <button 
            onClick={fetchBookings}
            className="btn btn-primary me-2"
            style={{ backgroundColor: '#007bff', borderColor: '#007bff' }}
          >
            <i className="bi bi-arrow-clockwise me-2"></i>Refresh
          </button>
          <a 
            href="/admin" 
            className="btn btn-secondary"
            style={{ backgroundColor: '#6c757d', borderColor: '#6c757d' }}
          >
            <i className="bi bi-arrow-left me-2"></i>Back to Dashboard
          </a>
        </div>
      </div>
    </div>
  );
}

export default ViewBookings;
