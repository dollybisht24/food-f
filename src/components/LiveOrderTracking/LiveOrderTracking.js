import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './LiveOrderTracking.css';

const LiveOrderTracking = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [currentStatus, setCurrentStatus] = useState('confirmed');
  const [deliveryPartner, setDeliveryPartner] = useState(null);
  const [estimatedTime, setEstimatedTime] = useState(30);

  // Order status steps
  const statusSteps = [
    { 
      id: 'confirmed', 
      label: 'Order Confirmed', 
      icon: '✓', 
      description: 'Your order has been confirmed',
      time: '0 min'
    },
    { 
      id: 'preparing', 
      label: 'Preparing Food', 
      icon: '👨‍🍳', 
      description: 'Restaurant is preparing your order',
      time: '10-15 min'
    },
    { 
      id: 'ready', 
      label: 'Ready for Pickup', 
      icon: '📦', 
      description: 'Food is ready, waiting for delivery partner',
      time: '15-20 min'
    },
    { 
      id: 'picked_up', 
      label: 'Out for Delivery', 
      icon: '🚚', 
      description: 'On the way to your location',
      time: '20-30 min'
    },
    { 
      id: 'delivered', 
      label: 'Delivered', 
      icon: '✅', 
      description: 'Enjoy your meal!',
      time: '30 min'
    }
  ];

  useEffect(() => {
    // Mock order data
    const mockOrder = {
      id: orderId || 'ORD123456',
      restaurant: {
        name: 'Pizza Paradise',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200',
        phone: '+91 98765 43210'
      },
      items: [
        { name: 'Margherita Pizza', quantity: 2, price: 299 },
        { name: 'Garlic Bread', quantity: 1, price: 99 }
      ],
      subtotal: 697,
      deliveryFee: 40,
      tax: 36.85,
      total: 773.85,
      deliveryAddress: '123, Street Name, City - 400001',
      paymentMethod: 'Online (UPI)',
      orderTime: new Date(),
      estimatedDelivery: new Date(Date.now() + 30 * 60000)
    };

    const mockPartner = {
      name: 'Rajesh Kumar',
      phone: '+91 98765 12345',
      vehicle: 'Bike',
      rating: 4.8,
      deliveries: 1250,
      photo: '🚴'
    };

    setOrder(mockOrder);
    setDeliveryPartner(mockPartner);

    // Simulate status progression
    const statusProgression = ['confirmed', 'preparing', 'ready', 'picked_up', 'delivered'];
    let currentIndex = 0;

    const interval = setInterval(() => {
      if (currentIndex < statusProgression.length - 1) {
        currentIndex++;
        setCurrentStatus(statusProgression[currentIndex]);
        setEstimatedTime(Math.max(0, 30 - (currentIndex * 7)));
      } else {
        clearInterval(interval);
      }
    }, 10000); // Change status every 10 seconds for demo

    return () => clearInterval(interval);
  }, [orderId]);

  const getStepStatus = (stepId) => {
    const currentIndex = statusSteps.findIndex(s => s.id === currentStatus);
    const stepIndex = statusSteps.findIndex(s => s.id === stepId);
    
    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'active';
    return 'pending';
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-IN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (!order) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading order details...</p>
      </div>
    );
  }

  return (
    <div className="live-order-tracking">
      <div className="tracking-container">
        {/* Header */}
        <div className="tracking-header">
          <div className="estimated-time">
            <div className="time-badge">
              <span className="time-icon">⏱️</span>
              <div className="time-info">
                <span className="time-label">Estimated Delivery</span>
                <span className="time-value">{estimatedTime} minutes</span>
              </div>
            </div>
          </div>
          <p className="order-id">Order ID: {order.id}</p>
        </div>

        {/* Status Timeline */}
        <div className="status-timeline">
          <h2 className="timeline-title">Order Status</h2>
          <div className="timeline">
            {statusSteps.map((step, index) => {
              const status = getStepStatus(step.id);
              return (
                <div key={step.id} className={`timeline-step ${status}`}>
                  <div className="step-connector">
                    {index > 0 && <div className="connector-line"></div>}
                  </div>
                  <div className="step-marker">
                    <div className="marker-icon">{step.icon}</div>
                    {status === 'active' && (
                      <div className="pulse-ring"></div>
                    )}
                  </div>
                  <div className="step-content">
                    <h3 className="step-label">{step.label}</h3>
                    <p className="step-description">{step.description}</p>
                    <span className="step-time">{step.time}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Delivery Partner Info */}
        {currentStatus === 'picked_up' && deliveryPartner && (
          <div className="delivery-partner-card">
            <h3 className="card-title">Your Delivery Partner</h3>
            <div className="partner-info">
              <div className="partner-avatar">{deliveryPartner.photo}</div>
              <div className="partner-details">
                <h4 className="partner-name">{deliveryPartner.name}</h4>
                <div className="partner-meta">
                  <span className="meta-item">
                    ⭐ {deliveryPartner.rating}
                  </span>
                  <span className="meta-divider">•</span>
                  <span className="meta-item">
                    {deliveryPartner.deliveries} deliveries
                  </span>
                </div>
              </div>
              <a 
                href={`tel:${deliveryPartner.phone}`} 
                className="call-partner-btn"
                aria-label="Call delivery partner"
              >
                📞 Call
              </a>
            </div>
            <div className="live-tracking">
              <button className="track-on-map-btn">
                📍 Track on Map
              </button>
            </div>
          </div>
        )}

        {/* Restaurant Info */}
        <div className="restaurant-card">
          <div className="restaurant-header">
            <img 
              src={order.restaurant.image} 
              alt={order.restaurant.name}
              className="restaurant-image"
            />
            <div className="restaurant-info">
              <h3 className="restaurant-name">{order.restaurant.name}</h3>
              <a 
                href={`tel:${order.restaurant.phone}`}
                className="restaurant-phone"
              >
                📞 {order.restaurant.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="order-items-card">
          <h3 className="card-title">Order Items</h3>
          <div className="items-list">
            {order.items.map((item, index) => (
              <div key={index} className="item-row">
                <div className="item-details">
                  <span className="item-quantity">{item.quantity}x</span>
                  <span className="item-name">{item.name}</span>
                </div>
                <span className="item-price">₹{item.price}</span>
              </div>
            ))}
          </div>

          <div className="price-breakdown">
            <div className="price-row">
              <span>Subtotal</span>
              <span>₹{order.subtotal}</span>
            </div>
            <div className="price-row">
              <span>Delivery Fee</span>
              <span>₹{order.deliveryFee}</span>
            </div>
            <div className="price-row">
              <span>Taxes</span>
              <span>₹{order.tax.toFixed(2)}</span>
            </div>
            <div className="price-row total">
              <span>Total</span>
              <span>₹{order.total}</span>
            </div>
          </div>
        </div>

        {/* Delivery Address */}
        <div className="delivery-info-card">
          <h3 className="card-title">Delivery Details</h3>
          <div className="info-row">
            <span className="info-icon">📍</span>
            <div className="info-content">
              <span className="info-label">Delivery Address</span>
              <span className="info-value">{order.deliveryAddress}</span>
            </div>
          </div>
          <div className="info-row">
            <span className="info-icon">💳</span>
            <div className="info-content">
              <span className="info-label">Payment Method</span>
              <span className="info-value">{order.paymentMethod}</span>
            </div>
          </div>
          <div className="info-row">
            <span className="info-icon">🕐</span>
            <div className="info-content">
              <span className="info-label">Ordered At</span>
              <span className="info-value">{formatTime(order.orderTime)}</span>
            </div>
          </div>
        </div>

        {/* Help Section */}
        <div className="help-section">
          <button className="help-btn">
            <span className="btn-icon">❓</span>
            Need Help?
          </button>
          <button className="cancel-btn">
            <span className="btn-icon">✕</span>
            Cancel Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default LiveOrderTracking;
