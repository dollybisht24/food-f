import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import './ReviewList.css';

const ReviewList = ({ itemType, itemId }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchReviews();
  }, [itemType, itemId]);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/reviews/${itemType}/${itemId}`);
      setReviews(response.data.data.reviews || []);
      setStats(response.data.data.stats || null);
    } catch (err) {
      console.error('Failed to fetch reviews:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (loading) {
    return <div className="reviews-loading">Loading reviews...</div>;
  }

  return (
    <div className="review-list-container">
      {stats && stats.totalReviews > 0 && (
        <div className="reviews-stats">
          <div className="avg-rating">
            <div className="rating-number">{stats.averageRating.toFixed(1)}</div>
            <div className="rating-stars">
              {'⭐'.repeat(Math.round(stats.averageRating))}
            </div>
            <div className="total-reviews">{stats.totalReviews} reviews</div>
          </div>
        </div>
      )}

      <div className="reviews-list">
        {reviews.length === 0 ? (
          <div className="no-reviews">
            <p>No reviews yet. Be the first to review!</p>
          </div>
        ) : (
          reviews.map((review) => (
            <div key={review._id} className="review-card">
              <div className="review-header">
                <div className="reviewer-info">
                  <div className="reviewer-avatar">
                    {review.userName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="reviewer-name">{review.userName}</div>
                    <div className="review-date">{formatDate(review.createdAt)}</div>
                  </div>
                </div>
                <div className="review-rating">
                  {'⭐'.repeat(review.rating)}
                </div>
              </div>

              {review.comment && (
                <p className="review-comment">{review.comment}</p>
              )}

              {review.images && review.images.length > 0 && (
                <div className="review-images">
                  {review.images.map((img, index) => (
                    <img
                      key={index}
                      src={`http://localhost:5000${img}`}
                      alt={`Review ${index + 1}`}
                      className="review-image"
                    />
                  ))}
                </div>
              )}

              {review.isVerifiedPurchase && (
                <div className="verified-badge">✓ Verified Purchase</div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ReviewList;
