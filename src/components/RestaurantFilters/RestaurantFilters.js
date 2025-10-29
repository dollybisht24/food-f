import React, { useState } from 'react';
import './RestaurantFilters.css';

const RestaurantFilters = ({ onFilterChange, onSortChange }) => {
  const [selectedCuisines, setSelectedCuisines] = useState([]);
  const [priceRange, setPriceRange] = useState('all');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('popularity');
  const [isExpanded, setIsExpanded] = useState(false);

  // Available cuisines
  const cuisines = [
    'Indian', 'Chinese', 'Italian', 'Mexican', 'Thai',
    'Japanese', 'Continental', 'Fast Food', 'Street Food',
    'South Indian', 'North Indian', 'Biryani', 'Desserts'
  ];

  // Handle cuisine toggle
  const toggleCuisine = (cuisine) => {
    const newCuisines = selectedCuisines.includes(cuisine)
      ? selectedCuisines.filter(c => c !== cuisine)
      : [...selectedCuisines, cuisine];
    
    setSelectedCuisines(newCuisines);
    applyFilters(newCuisines, priceRange, minRating);
  };

  // Handle price range change
  const handlePriceChange = (range) => {
    setPriceRange(range);
    applyFilters(selectedCuisines, range, minRating);
  };

  // Handle rating change
  const handleRatingChange = (rating) => {
    setMinRating(rating);
    applyFilters(selectedCuisines, priceRange, rating);
  };

  // Handle sort change
  const handleSortChange = (sort) => {
    setSortBy(sort);
    onSortChange(sort);
  };

  // Apply all filters
  const applyFilters = (cuisines, price, rating) => {
    onFilterChange({
      cuisines,
      priceRange: price,
      minRating: rating
    });
  };

  // Clear all filters
  const clearFilters = () => {
    setSelectedCuisines([]);
    setPriceRange('all');
    setMinRating(0);
    setSortBy('popularity');
    onFilterChange({
      cuisines: [],
      priceRange: 'all',
      minRating: 0
    });
    onSortChange('popularity');
  };

  const activeFiltersCount = 
    selectedCuisines.length + 
    (priceRange !== 'all' ? 1 : 0) + 
    (minRating > 0 ? 1 : 0);

  return (
    <div className="restaurant-filters">
      {/* Quick Filters Bar */}
      <div className="filters-bar">
        {/* Sort Dropdown */}
        <div className="filter-group">
          <label className="filter-label">Sort by:</label>
          <select 
            className="filter-select"
            value={sortBy}
            onChange={(e) => handleSortChange(e.target.value)}
          >
            <option value="popularity">Popularity</option>
            <option value="rating">Rating: High to Low</option>
            <option value="deliveryTime">Delivery Time</option>
            <option value="costLowToHigh">Cost: Low to High</option>
            <option value="costHighToLow">Cost: High to Low</option>
          </select>
        </div>

        {/* Rating Filter */}
        <div className="filter-group">
          <label className="filter-label">Rating:</label>
          <div className="rating-buttons">
            <button
              className={`rating-btn ${minRating === 4 ? 'active' : ''}`}
              onClick={() => handleRatingChange(minRating === 4 ? 0 : 4)}
            >
              4.0+ ⭐
            </button>
            <button
              className={`rating-btn ${minRating === 3.5 ? 'active' : ''}`}
              onClick={() => handleRatingChange(minRating === 3.5 ? 0 : 3.5)}
            >
              3.5+ ⭐
            </button>
          </div>
        </div>

        {/* Price Range Filter */}
        <div className="filter-group">
          <label className="filter-label">Price:</label>
          <div className="price-buttons">
            <button
              className={`price-btn ${priceRange === '$' ? 'active' : ''}`}
              onClick={() => handlePriceChange(priceRange === '$' ? 'all' : '$')}
            >
              $
            </button>
            <button
              className={`price-btn ${priceRange === '$$' ? 'active' : ''}`}
              onClick={() => handlePriceChange(priceRange === '$$' ? 'all' : '$$')}
            >
              $$
            </button>
            <button
              className={`price-btn ${priceRange === '$$$' ? 'active' : ''}`}
              onClick={() => handlePriceChange(priceRange === '$$$' ? 'all' : '$$$')}
            >
              $$$
            </button>
          </div>
        </div>

        {/* More Filters Toggle */}
        <button 
          className="more-filters-btn"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <span>🔍 Cuisines</span>
          {activeFiltersCount > 0 && (
            <span className="filters-count">{activeFiltersCount}</span>
          )}
          <span className={`arrow ${isExpanded ? 'up' : 'down'}`}>▼</span>
        </button>

        {/* Clear Filters */}
        {activeFiltersCount > 0 && (
          <button className="clear-filters-btn" onClick={clearFilters}>
            ✕ Clear All
          </button>
        )}
      </div>

      {/* Expanded Filters Panel */}
      {isExpanded && (
        <div className="filters-panel">
          <div className="filters-panel-content">
            <h3 className="filters-panel-title">Filter by Cuisine</h3>
            <div className="cuisine-grid">
              {cuisines.map(cuisine => (
                <button
                  key={cuisine}
                  className={`cuisine-chip ${selectedCuisines.includes(cuisine) ? 'active' : ''}`}
                  onClick={() => toggleCuisine(cuisine)}
                >
                  {cuisine}
                  {selectedCuisines.includes(cuisine) && ' ✓'}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RestaurantFilters;
