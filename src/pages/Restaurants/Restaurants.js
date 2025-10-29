import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { restaurantAPI } from '../../services/api';
import RestaurantFilters from '../../components/RestaurantFilters/RestaurantFilters';
import './Restaurants.css';

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    cuisines: [],
    priceRange: 'all',
    minRating: 0
  });
  const [sortBy, setSortBy] = useState('popularity');
  const navigate = useNavigate();

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      const response = await restaurantAPI.getAll();
      setRestaurants(response.data.data);
      setError(null);
    } catch (err) {
      setError('Failed to load restaurants');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredRestaurants = restaurants.filter((restaurant) => {
    // Search filter
    const matchesSearch =
      restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      restaurant.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Cuisine filter
    const matchesCuisine = filters.cuisines.length === 0 || 
      filters.cuisines.some(cuisine => 
        restaurant.cuisine.some(rc => rc.toLowerCase().includes(cuisine.toLowerCase()))
      );
    
    // Price filter
    const matchesPrice = filters.priceRange === 'all' || 
      restaurant.priceRange === filters.priceRange;
    
    // Rating filter
    const matchesRating = restaurant.rating >= filters.minRating;
    
    return matchesSearch && matchesCuisine && matchesPrice && matchesRating;
  });

  // Sort restaurants
  const sortedRestaurants = [...filteredRestaurants].sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'deliveryTime':
        return parseInt(a.deliveryTime) - parseInt(b.deliveryTime);
      case 'costLowToHigh':
        const priceOrder = { '$': 1, '$$': 2, '$$$': 3 };
        return (priceOrder[a.priceRange] || 2) - (priceOrder[b.priceRange] || 2);
      case 'costHighToLow':
        const priceOrderDesc = { '$': 1, '$$': 2, '$$$': 3 };
        return (priceOrderDesc[b.priceRange] || 2) - (priceOrderDesc[a.priceRange] || 2);
      case 'popularity':
      default:
        return b.totalReviews - a.totalReviews;
    }
  });

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleSortChange = (newSort) => {
    setSortBy(newSort);
  };

  return (
    <div className="restaurants-page page">
      <div className="container">
        <h1 className="page-title">All Restaurants</h1>

        {/* Search Bar */}
        <div className="search-section">
          <div className="search-bar-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search for restaurant, cuisine or a dish..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input-page"
            />
          </div>
        </div>

        {/* Filters */}
        <RestaurantFilters 
          onFilterChange={handleFilterChange}
          onSortChange={handleSortChange}
        />

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : error ? (
          <div className="error-message">{error}</div>
        ) : sortedRestaurants.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🏪</div>
            <h3 className="empty-state-title">No restaurants found</h3>
            <p className="empty-state-text">Try adjusting your filters or search</p>
          </div>
        ) : (
          <>
            <div className="results-info">
              <p className="results-count">
                {sortedRestaurants.length} {sortedRestaurants.length === 1 ? 'restaurant' : 'restaurants'} found
              </p>
            </div>
            <div className="restaurants-grid">
              {sortedRestaurants.map((restaurant) => (
              <div key={restaurant._id} className="restaurant-card card">
                <div 
                  className="restaurant-image"
                  onClick={() => navigate(`/restaurants/${restaurant._id}`)}
                  style={{ cursor: 'pointer' }}
                >
                  <img src={restaurant.image} alt={restaurant.name} />
                  {restaurant.isOpen && <span className="badge-open">Open</span>}
                </div>
                <div className="restaurant-content">
                  <h3 
                    className="restaurant-name"
                    onClick={() => navigate(`/restaurants/${restaurant._id}`)}
                    style={{ cursor: 'pointer' }}
                  >
                    {restaurant.name}
                  </h3>
                  <p className="restaurant-description">{restaurant.description}</p>
                  <div className="restaurant-meta">
                    <span className="meta-item">
                      ⭐ {restaurant.rating.toFixed(1)} ({restaurant.totalReviews})
                    </span>
                    <span className="meta-item">📍 {restaurant.location.city}</span>
                  </div>
                  <div className="restaurant-info">
                    <span className="info-item">🍽️ {restaurant.cuisine.join(', ')}</span>
                    <span className="info-item">💰 {restaurant.priceRange}</span>
                  </div>
                  <div className="restaurant-footer">
                    <span className="delivery-time">⏱️ {restaurant.deliveryTime}</span>
                    <span className="delivery-fee">
                      {restaurant.deliveryFee === 0 ? 'Free Delivery' : `₹${restaurant.deliveryFee} delivery`}
                    </span>
                  </div>
                  <div className="restaurant-actions">
                    <button 
                      className="btn-order-now"
                      onClick={() => navigate(`/restaurants/${restaurant._id}`)}
                    >
                      🛒 Order Now
                    </button>
                    {restaurant.acceptsBooking && (
                      <button 
                        className="btn-book-now"
                        onClick={() => navigate(`/booking/${restaurant._id}`)}
                      >
                        🍽️ Book Table
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Restaurants;
