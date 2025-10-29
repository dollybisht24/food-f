import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { foodAPI } from '../../services/api';
import FoodCard from '../../components/FoodCard/FoodCard';
import './Home.css';

const Home = () => {
  const [foods, setFoods] = useState([]);
  const [filteredFoods, setFilteredFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTimeFilter, setSelectedTimeFilter] = useState('both');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    'All', 'Pizza', 'Burger', 'Biryani', 'Chinese', 'Ice Cream', 
    'Desserts', 'Beverages', 'North Indian', 'South Indian', 'Fast Food'
  ];

  useEffect(() => {
    fetchFoods();
  }, []);

  useEffect(() => {
    filterFoods();
  }, [foods, searchQuery, selectedTimeFilter, selectedCategory]);

  const fetchFoods = async () => {
    try {
      setLoading(true);
      const response = await foodAPI.getAll();
      setFoods(response.data.data);
      setError(null);
    } catch (err) {
      setError('Failed to load food items');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filterFoods = () => {
    let filtered = [...foods];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(food =>
        food.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        food.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        food.restaurantName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Time filter
    if (selectedTimeFilter !== 'both') {
      filtered = filtered.filter(food =>
        food.availableTime === selectedTimeFilter || food.availableTime === 'both'
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(food =>
        food.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    setFilteredFoods(filtered);
  };

  const handleTimeFilter = (time) => {
    setSelectedTimeFilter(time);
  };

  const handleCategoryFilter = (category) => {
    setSelectedCategory(category.toLowerCase());
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content container">
          <h1 className="hero-title">Order Delicious Food Online</h1>
          <p className="hero-subtitle">
            Discover the best food & drinks from restaurants near you
          </p>
          
          {/* Search Bar */}
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search for restaurants or dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button className="search-button">
              🔍 Search
            </button>
          </div>

          {/* Time Filters */}
          <div className="time-filters">
            <button
              className={`filter-btn ${selectedTimeFilter === 'both' ? 'active' : ''}`}
              onClick={() => handleTimeFilter('both')}
            >
              🌞🌙 All Day
            </button>
            <button
              className={`filter-btn ${selectedTimeFilter === 'day' ? 'active' : ''}`}
              onClick={() => handleTimeFilter('day')}
            >
              ☀️ Day Food
            </button>
            <button
              className={`filter-btn ${selectedTimeFilter === 'night' ? 'active' : ''}`}
              onClick={() => handleTimeFilter('night')}
            >
              🌙 Night Food
            </button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Food Categories</h2>
          <div className="categories-grid">
            {categories.map((category) => (
              <button
                key={category}
                className={`category-card ${
                  selectedCategory === category.toLowerCase() ? 'active' : ''
                }`}
                onClick={() => handleCategoryFilter(category)}
              >
                <span className="category-icon">
                  {getCategoryIcon(category)}
                </span>
                <span className="category-name">{category}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Food Items Section */}
      <section className="foods-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              {selectedCategory === 'all' ? 'All Foods' : selectedCategory}
            </h2>
            <Link to="/restaurants" className="view-all-link">
              View All Restaurants →
            </Link>
          </div>

          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
            </div>
          ) : error ? (
            <div className="error-message">{error}</div>
          ) : filteredFoods.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🍽️</div>
              <h3 className="empty-state-title">No food items found</h3>
              <p className="empty-state-text">
                Try adjusting your search or filters
              </p>
            </div>
          ) : (
            <div className="foods-grid">
              {filteredFoods.map((food) => (
                <FoodCard key={food._id} food={food} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

const getCategoryIcon = (category) => {
  const icons = {
    'All': '🍽️',
    'Pizza': '🍕',
    'Burger': '🍔',
    'Biryani': '🍛',
    'Chinese': '🥡',
    'Ice Cream': '🍦',
    'Desserts': '🍰',
    'Beverages': '🥤',
    'North Indian': '🍛',
    'South Indian': '🥘',
    'Fast Food': '🍟',
  };
  return icons[category] || '🍽️';
};

export default Home;
