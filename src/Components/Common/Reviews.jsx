import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

const Reviews = ({ itemType, itemId, itemName }) => {
    const [reviews, setReviews] = useState([]);
    const [stats, setStats] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [submitLoading, setSubmitLoading] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState('');
    const [submitError, setSubmitError] = useState('');
    const [newReview, setNewReview] = useState({
        rating: 5,
        title: '',
        comment: '',
        visitDate: ''
    });
    const { user } = useAuth();

    useEffect(() => {
        fetchReviews();
        fetchStats();
    }, [itemType, itemId]);

    const fetchReviews = async () => {
        try {
            const response = await fetch(`http://localhost:5000/api/reviews/${itemType}/${parseInt(itemId)}`);
            const data = await response.json();
            setReviews(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching reviews:', error);
            setLoading(false);
        }
    };

    const fetchStats = async () => {
        try {
            const response = await fetch(`http://localhost:5000/api/reviews/${itemType}/${parseInt(itemId)}/stats`);
            const data = await response.json();
            setStats(data);
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    const submitReview = async (e) => {
        e.preventDefault();
        if (!user) {
            setSubmitError('Please login to submit a review');
            return;
        }

        setSubmitLoading(true);
        setSubmitSuccess('');
        setSubmitError('');

        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:5000/api/reviews', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    itemType,
                    itemId: parseInt(itemId), // Convert to number
                    itemName,
                    ...newReview
                })
            });

            if (response.ok) {
                setSubmitSuccess('🎉 Thank you! Your review has been submitted successfully and is now visible to other travelers.');
                setNewReview({ rating: 5, title: '', comment: '', visitDate: '' });
                setShowForm(false);
                fetchReviews();
                fetchStats();
                
                // Auto-hide success message after 5 seconds
                setTimeout(() => {
                    setSubmitSuccess('');
                }, 5000);
            } else {
                const error = await response.json();
                setSubmitError(error.error || 'Failed to submit review. Please try again.');
            }
        } catch (error) {
            console.error('Error submitting review:', error);
            setSubmitError('Failed to submit review. Please check your connection and try again.');
        } finally {
            setSubmitLoading(false);
        }
    };

    const markHelpful = async (reviewId) => {
        try {
            await fetch(`http://localhost:5000/api/reviews/${reviewId}/helpful`, {
                method: 'PUT'
            });
            fetchReviews(); // Refresh to show updated count
        } catch (error) {
            console.error('Error marking helpful:', error);
        }
    };

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) => (
            <i 
                key={i} 
                className={`bi bi-star${i < rating ? '-fill text-warning' : ' text-muted'}`}
            ></i>
        ));
    };

    if (loading) {
        return <div className="text-center"><div className="spinner-border"></div></div>;
    }

    return (
        <div className="reviews-section mt-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h4>
                    <i className="bi bi-star-half me-2"></i>
                    Reviews ({stats?.totalReviews || 0})
                </h4>
                {user && (
                    <button 
                        className="btn btn-primary"
                        onClick={() => setShowForm(!showForm)}
                    >
                        <i className="bi bi-plus-circle me-2"></i>
                        Write Review
                    </button>
                )}
            </div>

            {/* Review Statistics */}
            {stats && stats.totalReviews > 0 && (
                <div className="review-stats mb-4 p-3 bg-light rounded">
                    <div className="row">
                        <div className="col-md-4">
                            <div className="text-center">
                                <h2 className="text-warning mb-0">{stats.averageRating}</h2>
                                <div className="mb-2">{renderStars(Math.round(stats.averageRating))}</div>
                                <small className="text-muted">{stats.totalReviews} reviews</small>
                            </div>
                        </div>
                        <div className="col-md-8">
                            {[5, 4, 3, 2, 1].map(star => (
                                <div key={star} className="d-flex align-items-center mb-1">
                                    <span className="me-2">{star}</span>
                                    <i className="bi bi-star-fill text-warning me-2"></i>
                                    <div className="progress flex-grow-1 me-2" style={{height: '8px'}}>
                                        <div 
                                            className="progress-bar bg-warning" 
                                            style={{
                                                width: `${stats.totalReviews > 0 ? (stats.ratingBreakdown[star] / stats.totalReviews) * 100 : 0}%`
                                            }}
                                        ></div>
                                    </div>
                                    <small className="text-muted">{stats.ratingBreakdown[star] || 0}</small>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Review Form */}
            {showForm && (
                <div className="review-form mb-4 p-4 border rounded">
                    <h5>Write a Review</h5>
                    <form onSubmit={submitReview}>
                        <div className="mb-3">
                            <label className="form-label">Rating</label>
                            <select 
                                className="form-select"
                                value={newReview.rating}
                                onChange={(e) => setNewReview({...newReview, rating: parseInt(e.target.value)})}
                            >
                                <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
                                <option value={4}>⭐⭐⭐⭐ Good</option>
                                <option value={3}>⭐⭐⭐ Average</option>
                                <option value={2}>⭐⭐ Poor</option>
                                <option value={1}>⭐ Terrible</option>
                            </select>
                        </div>
                        
                        <div className="mb-3">
                            <label className="form-label">Title</label>
                            <input 
                                type="text"
                                className="form-control"
                                value={newReview.title}
                                onChange={(e) => setNewReview({...newReview, title: e.target.value})}
                                required
                                placeholder="Summarize your experience"
                            />
                        </div>
                        
                        <div className="mb-3">
                            <label className="form-label">Review</label>
                            <textarea 
                                className="form-control"
                                rows="4"
                                value={newReview.comment}
                                onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                                required
                                placeholder="Tell others about your experience..."
                            ></textarea>
                        </div>
                        
                        <div className="mb-3">
                            <label className="form-label">Visit Date (Optional)</label>
                            <input 
                                type="date"
                                className="form-control"
                                value={newReview.visitDate}
                                onChange={(e) => setNewReview({...newReview, visitDate: e.target.value})}
                            />
                        </div>
                        
                        <div className="d-flex gap-2">
                            <button type="submit" className="btn btn-primary" disabled={submitLoading}>
                                {submitLoading ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                        Submitting...
                                    </>
                                ) : (
                                    <>
                                        <i className="bi bi-send me-2"></i>Submit Review
                                    </>
                                )}
                            </button>
                            <button 
                                type="button" 
                                className="btn btn-secondary"
                                onClick={() => {
                                    setShowForm(false);
                                    setSubmitError('');
                                    setSubmitSuccess('');
                                }}
                            >
                                Cancel
                            </button>
                        </div>

                        {/* Success Message */}
                        {submitSuccess && (
                            <div className="alert alert-success mt-3 border-0 shadow-sm">
                                <div className="d-flex align-items-center">
                                    <i className="bi bi-check-circle-fill text-success me-2 fs-4"></i>
                                    <div>
                                        <strong>Review Submitted Successfully!</strong>
                                        <p className="mb-0 mt-1">{submitSuccess}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Error Message */}
                        {submitError && (
                            <div className="alert alert-danger mt-3 border-0">
                                <div className="d-flex align-items-center">
                                    <i className="bi bi-exclamation-triangle-fill text-danger me-2"></i>
                                    <div>
                                        <strong>Oops! Something went wrong</strong>
                                        <p className="mb-0 mt-1">{submitError}</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </form>
                </div>
            )}

            {/* Global Success Message (outside form) */}
            {!showForm && submitSuccess && (
                <div className="alert alert-success mb-4 border-0 shadow-sm">
                    <div className="d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center">
                            <i className="bi bi-check-circle-fill text-success me-2 fs-4"></i>
                            <div>
                                <strong>Thank you for your review!</strong>
                                <p className="mb-0 mt-1">Your review has been added successfully.</p>
                            </div>
                        </div>
                        <button 
                            className="btn-close"
                            onClick={() => setSubmitSuccess('')}
                        ></button>
                    </div>
                </div>
            )}

            {/* Reviews List */}
            <div className="reviews-list">
                {reviews.length === 0 ? (
                    <div className="text-center text-muted py-5">
                        <i className="bi bi-chat-square-text fs-1 mb-3"></i>
                        <p>No reviews yet. Be the first to share your experience!</p>
                    </div>
                ) : (
                    reviews.map(review => (
                        <div key={review._id} className="review-item border-bottom pb-3 mb-3">
                            <div className="d-flex justify-content-between align-items-start mb-2">
                                <div>
                                    <div className="d-flex align-items-center mb-1">
                                        <strong className="me-2">{review.userName}</strong>
                                        {review.isVerified && (
                                            <span className="badge bg-success me-2">Verified</span>
                                        )}
                                        <div className="me-2">{renderStars(review.rating)}</div>
                                    </div>
                                    <h6 className="mb-1">{review.title}</h6>
                                </div>
                                <small className="text-muted">
                                    {new Date(review.createdAt).toLocaleDateString()}
                                </small>
                            </div>
                            
                            <p className="mb-2">{review.comment}</p>
                            
                            {review.visitDate && (
                                <small className="text-muted me-3">
                                    <i className="bi bi-calendar me-1"></i>
                                    Visited: {new Date(review.visitDate).toLocaleDateString()}
                                </small>
                            )}
                            
                            <div className="d-flex align-items-center mt-2">
                                <button 
                                    className="btn btn-sm btn-outline-secondary me-2"
                                    onClick={() => markHelpful(review._id)}
                                >
                                    <i className="bi bi-hand-thumbs-up me-1"></i>
                                    Helpful ({review.helpful || 0})
                                </button>
                            </div>
                            
                            {review.adminResponse && (
                                <div className="admin-response mt-3 p-3 bg-light rounded">
                                    <strong>Response from {review.adminResponse.responder}:</strong>
                                    <p className="mb-0 mt-1">{review.adminResponse.message}</p>
                                    <small className="text-muted">
                                        {new Date(review.adminResponse.date).toLocaleDateString()}
                                    </small>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Reviews;
