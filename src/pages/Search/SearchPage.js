import React from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchPage.css';

const SearchPage = () => {
  const navigate = useNavigate();

  return (
    <div className="search-page">
      <div className="search-hero">
        <h1>🔍 Find Your Favorite Food</h1>
        <p>Use the location search in the navigation bar to discover restaurants and dishes near you</p>
      </div>
      
      <div className="search-info-card">
        <div className="info-icon">📍</div>
        <h2>Search by Location</h2>
        <p>Click the <strong>"Search Location"</strong> button in the navigation bar above to:</p>
        <ul className="feature-list">
          <li>🗺️ Find restaurants in your area</li>
          <li>🍕 Discover popular dishes near you</li>
          <li>⭐ See ratings and reviews</li>
          <li>🚀 Get instant results</li>
        </ul>
        <button className="cta-button" onClick={() => navigate('/')}>
          Explore Restaurants
        </button>
      </div>
    </div>
  );
};

export default SearchPage;
