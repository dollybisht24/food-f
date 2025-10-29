import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { orderAPI } from '../../services/api';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, getCartTotal } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  
  const [showCheckout, setShowCheckout] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  
  const [deliveryAddress, setDeliveryAddress] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
    landmark: ''
  });

  const deliveryFee = 40;
  const taxRate = 0.05;
  const itemsTotal = getCartTotal();
  const taxAmount = itemsTotal * taxRate;
  const totalAmount = itemsTotal + deliveryFee + taxAmount;

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(itemId, newQuantity);
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setShowCheckout(true);
  };

  const handleAddressChange = (e) => {
    setDeliveryAddress({
      ...deliveryAddress,
      [e.target.name]: e.target.value
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const orderData = {
        items: cartItems.map(item => ({
          foodId: item._id,
          name: item.name,
          image: item.image,
          price: item.price,
          quantity: item.quantity,
          restaurantId: item.restaurantId,
          restaurantName: item.restaurantName
        })),
        deliveryAddress,
        itemsTotal,
        deliveryFee,
        taxAmount,
        totalAmount,
        paymentMethod: 'Cash on Delivery'
      };

      await orderAPI.create(orderData);
      
      setSuccess(true);
      clearCart();
      
      setTimeout(() => {
        navigate('/orders');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0 && !success) {
    return (
      <div className="cart-page page">
        <div className="container">
          <div className="empty-state">
            <div className="empty-state-icon">🛒</div>
            <h3 className="empty-state-title">Your cart is empty</h3>
            <p className="empty-state-text">Add some delicious food to get started!</p>
            <button className="btn btn-primary" onClick={() => navigate('/')}>
              Browse Food
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="cart-page page">
        <div className="container">
          <div className="success-state">
            <div className="success-icon">✅</div>
            <h2>Order Placed Successfully!</h2>
            <p>Redirecting to your orders...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page page">
      <div className="container">
        <h1 className="page-title">Your Cart</h1>

        <div className="cart-content">
          <div className="cart-items-section">
            {cartItems.map((item) => (
              <div key={item._id} className="cart-item card">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                
                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-restaurant">📍 {item.restaurantName}</p>
                  <p className="cart-item-price">₹{item.price}</p>
                </div>

                <div className="cart-item-actions">
                  <div className="quantity-controls">
                    <button
                      className="qty-btn"
                      onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  
                  <p className="item-total">₹{item.price * item.quantity}</p>
                  
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item._id)}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary-section">
            <div className="cart-summary card">
              <h3 className="summary-title">Order Summary</h3>
              
              <div className="summary-row">
                <span>Items Total</span>
                <span>₹{itemsTotal.toFixed(2)}</span>
              </div>
              
              <div className="summary-row">
                <span>Delivery Fee</span>
                <span>₹{deliveryFee.toFixed(2)}</span>
              </div>
              
              <div className="summary-row">
                <span>Taxes (5%)</span>
                <span>₹{taxAmount.toFixed(2)}</span>
              </div>
              
              <div className="summary-row total-row">
                <span>Total Amount</span>
                <span>₹{totalAmount.toFixed(2)}</span>
              </div>

              {!showCheckout ? (
                <button className="btn btn-primary btn-full" onClick={handleCheckout}>
                  Proceed to Checkout
                </button>
              ) : null}
            </div>

            {showCheckout && (
              <div className="checkout-form card">
                <h3 className="summary-title">Delivery Address</h3>
                
                {error && <div className="error-message">{error}</div>}
                
                <form onSubmit={handlePlaceOrder}>
                  <div className="form-group">
                    <input
                      type="text"
                      name="street"
                      placeholder="Street Address *"
                      value={deliveryAddress.street}
                      onChange={handleAddressChange}
                      required
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-row">
                    <input
                      type="text"
                      name="city"
                      placeholder="City *"
                      value={deliveryAddress.city}
                      onChange={handleAddressChange}
                      required
                      className="form-input"
                    />
                    <input
                      type="text"
                      name="state"
                      placeholder="State"
                      value={deliveryAddress.state}
                      onChange={handleAddressChange}
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-row">
                    <input
                      type="text"
                      name="zipCode"
                      placeholder="ZIP Code"
                      value={deliveryAddress.zipCode}
                      onChange={handleAddressChange}
                      className="form-input"
                    />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone *"
                      value={deliveryAddress.phone}
                      onChange={handleAddressChange}
                      required
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-group">
                    <input
                      type="text"
                      name="landmark"
                      placeholder="Landmark (Optional)"
                      value={deliveryAddress.landmark}
                      onChange={handleAddressChange}
                      className="form-input"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-full"
                    disabled={loading}
                  >
                    {loading ? 'Placing Order...' : 'Place Order (Cash on Delivery)'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
