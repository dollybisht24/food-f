import React, { useState } from 'react';
import './PaymentMethods.css';

const PaymentMethods = ({ onPaymentSelect, selectedMethod, orderAmount }) => {
  const [showCardForm, setShowCardForm] = useState(false);
  const [showUpiForm, setShowUpiForm] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: ''
  });
  const [upiId, setUpiId] = useState('');
  const [saveCard, setSaveCard] = useState(false);

  // Mock saved cards
  const savedCards = [
    {
      id: 1,
      type: 'visa',
      last4: '4242',
      expiry: '12/25',
      isDefault: true
    },
    {
      id: 2,
      type: 'mastercard',
      last4: '8888',
      expiry: '09/26',
      isDefault: false
    }
  ];

  const paymentOptions = [
    {
      id: 'card',
      name: 'Credit / Debit Card',
      icon: '💳',
      description: 'Visa, Mastercard, Rupay, and more',
      recommended: true
    },
    {
      id: 'upi',
      name: 'UPI',
      icon: '📱',
      description: 'Google Pay, PhonePe, Paytm & more',
      popular: true
    },
    {
      id: 'netbanking',
      name: 'Net Banking',
      icon: '🏦',
      description: 'All major banks supported'
    },
    {
      id: 'wallet',
      name: 'Wallets',
      icon: '👛',
      description: 'Paytm, PhonePe, Amazon Pay'
    },
    {
      id: 'cod',
      name: 'Cash on Delivery',
      icon: '💵',
      description: 'Pay when you receive'
    }
  ];

  const handlePaymentOptionClick = (optionId) => {
    onPaymentSelect(optionId);
    
    if (optionId === 'card') {
      setShowCardForm(true);
      setShowUpiForm(false);
    } else if (optionId === 'upi') {
      setShowUpiForm(true);
      setShowCardForm(false);
    } else {
      setShowCardForm(false);
      setShowUpiForm(false);
    }
  };

  const handleCardInputChange = (e) => {
    const { name, value } = e.target;
    
    // Format card number with spaces
    if (name === 'number') {
      const formatted = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
      setCardDetails({ ...cardDetails, [name]: formatted });
    } 
    // Format expiry with slash
    else if (name === 'expiry') {
      const formatted = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
      setCardDetails({ ...cardDetails, [name]: formatted });
    }
    else {
      setCardDetails({ ...cardDetails, [name]: value });
    }
  };

  const handleSavedCardSelect = (cardId) => {
    onPaymentSelect('saved-card-' + cardId);
    setShowCardForm(false);
    setShowUpiForm(false);
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  return (
    <div className="payment-methods">
      <div className="payment-header">
        <h2>💳 Select Payment Method</h2>
        <div className="amount-to-pay">
          <span className="amount-label">Amount to pay</span>
          <span className="amount-value">{formatAmount(orderAmount)}</span>
        </div>
      </div>

      {/* Security Badge */}
      <div className="security-badge">
        <span className="badge-icon">🔒</span>
        <div className="badge-text">
          <strong>100% Secure Payments</strong>
          <p>Your payment information is encrypted and secure</p>
        </div>
      </div>

      {/* Saved Cards */}
      {savedCards.length > 0 && (
        <div className="saved-cards-section">
          <h3 className="section-title">💾 Saved Cards</h3>
          <div className="saved-cards-list">
            {savedCards.map(card => (
              <div
                key={card.id}
                className={`saved-card ${selectedMethod === `saved-card-${card.id}` ? 'selected' : ''}`}
                onClick={() => handleSavedCardSelect(card.id)}
              >
                <div className="card-icon">
                  {card.type === 'visa' ? '💳' : '💳'}
                </div>
                <div className="card-info">
                  <div className="card-number">
                    {card.type.toUpperCase()} •••• {card.last4}
                  </div>
                  <div className="card-expiry">Expires {card.expiry}</div>
                </div>
                {card.isDefault && (
                  <span className="default-badge">Default</span>
                )}
                <div className="radio-indicator">
                  {selectedMethod === `saved-card-${card.id}` && (
                    <span className="radio-dot"></span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Payment Options */}
      <div className="payment-options-section">
        <h3 className="section-title">💰 Other Payment Methods</h3>
        <div className="payment-options-list">
          {paymentOptions.map(option => (
            <div
              key={option.id}
              className={`payment-option ${selectedMethod === option.id ? 'selected' : ''}`}
              onClick={() => handlePaymentOptionClick(option.id)}
            >
              <div className="option-icon">{option.icon}</div>
              <div className="option-info">
                <div className="option-name">
                  {option.name}
                  {option.recommended && (
                    <span className="recommended-badge">Recommended</span>
                  )}
                  {option.popular && (
                    <span className="popular-badge">Most Popular</span>
                  )}
                </div>
                <div className="option-description">{option.description}</div>
              </div>
              <div className="radio-indicator">
                {selectedMethod === option.id && (
                  <span className="radio-dot"></span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Card Form */}
      {showCardForm && selectedMethod === 'card' && (
        <div className="payment-form card-form">
          <h3 className="form-title">Enter Card Details</h3>
          
          <div className="form-group">
            <label>Card Number</label>
            <input
              type="text"
              name="number"
              value={cardDetails.number}
              onChange={handleCardInputChange}
              placeholder="1234 5678 9012 3456"
              maxLength="19"
            />
            <div className="card-logos">
              <img src="https://img.icons8.com/color/48/visa.png" alt="Visa" />
              <img src="https://img.icons8.com/color/48/mastercard.png" alt="Mastercard" />
              <img src="https://img.icons8.com/color/48/rupay.png" alt="Rupay" />
            </div>
          </div>

          <div className="form-group">
            <label>Cardholder Name</label>
            <input
              type="text"
              name="name"
              value={cardDetails.name}
              onChange={handleCardInputChange}
              placeholder="JOHN DOE"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Expiry Date</label>
              <input
                type="text"
                name="expiry"
                value={cardDetails.expiry}
                onChange={handleCardInputChange}
                placeholder="MM/YY"
                maxLength="5"
              />
            </div>

            <div className="form-group">
              <label>CVV</label>
              <input
                type="password"
                name="cvv"
                value={cardDetails.cvv}
                onChange={handleCardInputChange}
                placeholder="123"
                maxLength="3"
              />
            </div>
          </div>

          <div className="form-checkbox">
            <input
              type="checkbox"
              id="save-card"
              checked={saveCard}
              onChange={(e) => setSaveCard(e.target.checked)}
            />
            <label htmlFor="save-card">
              Securely save this card for faster checkout
            </label>
          </div>
        </div>
      )}

      {/* UPI Form */}
      {showUpiForm && selectedMethod === 'upi' && (
        <div className="payment-form upi-form">
          <h3 className="form-title">Enter UPI ID</h3>
          
          <div className="form-group">
            <label>UPI ID</label>
            <input
              type="text"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="yourname@upi"
            />
            <p className="form-help">
              Enter your UPI ID (e.g., username@paytm, username@gpay)
            </p>
          </div>

          <div className="upi-apps">
            <p className="upi-apps-label">Or pay using</p>
            <div className="upi-apps-grid">
              <button className="upi-app-btn">
                <span className="app-icon">📱</span>
                <span>Google Pay</span>
              </button>
              <button className="upi-app-btn">
                <span className="app-icon">☎️</span>
                <span>PhonePe</span>
              </button>
              <button className="upi-app-btn">
                <span className="app-icon">💼</span>
                <span>Paytm</span>
              </button>
              <button className="upi-app-btn">
                <span className="app-icon">🅱️</span>
                <span>BHIM</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Net Banking */}
      {selectedMethod === 'netbanking' && (
        <div className="payment-form netbanking-form">
          <h3 className="form-title">Select Your Bank</h3>
          <div className="popular-banks">
            <p className="banks-label">Popular Banks</p>
            <div className="banks-grid">
              {['SBI', 'HDFC', 'ICICI', 'Axis', 'Kotak', 'PNB'].map(bank => (
                <button key={bank} className="bank-btn">
                  🏦 {bank}
                </button>
              ))}
            </div>
          </div>
          <div className="all-banks">
            <select className="bank-select">
              <option>Select other bank</option>
              <option>Andhra Bank</option>
              <option>Bank of Baroda</option>
              <option>Bank of India</option>
              <option>Canara Bank</option>
              <option>Central Bank of India</option>
              <option>Indian Bank</option>
              <option>Punjab & Sind Bank</option>
              <option>Union Bank of India</option>
            </select>
          </div>
        </div>
      )}

      {/* Wallets */}
      {selectedMethod === 'wallet' && (
        <div className="payment-form wallet-form">
          <h3 className="form-title">Choose Wallet</h3>
          <div className="wallets-list">
            {[
              { name: 'Paytm', icon: '💼', balance: '₹2,450' },
              { name: 'PhonePe', icon: '☎️', balance: '₹1,200' },
              { name: 'Amazon Pay', icon: '🅰️', balance: '₹850' },
              { name: 'Mobikwik', icon: '💳', balance: '₹0' }
            ].map(wallet => (
              <button key={wallet.name} className="wallet-option">
                <span className="wallet-icon">{wallet.icon}</span>
                <div className="wallet-info">
                  <span className="wallet-name">{wallet.name}</span>
                  <span className="wallet-balance">Balance: {wallet.balance}</span>
                </div>
                <span className="select-arrow">→</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* COD Info */}
      {selectedMethod === 'cod' && (
        <div className="payment-form cod-info">
          <div className="cod-icon">💵</div>
          <h3>Cash on Delivery</h3>
          <p>Pay with cash when your order is delivered</p>
          <div className="cod-note">
            <span className="note-icon">ℹ️</span>
            <span>Please keep exact change handy to help your delivery partner</span>
          </div>
        </div>
      )}

      {/* Offers Section */}
      <div className="offers-section">
        <h3 className="section-title">🎁 Available Offers</h3>
        <div className="offers-list">
          <div className="offer-card">
            <div className="offer-icon">💳</div>
            <div className="offer-details">
              <div className="offer-title">Get 10% cashback up to ₹100</div>
              <div className="offer-description">on orders above ₹500 using HDFC cards</div>
            </div>
            <button className="apply-offer-btn">Apply</button>
          </div>
          <div className="offer-card">
            <div className="offer-icon">📱</div>
            <div className="offer-details">
              <div className="offer-title">Flat ₹75 off</div>
              <div className="offer-description">on UPI payments above ₹300</div>
            </div>
            <button className="apply-offer-btn">Apply</button>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="trust-badges">
        <div className="trust-badge">
          <span className="trust-icon">🔒</span>
          <span className="trust-text">SSL Secured</span>
        </div>
        <div className="trust-badge">
          <span className="trust-icon">✅</span>
          <span className="trust-text">PCI Compliant</span>
        </div>
        <div className="trust-badge">
          <span className="trust-icon">🛡️</span>
          <span className="trust-text">Safe & Secure</span>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethods;
