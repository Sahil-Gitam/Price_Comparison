const { searchProducts, getSuggestions } = require('../services/productService');

/**
 * GET /api/products/search?q=iphone&sort=price&platform=amazon&minPrice=5000&maxPrice=100000&minRating=4
 */
const search = async (req, res, next) => {
  try {
    const { q, sort, platform, minPrice, maxPrice, minRating } = req.query;
    if (!q || q.trim().length < 2) {
      return res.status(400).json({ error: 'Query must be at least 2 characters.' });
    }

    const results = await searchProducts(q.trim(), { sort, platform, minPrice, maxPrice, minRating });
    res.json(results);
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/products/suggestions?q=iph
 */
const autocomplete = (req, res) => {
  const { q } = req.query;
  const suggestions = getSuggestions(q || '');
  res.json({ suggestions });
};

module.exports = { search, autocomplete };
