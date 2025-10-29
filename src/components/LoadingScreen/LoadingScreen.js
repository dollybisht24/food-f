import React, { useState, useEffect } from 'react';
import './LoadingScreen.css';

const LoadingScreen = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Preparing delicious food...');

  const loadingMessages = [
    'Preparing delicious food...',
    'Finding best restaurants...',
    'Loading fresh ingredients...',
    'Almost ready to serve...'
  ];

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            if (onLoadingComplete) onLoadingComplete();
          }, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    const messageInterval = setInterval(() => {
      setLoadingText(prev => {
        const currentIndex = loadingMessages.indexOf(prev);
        const nextIndex = (currentIndex + 1) % loadingMessages.length;
        return loadingMessages[nextIndex];
      });
    }, 1500);

    return () => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
    };
  }, []);

  return (
    <div className="loading-screen">
      <div className="loading-content">
        <div className="loading-logo">
          <div className="food-icon">🍽️</div>
          <h1 className="brand-name">Taste Craft</h1>
        </div>
        
        <div className="loading-animation">
          <div className="food-emoji">🍕</div>
          <div className="food-emoji">🍔</div>
          <div className="food-emoji">🍜</div>
          <div className="food-emoji">🍰</div>
        </div>

        <div className="loading-bar-container">
          <div 
            className="loading-bar" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <p className="loading-text">{loadingText}</p>
        <p className="loading-percentage">{progress}%</p>
      </div>

      <div className="loading-background">
        <div className="floating-food">🍕</div>
        <div className="floating-food">🍔</div>
        <div className="floating-food">🍜</div>
        <div className="floating-food">🍰</div>
        <div className="floating-food">🥗</div>
        <div className="floating-food">🍱</div>
      </div>
    </div>
  );
};

export default LoadingScreen;
