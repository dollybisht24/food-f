import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { foodAPI } from '../../services/api';
import FoodCard from '../../components/FoodCard/FoodCard';
import './CategoryPage.css';

const CategoryPage = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    priceRange: 'all',
    sortBy: 'popular',
    dietary: 'all'
  });

  const categoryInfo = {
    indian: {
      title: '🇮🇳 Indian Cuisine',
      description: 'Authentic Indian dishes with traditional spices and flavors',
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800'
    },
    italian: {
      title: '🇮🇹 Italian Cuisine',
      description: 'Classic Italian pasta, pizza, and Mediterranean delights',
      image: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=800'
    },
    chinese: {
      title: '🇨🇳 Chinese Cuisine',
      description: 'Delicious Chinese dishes with authentic wok flavors',
      image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800'
    },
    continental: {
      title: '🍽️ Continental Cuisine',
      description: 'European classics and fine dining experiences',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800'
    },
    american: {
      title: '🇺🇸 American Cuisine',
      description: 'Burgers, BBQ, and classic American comfort food',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800'
    },
    mexican: {
      title: '🇲🇽 Mexican Cuisine',
      description: 'Spicy tacos, burritos, and Mexican street food',
      image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800'
    },
    japanese: {
      title: '🇯🇵 Japanese Cuisine',
      description: 'Sushi, ramen, and authentic Japanese delicacies',
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800'
    },
    thai: {
      title: '🇹🇭 Thai Cuisine',
      description: 'Spicy and aromatic Thai curries and noodles',
      image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800'
    },
    pizza: {
      title: '🍕 Pizza',
      description: 'Hot, cheesy pizzas with your favorite toppings',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800'
    },
    biryani: {
      title: '🍛 Biryani',
      description: 'Aromatic rice dishes with spices and meat',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800'
    },
    burgers: {
      title: '🍔 Burgers',
      description: 'Juicy burgers with fresh ingredients',
      image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800'
    },
    desserts: {
      title: '🍰 Desserts',
      description: 'Sweet treats and delightful desserts',
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800'
    }
  };

  useEffect(() => {
    fetchFoodsByCategory();
  }, [category, filters]);

  const fetchFoodsByCategory = async () => {
    try {
      setLoading(true);
      const response = await foodAPI.getAll();
      let allFoods = response.data.data || [];

      // Filter by category
      const categoryLower = category.toLowerCase();
      let filtered = allFoods.filter(food => {
        const foodCategory = food.category.toLowerCase();
        const foodName = food.name.toLowerCase();
        const cuisineMatch = food.restaurantId?.cuisine?.some(c => 
          c.toLowerCase().includes(categoryLower)
        );
        
        return foodCategory.includes(categoryLower) || 
               foodName.includes(categoryLower) ||
               cuisineMatch;
      });

      // Apply price filter
      if (filters.priceRange !== 'all') {
        filtered = filtered.filter(food => {
          const price = food.price;
          switch(filters.priceRange) {
            case 'budget': return price < 200;
            case 'mid': return price >= 200 && price < 500;
            case 'premium': return price >= 500;
            default: return true;
          }
        });
      }

      // Apply dietary filter
      if (filters.dietary !== 'all') {
        filtered = filtered.filter(food => {
          if (filters.dietary === 'veg') return food.isVeg;
          if (filters.dietary === 'nonveg') return !food.isVeg;
          return true;
        });
      }

      // Sort
      switch(filters.sortBy) {
        case 'price-low':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          filtered.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
          break;
        case 'popular':
        default:
          // Keep default order or sort by rating
          filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      }

      setFoods(filtered);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching foods:', error);
      setLoading(false);
    }
  };

  const currentCategory = categoryInfo[category.toLowerCase()] || {
    title: category,
    description: 'Delicious food items',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800'
  };

  return (
    <div className="category-page">
      {/* Hero Section */}
      <div className="category-hero" style={{ backgroundImage: `url(${currentCategory.image})` }}>
        <div className="category-hero-overlay">
          <div className="container">
            <button className="back-btn" onClick={() => navigate('/')}>
              ← Back to Home
            </button>
            <h1 className="category-title">{currentCategory.title}</h1>
            <p className="category-description">{currentCategory.description}</p>
            <div className="category-stats">
              <span className="stat-item">📦 {foods.length} Items Available</span>
              <span className="stat-item">⭐ Top Rated</span>
              <span className="stat-item">🚚 Fast Delivery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="container">
        <div className="filters-bar">
          <div className="filter-group">
            <label>💰 Price Range:</label>
            <select 
              value={filters.priceRange} 
              onChange={(e) => setFilters({...filters, priceRange: e.target.value})}
            >
              <option value="all">All Prices</option>
              <option value="budget">Budget (Under ₹200)</option>
              <option value="mid">Mid Range (₹200-500)</option>
              <option value="premium">Premium (₹500+)</option>
            </select>
          </div>

          <div className="filter-group">
            <label>🔄 Sort By:</label>
            <select 
              value={filters.sortBy} 
              onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

          <div className="filter-group">
            <label>🥗 Dietary:</label>
            <select 
              value={filters.dietary} 
              onChange={(e) => setFilters({...filters, dietary: e.target.value})}
            >
              <option value="all">All Items</option>
              <option value="veg">Vegetarian</option>
              <option value="nonveg">Non-Vegetarian</option>
            </select>
          </div>
        </div>

        {/* Food Items Grid */}
        {loading ? (
          <div className="loading-section">
            <div className="spinner"></div>
            <p>Loading delicious items...</p>
          </div>
        ) : foods.length === 0 ? (
          <div className="empty-category">
            <div className="empty-icon">🍽️</div>
            <h3>No items found</h3>
            <p>Try adjusting your filters or explore other categories</p>
            <button className="explore-btn" onClick={() => navigate('/')}>
              Explore All Categories
            </button>
          </div>
        ) : (
          <>
            <div className="results-header">
              <h2>Showing {foods.length} items in {currentCategory.title}</h2>
            </div>
            <div className="foods-grid">
              {foods.map(food => (
                <FoodCard key={food._id} food={food} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
