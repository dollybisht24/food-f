import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useNotification } from '../../context/NotificationContext';
import api from '../../services/api';
import FoodCard from '../../components/FoodCard/FoodCard';
import './LocationDiscoverPage.css';

const LocationDiscoverPage = () => {
  const { locationId } = useParams();
  const location = useLocation();
  const [locationData, setLocationData] = useState(location.state?.location || null);
  const [restaurants, setRestaurants] = useState([]);
  const [popularFoods, setPopularFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    radius: 5,
    sortBy: 'distance',
    cuisine: '',
    priceRange: '',
    minRating: 0
  });

  const { addToCart } = useCart();
  const { showSuccess } = useNotification();

  const fetchLocationData = useCallback(async () => {
    try {
      setLoading(true);
      
      // Fetch location discover data
      const response = await api.get(`/locations/${locationId}/discover`, {
        params: filters
      });

      const data = response.data.data;
      
      if (!locationData && data.location) {
        setLocationData(data.location);
      }
      
      setRestaurants(data.restaurants || []);
      setPopularFoods(data.popularFoods || []);
    } catch (error) {
      console.error('Error fetching location data:', error);
    } finally {
      setLoading(false);
    }
  }, [locationId, filters, locationData]);

  useEffect(() => {
    fetchLocationData();
  }, [fetchLocationData]);

  const handleAddToCart = (food) => {
    addToCart(food);
    showSuccess(`${food.name} added to cart!`);
  };

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  if (loading && !locationData) {
    return (
      <div className="location-discover-loading">
        <div className="loading-spinner"></div>
        <p>Loading location data...</p>
      </div>
    );
  }

  return (
    <div className="location-discover-page">
      {/* Hero Section */}
      <div className="location-hero">
        <div className="location-hero-content container">
          <div className="location-hero-text">
            <h1 className="location-title">
              <span className="location-pin">📍</span>
              {locationData?.displayName || 'Location'}
            </h1>
            <p className="location-subtitle">
              {locationData?.area && `${locationData.area}, `}
              {locationData?.city}, {locationData?.state}
            </p>
            {locationData?.landmark && (
              <p className="location-landmark">
                🗺️ Near {locationData.landmark}
              </p>
            )}
          </div>
          <div className="location-stats">
            <div className="stat-card">
              <span className="stat-icon">🏪</span>
              <div>
                <div className="stat-value">{restaurants.length}</div>
                <div className="stat-label">Restaurants</div>
              </div>
            </div>
            <div className="stat-card">
              <span className="stat-icon">🍽️</span>
              <div>
                <div className="stat-value">{popularFoods.length}</div>
                <div className="stat-label">Dishes</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container location-discover-content">
        {/* Filters Section */}
        <div className="filters-section">
          <div className="filter-group">
            <label>Radius:</label>
            <select 
              value={filters.radius} 
              onChange={(e) => updateFilter('radius', Number(e.target.value))}
            >
              <option value={2}>2 km</option>
              <option value={5}>5 km</option>
              <option value={10}>10 km</option>
              <option value={15}>15 km</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Sort By:</label>
            <select 
              value={filters.sortBy} 
              onChange={(e) => updateFilter('sortBy', e.target.value)}
            >
              <option value="distance">Distance</option>
              <option value="rating">Rating</option>
              <option value="popularity">Popularity</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Min Rating:</label>
            <select 
              value={filters.minRating} 
              onChange={(e) => updateFilter('minRating', Number(e.target.value))}
            >
              <option value={0}>All</option>
              <option value={3}>3+ ⭐</option>
              <option value={4}>4+ ⭐</option>
              <option value={4.5}>4.5+ ⭐</option>
            </select>
          </div>
        </div>

        {/* Popular Foods Section */}
        {popularFoods.length > 0 && (
          <section className="popular-foods-section">
            <h2 className="section-title">
              <span>🔥</span> Popular Dishes Near You
            </h2>
            <div className="foods-grid">
              {popularFoods.map((item) => (
                <FoodCard 
                  key={item.food._id} 
                  food={item.food} 
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </section>
        )}

        {/* Restaurants Section */}
        <section className="restaurants-section">
          <h2 className="section-title">
            <span>🏪</span> Restaurants in {locationData?.displayName}
          </h2>
          
          {loading ? (
            <div className="loading-state">
              <div className="loading-spinner"></div>
              <p>Finding restaurants...</p>
            </div>
          ) : restaurants.length > 0 ? (
            <div className="restaurants-grid">
              {restaurants.map((restaurant) => (
                <Link 
                  key={restaurant._id} 
                  to={`/restaurant/${restaurant._id}`}
                  className="restaurant-card"
                >
                  <div className="restaurant-image">
                    <img 
                      src={restaurant.image || 'https://via.placeholder.com/400x250'} 
                      alt={restaurant.name}
                    />
                    <div className="distance-badge">
                      📍 {restaurant.distance}
                    </div>
                  </div>
                  <div className="restaurant-info">
                    <h3 className="restaurant-name">{restaurant.name}</h3>
                    <p className="restaurant-cuisine">
                      {restaurant.cuisine?.join(', ') || 'Multi-Cuisine'}
                    </p>
                    <div className="restaurant-meta">
                      <span className="rating">
                        ⭐ {restaurant.rating?.toFixed(1) || 'New'}
                      </span>
                      <span className="delivery-time">
                        ⏱️ {restaurant.deliveryTime || '30-40'} mins
                      </span>
                      <span className="price-range">
                        💰 {restaurant.priceRange || '$$'}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <div className="no-results-icon">🔍</div>
              <h3>No restaurants found</h3>
              <p>Try adjusting your filters or increasing the radius</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default LocationDiscoverPage;
