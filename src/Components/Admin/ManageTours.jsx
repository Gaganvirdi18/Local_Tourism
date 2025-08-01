import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

function ManageTours() {
  const { token } = useAuth();
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTours();
  }, []);

  const fetchTours = () => {
    fetch('http://localhost:5000/api/destinations')
      .then(res => res.json())
      .then(data => {
        setTours(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  const deleteTour = async (id) => {
    if (window.confirm('Are you sure you want to delete this tour?')) {
      try {
        const res = await fetch(`http://localhost:5000/api/admin/destinations/${id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          fetchTours(); // Refresh the list
        }
      } catch (error) {
        console.error('Error deleting tour:', error);
      }
    }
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
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 style={{ 
            color: '#2c3e50', 
            fontWeight: 'bold',
            margin: 0
          }}>Manage Tours</h2>
          <Link 
            to="/admin/tours/add" 
            className="btn btn-primary"
            style={{ backgroundColor: '#007bff', borderColor: '#007bff' }}
          >
            <i className="bi bi-plus-circle me-2"></i>Add New Tour
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-4">
            <p style={{ color: '#2c3e50', fontSize: '18px' }}>Loading tours...</p>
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
                  <th style={{ color: '#2c3e50', fontWeight: '600' }}>Name</th>
                  <th style={{ color: '#2c3e50', fontWeight: '600' }}>Location</th>
                  <th style={{ color: '#2c3e50', fontWeight: '600' }}>Price</th>
                  <th style={{ color: '#2c3e50', fontWeight: '600' }}>Duration</th>
                  <th style={{ color: '#2c3e50', fontWeight: '600' }}>Actions</th>
                </tr>
              </thead>
              <tbody style={{ backgroundColor: '#ffffff' }}>
                {tours.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-4" style={{ color: '#6c757d' }}>
                      No tours found. <Link to="/admin/tours/add">Add your first tour</Link>
                    </td>
                  </tr>
                ) : (
                  tours.map((tour) => (
                    <tr key={tour.id}>
                      <td style={{ color: '#2c3e50' }}>{tour.id}</td>
                      <td style={{ color: '#2c3e50', fontWeight: '500' }}>{tour.name}</td>
                      <td style={{ color: '#2c3e50' }}>{tour.location}</td>
                      <td style={{ color: '#2c3e50' }}>{tour.price}</td>
                      <td style={{ color: '#2c3e50' }}>{tour.days}</td>
                      <td>
                        <Link 
                          to={`/admin/tours/edit/${tour.id}`} 
                          className="btn btn-sm btn-outline-primary me-2"
                          style={{ borderColor: '#007bff', color: '#007bff' }}
                        >
                          Edit
                        </Link>
                        <button 
                          className="btn btn-sm btn-outline-danger"
                          style={{ borderColor: '#dc3545', color: '#dc3545' }}
                          onClick={() => deleteTour(tour.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ManageTours;
