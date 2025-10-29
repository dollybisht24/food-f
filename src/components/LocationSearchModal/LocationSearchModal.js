import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { useSearch } from '../../context/SearchContext';
import './LocationSearchModal.css';

const LocationSearchModal = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { setSelectedLocation } = useSearch();

  // Load recent searches from localStorage
  useEffect(() => {
    const recent = JSON.parse(localStorage.getItem('recentLocationSearches') || '[]');
    setRecentSearches(recent);
  }, []);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current.focus(), 100);
    }
  }, [isOpen]);

  // Search locations with debounce
  useEffect(() => {
    if (searchQuery.trim().length < 2) {
      setLocations([]);
      return;
    }

    const timeoutId = setTimeout(async () => {
      setLoading(true);
      try {
        const response = await api.get(`/locations/search`, {
          params: { q: searchQuery, limit: 10 }
        });
        setLocations(response.data.data || []);
      } catch (error) {
        console.error('Error searching locations:', error);
        setLocations([]);
      } finally {
        setLoading(false);
      }
    }, 300); // 300ms debounce

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  // Handle location selection
  const handleLocationSelect = (location) => {
    // Save to recent searches
    const recent = [location, ...recentSearches.filter(l => l._id !== location._id)].slice(0, 5);
    localStorage.setItem('recentLocationSearches', JSON.stringify(recent));
    setRecentSearches(recent);

    // Set the selected location in app context so results panel updates
    try {
      setSelectedLocation(location);
    } catch (err) {
      // fallback to navigation for older flows
      navigate(`/location/${location._id}/discover`, { state: { location } });
    }
    onClose();
  };

  // Clear search
  const handleClear = () => {
    setSearchQuery('');
    setLocations([]);
  };

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="location-modal-overlay" onClick={onClose}>
      <div className="location-modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="location-modal-header">
          <h2 className="location-modal-title">
            <span className="location-icon">📍</span>
            Search Location
          </h2>
          <button className="location-modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* Search Input */}
        <div className="location-search-container">
          <div className="location-search-input-wrapper">
            <span className="search-icon">🔍</span>
            <input
              ref={inputRef}
              type="text"
              className="location-search-input"
              placeholder="Search for area, street name, landmark..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="clear-search-btn" onClick={handleClear}>
                ✕
              </button>
            )}
          </div>

          {/* Loading indicator */}
          {loading && (
            <div className="location-loading">
              <div className="spinner"></div>
              <span>Searching locations...</span>
            </div>
          )}

          {/* Search Results */}
          {!loading && locations.length > 0 && (
            <div className="location-results">
              <h3 className="results-title">Search Results</h3>
              <ul className="location-list">
                {locations.map((location) => (
                  <li
                    key={location._id}
                    className="location-item"
                    onClick={() => handleLocationSelect(location)}
                  >
                    <div className="location-item-icon">📍</div>
                    <div className="location-item-details">
                      <h4 className="location-name">{location.displayName}</h4>
                      <p className="location-address">
                        {location.area && `${location.area}, `}
                        {location.city}, {location.state}
                      </p>
                      <div className="location-meta">
                        <span className="location-badge">
                          🏪 {location.restaurantCount || 0} Restaurants
                        </span>
                        {location.landmark && (
                          <span className="location-landmark">
                            🗺️ {location.landmark}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="location-arrow">→</div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* No Results */}
          {!loading && searchQuery.length >= 2 && locations.length === 0 && (
            <div className="no-results">
              <div className="no-results-icon">🔍</div>
              <h3>No locations found</h3>
              <p>Try searching with different keywords</p>
            </div>
          )}

          {/* Recent Searches */}
          {!searchQuery && recentSearches.length > 0 && (
            <div className="recent-searches">
              <h3 className="results-title">
                <span>🕐</span> Recent Searches
              </h3>
              <ul className="location-list">
                {recentSearches.map((location) => (
                  <li
                    key={location._id}
                    className="location-item recent-item"
                    onClick={() => handleLocationSelect(location)}
                  >
                    <div className="location-item-icon">🕐</div>
                    <div className="location-item-details">
                      <h4 className="location-name">{location.displayName}</h4>
                      <p className="location-address">
                        {location.area && `${location.area}, `}
                        {location.city}
                      </p>
                    </div>
                    <div className="location-arrow">→</div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Popular Locations */}
          {!searchQuery && recentSearches.length === 0 && (
            <div className="popular-locations">
              <h3 className="results-title">
                <span>⭐</span> Popular Locations
              </h3>
              <div className="popular-grid">
                <div className="popular-card" onClick={() => setSearchQuery('Connaught Place')}>
                  <div className="popular-icon">🏛️</div>
                  <span>Connaught Place</span>
                </div>
                <div className="popular-card" onClick={() => setSearchQuery('Koramangala')}>
                  <div className="popular-icon">🌆</div>
                  <span>Koramangala</span>
                </div>
                <div className="popular-card" onClick={() => setSearchQuery('Bandra West')}>
                  <div className="popular-icon">🌴</div>
                  <span>Bandra West</span>
                </div>
                <div className="popular-card" onClick={() => setSearchQuery('Indiranagar')}>
                  <div className="popular-icon">🏙️</div>
                  <span>Indiranagar</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Help Text */}
        <div className="location-modal-footer">
          <p className="footer-text">
            💡 <strong>Tip:</strong> Search by area, landmark, or popular locations to discover nearby restaurants and cuisines
          </p>
        </div>
      </div>
    </div>
  );
};

export default LocationSearchModal;
