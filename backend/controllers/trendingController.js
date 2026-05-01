const { getTrending } = require('../services/productService');

/**
 * GET /api/trending
 */
const trending = (req, res) => {
  const data = getTrending();
  res.json({ trending: data });
};

module.exports = { trending };
