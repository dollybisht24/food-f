import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { restaurantAPI, foodAPI } from '../../services/api';
import FoodCard from '../../components/FoodCard/FoodCard';
import ReviewForm from '../../components/ReviewForm/ReviewForm';
import ReviewList from '../../components/ReviewList/ReviewList';
import Map from '../../components/Map/Map';
import './RestaurantDetails.css';

const RestaurantDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [restaurant, setRestaurant] = useState(null);
  const [foods, setFoods] = useState([]);
  const [activeTab, setActiveTab] = useState('menu');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurantDetails();
    fetchRestaurantFoods();
  }, [id]);

  const fetchRestaurantDetails = async () => {
    try {
      const response = await restaurantAPI.getById(id);
      setRestaurant(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching restaurant:', error);
      setLoading(false);
    }
  };

  const fetchRestaurantFoods = async () => {
    try {
      const response = await foodAPI.getAll();
      const allFoods = response.data.data || [];
      const restaurantFoods = allFoods.filter(
        food => food.restaurantId?._id === id || food.restaurantId === id
      );
      setFoods(restaurantFoods);
    } catch (error) {
      console.error('Error fetching foods:', error);
    }
  };

  const handleBookTable = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/restaurants/${id}` } });
      return;
    }
    navigate(`/booking/${id}`);
  };

  const handleOrderNow = () => {
    if (foods.length > 0) {
      navigate(`/food/${foods[0]._id}`);
    }
  };

  if (loading) {
    return (
      <div className="restaurant-details-loading">
        <div className="spinner"></div>
        <p>Loading restaurant details...</p>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="restaurant-not-found">
        <h2>Restaurant not found</h2>
        <button onClick={() => navigate('/restaurants')}>Back to Restaurants</button>
      </div>
    );
  }

  return (
    <div className="restaurant-details-page">
      {/* Hero Section */}
      <div className="restaurant-hero" style={{ backgroundImage: `url(${restaurant.image})` }}>
        <div className="hero-overlay">
          <div className="container">
            <button className="back-button" onClick={() => navigate('/restaurants')}>
              ← Back
            </button>
            <div className="hero-content">
              <h1 className="restaurant-name">{restaurant.name}</h1>
              <p className="restaurant-cuisine">{restaurant.cuisine.join(', ')}</p>
              <div className="restaurant-meta-info">
                <span className="meta-badge">
                  ⭐ {restaurant.rating.toFixed(1)} ({restaurant.totalReviews} reviews)
                </span>
                <span className="meta-badge">📍 {restaurant.location.city}</span>
                <span className="meta-badge">💰 {restaurant.priceRange}</span>
                <span className="meta-badge">⏱️ {restaurant.deliveryTime}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <div className="container">
          <div className="action-buttons">
            <button className="action-btn primary" onClick={handleOrderNow}>
              🛒 Order Now
            </button>
            {restaurant.acceptsBooking && (
              <button className="action-btn secondary" onClick={handleBookTable}>
                🍽️ Book a Table
              </button>
            )}
            <button className="action-btn outline">
              ❤️ Save
            </button>
            <button className="action-btn outline">
              📤 Share
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="tabs-section">
        <div className="container">
          <div className="tabs-nav">
            <button 
              className={`tab-btn ${activeTab === 'menu' ? 'active' : ''}`}
              onClick={() => setActiveTab('menu')}
            >
              📋 Menu
            </button>
            <button 
              className={`tab-btn ${activeTab === 'about' ? 'active' : ''}`}
              onClick={() => setActiveTab('about')}
            >
              ℹ️ About
            </button>
            <button 
              className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              ⭐ Reviews
            </button>
            <button 
              className={`tab-btn ${activeTab === 'location' ? 'active' : ''}`}
              onClick={() => setActiveTab('location')}
            >
              📍 Location
            </button>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="container">
        <div className="tab-content">
          {/* Menu Tab */}
          {activeTab === 'menu' && (
            <div className="menu-section">
              <h2 className="section-title">Our Menu ({foods.length} items)</h2>
              {foods.length === 0 ? (
                <div className="empty-menu">
                  <p>No menu items available</p>
                </div>
              ) : (
                <div className="menu-grid">
                  {foods.map(food => (
                    <FoodCard key={food._id} food={food} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* About Tab */}
          {activeTab === 'about' && (
            <div className="about-section">
              <div className="about-content">
                <div className="about-main">
                  <h2 className="section-title">About {restaurant.name}</h2>
                  <p className="restaurant-description">{restaurant.description}</p>

                  {restaurant.popularDishes && restaurant.popularDishes.length > 0 && (
                    <div className="popular-dishes">
                      <h3>🌟 Popular Dishes</h3>
                      <div className="dishes-list">
                        {restaurant.popularDishes.map((dish, index) => (
                          <span key={index} className="dish-tag">{dish}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="features-grid">
                    <h3>✨ Features & Amenities</h3>
                    <div className="features-list">
                      {restaurant.features.map((feature, index) => (
                        <div key={index} className="feature-item">
                          <span className="feature-icon">✓</span>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {restaurant.ambience && (
                    <div className="ambience-section">
                      <h3>🎭 Ambience</h3>
                      <p className="ambience-type">{restaurant.ambience}</p>
                    </div>
                  )}
                </div>

                <div className="about-sidebar">
                  <div className="info-card">
                    <h3>📞 Contact Information</h3>
                    {restaurant.phone && (
                      <div className="info-item">
                        <span className="info-label">Phone:</span>
                        <a href={`tel:${restaurant.phone}`}>{restaurant.phone}</a>
                      </div>
                    )}
                    {restaurant.email && (
                      <div className="info-item">
                        <span className="info-label">Email:</span>
                        <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>
                      </div>
                    )}
                    {restaurant.website && (
                      <div className="info-item">
                        <span className="info-label">Website:</span>
                        <a href={restaurant.website} target="_blank" rel="noopener noreferrer">
                          Visit Website
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="info-card">
                    <h3>🕐 Opening Hours</h3>
                    <div className="hours-info">
                      <div className="info-item">
                        <span className="info-label">Opens:</span>
                        <span>{restaurant.openTime}</span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">Closes:</span>
                        <span>{restaurant.closeTime}</span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">Available:</span>
                        <span className="availability-badge">
                          {restaurant.availableTime === 'both' ? 'Day & Night' : restaurant.availableTime}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="info-card">
                    <h3>💵 Pricing</h3>
                    <div className="pricing-info">
                      <p className="price-range">{restaurant.priceRange}</p>
                      <p className="price-description">Average cost for two</p>
                      {restaurant.deliveryFee === 0 ? (
                        <p className="delivery-info">🎉 Free Delivery</p>
                      ) : (
                        <p className="delivery-info">Delivery: ₹{restaurant.deliveryFee}</p>
                      )}
                    </div>
                  </div>

                  {restaurant.tableCapacity && (
                    <div className="info-card">
                      <h3>🪑 Seating</h3>
                      <p className="capacity-info">
                        Table Capacity: {restaurant.tableCapacity} seats
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === 'reviews' && (
            <div className="reviews-section">
              <h2 className="section-title">Customer Reviews</h2>
              <ReviewForm 
                itemType="restaurant" 
                itemId={id}
                onReviewSubmitted={() => {
                  // Refresh restaurant details to update rating
                  fetchRestaurantDetails();
                }}
              />
              <ReviewList itemType="restaurant" itemId={id} />
            </div>
          )}

          {/* Location Tab */}
          {activeTab === 'location' && (
            <div className="location-section">
              <h2 className="section-title">Location & Address</h2>
              <div className="location-content">
                <div className="address-card">
                  <div className="address-icon">📍</div>
                  <div className="address-details">
                    <h3>{restaurant.name}</h3>
                    <p>{restaurant.address}</p>
                    <p>{restaurant.location.city}, {restaurant.location.state}</p>
                    <p>PIN: {restaurant.location.zipCode}</p>
                  </div>
                </div>
                
                <Map 
                  lat={restaurant.location?.coordinates?.lat || 28.6139}
                  lng={restaurant.location?.coordinates?.lng || 77.2090}
                  name={restaurant.name}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetails;
