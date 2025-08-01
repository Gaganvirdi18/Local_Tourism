import React from 'react';
import { Modal } from 'react-bootstrap';

const Invoice = ({ show, onHide, booking, tour }) => {
  if (!booking || !tour) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // Create a new window with the invoice content
    const printWindow = window.open('', '_blank');
    const invoiceContent = document.getElementById('invoice-content').innerHTML;
    
    printWindow.document.write(`
      <html>
        <head>
          <title>Invoice - ${booking.bookingId}</title>
          <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/css/bootstrap.min.css" rel="stylesheet">
          <style>
            @media print {
              .no-print { display: none !important; }
            }
            .invoice-header {
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              padding: 2rem;
              border-radius: 10px 10px 0 0;
            }
            .invoice-body {
              padding: 2rem;
              border: 1px solid #dee2e6;
              border-top: none;
              border-radius: 0 0 10px 10px;
            }
          </style>
        </head>
        <body>
          ${invoiceContent}
        </body>
      </html>
    `);
    
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton className="border-0">
        <Modal.Title>
          <i className="bi bi-receipt text-success me-2"></i>
          Booking Invoice
        </Modal.Title>
      </Modal.Header>
      
      <Modal.Body className="p-0">
        <div id="invoice-content">
          <div className="invoice-header text-center">
            <h2 className="mb-3">
              <i className="bi bi-airplane-engines me-2"></i>
              Local Tourism
            </h2>
            <h4>Booking Confirmation & Invoice</h4>
            <p className="mb-0">Thank you for choosing us for your adventure!</p>
          </div>
          
          <div className="invoice-body">
            <div className="row mb-4">
              <div className="col-md-6">
                <h6 className="text-muted">BOOKING DETAILS</h6>
                <p className="mb-1"><strong>Booking ID:</strong> {booking.bookingId}</p>
                <p className="mb-1"><strong>Date:</strong> {new Date(booking.date).toLocaleDateString()}</p>
                <p className="mb-1"><strong>Status:</strong> 
                  <span className="badge bg-success ms-2">{booking.status}</span>
                </p>
              </div>
              
              <div className="col-md-6">
                <h6 className="text-muted">CUSTOMER INFORMATION</h6>
                <p className="mb-1"><strong>Name:</strong> {booking.userName}</p>
                <p className="mb-1"><strong>Email:</strong> {booking.userEmail}</p>
                <p className="mb-1"><strong>Travelers:</strong> {booking.adults} Adults, {booking.children} Children</p>
              </div>
            </div>
            
            <div className="mb-4">
              <h6 className="text-muted">TOUR DETAILS</h6>
              <div className="card border-0 bg-light">
                <div className="card-body">
                  <div className="row">
                    <div className="col-md-8">
                      <h5 className="card-title text-primary">{booking.tourName}</h5>
                      <p className="card-text">
                        <i className="bi bi-geo-alt me-2"></i>{tour.location}
                      </p>
                      <p className="card-text">
                        <i className="bi bi-calendar3 me-2"></i>{tour.days}
                      </p>
                      <p className="card-text">
                        <i className="bi bi-activity me-2"></i>{tour.activity}
                      </p>
                    </div>
                    <div className="col-md-4">
                      <img 
                        src={tour.image?.startsWith('http') ? tour.image : `/public/${tour.image}`} 
                        alt={tour.name}
                        className="img-fluid rounded"
                        style={{ maxHeight: '120px', width: '100%', objectFit: 'cover' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mb-4">
              <h6 className="text-muted">PRICING BREAKDOWN</h6>
              <table className="table table-bordered">
                <thead className="table-light">
                  <tr>
                    <th>Description</th>
                    <th className="text-center">Quantity</th>
                    <th className="text-end">Rate</th>
                    <th className="text-end">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Adult Ticket</td>
                    <td className="text-center">{booking.adults}</td>
                    <td className="text-end">${Math.floor(booking.total / (booking.adults + booking.children))}</td>
                    <td className="text-end">${(booking.adults * Math.floor(booking.total / (booking.adults + booking.children))).toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td>Children Ticket</td>
                    <td className="text-center">{booking.children}</td>
                    <td className="text-end">${Math.floor(booking.total / (booking.adults + booking.children))}</td>
                    <td className="text-end">${(booking.children * Math.floor(booking.total / (booking.adults + booking.children))).toLocaleString()}</td>
                  </tr>
                  <tr className="table-success">
                    <td colspan="3" className="text-end"><strong>Total Amount:</strong></td>
                    <td className="text-end"><strong>${booking.total.toLocaleString()}</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <div className="row">
              <div className="col-md-6">
                <div className="card border-success">
                  <div className="card-header bg-success text-white">
                    <h6 className="mb-0"><i className="bi bi-check-circle me-2"></i>What's Included</h6>
                  </div>
                  <div className="card-body">
                    <ul className="list-unstyled mb-0">
                      <li><i className="bi bi-check text-success me-2"></i>Professional Guide</li>
                      <li><i className="bi bi-check text-success me-2"></i>Transportation</li>
                      <li><i className="bi bi-check text-success me-2"></i>Entry Fees</li>
                      <li><i className="bi bi-check text-success me-2"></i>Insurance Coverage</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="col-md-6">
                <div className="card border-info">
                  <div className="card-header bg-info text-white">
                    <h6 className="mb-0"><i className="bi bi-info-circle me-2"></i>Important Information</h6>
                  </div>
                  <div className="card-body">
                    <p className="mb-2"><small>• Please arrive 30 minutes before departure</small></p>
                    <p className="mb-2"><small>• Carry valid photo ID</small></p>
                    <p className="mb-2"><small>• Weather-appropriate clothing recommended</small></p>
                    <p className="mb-0"><small>• Contact us for any changes: +1-800-TOURISM</small></p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-center mt-4 p-3 bg-light rounded">
              <p className="mb-1"><strong>Thank you for booking with Local Tourism!</strong></p>
              <p className="mb-0 text-muted">We hope you have an amazing experience. Safe travels! 🌟</p>
            </div>
          </div>
        </div>
      </Modal.Body>
      
      <Modal.Footer className="no-print">
        <button className="btn btn-outline-primary" onClick={handlePrint}>
          <i className="bi bi-printer me-2"></i>Print Invoice
        </button>
        <button className="btn btn-primary" onClick={handleDownload}>
          <i className="bi bi-download me-2"></i>Download PDF
        </button>
        <button className="btn btn-secondary" onClick={onHide}>
          Close
        </button>
      </Modal.Footer>
    </Modal>
  );
};

export default Invoice;
