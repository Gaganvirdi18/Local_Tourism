import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Support() {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    subject: '',
    message: '',
    category: 'General Inquiry'
  });
  const [submitting, setSubmitting] = useState(false);

  const categories = [
    'Booking Issue',
    'Payment Problem', 
    'General Inquiry',
    'Technical Support',
    'Complaint',
    'Feedback'
  ];

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchTickets();
  }, [user, navigate]);

  const fetchTickets = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5000/api/support/tickets/${user.email}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setTickets(data);
      } else {
        setError('Failed to fetch support tickets');
      }
    } catch (err) {
      console.error('Error fetching tickets:', err);
      setError('Error loading support tickets');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch('http://localhost:5000/api/support/tickets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          userEmail: user.email,
          userName: user.name,
          ...formData
        })
      });

      if (response.ok) {
        const result = await response.json();
        alert(`Support ticket created successfully! Ticket ID: ${result.ticketId}`);
        setFormData({ subject: '', message: '', category: 'General Inquiry' });
        setShowCreateForm(false);
        fetchTickets(); // Refresh tickets list
      } else {
        setError('Failed to create support ticket');
      }
    } catch (err) {
      console.error('Error creating ticket:', err);
      setError('Error creating support ticket');
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Open': return 'bg-primary';
      case 'In Progress': return 'bg-warning';
      case 'Resolved': return 'bg-success';
      case 'Closed': return 'bg-secondary';
      default: return 'bg-secondary';
    }
  };

  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case 'Urgent': return 'bg-danger';
      case 'High': return 'bg-warning';
      case 'Medium': return 'bg-info';
      case 'Low': return 'bg-success';
      default: return 'bg-info';
    }
  };

  if (loading) {
    return (
      <div className="container my-5" style={{ paddingTop: '120px', minHeight: '100vh' }}>
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading support tickets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5" style={{ paddingTop: '120px', minHeight: '100vh' }}>
      <div className="row">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 style={{ color: '#2c3e50', fontWeight: '600' }}>
              <i className="bi bi-headset text-primary me-2"></i>
              Support Center
            </h2>
            <button 
              className="btn btn-primary"
              onClick={() => setShowCreateForm(!showCreateForm)}
            >
              <i className="bi bi-plus-circle me-2"></i>
              {showCreateForm ? 'Cancel' : 'Create Ticket'}
            </button>
          </div>

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          {/* Create Ticket Form */}
          {showCreateForm && (
            <div className="card mb-4">
              <div className="card-header bg-primary text-white">
                <h5 className="mb-0">
                  <i className="bi bi-ticket-detailed me-2"></i>
                  Create New Support Ticket
                </h5>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="category" className="form-label">Category *</label>
                    <select 
                      className="form-select"
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                    >
                      {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="mb-3">
                    <label htmlFor="subject" className="form-label">Subject *</label>
                    <input 
                      type="text"
                      className="form-control"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Brief description of your issue"
                      required
                    />
                  </div>
                  
                  <div className="mb-3">
                    <label htmlFor="message" className="form-label">Message *</label>
                    <textarea 
                      className="form-control"
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Please provide detailed information about your issue or question..."
                      required
                    ></textarea>
                  </div>
                  
                  <div className="d-flex gap-2">
                    <button 
                      type="submit" 
                      className="btn btn-primary"
                      disabled={submitting}
                    >
                      {submitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Creating...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-send me-2"></i>
                          Submit Ticket
                        </>
                      )}
                    </button>
                    <button 
                      type="button" 
                      className="btn btn-secondary"
                      onClick={() => setShowCreateForm(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Tickets List */}
          <div className="mb-3">
            <small className="text-muted">
              You have {tickets.length} support ticket{tickets.length !== 1 ? 's' : ''}
            </small>
          </div>

          {tickets.length === 0 ? (
            <div className="text-center py-5">
              <div className="mb-4">
                <i className="bi bi-chat-dots" style={{ fontSize: '4rem', color: '#ccc' }}></i>
              </div>
              <h4 style={{ color: '#666' }}>No support tickets</h4>
              <p className="text-muted mb-4">
                You haven't created any support tickets yet. Need help? Create your first ticket!
              </p>
              <button 
                className="btn btn-primary"
                onClick={() => setShowCreateForm(true)}
              >
                <i className="bi bi-plus-circle me-2"></i>
                Create Your First Ticket
              </button>
            </div>
          ) : (
            <div className="row">
              {tickets.map((ticket) => (
                <div className="col-lg-6 mb-4" key={ticket._id}>
                  <div className="card h-100 shadow-sm">
                    <div className="card-header d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="mb-0 text-primary">#{ticket.ticketId}</h6>
                        <small className="text-muted">{ticket.category}</small>
                      </div>
                      <div className="d-flex gap-2">
                        <span className={`badge ${getStatusBadgeClass(ticket.status)}`}>
                          {ticket.status}
                        </span>
                        <span className={`badge ${getPriorityBadgeClass(ticket.priority)}`}>
                          {ticket.priority}
                        </span>
                      </div>
                    </div>
                    
                    <div className="card-body">
                      <h6 className="card-title">{ticket.subject}</h6>
                      <p className="card-text">
                        {ticket.message.length > 150 
                          ? `${ticket.message.substring(0, 150)}...`
                          : ticket.message
                        }
                      </p>
                      
                      {ticket.responses.length > 0 && (
                        <div className="mb-3">
                          <small className="text-success">
                            <i className="bi bi-chat-left-dots me-1"></i>
                            {ticket.responses.length} response{ticket.responses.length !== 1 ? 's' : ''}
                          </small>
                        </div>
                      )}
                      
                      {ticket.assignedTo && (
                        <div className="mb-2">
                          <small className="text-muted">
                            <i className="bi bi-person-check me-1"></i>
                            Assigned to: <strong>{ticket.assignedTo}</strong>
                          </small>
                        </div>
                      )}
                    </div>
                    
                    <div className="card-footer bg-light">
                      <div className="d-flex justify-content-between align-items-center">
                        <small className="text-muted">
                          <i className="bi bi-calendar me-1"></i>
                          {new Date(ticket.createdAt).toLocaleDateString()}
                        </small>
                        <button className="btn btn-outline-primary btn-sm">
                          <i className="bi bi-eye me-1"></i>
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Support;
