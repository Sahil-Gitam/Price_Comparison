const NodeCache = require('node-cache');

// TTL: 5 minutes by default
const cache = new NodeCache({ stdTTL: parseInt(process.env.CACHE_TTL) || 300, checkperiod: 60 });

const cacheService = {
  get: (key) => cache.get(key),
  set: (key, value, ttl) => ttl ? cache.set(key, value, ttl) : cache.set(key, value),
  del: (key) => cache.del(key),
  flush: () => cache.flushAll(),
  keys: () => cache.keys(),
  stats: () => cache.getStats(),
};

module.exports = cacheService;
