import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { NotificationProvider } from './context/NotificationContext';
import { SearchProvider } from './context/SearchContext';
import Navbar from './components/Navbar/Navbar';
import LocationResultsPanel from './components/LocationResultsPanel/LocationResultsPanel';
import HomeZomato from './pages/Home/HomeZomato';
import SearchPage from './pages/Search/SearchPage';
import Restaurants from './pages/Restaurants/Restaurants';
import RestaurantDetails from './pages/RestaurantDetails/RestaurantDetails';
import CategoryPage from './pages/Category/CategoryPage';
import FoodDetails from './pages/FoodDetails/FoodDetails';
import Cart from './pages/Cart/Cart';
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';
import Orders from './pages/Orders/Orders';
import OrderTracking from './pages/Orders/OrderTracking';
import BookingPage from './pages/Booking/BookingPage';
import MyBookings from './pages/Booking/MyBookings';
import LocationDiscoverPage from './pages/Location/LocationDiscoverPage';
import SocialFeed from './components/SocialFeed/SocialFeed';
import FriendsActivity from './components/FriendsActivity/FriendsActivity';
import LiveOrderTracking from './components/LiveOrderTracking/LiveOrderTracking';
import CouponsPage from './components/CouponsPage/CouponsPage';
import RestaurantCollections from './components/RestaurantCollections/RestaurantCollections';
import PaymentTest from './pages/Test/PaymentTest';
import PrivateRoute from './components/PrivateRoute/PrivateRoute';
import './App.css';
import './components/Toast/Toast.css';

function App() {
  // Loading screen completely disabled
  // const [showLoading, setShowLoading] = useState(false);

  return (
    <Router>
      <AuthProvider>
        <NotificationProvider>
          <CartProvider>
            <div className="App">
              <SearchProvider>
                <Navbar />
                <LocationResultsPanel />
                <Routes>
                <Route path="/" element={<HomeZomato />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/location/:locationId/discover" element={<LocationDiscoverPage />} />
                <Route path="/restaurants" element={<Restaurants />} />
                <Route path="/restaurants/:id" element={<RestaurantDetails />} />
                <Route path="/restaurant/:id" element={<RestaurantDetails />} />
                <Route path="/category/:category" element={<CategoryPage />} />
                <Route path="/food/:id" element={<FoodDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/social" element={<SocialFeed />} />
                <Route path="/friends" element={<FriendsActivity />} />
                <Route path="/coupons" element={<CouponsPage />} />
                <Route path="/collections" element={<RestaurantCollections />} />
                <Route path="/test/payment" element={<PaymentTest />} />
                <Route path="/booking/:restaurantId" element={<BookingPage />} />
                <Route
                  path="/orders"
                  element={
                    <PrivateRoute>
                      <Orders />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/orders/track/:orderId"
                  element={
                    <PrivateRoute>
                      <OrderTracking />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/track-order/:orderId"
                  element={
                    <PrivateRoute>
                      <LiveOrderTracking />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/my-bookings"
                  element={
                    <PrivateRoute>
                      <MyBookings />
                    </PrivateRoute>
                  }
                />
                </Routes>
              </SearchProvider>
            </div>
          </CartProvider>
        </NotificationProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
