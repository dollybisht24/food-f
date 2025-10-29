import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSearch } from '../../context/SearchContext';
import api from '../../services/api';
import './HomeZomato.css';

const HomeZomato = () => {
  const navigate = useNavigate();
  const { setSelectedLocation } = useSearch();
  const [popularRestaurants, setPopularRestaurants] = useState([]);
  const [topCuisines, setTopCuisines] = useState([]);
  const [trendingFoods, setTrendingFoods] = useState([]);
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Beautiful food slideshow images
  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&h=1080&fit=crop",
      title: "TasteCraft",
      tagline: "Discover the best food & drinks in your city"
    },
    {
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1920&h=1080&fit=crop",
      title: "Delicious Pizza",
      tagline: "Fresh from the oven to your doorstep"
    },
    {
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1920&h=1080&fit=crop",
      title: "Gourmet Burgers",
      tagline: "Handcrafted with premium ingredients"
    },
    {
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1920&h=1080&fit=crop",
      title: "Authentic Biryani",
      tagline: "Traditional flavors, modern convenience"
    },
    {
      image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=1920&h=1080&fit=crop",
      title: "Fresh Sushi",
      tagline: "Japanese cuisine at its finest"
    },
    {
      image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1920&h=1080&fit=crop",
      title: "Sweet Treats",
      tagline: "Desserts that make every moment special"
    }
  ];

  // Zomato-style collections
  const featuredCollections = [
    {
      id: 1,
      title: "Best of Bangalore",
      subtitle: "67 Places",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
      badge: "Trending"
    },
    {
      id: 2,
      title: "Newly Opened",
      subtitle: "25 Places",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop",
      badge: "New"
    },
    {
      id: 3,
      title: "Top Rated",
      subtitle: "89 Places",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop",
      badge: "Popular"
    },
    {
      id: 4,
      title: "Romantic Dining",
      subtitle: "32 Places",
      image: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=600&h=400&fit=crop",
      badge: "Special"
    }
  ];

  // Top cuisines with beautiful images
  const cuisineCategories = [
    {
      name: "Pizza",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=300&fit=crop",
      count: "120+ options"
    },
    {
      name: "Burgers",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=300&fit=crop",
      count: "95+ options"
    },
    {
      name: "Biryani",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&h=300&fit=crop",
      count: "150+ options"
    },
    {
      name: "Chinese",
      image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=300&h=300&fit=crop",
      count: "85+ options"
    },
    {
      name: "North Indian",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=300&fit=crop",
      count: "110+ options"
    },
    {
      name: "Desserts",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300&h=300&fit=crop",
      count: "75+ options"
    },
    {
      name: "Sushi",
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300&h=300&fit=crop",
      count: "45+ options"
    },
    {
      name: "Pasta",
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300&h=300&fit=crop",
      count: "68+ options"
    }
  ];

  // Mock trending restaurants with ratings
  const trendingRestaurants = [
    {
      id: 1,
      name: "The Spice Route",
      image: "/uploads/food_images/photo1.jpg",
      rating: 4.5,
      cuisines: ["North Indian", "Mughlai", "Biryani"],
      costForTwo: 500,
      deliveryTime: "25-30",
      offer: "50% OFF up to ₹100"
    },
    {
      id: 2,
      name: "Pizza Paradise",
      image: "/uploads/food_images/photo2.jpg",
      rating: 4.3,
      cuisines: ["Pizza", "Italian", "Fast Food"],
      costForTwo: 400,
      deliveryTime: "20-25",
      offer: "40% OFF"
    },
    {
      id: 3,
      name: "Burger Junction",
      image: "/uploads/food_images/photo3.jpg",
      rating: 4.4,
      cuisines: ["Burgers", "American", "Beverages"],
      costForTwo: 350,
      deliveryTime: "15-20",
      offer: "Buy 1 Get 1"
    },
    {
      id: 4,
      name: "Biryani House",
      image: "/uploads/food_images/photo5.jpg",
      rating: 4.6,
      cuisines: ["Biryani", "Hyderabadi", "Kebabs"],
      costForTwo: 450,
      deliveryTime: "30-35",
      offer: "Free Delivery"
    },
    {
      id: 5,
      name: "Sushi Station",
      image: "/uploads/food_images/photo4.jpg",
      rating: 4.7,
      cuisines: ["Japanese", "Sushi", "Asian"],
      costForTwo: 800,
      deliveryTime: "35-40",
      offer: "20% OFF"
    },
    {
      id: 6,
      name: "Sweet Treats Café",
      image: "/uploads/food_images/photo6.jpg",
      rating: 4.5,
      cuisines: ["Desserts", "Bakery", "Ice Cream"],
      costForTwo: 300,
      deliveryTime: "20-25",
      offer: "30% OFF"
    },
    {
      id: 7,
      name: "Wok This Way",
      image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400&h=300&fit=crop",
      rating: 4.2,
      cuisines: ["Chinese", "Thai", "Asian"],
      costForTwo: 450,
      deliveryTime: "25-30",
      offer: "Free Delivery"
    },
    {
      id: 8,
      name: "Pasta La Vista",
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop",
      rating: 4.4,
      cuisines: ["Italian", "Pasta", "Continental"],
      costForTwo: 550,
      deliveryTime: "30-35",
      offer: "50% OFF"
    },
    {
      id: 9,
      name: "Taco Bell",
      image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop",
      rating: 4.1,
      cuisines: ["Mexican", "Tacos", "Fast Food"],
      costForTwo: 350,
      deliveryTime: "20-25",
      offer: "Buy 2 Get 1"
    },
    {
      id: 10,
      name: "The Breakfast Club",
      image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=400&h=300&fit=crop",
      rating: 4.3,
      cuisines: ["Breakfast", "Healthy", "Cafe"],
      costForTwo: 400,
      deliveryTime: "15-20",
      offer: "30% OFF"
    },
    {
      id: 11,
      name: "BBQ Nation",
      image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=400&h=300&fit=crop",
      rating: 4.5,
      cuisines: ["BBQ", "Grill", "North Indian"],
      costForTwo: 700,
      deliveryTime: "40-45",
      offer: "Buffet Deal"
    },
    {
      id: 12,
      name: "Noodle Box",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop",
      rating: 4.2,
      cuisines: ["Noodles", "Asian", "Chinese"],
      costForTwo: 350,
      deliveryTime: "20-25",
      offer: "40% OFF"
    }
  ];

  useEffect(() => {
    fetchData();
  }, []);

  // Auto-slide effect
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(slideInterval);
  }, [heroSlides.length]);

  const fetchData = async () => {
    try {
      setLoading(true);
      // Fetch restaurants
      const restaurantsRes = await api.get('/restaurants');
      setPopularRestaurants(restaurantsRes.data.data.slice(0, 8));

      // Fetch foods
      const foodsRes = await api.get('/foods');
      setTrendingFoods(foodsRes.data.data.slice(0, 12));
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const handleCuisineClick = (cuisine) => {
    navigate(`/category/${cuisine.toLowerCase()}`);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="home-zomato">
      {/* Hero Section - Full Screen with Slideshow */}
      <section className="zomato-hero">
        <div className="hero-background">
          {heroSlides.map((slide, index) => (
            <img 
              key={index}
              src={slide.image} 
              alt={slide.title}
              className={`hero-bg-image ${index === currentSlide ? 'active' : ''}`}
            />
          ))}
          <div className="hero-overlay"></div>
        </div>

        {/* Slide Navigation Arrows */}
        <button className="slide-nav prev" onClick={prevSlide}>
          <span>❮</span>
        </button>
        <button className="slide-nav next" onClick={nextSlide}>
          <span>❯</span>
        </button>

        {/* Slide Indicators */}
        <div className="slide-indicators">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              className={`slide-dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>

        <div className="hero-content-wrapper">
          <div className="hero-text">
            <h1 className="hero-main-title">{heroSlides[currentSlide].title}</h1>
            <p className="hero-tagline">{heroSlides[currentSlide].tagline}</p>
          </div>
        </div>
      </section>

      {/* Quick Access Cards */}
      <section className="quick-access-section container">
        <div className="quick-access-grid">
          <div className="quick-card order-online">
            <div className="quick-card-content">
              <img 
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&h=300&fit=crop" 
                alt="Order Online"
                className="quick-card-image"
              />
              <div className="quick-card-overlay">
                <h3>Order Online</h3>
                <p>Stay home and order to your doorstep</p>
                <Link to="/restaurants" className="quick-card-btn">Explore</Link>
              </div>
            </div>
          </div>

          <div className="quick-card dining-out">
            <div className="quick-card-content">
              <img 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&h=300&fit=crop" 
                alt="Dining Out"
                className="quick-card-image"
              />
              <div className="quick-card-overlay">
                <h3>Dining Out</h3>
                <p>View all restaurants near you</p>
                <Link to="/restaurants" className="quick-card-btn">Discover</Link>
              </div>
            </div>
          </div>

          <div className="quick-card nightlife">
            <div className="quick-card-content">
              <img 
                src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=500&h=300&fit=crop" 
                alt="Nightlife"
                className="quick-card-image"
              />
              <div className="quick-card-overlay">
                <h3>Book a Table</h3>
                <p>Reserve your favorite restaurant</p>
                <Link to="/booking" className="quick-card-btn">Reserve</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore New Restaurants */}
      <section className="explore-restaurants-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">🔥 Explore New Restaurants</h2>
            <p className="section-subtitle">
              Discover trending restaurants with amazing food and great reviews
            </p>
          </div>

          <div className="explore-restaurants-grid">
            {trendingRestaurants.map((restaurant) => (
              <div key={restaurant.id} className="explore-restaurant-card">
                <div className="explore-card-image-wrapper">
                  <img 
                    src={restaurant.image} 
                    alt={restaurant.name}
                    className="explore-card-image"
                  />
                  {restaurant.offer && (
                    <div className="explore-offer-badge">{restaurant.offer}</div>
                  )}
                  <div className="explore-rating-badge">
                    <span className="rating-star">★</span>
                    <span>{restaurant.rating}</span>
                  </div>
                </div>
                
                <div className="explore-card-content">
                  <h3 className="explore-restaurant-name">{restaurant.name}</h3>
                  <p className="explore-cuisines">{restaurant.cuisines.join(', ')}</p>
                  
                  <div className="explore-meta-info">
                    <div className="explore-meta-item">
                      <span className="meta-icon">💰</span>
                      <span>₹{restaurant.costForTwo} for two</span>
                    </div>
                    <div className="explore-meta-item">
                      <span className="meta-icon">⏱️</span>
                      <span>{restaurant.deliveryTime} mins</span>
                    </div>
                  </div>
                  
                  <Link to="/restaurants" className="explore-order-btn">
                    Order Now →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="explore-view-all">
            <Link to="/restaurants" className="view-all-btn">
              View All Restaurants
              <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section className="collections-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Collections</h2>
            <p className="section-subtitle">
              Explored curated lists of top restaurants, cafes, pubs, and bars in Bangalore, based on trends
            </p>
          </div>

          <div className="collections-grid">
            {featuredCollections.map((collection) => (
              <div key={collection.id} className="collection-card">
                <img 
                  src={collection.image} 
                  alt={collection.title}
                  className="collection-image"
                />
                <div className="collection-overlay">
                  <span className="collection-badge">{collection.badge}</span>
                  <div className="collection-info">
                    <h3 className="collection-title">{collection.title}</h3>
                    <p className="collection-subtitle">{collection.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Cuisines */}
      <section className="cuisines-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Popular Cuisines</h2>
            <p className="section-subtitle">
              Explore diverse flavors from around the world
            </p>
          </div>

          <div className="cuisines-grid">
            {cuisineCategories.map((cuisine, index) => (
              <div 
                key={index} 
                className="cuisine-card"
                onClick={() => handleCuisineClick(cuisine.name)}
              >
                <img 
                  src={cuisine.image} 
                  alt={cuisine.name}
                  className="cuisine-image"
                />
                <div className="cuisine-overlay">
                  <h3 className="cuisine-name">{cuisine.name}</h3>
                  <p className="cuisine-count">{cuisine.count}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Restaurants */}
      <section className="restaurants-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Top Restaurants Near You</h2>
            <Link to="/restaurants" className="see-all-link">See All →</Link>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Loading amazing restaurants...</p>
            </div>
          ) : (
            <div className="restaurants-grid">
              {popularRestaurants.map((restaurant) => (
                <Link 
                  key={restaurant._id} 
                  to={`/restaurant/${restaurant._id}`}
                  className="restaurant-card"
                >
                  <div className="restaurant-image-wrapper">
                    <img 
                      src={restaurant.image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop'} 
                      alt={restaurant.name}
                      className="restaurant-image"
                    />
                    {restaurant.isPromoted && (
                      <span className="promoted-badge">Promoted</span>
                    )}
                    {restaurant.offer && (
                      <span className="offer-badge">{restaurant.offer}</span>
                    )}
                  </div>
                  
                  <div className="restaurant-info">
                    <div className="restaurant-header">
                      <h3 className="restaurant-name">{restaurant.name}</h3>
                      <div className="restaurant-rating">
                        <span className="rating-star">★</span>
                        <span className="rating-value">{restaurant.rating || '4.2'}</span>
                      </div>
                    </div>
                    
                    <p className="restaurant-cuisines">
                      {restaurant.cuisines?.join(', ') || 'Multi Cuisine'}
                    </p>
                    
                    <div className="restaurant-meta">
                      <span className="meta-item">
                        <span className="meta-icon">💰</span>
                        ₹{restaurant.costForTwo || '400'} for two
                      </span>
                      <span className="meta-item">
                        <span className="meta-icon">⏱️</span>
                        {restaurant.deliveryTime || '30-35'} mins
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Trending Dishes */}
      <section className="trending-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Trending This Week</h2>
            <p className="section-subtitle">Most ordered dishes this week</p>
          </div>

          <div className="trending-grid">
            {trendingFoods.map((food) => (
              <Link 
                key={food._id} 
                to={`/food/${food._id}`}
                className="trending-card"
              >
                <div className="trending-image-wrapper">
                  <img 
                    src={food.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=300&fit=crop'} 
                    alt={food.name}
                    className="trending-image"
                  />
                  {food.isVeg !== undefined && (
                    <span className={`veg-badge ${food.isVeg ? 'veg' : 'non-veg'}`}>
                      {food.isVeg ? '🟢' : '🔴'}
                    </span>
                  )}
                </div>
                
                <div className="trending-info">
                  <h4 className="trending-name">{food.name}</h4>
                  <p className="trending-restaurant">{food.restaurantName}</p>
                  <div className="trending-footer">
                    <span className="trending-price">₹{food.price}</span>
                    <span className="trending-rating">
                      ★ {food.rating || '4.3'}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* App Download Section */}
      <section className="app-download-section">
        <div className="container">
          <div className="app-download-content">
            <div className="app-download-text">
              <h2 className="app-title">Get the TasteCraft App</h2>
              <p className="app-subtitle">
                We will send you a link, open it on your phone to download the app
              </p>
              <div className="app-links">
                <button className="app-btn playstore">
                  <span className="app-icon">📱</span>
                  Download on Play Store
                </button>
                <button className="app-btn appstore">
                  <span className="app-icon">🍎</span>
                  Download on App Store
                </button>
              </div>
            </div>
            <div className="app-download-image">
              <img 
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&h=600&fit=crop" 
                alt="Mobile App"
                className="app-mockup"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeZomato;
