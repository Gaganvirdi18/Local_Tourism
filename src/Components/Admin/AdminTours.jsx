import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

function AdminTours() {
  const { token } = useAuth();
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTours = useCallback(async () => {
    try {
      const response = await fetch('http://localhost:5000/api/destinations', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setTours(data);
      } else {
        console.error('Failed to fetch tours');
        // Mock data for demonstration
        setTours([
          {
            id: 1,
            name: "Heart Lake Conservation Area",
            image: "/Images/heart-lake-brampton.jpg",
            price: "$35",
            days: "1 Day",
            pere: "Beautiful lake with walking trails and picnic areas."
          },
          {
            id: 2,
            name: "David Dunlap Observatory",
            image: "/Images/david-dunlap-observatory.jpg",
            price: "$25",
            days: "Half Day",
            pere: "Historic observatory with stargazing opportunities."
          },
          {
            id: 3,
            name: "PAMA Brampton",
            image: "/Images/pama-brampton.jpg",
            price: "$20",
            days: "2 Hours",
            pere: "Peel Art Gallery, Museum and Archives."
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching tours:', error);
      // Mock data for demonstration
      setTours([
        {
          id: 1,
          name: "Heart Lake Conservation Area",
          image: "/Images/heart-lake-brampton.jpg",
          price: "$35",
          days: "1 Day",
          pere: "Beautiful lake with walking trails and picnic areas."
        },
        {
          id: 2,
          name: "David Dunlap Observatory",
          image: "/Images/david-dunlap-observatory.jpg",
          price: "$25",
          days: "Half Day",
          pere: "Historic observatory with stargazing opportunities."
        },
        {
          id: 3,
          name: "PAMA Brampton",
          image: "/Images/pama-brampton.jpg",
          price: "$20",
          days: "2 Hours",
          pere: "Peel Art Gallery, Museum and Archives."
        }
      ]);
    } finally {
      setLoading(false);
    }
  }, [token]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this tour?')) {
      try {
        const response = await fetch(`http://localhost:5000/api/admin/destinations/${id}`, {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          fetchTours(); // Refresh the list
          alert('Tour deleted successfully!');
        } else {
          alert('Failed to delete tour');
        }
      } catch (error) {
        console.error('Error deleting tour:', error);
        alert('Error deleting tour');
      }
    }
  };

  useEffect(() => {
    fetchTours();
  }, [fetchTours]);

  return (
    <div style={{ 
      paddingTop: '120px', 
      minHeight: '100vh', 
      backgroundColor: '#f8f9fa',
      color: '#000000'
    }}>
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 style={{ color: '#2c3e50', fontWeight: '600' }}>Manage Tours</h2>
          <Link to="/admin/add-tour" className="btn btn-success">
            <i className="bi bi-plus-circle me-2"></i>Add New Tour
          </Link>
        </div>
        
        <Link to="/admin" className="btn btn-outline-secondary mb-3">
          <i className="bi bi-arrow-left me-2"></i>Back to Dashboard
        </Link>

        {loading ? (
          <div className="text-center py-4">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <div className="row">
            {tours.length === 0 ? (
              <div className="col-12 text-center py-5">
                <h4 style={{ color: '#666' }}>No tours found</h4>
                <p style={{ color: '#888' }}>Start by adding your first tour.</p>
              </div>
            ) : (
              tours.map(tour => (
                <div key={tour.id} className="col-md-4 mb-4">
                  <div className="card h-100 shadow-sm">
                    <img 
                      src={tour.image} 
                      className="card-img-top" 
                      alt={tour.name} 
                      style={{ height: '200px', objectFit: 'cover' }}
                      onError={(e) => {
                        e.target.src = '/Images/1234.jpg'; // Fallback image
                      }}
                    />
                    <div className="card-body">
                      <h5 className="card-title" style={{ color: '#2c3e50' }}>{tour.name}</h5>
                      <p className="card-text" style={{ color: '#666' }}>{tour.pere}</p>
                      <p className="text-muted">
                        <i className="bi bi-clock me-1"></i>{tour.days}
                      </p>
                      <p className="text-success fw-bold">{tour.price}</p>
                    </div>
                    <div className="card-footer bg-transparent">
                      <div className="d-flex gap-2">
                        <Link 
                          to={`/admin/manage-tours?edit=${tour.id}`}
                          className="btn btn-primary btn-sm"
                        >
                          <i className="bi bi-pencil me-1"></i>Edit
                        </Link>
                        <button 
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(tour.id)}
                        >
                          <i className="bi bi-trash me-1"></i>Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminTours;
