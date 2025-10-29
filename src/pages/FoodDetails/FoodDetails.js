import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { foodAPI } from '../../services/api';
import { useCart } from '../../context/CartContext';
import './FoodDetails.css';

const FoodDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchFoodDetails();
  }, [id]);

  const fetchFoodDetails = async () => {
    try {
      setLoading(true);
      const response = await foodAPI.getById(id);
      setFood(response.data.data);
      setError(null);
    } catch (err) {
      setError('Failed to load food details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(food);
    }
    navigate('/cart');
  };

  if (loading) {
    return (
      <div className="food-details-page page">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !food) {
    return (
      <div className="food-details-page page">
        <div className="container">
          <div className="error-message">{error || 'Food not found'}</div>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Go Back Home
          </button>
        </div>
      </div>
    );
  }

  const getTypeIcon = () => {
    switch (food.type) {
      case 'Veg':
        return '🟢 Vegetarian';
      case 'Non-Veg':
        return '🔴 Non-Vegetarian';
      case 'Egg':
        return '🟡 Contains Egg';
      case 'Vegan':
        return '🌱 Vegan';
      default:
        return '';
    }
  };

  return (
    <div className="food-details-page page">
      <div className="container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="food-details-content">
          <div className="food-details-image">
            <img src={food.image} alt={food.name} />
            {food.isPopular && <span className="badge badge-popular">Popular</span>}
            {food.isBestseller && <span className="badge badge-bestseller">Bestseller</span>}
          </div>

          <div className="food-details-info">
            <div className="food-header">
              <h1 className="food-title">{food.name}</h1>
              <span className="food-type">{getTypeIcon()}</span>
            </div>

            <div className="food-rating">
              {food.rating > 0 && (
                <>
                  <span className="rating-stars">⭐ {food.rating.toFixed(1)}</span>
                  <span className="rating-reviews">({food.totalReviews} reviews)</span>
                </>
              )}
            </div>

            <p className="food-description-full">{food.description}</p>

            <div className="food-meta-grid">
              <div className="meta-item">
                <span className="meta-label">Category</span>
                <span className="meta-value">{food.category}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Preparation Time</span>
                <span className="meta-value">⏱️ {food.preparationTime}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Serving Size</span>
                <span className="meta-value">🍽️ {food.servingSize}</span>
              </div>
              {food.spiceLevel !== 'None' && (
                <div className="meta-item">
                  <span className="meta-label">Spice Level</span>
                  <span className="meta-value">🌶️ {food.spiceLevel}</span>
                </div>
              )}
              {food.calories > 0 && (
                <div className="meta-item">
                  <span className="meta-label">Calories</span>
                  <span className="meta-value">🔥 {food.calories} kcal</span>
                </div>
              )}
            </div>

            {food.restaurantId && (
              <div className="restaurant-info-box">
                <h3>🏪 Restaurant Details</h3>
                <p className="restaurant-name-detail">{food.restaurantId.name}</p>
                <div className="restaurant-meta">
                  <span>📍 {food.restaurantId.location?.city}</span>
                  <span>⏱️ {food.restaurantId.deliveryTime}</span>
                  {food.restaurantId.deliveryFee === 0 ? (
                    <span>🎉 Free Delivery</span>
                  ) : (
                    <span>₹{food.restaurantId.deliveryFee} delivery</span>
                  )}
                </div>
              </div>
            )}

            <div className="food-purchase">
              <div className="price-section">
                <span className="current-price">₹{food.price}</span>
                {food.originalPrice > 0 && (
                  <>
                    <span className="original-price-detail">₹{food.originalPrice}</span>
                    <span className="discount-badge">
                      {Math.round(((food.originalPrice - food.price) / food.originalPrice) * 100)}% OFF
                    </span>
                  </>
                )}
              </div>

              <div className="quantity-selector">
                <label>Quantity:</label>
                <div className="quantity-controls-detail">
                  <button
                    className="qty-btn"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    -
                  </button>
                  <span className="quantity-value">{quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                className="btn btn-primary btn-full btn-add-to-cart"
                onClick={handleAddToCart}
                disabled={!food.isAvailable}
              >
                {food.isAvailable ? `Add ${quantity} to Cart` : 'Currently Unavailable'}
              </button>
            </div>

            {food.tags && food.tags.length > 0 && (
              <div className="food-tags">
                {food.tags.map((tag, index) => (
                  <span key={index} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;
