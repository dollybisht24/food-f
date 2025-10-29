import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import ImageUpload from '../ImageUpload/ImageUpload';
import api from '../../services/api';
import './ReviewForm.css';

const ReviewForm = ({ itemType, itemId, onReviewSubmitted }) => {
  const { user } = useAuth();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      setError('Please login to submit a review');
      return;
    }

    if (rating === 0) {
      setError('Please select a rating');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('itemType', itemType);
      formData.append('itemId', itemId);
      formData.append('rating', rating);
      formData.append('comment', comment);
      
      images.forEach((image) => {
        formData.append('images', image);
      });

      const response = await api.post('/reviews', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setSuccess('Review submitted successfully!');
      setRating(0);
      setComment('');
      setImages([]);
      
      if (onReviewSubmitted) {
        onReviewSubmitted(response.data.data);
      }

      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="review-form-container">
      <h3>Write a Review</h3>
      
      {error && <div className="review-error">{error}</div>}
      {success && <div className="review-success">{success}</div>}

      <form onSubmit={handleSubmit} className="review-form">
        <div className="rating-input">
          <label>Your Rating *</label>
          <div className="stars-input">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={`star ${star <= (hoverRating || rating) ? 'filled' : ''}`}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
              >
                ★
              </span>
            ))}
          </div>
        </div>

        <div className="comment-input">
          <label>Your Review</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your experience..."
            rows="4"
            maxLength="500"
          />
          <span className="char-count">{comment.length}/500</span>
        </div>

        <ImageUpload onImagesChange={setImages} maxImages={5} />

        <button type="submit" className="submit-review-btn" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Review'}
        </button>
      </form>
    </div>
  );
};

export default ReviewForm;
