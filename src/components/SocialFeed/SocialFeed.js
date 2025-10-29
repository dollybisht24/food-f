import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import './SocialFeed.css';

const SocialFeed = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({ text: '', image: null, rating: 5 });
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [activeTab, setActiveTab] = useState('feed'); // feed, following, popular
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryImages, setGalleryImages] = useState([]);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const openGalleryAt = (src) => {
    // collect all images from posts
    const images = posts.map(p => p.image).filter(Boolean);
    const idx = images.indexOf(src);
    setGalleryImages(images);
    setGalleryIndex(idx >= 0 ? idx : 0);
    setGalleryOpen(true);
  };

  const closeGallery = () => setGalleryOpen(false);

  const showPrev = () => setGalleryIndex((i) => (i - 1 + galleryImages.length) % galleryImages.length);
  const showNext = () => setGalleryIndex((i) => (i + 1) % galleryImages.length);

  // Mock data - replace with API calls
  useEffect(() => {
    // Simulated posts
    const mockPosts = [
      {
        id: 1,
        user: {
          name: 'Sarah Johnson',
          avatar: '👩',
          location: 'Mumbai'
        },
        restaurant: 'Pizza Paradise',
        dish: 'Margherita Pizza',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500',
        text: 'Best pizza I\'ve ever had! The crust was perfectly crispy 🍕✨',
        rating: 5,
        likes: 24,
        comments: 5,
        timestamp: '2 hours ago',
        liked: false,
        tags: ['pizza', 'italian', 'foodie']
      },
      {
        id: 2,
        user: {
          name: 'Mike Chen',
          avatar: '👨',
          location: 'Delhi'
        },
        restaurant: 'Burger House',
        dish: 'Double Cheese Burger',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
        text: 'Juicy and delicious! Highly recommend 🍔🔥',
        rating: 4.5,
        likes: 18,
        comments: 3,
        timestamp: '5 hours ago',
        liked: true,
        tags: ['burger', 'fastfood']
      },
      {
        id: 3,
        user: {
          name: 'Priya Sharma',
          avatar: '👧',
          location: 'Bangalore'
        },
        restaurant: 'Curry House',
        dish: 'Butter Chicken',
        image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=500',
        text: 'Authentic taste! Reminded me of my grandmother\'s cooking 😊',
        rating: 5,
        likes: 32,
        comments: 8,
        timestamp: '1 day ago',
        liked: false,
        tags: ['indian', 'curry', 'homemade']
      }
    ];
    setPosts(mockPosts);
  }, []);

  const handleLike = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          liked: !post.liked,
          likes: post.liked ? post.likes - 1 : post.likes + 1
        };
      }
      return post;
    }));
  };

  const handleCreatePost = () => {
    if (!newPost.text && !newPost.image) return;

    const post = {
      id: Date.now(),
      user: {
        name: user?.name || 'You',
        avatar: user?.name?.charAt(0) || '👤',
        location: user?.location || 'Your City'
      },
      text: newPost.text,
      image: newPost.image,
      rating: newPost.rating,
      likes: 0,
      comments: 0,
      timestamp: 'Just now',
      liked: false,
      tags: []
    };

    setPosts([post, ...posts]);
    setNewPost({ text: '', image: null, rating: 5 });
    setShowCreatePost(false);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewPost({ ...newPost, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
    <div className="social-feed">
      {/* Header with Tabs */}
      <div className="feed-header">
        <div className="feed-tabs">
          <button 
            className={`tab-btn ${activeTab === 'feed' ? 'active' : ''}`}
            onClick={() => setActiveTab('feed')}
          >
            <span className="tab-icon">🏠</span>
            Feed
          </button>
          <button 
            className={`tab-btn ${activeTab === 'following' ? 'active' : ''}`}
            onClick={() => setActiveTab('following')}
          >
            <span className="tab-icon">👥</span>
            Following
          </button>
          <button 
            className={`tab-btn ${activeTab === 'popular' ? 'active' : ''}`}
            onClick={() => setActiveTab('popular')}
          >
            <span className="tab-icon">🔥</span>
            Popular
          </button>
        </div>

        <button 
          className="create-post-btn"
          onClick={() => setShowCreatePost(!showCreatePost)}
        >
          <span className="btn-icon">📝</span>
          Share Experience
        </button>
      </div>

      {/* Create Post Modal */}
      {showCreatePost && (
        <div className="create-post-modal">
          <div className="modal-overlay" onClick={() => setShowCreatePost(false)}></div>
          <div className="modal-content">
            <div className="modal-header">
              <h3>Share Your Food Experience</h3>
              <button className="close-btn" onClick={() => setShowCreatePost(false)}>✕</button>
            </div>

            <div className="modal-body">
              <div className="user-info">
                <div className="user-avatar">{user?.name?.charAt(0) || '👤'}</div>
                <span className="user-name">{user?.name || 'Guest'}</span>
              </div>

              <textarea
                className="post-textarea"
                placeholder="What did you eat today? Share your experience..."
                value={newPost.text}
                onChange={(e) => setNewPost({ ...newPost, text: e.target.value })}
                rows={4}
              />

              <div className="rating-section">
                <label>Rate your experience:</label>
                <div className="star-rating">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      className={`star ${star <= newPost.rating ? 'active' : ''}`}
                      onClick={() => setNewPost({ ...newPost, rating: star })}
                    >
                      ⭐
                    </button>
                  ))}
                </div>
              </div>

              <div className="image-upload-section">
                <label htmlFor="post-image" className="upload-btn">
                  📷 Add Photo
                </label>
                <input
                  id="post-image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                />
                {newPost.image && (
                  <div className="image-preview">
                    <img src={newPost.image} alt="Preview" />
                    <button 
                      className="remove-image"
                      onClick={() => setNewPost({ ...newPost, image: null })}
                    >
                      ✕
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="modal-footer">
              <button className="cancel-btn" onClick={() => setShowCreatePost(false)}>
                Cancel
              </button>
              <button 
                className="post-btn"
                onClick={handleCreatePost}
                disabled={!newPost.text && !newPost.image}
              >
                Post
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Posts Feed */}
      <div className="posts-container">
        {posts.map(post => (
          <div key={post.id} className="post-card">
            {/* Post Header */}
            <div className="post-header">
              <div className="post-user-info">
                <div className="post-avatar">{post.user.avatar}</div>
                <div className="post-user-details">
                  <h4 className="post-user-name">{post.user.name}</h4>
                  <p className="post-meta">
                    {post.restaurant && <span className="restaurant-name">@ {post.restaurant}</span>}
                    <span className="separator">•</span>
                    <span className="post-time">{post.timestamp}</span>
                    <span className="separator">•</span>
                    <span className="post-location">📍 {post.user.location}</span>
                  </p>
                </div>
              </div>
              <button className="post-menu-btn">⋮</button>
            </div>

            {/* Post Image */}
            {post.image && (
              <div className="post-image" onClick={() => openGalleryAt(post.image)} style={{ cursor: 'pointer' }}>
                <img src={post.image} alt={post.dish} />
                {post.dish && (
                  <div className="dish-badge">
                    🍽️ {post.dish}
                  </div>
                )}
              </div>
            )}

            {/* Post Content */}
            <div className="post-content">
              {post.rating && (
                <div className="post-rating">
                  {'⭐'.repeat(Math.floor(post.rating))}
                  <span className="rating-number">{post.rating}</span>
                </div>
              )}
              <p className="post-text">{post.text}</p>
              
              {post.tags && post.tags.length > 0 && (
                <div className="post-tags">
                  {post.tags.map(tag => (
                    <span key={tag} className="tag">#{tag}</span>
                  ))}
                </div>
              )}
            </div>

            {/* Post Actions */}
            <div className="post-actions">
              <button 
                className={`action-btn ${post.liked ? 'liked' : ''}`}
                onClick={() => handleLike(post.id)}
              >
                <span className="action-icon">{post.liked ? '❤️' : '🤍'}</span>
                <span className="action-count">{post.likes}</span>
              </button>
              <button className="action-btn">
                <span className="action-icon">💬</span>
                <span className="action-count">{post.comments}</span>
              </button>
              <button className="action-btn">
                <span className="action-icon">🔗</span>
                Share
              </button>
              <button className="action-btn">
                <span className="action-icon">🔖</span>
                Save
              </button>
            </div>

            {/* Quick Comment */}
            <div className="quick-comment">
              <div className="comment-avatar">{user?.name?.charAt(0) || '👤'}</div>
              <input 
                type="text" 
                placeholder="Write a comment..."
                className="comment-input"
              />
              <button className="send-comment-btn">➤</button>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="load-more">
        <button className="load-more-btn">
          Load More Posts
        </button>
      </div>
  </div>
  {/* Gallery Modal */}
      {galleryOpen && (
        <div className="gallery-modal">
          <div className="gallery-overlay" onClick={closeGallery}></div>
          <div className="gallery-content">
            <button className="gallery-close" onClick={closeGallery}>✕</button>
            <div className="gallery-body">
              <button className="gallery-nav left" onClick={showPrev}>◀</button>
              <img src={galleryImages[galleryIndex]} alt={`Image ${galleryIndex + 1}`} />
              <button className="gallery-nav right" onClick={showNext}>▶</button>
            </div>
            <div className="gallery-footer">
              <span>{galleryIndex + 1} / {galleryImages.length}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SocialFeed;
