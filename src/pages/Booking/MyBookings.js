import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './MyBookings.css';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, upcoming, past, cancelled
  const { user } = useAuth();
  const { showSuccess, showError } = useNotification();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchBookings();
  }, [user, navigate]);

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/bookings/my-bookings', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBookings(response.data.bookings || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      showError('Failed to load bookings');
      setLoading(false);
    }
  };

  const cancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const reason = prompt('Please provide a reason for cancellation (optional):');
      
      await axios.put(
        `http://localhost:5000/api/bookings/${bookingId}/cancel`,
        { cancellationReason: reason || 'User cancelled' },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      showSuccess('Booking cancelled successfully');
      fetchBookings(); // Refresh bookings
    } catch (error) {
      console.error('Error cancelling booking:', error);
      showError(error.response?.data?.message || 'Failed to cancel booking');
    }
  };

  const getFilteredBookings = () => {
    const now = new Date();
    
    switch (filter) {
      case 'upcoming':
        return bookings.filter(booking => {
          const bookingDate = new Date(booking.bookingDate);
          return bookingDate >= now && booking.bookingStatus !== 'Cancelled';
        });
      case 'past':
        return bookings.filter(booking => {
          const bookingDate = new Date(booking.bookingDate);
          return bookingDate < now || booking.bookingStatus === 'Completed';
        });
      case 'cancelled':
        return bookings.filter(booking => booking.bookingStatus === 'Cancelled');
      default:
        return bookings;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed':
        return '#10b981';
      case 'Pending':
        return '#f59e0b';
      case 'Cancelled':
        return '#ef4444';
      case 'Completed':
        return '#6366f1';
      case 'No-Show':
        return '#6b7280';
      default:
        return '#6b7280';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const canCancelBooking = (booking) => {
    if (booking.bookingStatus === 'Cancelled' || booking.bookingStatus === 'Completed') {
      return false;
    }
    const bookingDateTime = new Date(`${booking.bookingDate} ${booking.bookingTime}`);
    const now = new Date();
    return bookingDateTime > now;
  };

  const filteredBookings = getFilteredBookings();

  if (loading) {
    return (
      <div className="my-bookings-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading your bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="my-bookings-container">
      <div className="bookings-header">
        <h1>My Reservations</h1>
        <p className="bookings-subtitle">Manage your restaurant bookings</p>
      </div>

      <div className="filter-tabs">
        <button 
          className={filter === 'all' ? 'active' : ''} 
          onClick={() => setFilter('all')}
        >
          All ({bookings.length})
        </button>
        <button 
          className={filter === 'upcoming' ? 'active' : ''} 
          onClick={() => setFilter('upcoming')}
        >
          Upcoming
        </button>
        <button 
          className={filter === 'past' ? 'active' : ''} 
          onClick={() => setFilter('past')}
        >
          Past
        </button>
        <button 
          className={filter === 'cancelled' ? 'active' : ''} 
          onClick={() => setFilter('cancelled')}
        >
          Cancelled
        </button>
      </div>

      {filteredBookings.length === 0 ? (
        <div className="no-bookings">
          <div className="no-bookings-icon">🍽️</div>
          <h3>No bookings found</h3>
          <p>
            {filter === 'all' 
              ? "You haven't made any reservations yet" 
              : `No ${filter} bookings`}
          </p>
          <button className="browse-btn" onClick={() => navigate('/restaurants')}>
            Browse Restaurants
          </button>
        </div>
      ) : (
        <div className="bookings-grid">
          {filteredBookings.map((booking) => (
            <div key={booking._id} className="booking-card">
              <div className="booking-card-header">
                <div className="booking-restaurant-info">
                  <h3>{booking.restaurantId?.name || 'Restaurant'}</h3>
                  <p className="booking-number">Booking #{booking.bookingNumber}</p>
                </div>
                <span 
                  className="status-badge" 
                  style={{ backgroundColor: getStatusColor(booking.bookingStatus) }}
                >
                  {booking.bookingStatus}
                </span>
              </div>

              <div className="booking-details">
                <div className="detail-row">
                  <span className="detail-icon">📅</span>
                  <div className="detail-content">
                    <span className="detail-label">Date</span>
                    <span className="detail-value">{formatDate(booking.bookingDate)}</span>
                  </div>
                </div>

                <div className="detail-row">
                  <span className="detail-icon">🕐</span>
                  <div className="detail-content">
                    <span className="detail-label">Time</span>
                    <span className="detail-value">{formatTime(booking.bookingTime)}</span>
                  </div>
                </div>

                <div className="detail-row">
                  <span className="detail-icon">👥</span>
                  <div className="detail-content">
                    <span className="detail-label">Guests</span>
                    <span className="detail-value">{booking.numberOfGuests} {booking.numberOfGuests === 1 ? 'Person' : 'People'}</span>
                  </div>
                </div>

                {booking.tablePreference && booking.tablePreference !== 'Any' && (
                  <div className="detail-row">
                    <span className="detail-icon">🪑</span>
                    <div className="detail-content">
                      <span className="detail-label">Table</span>
                      <span className="detail-value">{booking.tablePreference}</span>
                    </div>
                  </div>
                )}

                {booking.occasion && booking.occasion !== 'None' && (
                  <div className="detail-row">
                    <span className="detail-icon">🎉</span>
                    <div className="detail-content">
                      <span className="detail-label">Occasion</span>
                      <span className="detail-value">{booking.occasion}</span>
                    </div>
                  </div>
                )}

                {booking.specialRequests && (
                  <div className="special-requests">
                    <span className="detail-label">Special Requests:</span>
                    <p>{booking.specialRequests}</p>
                  </div>
                )}
              </div>

              <div className="booking-card-footer">
                <div className="contact-info">
                  <p>📧 {booking.contactInfo.email}</p>
                  <p>📱 {booking.contactInfo.phone}</p>
                </div>
                
                {canCancelBooking(booking) && (
                  <button 
                    className="cancel-btn" 
                    onClick={() => cancelBooking(booking._id)}
                  >
                    Cancel Booking
                  </button>
                )}
              </div>

              {booking.restaurantId?.address && (
                <div className="restaurant-address">
                  📍 {booking.restaurantId.address}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
