import React, { useState, useEffect } from 'react';
import './AdminSupport.css';

const AdminSupport = () => {
    const [tickets, setTickets] = useState([]);
    const [filteredTickets, setFilteredTickets] = useState([]);
    const [filters, setFilters] = useState({
        status: '',
        priority: '',
        category: ''
    });
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [responseMessage, setResponseMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [statistics, setStatistics] = useState({
        total: 0,
        open: 0,
        inProgress: 0,
        resolved: 0,
        closed: 0
    });

    useEffect(() => {
        fetchTickets();
    }, []);

    useEffect(() => {
        applyFilters();
        calculateStatistics();
    }, [tickets, filters]);

    const fetchTickets = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:5000/api/admin/support/tickets', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            const data = await response.json();
            setTickets(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching tickets:', error);
            setLoading(false);
        }
    };

    const applyFilters = () => {
        let filtered = tickets;

        if (filters.status) {
            filtered = filtered.filter(ticket => ticket.status === filters.status);
        }
        if (filters.priority) {
            filtered = filtered.filter(ticket => ticket.priority === filters.priority);
        }
        if (filters.category) {
            filtered = filtered.filter(ticket => ticket.category === filters.category);
        }

        setFilteredTickets(filtered);
    };

    const calculateStatistics = () => {
        const stats = {
            total: tickets.length,
            open: tickets.filter(t => t.status === 'Open').length,
            inProgress: tickets.filter(t => t.status === 'In Progress').length,
            resolved: tickets.filter(t => t.status === 'Resolved').length,
            closed: tickets.filter(t => t.status === 'Closed').length
        };
        setStatistics(stats);
    };

    const updateTicketStatus = async (ticketId, newStatus) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:5000/api/admin/support/ticket/${ticketId}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ 
                    status: newStatus,
                    resolvedBy: newStatus === 'Resolved' ? 'Admin' : null
                })
            });

            if (response.ok) {
                fetchTickets();
                alert(`Ticket status updated to ${newStatus}`);
            }
        } catch (error) {
            console.error('Error updating ticket:', error);
        }
    };

    const addResponse = async () => {
        if (!responseMessage.trim()) return;

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:5000/api/support/ticket/${selectedTicket.ticketId}/response`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    responder: 'Admin Support',
                    message: responseMessage,
                    isAdminResponse: true
                })
            });

            if (response.ok) {
                const updatedTicket = await response.json();
                setSelectedTicket(updatedTicket);
                setResponseMessage('');
                fetchTickets();
                alert('Response added successfully');
            }
        } catch (error) {
            console.error('Error adding response:', error);
        }
    };

    const getPriorityBadgeClass = (priority) => {
        switch (priority) {
            case 'High': return 'badge bg-danger';
            case 'Medium': return 'badge bg-warning';
            case 'Low': return 'badge bg-success';
            default: return 'badge bg-secondary';
        }
    };

    const getStatusBadgeClass = (status) => {
        switch (status) {
            case 'Open': return 'badge bg-primary';
            case 'In Progress': return 'badge bg-info';
            case 'Resolved': return 'badge bg-success';
            case 'Closed': return 'badge bg-secondary';
            default: return 'badge bg-secondary';
        }
    };

    if (loading) {
        return (
            <div className="admin-support-container">
                <div className="text-center">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="admin-support-container">
            <div className="support-header">
                <h2>
                    <i className="bi bi-headset me-2"></i>
                    Support Ticket Management
                </h2>
            </div>

            {/* Statistics Cards */}
            <div className="row mb-4">
                <div className="col-md-2">
                    <div className="stat-card total">
                        <h3>{statistics.total}</h3>
                        <p>Total Tickets</p>
                    </div>
                </div>
                <div className="col-md-2">
                    <div className="stat-card open">
                        <h3>{statistics.open}</h3>
                        <p>Open</p>
                    </div>
                </div>
                <div className="col-md-2">
                    <div className="stat-card progress">
                        <h3>{statistics.inProgress}</h3>
                        <p>In Progress</p>
                    </div>
                </div>
                <div className="col-md-2">
                    <div className="stat-card resolved">
                        <h3>{statistics.resolved}</h3>
                        <p>Resolved</p>
                    </div>
                </div>
                <div className="col-md-2">
                    <div className="stat-card closed">
                        <h3>{statistics.closed}</h3>
                        <p>Closed</p>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="filters-section mb-4">
                <div className="row">
                    <div className="col-md-3">
                        <select 
                            className="form-select"
                            value={filters.status}
                            onChange={(e) => setFilters({...filters, status: e.target.value})}
                        >
                            <option value="">All Status</option>
                            <option value="Open">Open</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Resolved">Resolved</option>
                            <option value="Closed">Closed</option>
                        </select>
                    </div>
                    <div className="col-md-3">
                        <select 
                            className="form-select"
                            value={filters.priority}
                            onChange={(e) => setFilters({...filters, priority: e.target.value})}
                        >
                            <option value="">All Priority</option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                    </div>
                    <div className="col-md-3">
                        <select 
                            className="form-select"
                            value={filters.category}
                            onChange={(e) => setFilters({...filters, category: e.target.value})}
                        >
                            <option value="">All Categories</option>
                            <option value="Booking Issue">Booking Issue</option>
                            <option value="Payment">Payment</option>
                            <option value="Technical Support">Technical Support</option>
                            <option value="General Inquiry">General Inquiry</option>
                            <option value="Complaint">Complaint</option>
                            <option value="Suggestion">Suggestion</option>
                        </select>
                    </div>
                    <div className="col-md-3">
                        <button 
                            className="btn btn-outline-secondary w-100"
                            onClick={() => setFilters({status: '', priority: '', category: ''})}
                        >
                            <i className="bi bi-arrow-clockwise me-2"></i>Reset Filters
                        </button>
                    </div>
                </div>
            </div>

            {/* Tickets Table */}
            <div className="tickets-table">
                <div className="table-responsive">
                    <table className="table table-hover">
                        <thead className="table-dark">
                            <tr>
                                <th>Ticket ID</th>
                                <th>User</th>
                                <th>Subject</th>
                                <th>Category</th>
                                <th>Priority</th>
                                <th>Status</th>
                                <th>Created</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTickets.map(ticket => (
                                <tr key={ticket._id}>
                                    <td>
                                        <strong>#{ticket.ticketId}</strong>
                                    </td>
                                    <td>
                                        <div>
                                            <strong>{ticket.userName}</strong>
                                            <br />
                                            <small className="text-muted">{ticket.userEmail}</small>
                                        </div>
                                    </td>
                                    <td>
                                        <span className="ticket-subject" title={ticket.subject}>
                                            {ticket.subject}
                                        </span>
                                    </td>
                                    <td>
                                        <span className="badge bg-light text-dark">{ticket.category}</span>
                                    </td>
                                    <td>
                                        <span className={getPriorityBadgeClass(ticket.priority)}>
                                            {ticket.priority}
                                        </span>
                                    </td>
                                    <td>
                                        <span className={getStatusBadgeClass(ticket.status)}>
                                            {ticket.status}
                                        </span>
                                    </td>
                                    <td>
                                        <small>{new Date(ticket.createdAt).toLocaleDateString()}</small>
                                    </td>
                                    <td>
                                        <div className="btn-group" role="group">
                                            <button 
                                                className="btn btn-sm btn-outline-primary"
                                                onClick={() => {
                                                    setSelectedTicket(ticket);
                                                    setShowModal(true);
                                                }}
                                            >
                                                <i className="bi bi-eye"></i>
                                            </button>
                                            {ticket.status === 'Open' && (
                                                <button 
                                                    className="btn btn-sm btn-outline-info"
                                                    onClick={() => updateTicketStatus(ticket.ticketId, 'In Progress')}
                                                >
                                                    <i className="bi bi-play"></i>
                                                </button>
                                            )}
                                            {ticket.status === 'In Progress' && (
                                                <button 
                                                    className="btn btn-sm btn-outline-success"
                                                    onClick={() => updateTicketStatus(ticket.ticketId, 'Resolved')}
                                                >
                                                    <i className="bi bi-check"></i>
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {filteredTickets.length === 0 && (
                        <div className="text-center py-4">
                            <p className="text-muted">No tickets found matching the current filters.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Ticket Detail Modal */}
            {showModal && selectedTicket && (
                <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    Ticket #{selectedTicket.ticketId} - {selectedTicket.subject}
                                </h5>
                                <button 
                                    type="button" 
                                    className="btn-close"
                                    onClick={() => setShowModal(false)}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <strong>User:</strong> {selectedTicket.userName}<br />
                                        <strong>Email:</strong> {selectedTicket.userEmail}<br />
                                        <strong>Category:</strong> {selectedTicket.category}
                                    </div>
                                    <div className="col-md-6">
                                        <strong>Priority:</strong> <span className={getPriorityBadgeClass(selectedTicket.priority)}>{selectedTicket.priority}</span><br />
                                        <strong>Status:</strong> <span className={getStatusBadgeClass(selectedTicket.status)}>{selectedTicket.status}</span><br />
                                        <strong>Created:</strong> {new Date(selectedTicket.createdAt).toLocaleString()}
                                    </div>
                                </div>
                                
                                <div className="ticket-message mb-3">
                                    <h6>Original Message:</h6>
                                    <div className="border p-3 bg-light">
                                        {selectedTicket.message}
                                    </div>
                                </div>

                                {selectedTicket.responses && selectedTicket.responses.length > 0 && (
                                    <div className="responses mb-3">
                                        <h6>Responses:</h6>
                                        {selectedTicket.responses.map((response, index) => (
                                            <div 
                                                key={index} 
                                                className={`response-item p-3 mb-2 ${response.isAdminResponse ? 'admin-response' : 'user-response'}`}
                                            >
                                                <div className="d-flex justify-content-between align-items-start">
                                                    <strong>{response.responder}</strong>
                                                    <small>{new Date(response.createdAt).toLocaleString()}</small>
                                                </div>
                                                <p className="mb-0 mt-1">{response.message}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {selectedTicket.status !== 'Closed' && (
                                    <div className="add-response">
                                        <h6>Add Response:</h6>
                                        <textarea 
                                            className="form-control mb-2"
                                            rows="3"
                                            value={responseMessage}
                                            onChange={(e) => setResponseMessage(e.target.value)}
                                            placeholder="Type your response here..."
                                        ></textarea>
                                        <button 
                                            className="btn btn-primary"
                                            onClick={addResponse}
                                            disabled={!responseMessage.trim()}
                                        >
                                            <i className="bi bi-send me-2"></i>Send Response
                                        </button>
                                    </div>
                                )}
                            </div>
                            <div className="modal-footer">
                                <div className="btn-group">
                                    {selectedTicket.status === 'Open' && (
                                        <button 
                                            className="btn btn-info"
                                            onClick={() => {
                                                updateTicketStatus(selectedTicket.ticketId, 'In Progress');
                                                setShowModal(false);
                                            }}
                                        >
                                            Mark In Progress
                                        </button>
                                    )}
                                    {selectedTicket.status === 'In Progress' && (
                                        <button 
                                            className="btn btn-success"
                                            onClick={() => {
                                                updateTicketStatus(selectedTicket.ticketId, 'Resolved');
                                                setShowModal(false);
                                            }}
                                        >
                                            Mark Resolved
                                        </button>
                                    )}
                                    {selectedTicket.status === 'Resolved' && (
                                        <button 
                                            className="btn btn-secondary"
                                            onClick={() => {
                                                updateTicketStatus(selectedTicket.ticketId, 'Closed');
                                                setShowModal(false);
                                            }}
                                        >
                                            Close Ticket
                                        </button>
                                    )}
                                </div>
                                <button 
                                    type="button" 
                                    className="btn btn-secondary"
                                    onClick={() => setShowModal(false)}
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminSupport;
