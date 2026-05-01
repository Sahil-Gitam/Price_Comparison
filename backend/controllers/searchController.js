const { SearchHistory } = require('../models');
const cache = require('../utils/cache');

// In-memory fallback when MongoDB is not available
const memoryHistory = [];

/**
 * POST /api/search/history — Save a search
 */
const saveSearch = async (req, res, next) => {
  try {
    const { query, resultCount, sessionId } = req.body;
    if (!query) return res.status(400).json({ error: 'Query is required.' });

    try {
      await SearchHistory.create({ query, resultCount, sessionId });
    } catch {
      // MongoDB not available; use in-memory
      memoryHistory.unshift({ query, resultCount, sessionId, timestamp: new Date() });
      if (memoryHistory.length > 100) memoryHistory.pop();
    }

    res.json({ saved: true });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/search/history?sessionId=xxx
 */
const getHistory = async (req, res, next) => {
  try {
    const { sessionId, limit = 10 } = req.query;
    let history = [];

    try {
      const query = sessionId ? { sessionId } : {};
      history = await SearchHistory.find(query).sort({ timestamp: -1 }).limit(Number(limit));
    } catch {
      history = sessionId
        ? memoryHistory.filter((h) => h.sessionId === sessionId).slice(0, Number(limit))
        : memoryHistory.slice(0, Number(limit));
    }

    res.json({ history });
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/search/history — Clear history
 */
const clearHistory = async (req, res, next) => {
  try {
    const { sessionId } = req.query;
    try {
      const q = sessionId ? { sessionId } : {};
      await SearchHistory.deleteMany(q);
    } catch {
      if (sessionId) {
        const idx = memoryHistory.findIndex((h) => h.sessionId === sessionId);
        if (idx > -1) memoryHistory.splice(idx, 1);
      } else {
        memoryHistory.length = 0;
      }
    }
    res.json({ cleared: true });
  } catch (err) {
    next(err);
  }
};

module.exports = { saveSearch, getHistory, clearHistory };
