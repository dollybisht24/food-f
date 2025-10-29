import axios from 'axios';

// Get your Unsplash Access Key from: https://unsplash.com/developers
const UNSPLASH_ACCESS_KEY = process.env.REACT_APP_UNSPLASH_ACCESS_KEY || 'YOUR_UNSPLASH_ACCESS_KEY';
const UNSPLASH_API_URL = 'https://api.unsplash.com';

// Cache for storing fetched images
const imageCache = new Map();

/**
 * Search for food images on Unsplash
 * @param {string} query - Search query (e.g., 'pizza', 'burger', 'pasta')
 * @param {number} count - Number of images to fetch (default: 10)
 * @returns {Promise<Array>} Array of image URLs
 */
export const searchFoodImages = async (query, count = 10) => {
  // Check cache first
  const cacheKey = `${query}-${count}`;
  if (imageCache.has(cacheKey)) {
    return imageCache.get(cacheKey);
  }

  try {
    const response = await axios.get(`${UNSPLASH_API_URL}/search/photos`, {
      params: {
        query: `${query} food`,
        per_page: count,
        orientation: 'landscape',
      },
      headers: {
        Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
      },
    });

    const images = response.data.results.map(photo => ({
      id: photo.id,
      url: photo.urls.regular,
      thumbnail: photo.urls.small,
      downloadUrl: photo.links.download_location,
      photographer: photo.user.name,
      photographerUrl: photo.user.links.html,
    }));

    // Cache the results
    imageCache.set(cacheKey, images);

    return images;
  } catch (error) {
    console.error('Error fetching images from Unsplash:', error);
    return [];
  }
};

/**
 * Get a random food image for a category
 * @param {string} category - Food category
 * @returns {Promise<string>} Image URL
 */
export const getRandomFoodImage = async (category) => {
  try {
    const response = await axios.get(`${UNSPLASH_API_URL}/photos/random`, {
      params: {
        query: `${category} food`,
        orientation: 'landscape',
      },
      headers: {
        Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
      },
    });

    return response.data.urls.regular;
  } catch (error) {
    console.error('Error fetching random image from Unsplash:', error);
    return 'https://via.placeholder.com/400x250?text=Food+Image';
  }
};

/**
 * Get restaurant ambiance images
 * @param {string} cuisineType - Type of cuisine (e.g., 'italian', 'indian', 'chinese')
 * @returns {Promise<string>} Image URL
 */
export const getRestaurantImage = async (cuisineType) => {
  const cacheKey = `restaurant-${cuisineType}`;
  if (imageCache.has(cacheKey)) {
    return imageCache.get(cacheKey);
  }

  try {
    const response = await axios.get(`${UNSPLASH_API_URL}/photos/random`, {
      params: {
        query: `${cuisineType} restaurant interior`,
        orientation: 'landscape',
      },
      headers: {
        Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
      },
    });

    const imageUrl = response.data.urls.regular;
    imageCache.set(cacheKey, imageUrl);

    return imageUrl;
  } catch (error) {
    console.error('Error fetching restaurant image from Unsplash:', error);
    return 'https://via.placeholder.com/800x400?text=Restaurant';
  }
};

/**
 * Clear the image cache
 */
export const clearImageCache = () => {
  imageCache.clear();
};

/**
 * Preload images for common food categories
 */
export const preloadCommonFoodImages = async () => {
  const commonCategories = [
    'pizza',
    'burger',
    'pasta',
    'salad',
    'dessert',
    'biryani',
    'curry',
    'noodles',
    'sushi',
    'steak',
  ];

  const promises = commonCategories.map(category => 
    searchFoodImages(category, 5)
  );

  await Promise.all(promises);
};

export default {
  searchFoodImages,
  getRandomFoodImage,
  getRestaurantImage,
  clearImageCache,
  preloadCommonFoodImages,
};
