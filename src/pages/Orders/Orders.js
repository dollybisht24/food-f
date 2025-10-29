import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderAPI } from '../../services/api';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await orderAPI.getAll();
      setOrders(response.data.data);
      setError(null);
    } catch (err) {
      setError('Failed to load orders');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    const statusMap = {
      'Pending': 'status-pending',
      'Confirmed': 'status-confirmed',
      'Preparing': 'status-preparing',
      'Out for Delivery': 'status-delivery',
      'Delivered': 'status-delivered',
      'Cancelled': 'status-cancelled'
    };
    return statusMap[status] || '';
  };

  const getStatusIcon = (status) => {
    const iconMap = {
      'Pending': '⏳',
      'Confirmed': '✅',
      'Preparing': '👨‍🍳',
      'Out for Delivery': '🚚',
      'Delivered': '🎉',
      'Cancelled': '❌'
    };
    return iconMap[status] || '📦';
  };

  if (loading) {
    return (
      <div className="orders-page page">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders-page page">
        <div className="container">
          <div className="error-message">{error}</div>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="orders-page page">
        <div className="container">
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <h3 className="empty-state-title">No orders yet</h3>
            <p className="empty-state-text">Start ordering delicious food!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page page">
      <div className="container">
        <h1 className="page-title">My Orders</h1>

        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card card">
              <div className="order-header">
                <div>
                  <h3 className="order-number">Order #{order.orderNumber}</h3>
                  <p className="order-date">
                    {new Date(order.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
                <div className={`order-status ${getStatusClass(order.orderStatus)}`}>
                  {getStatusIcon(order.orderStatus)} {order.orderStatus}
                </div>
              </div>

              <div className="order-items">
                {order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    <img src={item.image} alt={item.name} className="order-item-image" />
                    <div className="order-item-details">
                      <h4>{item.name}</h4>
                      <p>📍 {item.restaurantName}</p>
                      <p>Qty: {item.quantity}</p>
                    </div>
                    <div className="order-item-price">
                      ₹{item.price * item.quantity}
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-footer">
                <div className="delivery-address">
                  <h4>📍 Delivery Address</h4>
                  <p>
                    {order.deliveryAddress.street}, {order.deliveryAddress.city}
                    {order.deliveryAddress.state && `, ${order.deliveryAddress.state}`}
                    {order.deliveryAddress.zipCode && ` - ${order.deliveryAddress.zipCode}`}
                  </p>
                  <p>📞 {order.deliveryAddress.phone}</p>
                </div>
                <div className="order-total">
                  <h4>Total Amount</h4>
                  <p className="total-amount">₹{order.totalAmount.toFixed(2)}</p>
                </div>
              </div>

              {order.orderStatus !== 'Delivered' && order.orderStatus !== 'Cancelled' && (
                <div className="order-actions">
                  <button 
                    className="track-order-btn"
                    onClick={() => navigate(`/orders/track/${order._id}`)}
                  >
                    🚚 Track Order
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Orders;
