import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import api from '../../services/api';
import './BookingPage.css';

const BookingPage = () => {
  const { restaurantId } = useParams();
  const { user } = useAuth();
  const { showSuccess, showError } = useNotification();
  const navigate = useNavigate();

  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    bookingDate: '',
    bookingTime: '',
    numberOfGuests: 2,
    specialRequests: '',
    contactName: user?.name || '',
    contactPhone: user?.phone || '',
    contactEmail: user?.email || '',
    tablePreference: 'Any',
    occasion: 'None'
  });

  useEffect(() => {
    if (restaurantId) {
      fetchRestaurant();
    }
  }, [restaurantId]);

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        contactName: user.name,
        contactPhone: user.phone,
        contactEmail: user.email
      }));
    }
  }, [user]);

  const fetchRestaurant = async () => {
    try {
      const response = await api.get(`/restaurants/${restaurantId}`);
      setRestaurant(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching restaurant:', error);
      showError('Failed to load restaurant details');
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      showError('Please login to make a booking');
      navigate('/login');
      return;
    }

    // Validate date is in future
    const selectedDate = new Date(formData.bookingDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      showError('Please select a future date');
      return;
    }

    setSubmitting(true);

    try {
      const response = await api.post('/bookings', {
        ...formData,
        restaurantId
      });

      showSuccess('Booking request submitted successfully!');
      navigate('/my-bookings');
    } catch (error) {
      console.error('Booking error:', error);
      showError(error.response?.data?.message || 'Failed to create booking');
    } finally {
      setSubmitting(false);
    }
  };

  // Get min date (today)
  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  // Get max date (3 months from now)
  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 3);
    return maxDate.toISOString().split('T')[0];
  };

  // Generate time slots
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 9; hour <= 22; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        slots.push(time);
      }
    }
    return slots;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="error-container">
        <h2>Restaurant not found</h2>
        <button onClick={() => navigate('/restaurants')}>Back to Restaurants</button>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="booking-container">
        {/* Restaurant Info */}
        <div className="restaurant-info-card">
          <div className="restaurant-image">
            <img src={restaurant.image} alt={restaurant.name} />
          </div>
          <div className="restaurant-details">
            <h2>{restaurant.name}</h2>
            <p className="cuisine">{restaurant.cuisineType || restaurant.cuisine?.join(', ')}</p>
            <p className="location">📍 {restaurant.location.address}, {restaurant.location.city}</p>
            <p className="rating">⭐ {restaurant.rating} ({restaurant.totalReviews} reviews)</p>
            <p className="hours">🕐 {restaurant.openTime} - {restaurant.closeTime}</p>
            {restaurant.phone && <p className="phone">📞 {restaurant.phone}</p>}
          </div>
        </div>

        {/* Booking Form */}
        <div className="booking-form-card">
          <h2>🍽️ Reserve a Table</h2>
          <form onSubmit={handleSubmit} className="booking-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="bookingDate">Date *</label>
                <input
                  type="date"
                  id="bookingDate"
                  name="bookingDate"
                  value={formData.bookingDate}
                  onChange={handleChange}
                  min={getMinDate()}
                  max={getMaxDate()}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="bookingTime">Time *</label>
                <select
                  id="bookingTime"
                  name="bookingTime"
                  value={formData.bookingTime}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select time</option>
                  {generateTimeSlots().map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="numberOfGuests">Number of Guests *</label>
              <select
                id="numberOfGuests"
                name="numberOfGuests"
                value={formData.numberOfGuests}
                onChange={handleChange}
                required
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="tablePreference">Table Preference</label>
                <select
                  id="tablePreference"
                  name="tablePreference"
                  value={formData.tablePreference}
                  onChange={handleChange}
                >
                  <option value="Any">Any</option>
                  <option value="Window">Window</option>
                  <option value="Indoor">Indoor</option>
                  <option value="Outdoor">Outdoor</option>
                  <option value="Private">Private Room</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="occasion">Occasion</label>
                <select
                  id="occasion"
                  name="occasion"
                  value={formData.occasion}
                  onChange={handleChange}
                >
                  <option value="None">None</option>
                  <option value="Birthday">Birthday</option>
                  <option value="Anniversary">Anniversary</option>
                  <option value="Business Meeting">Business Meeting</option>
                  <option value="Date">Date</option>
                  <option value="Family Gathering">Family Gathering</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contactName">Contact Name *</label>
              <input
                type="text"
                id="contactName"
                name="contactName"
                value={formData.contactName}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contactPhone">Phone Number *</label>
                <input
                  type="tel"
                  id="contactPhone"
                  name="contactPhone"
                  value={formData.contactPhone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contactEmail">Email</label>
                <input
                  type="email"
                  id="contactEmail"
                  name="contactEmail"
                  value={formData.contactEmail}
                  onChange={handleChange}
                  placeholder="Your email"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="specialRequests">Special Requests</label>
              <textarea
                id="specialRequests"
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                placeholder="Any special requests or dietary requirements..."
                rows="4"
              ></textarea>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => navigate(-1)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
                disabled={submitting}
              >
                {submitting ? 'Booking...' : 'Confirm Booking'}
              </button>
            </div>
          </form>

          <div className="booking-note">
            <p>📝 <strong>Note:</strong> Your booking request will be confirmed by the restaurant within 24 hours. You will receive a confirmation via email/phone.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
