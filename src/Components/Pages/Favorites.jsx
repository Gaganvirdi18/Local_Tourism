import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

function Favorites() {
  const { token, user } = useAuth();
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    const fetchFavorites = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:5000/api/user/favorites', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          const data = await response.json();
          console.log('Favorites data received:', data); // Debug log
          setFavorites(data);
        } else {
          console.error('Failed to fetch favorites, status:', response.status); // Debug log
          setError('Failed to fetch favorites');
        }
      } catch (err) {
        console.error('Error fetching favorites:', err);
        setError('Error fetching favorites');
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [user, navigate, token]);

  const removeFavorite = async (destinationId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/user/favorites/${destinationId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        // Remove from local state
        setFavorites(favorites.filter(fav => fav.id !== destinationId));
      } else {
        setError('Failed to remove from favorites');
      }
    } catch (err) {
      console.error('Error removing favorite:', err);
      setError('Error removing favorite');
    }
  };

  if (loading) {
    return (
      <div className="container my-5" style={{ paddingTop: '120px', minHeight: '100vh' }}>
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading your favorites...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5" style={{ paddingTop: '120px', minHeight: '100vh' }}>
      <div className="row">
        <div className="col-12">
          <h2 className="mb-4" style={{ color: '#2c3e50', fontWeight: '600' }}>
            <i className="bi bi-heart-fill text-danger me-2"></i>
            Your Favorite Destinations
          </h2>
          
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          {favorites.length === 0 ? (
            <div className="text-center py-5">
              <div className="mb-4">
                <i className="bi bi-heart" style={{ fontSize: '4rem', color: '#ccc' }}></i>
              </div>
              <h4 style={{ color: '#666' }}>No favorites yet</h4>
              <p className="text-muted mb-4">
                Start exploring destinations and add them to your favorites!
              </p>
              <Link to="/tours" className="btn btn-primary">
                <i className="bi bi-compass me-2"></i>
                Explore Destinations
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-3">
                <small className="text-muted">
                  You have {favorites.length} favorite destination{favorites.length !== 1 ? 's' : ''}
                </small>
              </div>
              
              <div className="row">
                {favorites.map((destination) => (
                  <div className="col-lg-4 col-md-6 mb-4" key={destination.id}>
                    <div className="card h-100 shadow-sm">
                      <div className="position-relative">
                        <img 
                          src={destination.image?.startsWith('http') ? destination.image : `/public/${destination.image}`}
                          className="card-img-top" 
                          alt={destination.name || 'Destination'}
                          style={{ height: '200px', objectFit: 'cover' }}
                          onError={(e) => {
                            // Try different image paths if the first one fails
                            if (e.target.src.includes('/public/')) {
                              e.target.src = destination.image;
                            } else if (!e.target.src.includes('placeholder')) {
                              e.target.src = '/assets/placeholder-image.jpg';
                            }
                          }}
                        />
                        <div className="position-absolute top-0 end-0 m-2">
                          <span className="badge bg-danger">
                            <i className="bi bi-heart-fill"></i>
                          </span>
                        </div>
                      </div>
                      
                      <div className="card-body d-flex flex-column">
                        <h5 className="card-title" style={{ color: '#2c3e50' }}>
                          {destination.name || 'Unnamed Destination'}
                        </h5>
                        <p className="card-text text-muted mb-2">
                          <i className="bi bi-geo-alt me-1"></i>
                          {destination.location || 'Location not specified'}
                        </p>
                        <p className="card-text flex-grow-1">
                          {destination.pere?.substring(0, 100) || destination.description?.substring(0, 100) || 'No description available'}
                          {(destination.pere?.length > 100 || destination.description?.length > 100) ? '...' : ''}
                        </p>
                        
                        <div className="d-flex justify-content-between align-items-center mt-2">
                          <div>
                            <strong className="text-primary">
                              {destination.price || 'Price not available'}
                            </strong>
                            {destination.price && <small className="text-muted"> per person</small>}
                          </div>
                          {destination.rating && (
                            <div className="text-warning">
                              <i className="bi bi-star-fill"></i>
                              <small className="ms-1">{destination.rating}</small>
                            </div>
                          )}
                        </div>
                        
                        {destination.addedToFavoritesAt && (
                          <small className="text-muted mt-1">
                            Added on {new Date(destination.addedToFavoritesAt).toLocaleDateString()}
                          </small>
                        )}
                        
                        <div className="d-flex gap-2 mt-3">
                          <Link 
                            to={`/tour-details/${destination.id}`} 
                            className="btn btn-primary flex-grow-1"
                          >
                            <i className="bi bi-eye me-1"></i>
                            View Details
                          </Link>
                          <button
                            className="btn btn-outline-danger"
                            onClick={() => removeFavorite(destination.id)}
                            title="Remove from favorites"
                          >
                            <i className="bi bi-heart-fill"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Favorites;