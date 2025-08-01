import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

function MyBookings() {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showInvoice, setShowInvoice] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchBookings = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:5000/api/user/bookings/${user.email}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          const data = await response.json();
          console.log('Bookings data received:', data);
          setBookings(data);
        } else {
          setError('Failed to fetch bookings');
        }
      } catch (err) {
        console.error('Error fetching bookings:', err);
        setError('Error fetching bookings');
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user, navigate, token]);

  const openInvoiceModal = (booking) => {
    setSelectedBooking(booking);
    setShowInvoice(true);
  };

  const printInvoice = () => {
    window.print();
  };

  const downloadInvoice = () => {
    // Create a simple download functionality
    const invoiceContent = generateInvoiceContent(selectedBooking);
    const blob = new Blob([invoiceContent], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Invoice_${selectedBooking.bookingId}.html`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  const generateInvoiceContent = (booking) => {
    return `
      <html>
        <head>
          <title>Invoice - ${booking.bookingId}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 40px; }
            .header { text-align: center; margin-bottom: 30px; }
            .invoice-details { margin: 20px 0; }
            .total { font-size: 18px; font-weight: bold; color: #007bff; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Local Tourism</h1>
            <h2>Booking Invoice</h2>
          </div>
          <div class="invoice-details">
            <p><strong>Booking ID:</strong> ${booking.bookingId}</p>
            <p><strong>Customer:</strong> ${booking.userName}</p>
            <p><strong>Email:</strong> ${booking.userEmail}</p>
            <p><strong>Tour:</strong> ${booking.tourName}</p>
            <p><strong>Date:</strong> ${new Date(booking.date).toLocaleDateString()}</p>
            <p><strong>Adults:</strong> ${booking.adults}</p>
            <p><strong>Children:</strong> ${booking.children}</p>
            <p class="total"><strong>Total Amount: $${booking.total}</strong></p>
            <p><strong>Status:</strong> ${booking.status}</p>
          </div>
        </body>
      </html>
    `;
  };

  if (loading) {
    return (
      <div className="container my-5" style={{ paddingTop: '120px', minHeight: '100vh' }}>
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading your bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5" style={{ paddingTop: '120px', minHeight: '100vh' }}>
      <div className="row">
        <div className="col-12">
          <h2 className="mb-4" style={{ color: '#2c3e50', fontWeight: '600' }}>
            <i className="bi bi-calendar-check text-primary me-2"></i>
            My Bookings
          </h2>
          
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          {bookings.length === 0 ? (
            <div className="text-center py-5">
              <div className="mb-4">
                <i className="bi bi-calendar-x" style={{ fontSize: '4rem', color: '#ccc' }}></i>
              </div>
              <h4 style={{ color: '#666' }}>No bookings yet</h4>
              <p className="text-muted mb-4">
                Book your first tour to see your booking history here!
              </p>
              <a href="/tours" className="btn btn-primary">
                <i className="bi bi-search me-2"></i>
                Browse Tours
              </a>
            </div>
          ) : (
            <>
              <div className="mb-3">
                <small className="text-muted">
                  You have {bookings.length} booking{bookings.length !== 1 ? 's' : ''}
                </small>
              </div>
              
              <div className="row">
                {bookings.map((booking) => (
                  <div className="col-lg-6 col-md-8 mb-4" key={booking._id}>
                    <div className="card h-100 shadow-sm border-left-primary">
                      <div className="card-body">
                        <div className="d-flex justify-content-between align-items-start mb-3">
                          <h5 className="card-title text-primary mb-0">
                            {booking.tourName || 'Tour Booking'}
                          </h5>
                          <span className={`badge ${
                            booking.status === 'confirmed' ? 'bg-success' :
                            booking.status === 'pending' ? 'bg-warning' :
                            'bg-secondary'
                          }`}>
                            <i className="bi bi-check-circle me-1"></i>
                            {booking.status}
                          </span>
                        </div>
                        
                        <div className="booking-details">
                          <div className="row mb-2">
                            <div className="col-6">
                              <small className="text-muted">Booking ID:</small>
                              <div className="fw-bold">{booking.bookingId}</div>
                            </div>
                            <div className="col-6">
                              <small className="text-muted">Date:</small>
                              <div>{new Date(booking.date).toLocaleDateString()}</div>
                            </div>
                          </div>
                          
                          <div className="row mb-2">
                            <div className="col-6">
                              <small className="text-muted">Adults:</small>
                              <div>
                                <i className="bi bi-person-fill me-1"></i>
                                {booking.adults}
                              </div>
                            </div>
                            <div className="col-6">
                              <small className="text-muted">Children:</small>
                              <div>
                                <i className="bi bi-person me-1"></i>
                                {booking.children}
                              </div>
                            </div>
                          </div>
                          
                          <div className="mb-3">
                            <small className="text-muted">Customer:</small>
                            <div>{booking.userName}</div>
                            <small className="text-muted">{booking.userEmail}</small>
                          </div>
                          
                          <div className="d-flex justify-content-between align-items-center">
                            <div className="total-amount">
                              <small className="text-muted">Total Amount:</small>
                              <div className="h5 text-primary mb-0">
                                <strong>${booking.total}</strong>
                              </div>
                            </div>
                            
                            <div className="booking-actions">
                              <button 
                                className="btn btn-outline-primary btn-sm"
                                onClick={() => openInvoiceModal(booking)}
                                title="View Invoice"
                              >
                                <i className="bi bi-receipt me-1"></i>
                                Invoice
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="card-footer bg-light">
                        <small className="text-muted">
                          <i className="bi bi-clock me-1"></i>
                          Booked on {new Date(booking.date).toLocaleString()}
                        </small>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Invoice Modal */}
      {showInvoice && selectedBooking && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  <i className="bi bi-receipt me-2"></i>
                  Invoice - {selectedBooking.bookingId}
                </h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setShowInvoice(false)}
                ></button>
              </div>
              
              <div className="modal-body invoice-content">
                <div className="text-center mb-4">
                  <h3 className="text-primary">Local Tourism</h3>
                  <p className="text-muted">Your Adventure Starts Here</p>
                </div>
                
                <div className="row mb-4">
                  <div className="col-md-6">
                    <h6 className="text-muted">Customer Information:</h6>
                    <p className="mb-1"><strong>{selectedBooking.userName}</strong></p>
                    <p className="mb-1">{selectedBooking.userEmail}</p>
                  </div>
                  <div className="col-md-6 text-md-end">
                    <h6 className="text-muted">Booking Details:</h6>
                    <p className="mb-1"><strong>Booking ID:</strong> {selectedBooking.bookingId}</p>
                    <p className="mb-1"><strong>Date:</strong> {new Date(selectedBooking.date).toLocaleDateString()}</p>
                    <p className="mb-1"><strong>Status:</strong> 
                      <span className={`badge ms-1 ${
                        selectedBooking.status === 'confirmed' ? 'bg-success' : 'bg-warning'
                      }`}>
                        {selectedBooking.status}
                      </span>
                    </p>
                  </div>
                </div>
                
                <hr />
                
                <div className="mb-4">
                  <h6 className="text-muted">Tour Information:</h6>
                  <h5 className="text-primary">{selectedBooking.tourName}</h5>
                </div>
                
                <div className="table-responsive mb-4">
                  <table className="table table-borderless">
                    <thead>
                      <tr className="border-bottom">
                        <th>Description</th>
                        <th className="text-center">Quantity</th>
                        <th className="text-end">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Adults</td>
                        <td className="text-center">{selectedBooking.adults}</td>
                        <td className="text-end">-</td>
                      </tr>
                      <tr>
                        <td>Children</td>
                        <td className="text-center">{selectedBooking.children}</td>
                        <td className="text-end">-</td>
                      </tr>
                      <tr className="border-top">
                        <td><strong>Total Amount</strong></td>
                        <td></td>
                        <td className="text-end">
                          <h5 className="text-primary mb-0">
                            <strong>${selectedBooking.total}</strong>
                          </h5>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                
                <div className="text-center text-muted">
                  <small>Thank you for choosing Local Tourism!</small>
                </div>
              </div>
              
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => setShowInvoice(false)}
                >
                  Close
                </button>
                <button 
                  type="button" 
                  className="btn btn-outline-primary"
                  onClick={downloadInvoice}
                >
                  <i className="bi bi-download me-2"></i>
                  Download
                </button>
                <button 
                  type="button" 
                  className="btn btn-primary"
                  onClick={printInvoice}
                >
                  <i className="bi bi-printer me-2"></i>
                  Print
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Print Styles */}
      <style jsx>{`
        @media print {
          .modal-header, .modal-footer {
            display: none !important;
          }
          .modal-content {
            box-shadow: none !important;
            border: none !important;
          }
          .invoice-content {
            margin: 0 !important;
            padding: 20px !important;
          }
        }
      `}</style>
    </div>
  );
}

export default MyBookings;
