import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

function FavoriteButton({ destinationId, className = "btn btn-outline-danger", style = {}, showText = true }) {
  const { token, user } = useAuth();
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const checkFavoriteStatus = async () => {
      if (!token || !destinationId) return;
      
      try {
        const response = await fetch(`http://localhost:5000/api/user/favorites/check/${destinationId}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          const data = await response.json();
          setIsFavorite(data.isFavorite);
        }
      } catch (err) {
        console.error('Error checking favorite status:', err);
      }
    };

    if (user && destinationId) {
      checkFavoriteStatus();
    }
  }, [user, destinationId, token]);

  const toggleFavorite = async () => {
    if (!user) {
      alert('Please login to add favorites');
      return;
    }

    setLoading(true);
    try {
      const method = isFavorite ? 'DELETE' : 'POST';
      const response = await fetch(`http://localhost:5000/api/user/favorites/${destinationId}`, {
        method,
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setIsFavorite(!isFavorite);
      } else {
        const errorData = await response.json();
        alert(errorData.error || 'Failed to update favorites');
      }
    } catch (err) {
      console.error('Error toggling favorite:', err);
      alert('Error updating favorites');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return null; // Don't show favorite button if user is not logged in
  }

  return (
    <button
      className={className}
      style={style}
      onClick={toggleFavorite}
      disabled={loading}
      title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
    >
      {loading ? (
        <span className="spinner-border spinner-border-sm"></span>
      ) : (
        <>
          <i className={`bi ${isFavorite ? 'bi-heart-fill text-danger' : 'bi-heart'} fs-3`}></i>
          {showText && (isFavorite ? ' Remove' : ' Add to Favorites')}
        </>
      )}
    </button>
  );
}

export default FavoriteButton;
