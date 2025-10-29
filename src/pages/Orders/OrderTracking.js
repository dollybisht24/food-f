import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './OrderTracking.css';

const OrderTracking = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [estimatedTime, setEstimatedTime] = useState(30);

  const statusSteps = [
    { key: 'Pending', label: 'Order Placed', icon: '📝', description: 'Your order has been received' },
    { key: 'Confirmed', label: 'Confirmed', icon: '✅', description: 'Restaurant confirmed your order' },
    { key: 'Preparing', label: 'Preparing', icon: '👨‍🍳', description: 'Your food is being prepared' },
    { key: 'Out for Delivery', label: 'On the Way', icon: '🛵', description: 'Delivery partner is on the way' },
    { key: 'Delivered', label: 'Delivered', icon: '🎉', description: 'Order delivered successfully' }
  ];

  useEffect(() => {
    fetchOrderDetails();
    const interval = setInterval(() => {
      fetchOrderDetails();
    }, 10000); // Refresh every 10 seconds

    return () => clearInterval(interval);
  }, [orderId]);

  useEffect(() => {
    if (order) {
      calculateEstimatedTime();
    }
  }, [order]);

  const fetchOrderDetails = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(
        `http://localhost:5000/api/orders/${orderId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setOrder(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching order:', error);
      setLoading(false);
    }
  };

  const calculateEstimatedTime = () => {
    const statusTimes = {
      'Pending': 30,
      'Confirmed': 25,
      'Preparing': 20,
      'Out for Delivery': 15,
      'Delivered': 0
    };
    setEstimatedTime(statusTimes[order.orderStatus] || 30);
  };

  const getCurrentStepIndex = () => {
    if (!order) return 0;
    return statusSteps.findIndex(step => step.key === order.orderStatus);
  };

  const getProgressPercentage = () => {
    const currentIndex = getCurrentStepIndex();
    return ((currentIndex + 1) / statusSteps.length) * 100;
  };

  if (loading) {
    return (
      <div className="tracking-loading">
        <div className="spinner"></div>
        <p>Loading order details...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="tracking-error">
        <h2>Order not found</h2>
        <button onClick={() => navigate('/orders')}>Back to Orders</button>
      </div>
    );
  }

  const currentStepIndex = getCurrentStepIndex();

  return (
    <div className="order-tracking-page">
      <div className="tracking-container">
        {/* Header */}
        <div className="tracking-header">
          <button className="back-btn" onClick={() => navigate('/orders')}>
            ← Back to Orders
          </button>
          <h1>Track Your Order</h1>
          <p className="order-id">Order ID: #{order.orderNumber}</p>
        </div>

        {/* Estimated Time Card */}
        <div className="estimated-time-card">
          <div className="time-icon">⏱️</div>
          <div className="time-info">
            <h2>
              {order.orderStatus === 'Delivered' 
                ? 'Order Delivered!' 
                : `Arriving in ${estimatedTime} mins`}
            </h2>
            <p>
              {order.orderStatus === 'Delivered'
                ? 'Thank you for ordering with us!'
                : 'Your delicious food is on its way'}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="progress-section">
          <div className="progress-bar-container">
            <div 
              className="progress-bar-fill" 
              style={{ width: `${getProgressPercentage()}%` }}
            ></div>
          </div>
          <p className="progress-text">
            {Math.round(getProgressPercentage())}% Complete
          </p>
        </div>

        {/* Status Steps */}
        <div className="status-timeline">
          {statusSteps.map((step, index) => {
            const isCompleted = index <= currentStepIndex;
            const isCurrent = index === currentStepIndex;

            return (
              <div 
                key={step.key} 
                className={`timeline-step ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`}
              >
                <div className="step-line"></div>
                <div className="step-icon-wrapper">
                  <div className="step-icon">{step.icon}</div>
                  {isCompleted && <div className="check-mark">✓</div>}
                </div>
                <div className="step-content">
                  <h3>{step.label}</h3>
                  <p>{step.description}</p>
                  {isCurrent && (
                    <span className="current-badge">Current Status</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Details */}
        <div className="order-details-section">
          <h2>Order Details</h2>
          <div className="order-info-grid">
            <div className="info-card">
              <div className="info-icon">📦</div>
              <div className="info-content">
                <p className="info-label">Order Number</p>
                <p className="info-value">{order.orderNumber}</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">💰</div>
              <div className="info-content">
                <p className="info-label">Total Amount</p>
                <p className="info-value">₹{order.totalAmount}</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">🏪</div>
              <div className="info-content">
                <p className="info-label">Restaurant</p>
                <p className="info-value">{order.items[0]?.foodId?.restaurantId?.name || 'Restaurant'}</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">📍</div>
              <div className="info-content">
                <p className="info-label">Delivery Address</p>
                <p className="info-value">{order.deliveryAddress}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="order-items-section">
          <h2>Items in Your Order</h2>
          <div className="items-list">
            {order.items.map((item, index) => (
              <div key={index} className="order-item-card">
                <div className="item-image">
                  <img 
                    src={item.foodId?.image || 'https://via.placeholder.com/80'} 
                    alt={item.foodId?.name} 
                  />
                </div>
                <div className="item-details">
                  <h4>{item.foodId?.name}</h4>
                  <p className="item-quantity">Quantity: {item.quantity}</p>
                </div>
                <div className="item-price">
                  ₹{item.price * item.quantity}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Partner Info (if out for delivery) */}
        {order.orderStatus === 'Out for Delivery' && (
          <div className="delivery-partner-section">
            <h2>Delivery Partner</h2>
            <div className="partner-card">
              <div className="partner-avatar">🧑‍💼</div>
              <div className="partner-info">
                <h3>Delivery Partner</h3>
                <p>On the way to your location</p>
              </div>
              <button className="call-btn">📞 Call</button>
            </div>
          </div>
        )}

        {/* Help Section */}
        <div className="help-section">
          <h3>Need Help?</h3>
          <div className="help-buttons">
            <button className="help-btn">
              <span>💬</span> Chat Support
            </button>
            <button className="help-btn">
              <span>📞</span> Call Support
            </button>
            {order.orderStatus !== 'Delivered' && order.orderStatus !== 'Cancelled' && (
              <button className="help-btn danger">
                <span>❌</span> Cancel Order
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
