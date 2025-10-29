import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './CartDrawer.css';

const CartDrawer = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();

  const handleCheckout = () => {
    onClose();
    navigate('/cart');
  };

  const handleQuantityChange = (itemId, change) => {
    const item = cartItems.find(i => i._id === itemId);
    if (item) {
      const newQuantity = item.quantity + change;
      if (newQuantity > 0) {
        updateQuantity(itemId, newQuantity);
      } else {
        removeFromCart(itemId);
      }
    }
  };

  const deliveryFee = 40;
  const taxRate = 0.05;
  const itemsTotal = getCartTotal();
  const taxAmount = itemsTotal * taxRate;
  const totalAmount = itemsTotal + deliveryFee + taxAmount;

  return (
    <>
      {/* Overlay */}
      <div 
        className={`cart-drawer-overlay ${isOpen ? 'active' : ''}`} 
        onClick={onClose}
      ></div>

      {/* Drawer */}
      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="cart-drawer-header">
          <h3>🛒 My Cart ({cartItems.length})</h3>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-drawer-empty">
            <div className="empty-icon">🛒</div>
            <p>Your cart is empty</p>
            <button className="btn-browse" onClick={() => { onClose(); navigate('/'); }}>
              Browse Restaurants
            </button>
          </div>
        ) : (
          <>
            <div className="cart-drawer-items">
              {cartItems.map((item) => (
                <div key={item._id} className="cart-drawer-item">
                  <div className="item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  
                  <div className="item-details">
                    <h4>{item.name}</h4>
                    {item.restaurantName && (
                      <p className="restaurant-name">{item.restaurantName}</p>
                    )}
                    <p className="item-price">₹{item.price}</p>
                  </div>
                  
                  <div className="item-actions">
                    <div className="quantity-controls">
                      <button 
                        className="qty-btn"
                        onClick={() => handleQuantityChange(item._id, -1)}
                      >
                        −
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button 
                        className="qty-btn"
                        onClick={() => handleQuantityChange(item._id, 1)}
                      >
                        +
                      </button>
                    </div>
                    
                    <button 
                      className="remove-btn"
                      onClick={() => removeFromCart(item._id)}
                      title="Remove item"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-drawer-summary">
              <div className="summary-row">
                <span>Item Total</span>
                <span>₹{itemsTotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Fee</span>
                <span>₹{deliveryFee.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Tax (5%)</span>
                <span>₹{taxAmount.toFixed(2)}</span>
              </div>
              <div className="summary-divider"></div>
              <div className="summary-row total">
                <span>To Pay</span>
                <span>₹{totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <div className="cart-drawer-footer">
              <button className="btn-checkout" onClick={handleCheckout}>
                Proceed to Checkout
                <span className="checkout-amount">₹{totalAmount.toFixed(2)}</span>
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
