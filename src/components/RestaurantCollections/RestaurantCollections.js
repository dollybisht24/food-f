import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './RestaurantCollections.css';

const RestaurantCollections = () => {
  const [selectedCollection, setSelectedCollection] = useState(null);

  // Mock collections data
  const collections = [
    {
      id: 1,
      name: 'Top Rated',
      description: 'Best restaurants with 4.5+ ratings',
      image: '⭐',
      color: '#ffd700',
      count: 156,
      restaurants: [
        { id: 1, name: 'The Grand Restaurant', rating: 4.8, cuisine: 'Multi-Cuisine', price: '$$$', delivery: '30 min' },
        { id: 2, name: 'Spice Garden', rating: 4.7, cuisine: 'Indian', price: '$$', delivery: '25 min' },
        { id: 3, name: 'Pizza Paradise', rating: 4.9, cuisine: 'Italian', price: '$$', delivery: '20 min' }
      ]
    },
    {
      id: 2,
      name: 'Fast Delivery',
      description: 'Get your food in 30 mins or less',
      image: '⚡',
      color: '#ff9800',
      count: 89,
      restaurants: [
        { id: 4, name: 'Quick Bites Express', rating: 4.3, cuisine: 'Fast Food', price: '$', delivery: '15 min' },
        { id: 5, name: 'Burger Hub', rating: 4.5, cuisine: 'American', price: '$$', delivery: '20 min' }
      ]
    },
    {
      id: 3,
      name: 'Budget Friendly',
      description: 'Great food without breaking the bank',
      image: '💰',
      color: '#4caf50',
      count: 203,
      restaurants: [
        { id: 6, name: 'Street Food Corner', rating: 4.2, cuisine: 'Street Food', price: '$', delivery: '35 min' },
        { id: 7, name: 'Desi Dhaba', rating: 4.4, cuisine: 'North Indian', price: '$', delivery: '28 min' }
      ]
    },
    {
      id: 4,
      name: 'New Openings',
      description: 'Recently opened restaurants',
      image: '✨',
      color: '#9c27b0',
      count: 42,
      restaurants: [
        { id: 8, name: 'Modern Kitchen', rating: 4.6, cuisine: 'Continental', price: '$$$', delivery: '40 min' },
        { id: 9, name: 'Fusion Delight', rating: 4.5, cuisine: 'Fusion', price: '$$', delivery: '32 min' }
      ]
    },
    {
      id: 5,
      name: 'Pure Veg',
      description: 'Only vegetarian restaurants',
      image: '🥗',
      color: '#8bc34a',
      count: 127,
      restaurants: [
        { id: 10, name: 'Green Leaf Restaurant', rating: 4.6, cuisine: 'Vegetarian', price: '$$', delivery: '30 min' },
        { id: 11, name: 'Veg Paradise', rating: 4.7, cuisine: 'South Indian', price: '$', delivery: '25 min' }
      ]
    },
    {
      id: 6,
      name: 'Luxury Dining',
      description: 'Premium restaurants for special occasions',
      image: '👑',
      color: '#e91e63',
      count: 34,
      restaurants: [
        { id: 12, name: 'Royal Palace', rating: 4.9, cuisine: 'Fine Dining', price: '$$$$', delivery: '50 min' },
        { id: 13, name: 'The Elite Club', rating: 4.8, cuisine: 'European', price: '$$$$', delivery: '45 min' }
      ]
    },
    {
      id: 7,
      name: 'Late Night',
      description: 'Open past midnight',
      image: '🌙',
      color: '#3f51b5',
      count: 67,
      restaurants: [
        { id: 14, name: 'Night Owl Cafe', rating: 4.4, cuisine: 'Cafe', price: '$$', delivery: '35 min' },
        { id: 15, name: '24/7 Kitchen', rating: 4.3, cuisine: 'Multi-Cuisine', price: '$', delivery: '30 min' }
      ]
    },
    {
      id: 8,
      name: 'Trending Now',
      description: 'Most ordered restaurants this week',
      image: '🔥',
      color: '#f44336',
      count: 98,
      restaurants: [
        { id: 16, name: 'Hot & Spicy', rating: 4.6, cuisine: 'Chinese', price: '$$', delivery: '28 min' },
        { id: 17, name: 'Biryani House', rating: 4.8, cuisine: 'Biryani', price: '$$', delivery: '30 min' }
      ]
    },
    {
      id: 9,
      name: 'Healthy Food',
      description: 'Nutritious and balanced meals',
      image: '🥙',
      color: '#00bcd4',
      count: 56,
      restaurants: [
        { id: 18, name: 'Fit Kitchen', rating: 4.5, cuisine: 'Health Food', price: '$$$', delivery: '35 min' },
        { id: 19, name: 'Salad Bar', rating: 4.4, cuisine: 'Salads', price: '$$', delivery: '25 min' }
      ]
    },
    {
      id: 10,
      name: 'Dessert Paradise',
      description: 'Satisfy your sweet cravings',
      image: '🍰',
      color: '#ff5722',
      count: 73,
      restaurants: [
        { id: 20, name: 'Sweet Treats', rating: 4.7, cuisine: 'Desserts', price: '$$', delivery: '22 min' },
        { id: 21, name: 'Ice Cream Factory', rating: 4.8, cuisine: 'Ice Cream', price: '$', delivery: '18 min' }
      ]
    }
  ];

  const handleCollectionClick = (collection) => {
    setSelectedCollection(collection);
  };

  const handleBackToCollections = () => {
    setSelectedCollection(null);
  };

  return (
    <div className="restaurant-collections">
      <div className="collections-container">
        {!selectedCollection ? (
          <>
            {/* Header */}
            <div className="collections-header">
              <h1>🎯 Restaurant Collections</h1>
              <p>Explore curated restaurants, cafes, pubs, and bars based on trends</p>
            </div>

            {/* Collections Grid */}
            <div className="collections-grid">
              {collections.map(collection => (
                <div
                  key={collection.id}
                  className="collection-card"
                  onClick={() => handleCollectionClick(collection)}
                  style={{ '--accent-color': collection.color }}
                >
                  <div className="collection-image">
                    <div className="collection-icon">{collection.image}</div>
                    <div className="collection-overlay">
                      <span className="view-text">View All →</span>
                    </div>
                  </div>
                  <div className="collection-info">
                    <h3 className="collection-name">{collection.name}</h3>
                    <p className="collection-description">{collection.description}</p>
                    <div className="collection-count">
                      <span className="count-badge">{collection.count} places</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats Section */}
            <div className="stats-section">
              <div className="stat-card">
                <div className="stat-icon">🏪</div>
                <div className="stat-content">
                  <div className="stat-number">1,200+</div>
                  <div className="stat-label">Restaurants</div>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">📍</div>
                <div className="stat-content">
                  <div className="stat-number">50+</div>
                  <div className="stat-label">Locations</div>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">⭐</div>
                <div className="stat-content">
                  <div className="stat-number">4.5+</div>
                  <div className="stat-label">Avg Rating</div>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">🍽️</div>
                <div className="stat-content">
                  <div className="stat-number">25+</div>
                  <div className="stat-label">Cuisines</div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Collection Detail View */}
            <div className="collection-detail">
              <button className="back-btn" onClick={handleBackToCollections}>
                ← Back to Collections
              </button>

              <div className="detail-header" style={{ '--accent-color': selectedCollection.color }}>
                <div className="detail-icon">{selectedCollection.image}</div>
                <div className="detail-info">
                  <h1>{selectedCollection.name}</h1>
                  <p>{selectedCollection.description}</p>
                  <div className="detail-meta">
                    <span className="meta-item">
                      <span className="meta-icon">🏪</span>
                      {selectedCollection.count} restaurants
                    </span>
                  </div>
                </div>
              </div>

              <div className="restaurants-list">
                {selectedCollection.restaurants.map(restaurant => (
                  <Link
                    key={restaurant.id}
                    to={`/restaurant/${restaurant.id}`}
                    className="restaurant-item"
                  >
                    <div className="restaurant-image-placeholder">
                      🍽️
                    </div>
                    <div className="restaurant-details">
                      <h3 className="restaurant-name">{restaurant.name}</h3>
                      <div className="restaurant-meta">
                        <span className="cuisine">{restaurant.cuisine}</span>
                        <span className="separator">•</span>
                        <span className="price">{restaurant.price}</span>
                      </div>
                      <div className="restaurant-stats">
                        <span className="rating">
                          ⭐ {restaurant.rating}
                        </span>
                        <span className="separator">•</span>
                        <span className="delivery">
                          🚀 {restaurant.delivery}
                        </span>
                      </div>
                    </div>
                    <div className="restaurant-action">
                      <span className="view-menu">View Menu →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default RestaurantCollections;
