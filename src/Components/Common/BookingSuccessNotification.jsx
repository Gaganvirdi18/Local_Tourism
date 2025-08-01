import React from 'react';

const BookingSuccessNotification = ({ booking, onViewInvoice, onClose }) => {
  return (
    <div className="booking-success-notification position-fixed top-0 end-0 m-3" style={{ zIndex: 9999 }}>
      <div className="alert alert-success border-0 shadow-lg animate__animated animate__slideInRight" style={{ maxWidth: '400px' }}>
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center">
            <div 
              className="d-flex align-items-center justify-content-center rounded-circle bg-success text-white me-3"
              style={{ width: '40px', height: '40px', fontSize: '20px' }}
            >
              <i className="bi bi-check-lg"></i>
            </div>
            <div>
              <h6 className="mb-1 text-success fw-bold">Booking Confirmed! 🎉</h6>
              <p className="mb-0 small text-muted">
                Booking ID: {booking?.bookingId}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="btn-close"
            onClick={onClose}
          ></button>
        </div>
        <div className="mt-2">
          <button
            className="btn btn-success btn-sm me-2"
            onClick={onViewInvoice}
          >
            <i className="bi bi-receipt me-1"></i>
            View Invoice
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccessNotification;
