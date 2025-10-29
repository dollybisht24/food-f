import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useSearch } from '../../context/SearchContext';
import LocationSearchModal from '../LocationSearchModal/LocationSearchModal';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { getCartCount } = useCart();
  const { selectedLocation } = useSearch();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMobileMenuOpen(false);
    setIsUserDropdownOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const openLocationSearch = () => {
    setIsLocationModalOpen(true);
    setIsMobileMenuOpen(false);
  };

  const closeLocationSearch = () => {
    setIsLocationModalOpen(false);
  };

  const toggleUserDropdown = () => {
    setIsUserDropdownOpen(!isUserDropdownOpen);
  };

  return (
    <>
      <nav className="zomato-navbar">
        <div className="navbar-container">
          {/* Top Section */}
          <div className="navbar-top">
            <Link to="/" className="zomato-logo" onClick={closeMobileMenu}>
              <span className="logo-icon">🍽️</span>
              <span className="logo-text">
                Taste<span className="logo-highlight">Craft</span>
              </span>
            </Link>

            <div className="navbar-actions">
              {/* Location Selector */}
              <button className="location-selector" onClick={openLocationSearch}>
                <span className="location-icon">📍</span>
                <div className="location-text">
                  <span className="location-label">Deliver to</span>
                  <span className="location-name">
                    {selectedLocation?.displayName || selectedLocation?.city || 'Select Location'}
                  </span>
                </div>
                <span className="dropdown-arrow">▼</span>
              </button>

              {/* Search Bar */}
              <div className="navbar-search">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Search for restaurant, cuisine or a dish"
                  className="search-input"
                  onClick={() => navigate('/restaurants')}
                  readOnly
                />
              </div>

              {/* Cart */}
              <Link to="/cart" className="navbar-cart" onClick={closeMobileMenu}>
                <span className="cart-icon">🛒</span>
                {getCartCount() > 0 && (
                  <span className="cart-count">{getCartCount()}</span>
                )}
              </Link>

              {/* User Menu */}
              {isAuthenticated ? (
                <div className="user-dropdown-container">
                  <button className="user-button" onClick={toggleUserDropdown}>
                    <div className="user-avatar">
                      {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <span className="user-name-text">{user?.name}</span>
                    <span className="dropdown-arrow">▼</span>
                  </button>

                  {isUserDropdownOpen && (
                    <div className="user-dropdown-menu">
                      <Link to="/orders" className="dropdown-item" onClick={() => setIsUserDropdownOpen(false)}>
                        <span className="item-icon">📦</span>
                        Orders
                      </Link>
                      <Link to="/my-bookings" className="dropdown-item" onClick={() => setIsUserDropdownOpen(false)}>
                        <span className="item-icon">🎫</span>
                        Bookings
                      </Link>
                      <div className="dropdown-divider"></div>
                      <button className="dropdown-item" onClick={handleLogout}>
                        <span className="item-icon">🚪</span>
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="auth-buttons">
                  <Link to="/login" className="btn-login" onClick={closeMobileMenu}>
                    Log in
                  </Link>
                  <Link to="/signup" className="btn-signup" onClick={closeMobileMenu}>
                    Sign up
                  </Link>
                </div>
              )}

              {/* Mobile Menu Toggle */}
              <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
                <span className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}>
                  <span></span>
                  <span></span>
                  <span></span>
                </span>
              </button>
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="navbar-bottom">
            <Link to="/restaurants" className="nav-item">
              <span className="nav-icon">🍽️</span>
              Dining Out
            </Link>
            <Link to="/restaurants?filter=delivery" className="nav-item active">
              <span className="nav-icon">🚚</span>
              Delivery
            </Link>
            <Link to="/my-bookings" className="nav-item">
              <span className="nav-icon">🎫</span>
              Book a Table
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="mobile-menu-overlay" onClick={closeMobileMenu}>
            <div className="mobile-menu" onClick={(e) => e.stopPropagation()}>
              <div className="mobile-menu-header">
                <h3>Menu</h3>
                <button className="close-btn" onClick={closeMobileMenu}>✕</button>
              </div>
              <div className="mobile-menu-items">
                <Link to="/" className="mobile-menu-item" onClick={closeMobileMenu}>
                  🏠 Home
                </Link>
                <Link to="/restaurants" className="mobile-menu-item" onClick={closeMobileMenu}>
                  🍽️ Restaurants
                </Link>
                <button className="mobile-menu-item" onClick={openLocationSearch}>
                  📍 Change Location
                </button>
                {isAuthenticated ? (
                  <>
                    <Link to="/orders" className="mobile-menu-item" onClick={closeMobileMenu}>
                      📦 Orders
                    </Link>
                    <Link to="/my-bookings" className="mobile-menu-item" onClick={closeMobileMenu}>
                      🎫 Bookings
                    </Link>
                    <button className="mobile-menu-item logout" onClick={handleLogout}>
                      🚪 Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="mobile-menu-item" onClick={closeMobileMenu}>
                      👤 Login
                    </Link>
                    <Link to="/signup" className="mobile-menu-item" onClick={closeMobileMenu}>
                      ✨ Sign Up
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Location Modal */}
      <LocationSearchModal 
        isOpen={isLocationModalOpen}
        onClose={closeLocationSearch}
      />
                <Link to="/signup" className="btn btn-primary" onClick={closeMobileMenu}>
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>

    {/* Location Search Modal */}
    <LocationSearchModal 
      isOpen={isLocationModalOpen} 
      onClose={closeLocationSearch} 
    />
    </>
  );
};

export default Navbar;
