import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSearch } from '../../context/SearchContext';
import api from '../../services/api';
import './LocationResultsPanel.css';

const LocationResultsPanel = () => {
  const navigate = useNavigate();
  const { selectedLocation } = useSearch();
  const [restaurants, setRestaurants] = useState([]);
  const [popularFoods, setPopularFoods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!selectedLocation) {
      setRestaurants([]);
      setPopularFoods([]);
      return;
    }

    const fetchResults = async () => {
      setLoading(true);
      setError(null);
      try {
        const locQuery = selectedLocation.displayName || selectedLocation.city || selectedLocation.name;
        const res = await api.get('/restaurants', { params: { location: locQuery } });
        const data = res.data.data || [];
        // Expected API returns { restaurants: [], popularFoods: [] }
        if (res.data.restaurants || res.data.popularFoods) {
          setRestaurants(res.data.restaurants || []);
          setPopularFoods(res.data.popularFoods || []);
        } else {
          // backward compatibility: whole data array is restaurants
          setRestaurants(data);
          setPopularFoods([]);
        }
      } catch (err) {
        setError('Error fetching restaurants for this location');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [selectedLocation]);

  if (!selectedLocation) return null;

  return (
    <div className="location-results-panel">
      <div className="container">
        <h2 className="results-heading">Restaurants in {selectedLocation.displayName || selectedLocation.city}</h2>

        {loading && <div className="lr-loading">Loading restaurants...</div>}
        {error && <div className="lr-error">{error}</div>}

        {!loading && !error && (
          <>
            <div className="restaurants-grid">
              {restaurants.map((r) => (
                <div 
                  className="restaurant-card" 
                  key={r._id}
                  onClick={() => navigate(`/restaurants/${r._id}`)}
                >
                  <div className="restaurant-img">
                    <img src={r.image || 'https://via.placeholder.com/400x250'} alt={r.name} />
                  </div>
                  <div className="restaurant-body">
                    <h3 className="restaurant-name">{r.name}</h3>
                    <p className="restaurant-location">{r.location?.area || r.location?.city || r.address || ''}</p>
                    <div className="restaurant-meta">
                      <span className="rating">⭐ {r.rating?.toFixed(1) || 'New'}</span>
                      <span className="cuisine">{(r.cuisine || []).join(', ') || 'Multi-cuisine'}</span>
                      <span className="price">{r.priceRange || '$$'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {popularFoods.length > 0 && (
              <div className="popular-foods">
                <h3>Popular Dishes</h3>
                <div className="foods-grid">
                  {popularFoods.map((f) => (
                    <div 
                      className="food-card" 
                      key={f._id}
                      onClick={() => navigate(`/food/${f._id}`)}
                    >
                      <img src={f.image || 'https://via.placeholder.com/200'} alt={f.name} />
                      <div className="food-body">
                        <h4>{f.name}</h4>
                        <div className="food-meta">
                          <span className="price">₹{f.price || f.actualPrice || '—'}</span>
                          <span className="rating">⭐ {f.rating?.toFixed(1) || '—'}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default LocationResultsPanel;
