import React, { useState } from 'react';
import './CouponsPage.css';

const CouponsPage = () => {
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponCode, setCouponCode] = useState('');
  const [showCodeInput, setShowCodeInput] = useState(false);

  // Mock coupons data
  const availableCoupons = [
    {
      id: 1,
      code: 'FIRST50',
      title: 'Flat ₹50 OFF',
      description: 'on first order above ₹199',
      discount: 50,
      minOrder: 199,
      type: 'flat',
      icon: '🎉',
      popular: true,
      validUntil: '2024-12-31'
    },
    {
      id: 2,
      code: 'ZOMATO100',
      title: '₹100 OFF',
      description: 'on orders above ₹499',
      discount: 100,
      minOrder: 499,
      type: 'flat',
      icon: '💰',
      validUntil: '2024-12-31'
    },
    {
      id: 3,
      code: 'SAVE20',
      title: 'Get 20% OFF',
      description: 'up to ₹150 on all orders',
      discount: 20,
      maxDiscount: 150,
      type: 'percentage',
      icon: '🔥',
      validUntil: '2024-12-31'
    },
    {
      id: 4,
      code: 'FREEDEL',
      title: 'FREE Delivery',
      description: 'on orders above ₹199',
      discount: 0,
      minOrder: 199,
      type: 'free-delivery',
      icon: '🚀',
      validUntil: '2024-12-31'
    },
    {
      id: 5,
      code: 'HDFC150',
      title: 'Bank Offer - ₹150 OFF',
      description: 'on HDFC cards above ₹999',
      discount: 150,
      minOrder: 999,
      type: 'bank',
      bank: 'HDFC',
      icon: '💳',
      validUntil: '2024-12-31'
    },
    {
      id: 6,
      code: 'PARTY500',
      title: 'Party Pack Special',
      description: '₹500 off on orders above ₹2999',
      discount: 500,
      minOrder: 2999,
      type: 'flat',
      icon: '🎊',
      validUntil: '2024-12-31'
    },
    {
      id: 7,
      code: 'WEEKEND30',
      title: 'Weekend Special',
      description: '30% off up to ₹200',
      discount: 30,
      maxDiscount: 200,
      type: 'percentage',
      icon: '🌟',
      popular: true,
      validUntil: '2024-12-31'
    },
    {
      id: 8,
      code: 'NEWUSER',
      title: 'New User Exclusive',
      description: 'Flat ₹75 off on first 3 orders',
      discount: 75,
      minOrder: 149,
      type: 'flat',
      icon: '✨',
      newUserOnly: true,
      validUntil: '2024-12-31'
    }
  ];

  const handleApplyCoupon = (coupon) => {
    setAppliedCoupon(coupon);
    setCouponCode(coupon.code);
    // In real app: dispatch to cart context or call API
    alert(`Coupon "${coupon.code}" applied successfully! 🎉`);
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
  };

  const handleManualApply = () => {
    const foundCoupon = availableCoupons.find(
      c => c.code.toLowerCase() === couponCode.toLowerCase()
    );
    
    if (foundCoupon) {
      handleApplyCoupon(foundCoupon);
      setShowCodeInput(false);
    } else {
      alert('Invalid coupon code');
    }
  };

  const getDiscountText = (coupon) => {
    if (coupon.type === 'percentage') {
      return `${coupon.discount}% OFF`;
    } else if (coupon.type === 'flat') {
      return `₹${coupon.discount} OFF`;
    } else if (coupon.type === 'free-delivery') {
      return 'FREE DELIVERY';
    } else if (coupon.type === 'bank') {
      return `₹${coupon.discount} OFF`;
    }
    return '';
  };

  return (
    <div className="coupons-page">
      <div className="coupons-container">
        {/* Header */}
        <div className="coupons-header">
          <h1>🎁 Coupons & Offers</h1>
          <p>Save more on every order with exclusive deals!</p>
        </div>

        {/* Applied Coupon Banner */}
        {appliedCoupon && (
          <div className="applied-coupon-banner">
            <div className="banner-icon">✅</div>
            <div className="banner-content">
              <div className="banner-title">
                Coupon Applied: {appliedCoupon.code}
              </div>
              <div className="banner-description">
                You saved {getDiscountText(appliedCoupon)}!
              </div>
            </div>
            <button 
              className="remove-coupon-btn"
              onClick={handleRemoveCoupon}
            >
              ✕
            </button>
          </div>
        )}

        {/* Coupon Code Input */}
        <div className="coupon-code-section">
          {!showCodeInput ? (
            <button 
              className="show-code-input-btn"
              onClick={() => setShowCodeInput(true)}
            >
              <span>💡</span>
              Have a coupon code?
            </button>
          ) : (
            <div className="code-input-container">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                placeholder="Enter coupon code"
                className="coupon-input"
              />
              <button 
                className="apply-code-btn"
                onClick={handleManualApply}
              >
                Apply
              </button>
              <button 
                className="cancel-input-btn"
                onClick={() => {
                  setShowCodeInput(false);
                  setCouponCode('');
                }}
              >
                ✕
              </button>
            </div>
          )}
        </div>

        {/* Popular Offers */}
        <div className="coupons-section">
          <h2 className="section-title">🔥 Popular Offers</h2>
          <div className="coupons-grid">
            {availableCoupons.filter(c => c.popular).map(coupon => (
              <div key={coupon.id} className="coupon-card popular">
                <div className="coupon-badge">🔥 POPULAR</div>
                <div className="coupon-icon">{coupon.icon}</div>
                <div className="coupon-details">
                  <h3 className="coupon-title">{coupon.title}</h3>
                  <p className="coupon-description">{coupon.description}</p>
                  <div className="coupon-code-display">
                    <span className="code-label">Code:</span>
                    <span className="code-value">{coupon.code}</span>
                  </div>
                  <div className="coupon-validity">
                    Valid till {new Date(coupon.validUntil).toLocaleDateString('en-IN', { 
                      day: 'numeric', 
                      month: 'short', 
                      year: 'numeric' 
                    })}
                  </div>
                </div>
                <button 
                  className="apply-coupon-btn"
                  onClick={() => handleApplyCoupon(coupon)}
                  disabled={appliedCoupon?.id === coupon.id}
                >
                  {appliedCoupon?.id === coupon.id ? '✓ Applied' : 'Apply'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* All Coupons */}
        <div className="coupons-section">
          <h2 className="section-title">💰 All Coupons</h2>
          <div className="coupons-list">
            {availableCoupons.map(coupon => (
              <div key={coupon.id} className="coupon-card-horizontal">
                <div className="coupon-left">
                  <div className="coupon-icon-large">{coupon.icon}</div>
                  <div className="coupon-info">
                    <h3 className="coupon-title">{coupon.title}</h3>
                    <p className="coupon-description">{coupon.description}</p>
                    <div className="coupon-meta">
                      <span className="code-chip">{coupon.code}</span>
                      {coupon.newUserOnly && (
                        <span className="new-user-badge">New User Only</span>
                      )}
                      {coupon.bank && (
                        <span className="bank-badge">{coupon.bank} Card</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="coupon-right">
                  <button 
                    className={`apply-btn ${appliedCoupon?.id === coupon.id ? 'applied' : ''}`}
                    onClick={() => handleApplyCoupon(coupon)}
                    disabled={appliedCoupon?.id === coupon.id}
                  >
                    {appliedCoupon?.id === coupon.id ? (
                      <>
                        <span className="check-icon">✓</span>
                        Applied
                      </>
                    ) : (
                      'Apply'
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bank Offers */}
        <div className="coupons-section">
          <h2 className="section-title">💳 Bank Offers</h2>
          <div className="bank-offers-grid">
            {availableCoupons.filter(c => c.type === 'bank').map(coupon => (
              <div key={coupon.id} className="bank-offer-card">
                <div className="bank-icon">🏦</div>
                <div className="bank-details">
                  <h3>{coupon.title}</h3>
                  <p>{coupon.description}</p>
                  <div className="bank-code">Use code: <strong>{coupon.code}</strong></div>
                </div>
                <button 
                  className="apply-bank-btn"
                  onClick={() => handleApplyCoupon(coupon)}
                >
                  Apply
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Terms & Conditions */}
        <div className="terms-section">
          <h3 className="terms-title">📋 Terms & Conditions</h3>
          <ul className="terms-list">
            <li>Coupons are applicable on minimum order value as mentioned</li>
            <li>Only one coupon can be applied per order</li>
            <li>Coupons cannot be combined with other offers</li>
            <li>Bank offers are valid only on specified bank cards</li>
            <li>Zomato reserves the right to modify or cancel offers at any time</li>
            <li>Offer validity is as mentioned on individual coupons</li>
            <li>Some coupons may be user-specific or location-specific</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CouponsPage;
