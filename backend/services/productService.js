const Fuse = require('fuse.js');
const { mockProducts, trendingQueries, suggestions } = require('../utils/mockData');
const cache = require('../utils/cache');

/**
 * Normalize a product name for fuzzy matching
 */
const normalizeName = (name) =>
  name.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();

/**
 * Calculate discount percentage
 */
const calcDiscount = (price, originalPrice) => {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
};

/**
 * Calculate a "value score" combining price rank and rating
 */
const calcValueScore = (price, rating, maxPrice) => {
  const priceScore = maxPrice > 0 ? (1 - price / maxPrice) * 50 : 0;
  const ratingScore = (rating / 5) * 50;
  return Math.round(priceScore + ratingScore);
};

/**
 * Fetch mock products for a platform (simulates API call)
 */
const fetchFromPlatform = async (platform, query) => {
  // Simulate network delay (50–200ms)
  await new Promise((r) => setTimeout(r, Math.random() * 150 + 50));
  const key = Object.keys(mockProducts).find((k) =>
    normalizeName(query).includes(k) || k.includes(normalizeName(query).split(' ')[0])
  );
  if (!key) return [];
  return mockProducts[key].filter((p) => p.platform === platform);
};

/**
 * Main search function: fetches from all platforms, normalizes, enriches
 */
const searchProducts = async (query, { sort = 'price', platform, minPrice, maxPrice, minRating } = {}) => {
  const cacheKey = `search:${normalizeName(query)}:${sort}:${platform}:${minPrice}:${maxPrice}:${minRating}`;
  const cached = cache.get(cacheKey);
  if (cached) return { ...cached, fromCache: true };

  const platforms = ['amazon', 'flipkart', 'snapdeal', 'croma', 'reliance'];
  const selectedPlatforms = platform && platform !== 'all' ? [platform] : platforms;

  // Fetch from all platforms concurrently
  const results = await Promise.allSettled(
    selectedPlatforms.map((p) => fetchFromPlatform(p, query))
  );

  let products = results
    .filter((r) => r.status === 'fulfilled')
    .flatMap((r) => r.value);

  // Fallback: fuzzy search across all mock data
  if (products.length === 0) {
    const allProducts = Object.values(mockProducts).flat();
    const fuse = new Fuse(allProducts, {
      keys: ['name', 'brand', 'category'],
      threshold: 0.4,
    });
    products = fuse.search(query).map((r) => r.item);
  }

  const maxPriceVal = Math.max(...products.map((p) => p.price), 1);

  // Enrich products
  products = products.map((p) => ({
    ...p,
    id: `${p.platform}-${Buffer.from(p.url).toString('base64').slice(0, 8)}`,
    discount: calcDiscount(p.price, p.originalPrice),
    valueScore: calcValueScore(p.price, p.rating, maxPriceVal),
    normalizedName: normalizeName(p.name),
  }));

  // Apply filters
  if (minPrice) products = products.filter((p) => p.price >= Number(minPrice));
  if (maxPrice) products = products.filter((p) => p.price <= Number(maxPrice));
  if (minRating) products = products.filter((p) => p.rating >= Number(minRating));

  // Sort
  const sorters = {
    price: (a, b) => a.price - b.price,
    rating: (a, b) => b.rating - a.rating,
    discount: (a, b) => b.discount - a.discount,
    value: (a, b) => b.valueScore - a.valueScore,
  };
  products.sort(sorters[sort] || sorters.price);

  // Tag best deal & best value
  if (products.length > 0) {
    const cheapest = products.reduce((min, p) => (p.price < min.price ? p : min));
    const bestValue = [...products].sort((a, b) => b.valueScore - a.valueScore)[0];
    products = products.map((p) => ({
      ...p,
      isCheapest: p.id === cheapest.id,
      isBestValue: p.id === bestValue.id,
    }));
  }

  const response = {
    query,
    total: products.length,
    products,
    platforms: [...new Set(products.map((p) => p.platform))],
    priceRange: {
      min: products.length ? Math.min(...products.map((p) => p.price)) : 0,
      max: products.length ? Math.max(...products.map((p) => p.price)) : 0,
    },
    fetchedAt: new Date().toISOString(),
    fromCache: false,
  };

  cache.set(cacheKey, response);
  return response;
};

/**
 * Autocomplete suggestions using fuzzy matching
 */
const getSuggestions = (query) => {
  if (!query || query.length < 2) return [];
  const fuse = new Fuse(suggestions, { threshold: 0.4 });
  return fuse.search(query).map((r) => r.item).slice(0, 8);
};

/**
 * Get trending products
 */
const getTrending = () => trendingQueries;

module.exports = { searchProducts, getSuggestions, getTrending, normalizeName };
