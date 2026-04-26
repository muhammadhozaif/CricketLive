const NodeCache = require('node-cache');

// Create cache instance with default TTL
const cache = new NodeCache({
  stdTTL: 300, // 5 minutes default
  checkperiod: 600, // Check for expired keys every 10 minutes
  useClones: false // Better performance
});

// Cache duration configurations (in seconds)
const CACHE_TTL = {
  countries: 86400,        // 24 hours
  series: 3600,            // 1 hour
  seriesSearch: 1800,      // 30 minutes
  seriesInfo: 3600,        // 1 hour
  seriesSquad: 86400,      // 24 hours
  matches: 600,            // 10 minutes
  currentMatches: 120,     // 2 minutes
  matchInfo: 300,          // 5 minutes
  players: 3600,           // 1 hour
  playerSearch: 1800,      // 30 minutes
  playerInfo: 86400,       // 24 hours
};

// Cache middleware factory
function createCacheMiddleware(endpointType) {
  const ttl = CACHE_TTL[endpointType] || CACHE_TTL.matches;
  
  return (req, res, next) => {
    const key = req.originalUrl || req.url;
    const cachedResponse = cache.get(key);
    
    if (cachedResponse) {
      console.log(`[CACHE HIT] ${key}`);
      return res.json(cachedResponse);
    }
    
    // Store original res.json
    const originalJson = res.json.bind(res);
    
    // Override res.json to cache the response
    res.json = (body) => {
      if (res.statusCode === 200) {
        cache.set(key, body, ttl);
        console.log(`[CACHE SET] ${key} (TTL: ${ttl}s)`);
      }
      return originalJson(body);
    };
    
    next();
  };
}

// Cache invalidation helper
function invalidateCache(pattern) {
  const keys = cache.keys();
  keys.forEach(key => {
    if (key.includes(pattern)) {
      cache.del(key);
      console.log(`[CACHE INVALIDATED] ${key}`);
    }
  });
}

// Get cache statistics
function getCacheStats() {
  const stats = cache.getStats();
  return {
    keys: cache.keys().length,
    hits: stats.hits,
    misses: stats.misses,
    hitRate: stats.hits / (stats.hits + stats.misses) * 100 || 0
  };
}

module.exports = {
  cache,
  createCacheMiddleware,
  invalidateCache,
  getCacheStats,
  CACHE_TTL
};
