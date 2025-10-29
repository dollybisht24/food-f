import React, { useState, useEffect } from 'react';
import './FriendsActivity.css';

const FriendsActivity = () => {
  const [activities, setActivities] = useState([]);
  const [friends, setFriends] = useState([]);
  const [suggestedFriends, setSuggestedFriends] = useState([]);

  useEffect(() => {
    // Mock friend activities
    const mockActivities = [
      {
        id: 1,
        friend: {
          name: 'Alex Kumar',
          avatar: '👨‍💼',
          isFollowing: true
        },
        type: 'order',
        restaurant: 'Pizza Paradise',
        items: ['Margherita Pizza', 'Garlic Bread'],
        timestamp: '15 minutes ago',
        status: 'delivered',
        rating: 5,
        message: 'Absolutely amazing! Best pizza in town 🍕❤️'
      },
      {
        id: 2,
        friend: {
          name: 'Jessica Lee',
          avatar: '👩‍💼',
          isFollowing: true
        },
        type: 'favorite',
        restaurant: 'Sushi World',
        timestamp: '1 hour ago',
        message: 'Added to favorites! Can\'t wait to try 🍣'
      },
      {
        id: 3,
        friend: {
          name: 'Raj Patel',
          avatar: '👨',
          isFollowing: true
        },
        type: 'review',
        restaurant: 'Curry House',
        dish: 'Butter Chicken',
        rating: 4.5,
        timestamp: '2 hours ago',
        message: 'Great taste, reminded me of home cooking!'
      },
      {
        id: 4,
        friend: {
          name: 'Emily Chen',
          avatar: '👧',
          isFollowing: true
        },
        type: 'order',
        restaurant: 'Burger House',
        items: ['Double Cheese Burger', 'Fries', 'Coke'],
        timestamp: '3 hours ago',
        status: 'preparing',
        message: 'Friday lunch with the team! 🍔'
      }
    ];

    const mockFriends = [
      { id: 1, name: 'Alex Kumar', avatar: '👨‍💼', mutualFriends: 12, isFollowing: true },
      { id: 2, name: 'Jessica Lee', avatar: '👩‍💼', mutualFriends: 8, isFollowing: true },
      { id: 3, name: 'Raj Patel', avatar: '👨', mutualFriends: 15, isFollowing: true },
      { id: 4, name: 'Emily Chen', avatar: '👧', mutualFriends: 6, isFollowing: true },
      { id: 5, name: 'Mike Johnson', avatar: '👨‍🦱', mutualFriends: 10, isFollowing: true }
    ];

    const mockSuggested = [
      { id: 6, name: 'Sarah Wilson', avatar: '👩', mutualFriends: 5, isFollowing: false },
      { id: 7, name: 'Tom Brown', avatar: '👨‍🦰', mutualFriends: 3, isFollowing: false },
      { id: 8, name: 'Lisa Davis', avatar: '👩‍🦰', mutualFriends: 7, isFollowing: false }
    ];

    setActivities(mockActivities);
    setFriends(mockFriends);
    setSuggestedFriends(mockSuggested);
  }, []);

  const handleFollow = (friendId) => {
    setSuggestedFriends(suggestedFriends.map(friend => {
      if (friend.id === friendId) {
        return { ...friend, isFollowing: !friend.isFollowing };
      }
      return friend;
    }));
  };

  const handleOrderAgain = (activity) => {
    // Navigate to restaurant and add items to cart
    alert(`Ordering again from ${activity.restaurant}!`);
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'order': return '🛒';
      case 'favorite': return '❤️';
      case 'review': return '⭐';
      case 'checkin': return '📍';
      default: return '🍽️';
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      delivered: { icon: '✅', text: 'Delivered', color: '#4caf50' },
      preparing: { icon: '👨‍🍳', text: 'Preparing', color: '#ff9800' },
      on_the_way: { icon: '🚚', text: 'On the way', color: '#2196f3' },
      confirmed: { icon: '✓', text: 'Confirmed', color: '#03a9f4' }
    };
    return badges[status] || badges.confirmed;
  };

  return (
    <div className="friends-activity">
      <div className="activity-container">
        {/* Left Sidebar - Friends List */}
        <div className="friends-sidebar">
          <div className="sidebar-section">
            <h3 className="sidebar-title">Your Friends</h3>
            <div className="friends-list">
              {friends.map(friend => (
                <div key={friend.id} className="friend-item">
                  <div className="friend-avatar">{friend.avatar}</div>
                  <div className="friend-info">
                    <h4 className="friend-name">{friend.name}</h4>
                    <p className="mutual-friends">{friend.mutualFriends} mutual friends</p>
                  </div>
                  <button className="friend-action-btn following">
                    Following
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="sidebar-section">
            <h3 className="sidebar-title">Suggested Friends</h3>
            <div className="suggested-list">
              {suggestedFriends.map(friend => (
                <div key={friend.id} className="friend-item">
                  <div className="friend-avatar">{friend.avatar}</div>
                  <div className="friend-info">
                    <h4 className="friend-name">{friend.name}</h4>
                    <p className="mutual-friends">{friend.mutualFriends} mutual friends</p>
                  </div>
                  <button 
                    className={`friend-action-btn ${friend.isFollowing ? 'following' : 'follow'}`}
                    onClick={() => handleFollow(friend.id)}
                  >
                    {friend.isFollowing ? 'Following' : 'Follow'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Activity Feed */}
        <div className="activity-feed">
          <div className="feed-header">
            <h2 className="feed-title">👥 Friends Activity</h2>
            <p className="feed-subtitle">See what your friends are eating and ordering</p>
          </div>

          <div className="activities-list">
            {activities.map(activity => (
              <div key={activity.id} className="activity-card">
                <div className="activity-header">
                  <div className="activity-user">
                    <div className="activity-avatar">{activity.friend.avatar}</div>
                    <div className="activity-user-info">
                      <h4 className="activity-user-name">{activity.friend.name}</h4>
                      <p className="activity-time">{activity.timestamp}</p>
                    </div>
                  </div>
                  <div className="activity-type-badge">
                    {getActivityIcon(activity.type)}
                  </div>
                </div>

                <div className="activity-content">
                  <div className="activity-restaurant">
                    <span className="restaurant-icon">🏪</span>
                    <span className="restaurant-name">{activity.restaurant}</span>
                  </div>

                  {activity.type === 'order' && activity.items && (
                    <div className="activity-items">
                      <p className="items-label">Ordered:</p>
                      <ul className="items-list">
                        {activity.items.map((item, index) => (
                          <li key={index} className="item">
                            <span className="item-bullet">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                      {activity.status && (
                        <div 
                          className="status-badge"
                          style={{ backgroundColor: getStatusBadge(activity.status).color }}
                        >
                          <span>{getStatusBadge(activity.status).icon}</span>
                          <span>{getStatusBadge(activity.status).text}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {activity.dish && (
                    <div className="activity-dish">
                      <span className="dish-icon">🍽️</span>
                      <span className="dish-name">{activity.dish}</span>
                    </div>
                  )}

                  {activity.rating && (
                    <div className="activity-rating">
                      {'⭐'.repeat(Math.floor(activity.rating))}
                      <span className="rating-value">{activity.rating}</span>
                    </div>
                  )}

                  {activity.message && (
                    <p className="activity-message">{activity.message}</p>
                  )}
                </div>

                <div className="activity-actions">
                  {activity.type === 'order' && activity.status === 'delivered' && (
                    <button 
                      className="activity-action-btn primary"
                      onClick={() => handleOrderAgain(activity)}
                    >
                      🛒 Order Again
                    </button>
                  )}
                  <button className="activity-action-btn secondary">
                    💬 Comment
                  </button>
                  <button className="activity-action-btn secondary">
                    🔗 Share
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="load-more-container">
            <button className="load-more-btn">
              Load More Activities
            </button>
          </div>
        </div>

        {/* Right Sidebar - Trending */}
        <div className="trending-sidebar">
          <div className="sidebar-section">
            <h3 className="sidebar-title">🔥 Trending Among Friends</h3>
            <div className="trending-list">
              <div className="trending-item">
                <div className="trending-rank">1</div>
                <div className="trending-info">
                  <h4 className="trending-name">Pizza Paradise</h4>
                  <p className="trending-stat">12 friends ordered</p>
                </div>
              </div>
              <div className="trending-item">
                <div className="trending-rank">2</div>
                <div className="trending-info">
                  <h4 className="trending-name">Burger House</h4>
                  <p className="trending-stat">8 friends ordered</p>
                </div>
              </div>
              <div className="trending-item">
                <div className="trending-rank">3</div>
                <div className="trending-info">
                  <h4 className="trending-name">Sushi World</h4>
                  <p className="trending-stat">6 friends ordered</p>
                </div>
              </div>
            </div>
          </div>

          <div className="sidebar-section">
            <h3 className="sidebar-title">💡 Popular Dishes</h3>
            <div className="popular-dishes">
              <div className="dish-item">
                <span className="dish-emoji">🍕</span>
                <span className="dish-text">Margherita Pizza</span>
              </div>
              <div className="dish-item">
                <span className="dish-emoji">🍔</span>
                <span className="dish-text">Double Burger</span>
              </div>
              <div className="dish-item">
                <span className="dish-emoji">🍣</span>
                <span className="dish-text">California Roll</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FriendsActivity;
