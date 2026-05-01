// Vercel Serverless Function — wraps the Express backend
require('dotenv').config({ path: require('path').resolve(__dirname, '../backend/.env') });
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const productRoutes = require('../backend/routes/productRoutes');
const searchRoutes = require('../backend/routes/searchRoutes');
const trendingRoutes = require('../backend/routes/trendingRoutes');
const errorHandler = require('../backend/middleware/errorHandler');

const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({ origin: '*' }));
app.use(express.json());

// Rate limiting: 100 requests per 15 minutes per IP
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { error: 'Too many requests, please try again later.' },
});
app.use('/api/', limiter);

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/api/products', productRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/trending', trendingRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// ─── Error Handler ────────────────────────────────────────────────────────────
app.use(errorHandler);

module.exports = app;
