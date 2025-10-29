import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useNotification } from '../../context/NotificationContext';
import api from '../../services/api';
import FoodCard from '../../components/FoodCard/FoodCard';
import './HomeEnhanced.css';

const HomeEnhanced = () => {
  const navigate = useNavigate();
  const [foods, setFoods] = useState([]);
  const [filteredFoods, setFilteredFoods] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTime, setSelectedTime] = useState('both');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  const { addToCart } = useCart();
  const { showSuccess } = useNotification();

  // Hero carousel images
  const carouselImages = [
    {
      url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200',
      title: 'Delicious Food Delivered',
      subtitle: 'Order from the best restaurants near you'
    },
    {
      url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200',
      title: 'Fresh & Tasty Pizza',
      subtitle: 'Hot pizzas delivered to your doorstep'
    },
    {
      url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200',
      title: 'Healthy Salads',
      subtitle: 'Nutritious meals for a healthy lifestyle'
    },
    {
      url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200',
      title: 'Breakfast Delights',
      subtitle: 'Start your day with a delicious breakfast'
    }
  ];

  // Cuisine categories
  const cuisines = [
    { name: 'All', icon: '🍽️', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400' },
    { name: 'Indian', icon: '🍛', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400' },
    { name: 'Italian', icon: '🍕', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400' },
    { name: 'Chinese', icon: '🥡', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400' },
    { name: 'Continental', icon: '🥗', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400' },
    { name: 'American', icon: '🍔', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
    { name: 'Mexican', icon: '🌮', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400' },
    { name: 'Japanese', icon: '🍱', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400' }
  ];

  // Food categories
  const categories = [
    { name: 'All', icon: '🍽️' },
    { name: 'Pizza', icon: '🍕' },
    { name: 'Burger', icon: '🍔' },
    { name: 'Chinese', icon: '🥡' },
    { name: 'Biryani', icon: '🍛' },
    { name: 'Dessert', icon: '🍰' },
    { name: 'Beverage', icon: '🥤' },
    { name: 'Salad', icon: '🥗' },
    { name: 'Pasta', icon: '🍝' },
    { name: 'Sandwich', icon: '🥪' },
    { name: 'Ice Cream', icon: '🍦' }
  ];

  useEffect(() => {
    fetchFoods();
    fetchRestaurants();
    
    // Auto-detect theme based on time
    const hour = new Date().getHours();
    if (hour >= 18 || hour < 6) {
      setIsDarkMode(true);
      setSelectedTime('night');
    } else {
      setSelectedTime('day');
    }
  }, []);

  useEffect(() => {
    // Auto-slide carousel
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [carouselImages.length]);

  const fetchFoods = async () => {
    try {
      const response = await api.get('/foods');
      setFoods(response.data.data);
      setFilteredFoods(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching foods:', error);
      setLoading(false);
    }
  };

  const fetchRestaurants = async () => {
    try {
      const response = await api.get('/restaurants');
      setRestaurants(response.data.data);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    }
  };

  const filterFoods = useCallback(() => {
    let filtered = foods;

    // Category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(food =>
        food.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Time filter
    if (selectedTime !== 'both') {
      filtered = filtered.filter(food =>
        food.availableTime === selectedTime || food.availableTime === 'both'
      );
    }

    // Cuisine filter
    if (selectedCuisine !== 'All') {
      filtered = filtered.filter(food =>
        food.category.toLowerCase().includes(selectedCuisine.toLowerCase())
      );
    }

    setFilteredFoods(filtered);
  }, [foods, selectedCategory, selectedTime, selectedCuisine]);

  useEffect(() => {
    filterFoods();
  }, [filterFoods]);

  const handleAddToCart = (food) => {
    addToCart(food);
    showSuccess(`${food.name} added to cart!`);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.body.classList.toggle('dark-mode');
  };

  const getRecommendedFoods = () => {
    return foods
      .filter(food => food.rating >= 4.5)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 6);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading delicious food...</p>
      </div>
    );
  }

  return (
    <div className={`home-enhanced ${isDarkMode ? 'dark' : 'light'}`}>
      {/* Hero Carousel */}
      <div className="hero-carousel">
        {carouselImages.map((slide, index) => (
          <div
            key={index}
            className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.url})` }}
          >
            <div className="carousel-overlay"></div>
            <div className="carousel-content">
              <h1 className="carousel-title">{slide.title}</h1>
              <p className="carousel-subtitle">{slide.subtitle}</p>
              {/* search removed: navbar now handles location search */}
            </div>
          </div>
        ))}
        
        {/* Carousel indicators */}
        <div className="carousel-indicators">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>

        {/* Theme toggle */}
        <button className="theme-toggle" onClick={toggleTheme}>
          {isDarkMode ? '☀️' : '🌙'}
        </button>
      </div>

      {/* Time Filter */}
      <div className="time-filter-section">
        <div className="container">
          <h2>What do you want to eat?</h2>
          <div className="time-filters">
            <button
              className={`time-btn ${selectedTime === 'day' ? 'active' : ''}`}
              onClick={() => setSelectedTime('day')}
            >
              🌞 Day Foods
            </button>
            <button
              className={`time-btn ${selectedTime === 'both' ? 'active' : ''}`}
              onClick={() => setSelectedTime('both')}
            >
              🍽️ All Foods
            </button>
            <button
              className={`time-btn ${selectedTime === 'night' ? 'active' : ''}`}
              onClick={() => setSelectedTime('night')}
            >
              🌙 Night Foods
            </button>
          </div>
        </div>
      </div>

      {/* Cuisine Categories */}
      <div className="cuisine-section">
        <div className="container">
          <h2>Explore Cuisines</h2>
          <div className="cuisine-grid">
            {cuisines.map((cuisine) => (
              <div
                key={cuisine.name}
                className={`cuisine-card ${selectedCuisine === cuisine.name ? 'active' : ''}`}
                onClick={() => {
                  if (cuisine.name === 'All') {
                    setSelectedCuisine('All');
                  } else {
                    navigate(`/category/${cuisine.name.toLowerCase()}`);
                  }
                }}
                style={{ backgroundImage: `url(${cuisine.image})` }}
              >
                <div className="cuisine-overlay"></div>
                <div className="cuisine-content">
                  <span className="cuisine-icon">{cuisine.icon}</span>
                  <h3>{cuisine.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="category-section">
        <div className="container">
          <h2>Food Categories</h2>
          <div className="category-scroll">
            {categories.map((cat) => (
              <button
                key={cat.name}
                className={`category-btn ${selectedCategory === cat.name ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.name)}
              >
                <span className="category-icon">{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recommended Section */}
      {getRecommendedFoods().length > 0 && (
        <div className="recommended-section">
          <div className="container">
            <h2>⭐ Highly Recommended</h2>
            <p className="section-subtitle">Top rated dishes loved by our customers</p>
            <div className="food-grid">
              {getRecommendedFoods().map((food) => (
                <FoodCard
                  key={food._id}
                  food={food}
                  onAddToCart={() => handleAddToCart(food)}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* All Foods */}
      <div className="foods-section">
        <div className="container">
          <div className="section-header">
            <h2>
              {selectedCategory !== 'All' ? selectedCategory : 'All Foods'}
              {selectedTime !== 'both' && ` - ${selectedTime === 'day' ? 'Day' : 'Night'} Menu`}
            </h2>
            <p className="results-count">{filteredFoods.length} items found</p>
          </div>
          
          {filteredFoods.length === 0 ? (
            <div className="no-results">
              <h3>😕 No items found</h3>
              <p>Try adjusting your filters or search query</p>
            </div>
          ) : (
            <div className="food-grid">
              {filteredFoods.map((food) => (
                <FoodCard
                  key={food._id}
                  food={food}
                  onAddToCart={() => handleAddToCart(food)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Top Restaurants */}
      <div className="restaurants-preview">
        <div className="container">
          <div className="section-header">
            <h2>🏆 Top Restaurants</h2>
            <Link to="/restaurants" className="view-all-link">View All →</Link>
          </div>
          <div className="restaurant-grid">
            {restaurants.slice(0, 4).map((restaurant) => (
              <Link to={`/restaurant/${restaurant._id}`} key={restaurant._id} className="restaurant-card">
                <div className="restaurant-image">
                  <img src={restaurant.image} alt={restaurant.name} />
                  <div className="restaurant-badge">{restaurant.rating} ⭐</div>
                </div>
                <div className="restaurant-info">
                  <h3>{restaurant.name}</h3>
                  <p className="restaurant-cuisine">{restaurant.cuisineType || restaurant.cuisine?.join(', ')}</p>
                  <p className="restaurant-location">📍 {restaurant.location.city}</p>
                  <div className="restaurant-meta">
                    <span>{restaurant.deliveryTime}</span>
                    <span className="price-range">{restaurant.priceRange}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeEnhanced;
