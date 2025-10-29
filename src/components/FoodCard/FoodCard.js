import React from 'react';
import { useCart } from '../../context/CartContext';
import './FoodCard.css';

const FoodCard = ({ food }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(food);
  };

  const getTypeIcon = () => {
    switch (food.type) {
      case 'Veg':
        return '🟢';
      case 'Non-Veg':
        return '🔴';
      case 'Egg':
        return '🟡';
      default:
        return '';
    }
  };

  return (
    <div className="food-card card">
      <div className="food-card-image">
        <img src={food.image} alt={food.name} />
        {food.isPopular && <span className="badge badge-popular">Popular</span>}
        {food.isBestseller && <span className="badge badge-bestseller">Bestseller</span>}
      </div>
      
      <div className="food-card-content">
        <div className="food-card-header">
          <h3 className="food-name">{food.name}</h3>
          <span className="food-type-icon">{getTypeIcon()}</span>
        </div>
        
        <p className="food-description">{food.description}</p>
        
        <div className="food-meta">
          <span className="restaurant-name">📍 {food.restaurantName}</span>
          {food.rating > 0 && (
            <span className="rating">
              ⭐ {food.rating.toFixed(1)}
            </span>
          )}
        </div>
        
        <div className="food-footer">
          <div className="food-price">
            <span className="price">₹{food.price}</span>
            {food.originalPrice > 0 && (
              <span className="original-price">₹{food.originalPrice}</span>
            )}
          </div>
          
          <button className="btn btn-primary btn-add-cart" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
