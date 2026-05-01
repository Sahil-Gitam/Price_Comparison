const mongoose = require('mongoose');

// ─── Product Schema ───────────────────────────────────────────────────────────
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  normalizedName: { type: String, required: true },
  platform: { type: String, required: true, enum: ['amazon', 'flipkart', 'snapdeal', 'croma', 'reliance'] },
  price: { type: Number, required: true },
  originalPrice: { type: Number },
  discount: { type: Number, default: 0 },
  rating: { type: Number, min: 0, max: 5, default: 0 },
  reviewCount: { type: Number, default: 0 },
  image: { type: String },
  url: { type: String, required: true },
  category: { type: String },
  brand: { type: String },
  inStock: { type: Boolean, default: true },
  lastUpdated: { type: Date, default: Date.now },
});

// ─── Search History Schema ────────────────────────────────────────────────────
const searchHistorySchema = new mongoose.Schema({
  query: { type: String, required: true },
  sessionId: { type: String },
  resultCount: { type: Number, default: 0 },
  timestamp: { type: Date, default: Date.now },
});

// ─── Trending Product Schema ──────────────────────────────────────────────────
const trendingSchema = new mongoose.Schema({
  query: { type: String, required: true },
  searchCount: { type: Number, default: 1 },
  lastSearched: { type: Date, default: Date.now },
  category: { type: String },
});

const Product = mongoose.model('Product', productSchema);
const SearchHistory = mongoose.model('SearchHistory', searchHistorySchema);
const Trending = mongoose.model('Trending', trendingSchema);

module.exports = { Product, SearchHistory, Trending };
