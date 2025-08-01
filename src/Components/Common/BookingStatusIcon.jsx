import React, { useState, useEffect } from 'react';

const BookingStatusIcon = ({ tourId, userEmail, className = "" }) => {
  const [isBooked, setIsBooked] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!tourId || !userEmail) {
      setLoading(false);
      return;
    }

    const checkBookingStatus = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/bookings/check/${tourId}/${userEmail}`);
        const data = await response.json();
        setIsBooked(data.isBooked);
      } catch (error) {
        console.error('Error checking booking status:', error);
      } finally {
        setLoading(false);
      }
    };

    checkBookingStatus();
  }, [tourId, userEmail]);

  if (loading) {
    return (
      <div className={`booking-status ${className}`}>
        <div className="spinner-border spinner-border-sm text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!userEmail) {
    return null; // Don't show anything if user is not logged in
  }

  if (!isBooked) {
    return null; // Don't show anything if not booked
  }

  return (
    <div className={`booking-status ${className}`}>
      <div className="d-flex align-items-center">
        <div 
          className="d-flex align-items-center justify-content-center rounded-circle bg-success text-white me-2"
          style={{ 
            width: '32px', 
            height: '32px', 
            fontSize: '16px',
            boxShadow: '0 2px 8px rgba(40, 167, 69, 0.3)'
          }}
          title="Tour Booked Successfully"
        >
          <i className="bi bi-check-lg"></i>
        </div>
        <span className="text-success fw-bold fs-6">
          Booked
        </span>
      </div>
    </div>
  );
};

export default BookingStatusIcon;
