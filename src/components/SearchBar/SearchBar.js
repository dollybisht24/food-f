import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './SearchBar.css';

const SearchBar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [cities, setCities] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [searchResults, setSearchResults] = useState({
    restaurants: [],
    foods: [],
    avgDeliveryTime: '30-40 mins'
  });
  const [filters, setFilters] = useState({
    cuisine: 'all',
    minRating: '',
    priceRange: '',
    sortBy: 'rating'
  });
  const [loading, setLoading] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  // Fetch popular cities on mount
  useEffect(() => {
    fetchCities();
  }, []);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchCities = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/search/cities');
      setCities(response.data.data);
    } catch (error) {
      console.error('Error fetching cities:', error);
    }
  };

  // Fetch suggestions as user types
  const fetchSuggestions = async (query) => {
    if (!query || query.length < 2) {
      setSuggestions([]);
      return;
    }

    try {
      const response = await axios.get(`http://localhost:5000/api/search/suggestions?query=${query}`);
      setSuggestions(response.data.suggestions);
      setShowSuggestions(true);
    } catch (error) {
      console.error('Error fetching suggestions:', error);
    }
  };

  // Handle search input change
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    fetchSuggestions(value);
  };

  // Handle suggestion click
  const handleSuggestionClick = (suggestion) => {
    if (suggestion.type === 'city') {
      setLocation(suggestion.value);
      setSearchQuery('');
    } else if (suggestion.type === 'cuisine') {
      setFilters({ ...filters, cuisine: suggestion.value });
      setSearchQuery('');
    } else {
      setSearchQuery(suggestion.value);
    }
    setShowSuggestions(false);
    performSearch(suggestion.value, suggestion.type === 'city' ? suggestion.value : location);
  };

  // Perform search
  const performSearch = async (keyword = searchQuery, loc = location) => {
    if (!keyword && !loc) {
      return;
    }

    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (keyword) params.append('keyword', keyword);
      if (loc) params.append('location', loc);
      if (filters.cuisine && filters.cuisine !== 'all') params.append('cuisine', filters.cuisine);
      if (filters.minRating) params.append('minRating', filters.minRating);
      if (filters.priceRange) params.append('priceRange', filters.priceRange);
      if (filters.sortBy) params.append('sortBy', filters.sortBy);

      const response = await axios.get(`http://localhost:5000/api/search?${params.toString()}`);
      
      setSearchResults({
        restaurants: response.data.data.restaurants,
        foods: response.data.data.foods,
        avgDeliveryTime: response.data.avgDeliveryTime
      });
      setShowResults(true);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle search submit
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setShowSuggestions(false);
    performSearch();
  };

  // Handle filter change
  const handleFilterChange = (filterName, value) => {
    const newFilters = { ...filters, [filterName]: value };
    setFilters(newFilters);
    if (showResults) {
      performSearch(searchQuery, location);
    }
  };

  // Clear search
  const clearSearch = () => {
    setSearchQuery('');
    setLocation('');
    setShowResults(false);
    setSearchResults({ restaurants: [], foods: [], avgDeliveryTime: '30-40 mins' });
    setFilters({ cuisine: 'all', minRating: '', priceRange: '', sortBy: 'rating' });
  };

  return (
    <div className="search-bar-container">
      {/* Search Form */}
      <form onSubmit={handleSearchSubmit} className="search-form" ref={searchRef}>
        <div className="search-inputs">
          {/* Location Input */}
          <div className="search-input-group location-input">
            <span className="input-icon">📍</span>
            <input
              type="text"
              placeholder="Enter city (Delhi, Mumbai, Bangalore...)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="search-input"
            />
          </div>

          {/* Search Input */}
          <div className="search-input-group main-search">
            <span className="input-icon">🔍</span>
            <input
              type="text"
              placeholder="Search for restaurants, cuisines, or dishes..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="search-input"
            />
            {searchQuery && (
              <button type="button" onClick={() => setSearchQuery('')} className="clear-btn">
                ✕
              </button>
            )}
          </div>

          {/* Search Button */}
          <button type="submit" className="search-btn">
            Search
          </button>
        </div>

        {/* Suggestions Dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <div className="suggestions-dropdown">
            {suggestions.map((suggestion, index) => (
              <div
                key={index}
                className="suggestion-item"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                <span className="suggestion-icon">
                  {suggestion.type === 'city' ? '📍' : 
                   suggestion.type === 'cuisine' ? '🍽️' : '🏪'}
                </span>
                <span className="suggestion-text">{suggestion.label}</span>
              </div>
            ))}
          </div>
        )}
      </form>

      {/* Popular Cities */}
      {!showResults && cities.length > 0 && (
        <div className="popular-cities">
          <h3>🌆 Popular Cities</h3>
          <div className="cities-grid">
            {cities.slice(0, 6).map((city, index) => (
              <div
                key={index}
                className="city-card"
                onClick={() => {
                  setLocation(city.name);
                  performSearch('', city.name);
                }}
              >
                <div className="city-name">{city.name}</div>
                <div className="city-stats">
                  <span>🏪 {city.restaurantCount} restaurants</span>
                  <span>⭐ {city.avgRating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search Results */}
      {showResults && (
        <div className="search-results">
          {/* Results Header */}
          <div className="results-header">
            <div className="results-info">
              <h2>
                {searchResults.restaurants.length > 0 
                  ? `${searchResults.restaurants.length} restaurants found`
                  : 'No restaurants found'}
                {location && ` in ${location}`}
              </h2>
              <p className="delivery-time">
                🚚 Avg delivery time: {searchResults.avgDeliveryTime}
              </p>
            </div>
            <button onClick={clearSearch} className="clear-results-btn">
              ✕ Clear Search
            </button>
          </div>

          {/* Filters */}
          <div className="filters-bar">
            <select
              value={filters.cuisine}
              onChange={(e) => handleFilterChange('cuisine', e.target.value)}
              className="filter-select"
            >
              <option value="all">All Cuisines</option>
              <option value="Indian">Indian</option>
              <option value="Chinese">Chinese</option>
              <option value="Italian">Italian</option>
              <option value="Continental">Continental</option>
              <option value="American">American</option>
              <option value="Mexican">Mexican</option>
            </select>

            <select
              value={filters.minRating}
              onChange={(e) => handleFilterChange('minRating', e.target.value)}
              className="filter-select"
            >
              <option value="">All Ratings</option>
              <option value="4.5">4.5+ ⭐</option>
              <option value="4.0">4.0+ ⭐</option>
              <option value="3.5">3.5+ ⭐</option>
            </select>

            <select
              value={filters.priceRange}
              onChange={(e) => handleFilterChange('priceRange', e.target.value)}
              className="filter-select"
            >
              <option value="">All Prices</option>
              <option value="$">$ - Budget</option>
              <option value="$$">$$ - Moderate</option>
              <option value="$$$">$$$ - Premium</option>
            </select>

            <select
              value={filters.sortBy}
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              className="filter-select"
            >
              <option value="rating">Sort by Rating</option>
              <option value="deliveryTime">Delivery Time</option>
              <option value="name">Name</option>
            </select>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Searching restaurants...</p>
            </div>
          )}

          {/* Restaurant Cards */}
          {!loading && searchResults.restaurants.length > 0 && (
            <div className="restaurants-grid">
              {searchResults.restaurants.map((restaurant) => (
                <div
                  key={restaurant._id}
                  className="restaurant-result-card"
                  onClick={() => navigate(`/restaurants/${restaurant._id}`)}
                >
                  <div className="restaurant-image">
                    <img src={restaurant.image} alt={restaurant.name} />
                    <div className="restaurant-badge">{restaurant.priceRange}</div>
                  </div>
                  <div className="restaurant-info">
                    <h3>{restaurant.name}</h3>
                    <p className="restaurant-cuisines">
                      {restaurant.cuisine.slice(0, 3).join(', ')}
                    </p>
                    <div className="restaurant-meta">
                      <span className="rating">⭐ {restaurant.rating}</span>
                      <span className="reviews">({restaurant.totalReviews} reviews)</span>
                      <span className="delivery-time">🚚 {restaurant.deliveryTime}</span>
                    </div>
                    <p className="restaurant-location">
                      📍 {restaurant.location.address}, {restaurant.location.city}
                    </p>
                    <div className="restaurant-features">
                      {restaurant.features.slice(0, 3).map((feature, idx) => (
                        <span key={idx} className="feature-tag">{feature}</span>
                      ))}
                    </div>
                    <button className="order-now-btn">Order Now</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!loading && searchResults.restaurants.length === 0 && (
            <div className="empty-results">
              <div className="empty-icon">🔍</div>
              <h3>No restaurants found in this area</h3>
              <p>Try searching for a different location or cuisine</p>
              <button onClick={clearSearch} className="try-again-btn">
                Try Different Search
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
