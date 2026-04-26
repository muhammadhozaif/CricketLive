const express = require('express');
const router = express.Router();
const { getCacheStats, cache, CACHE_TTL } = require('../middleware/cache');
const { apiTracker } = require('../middleware/apiTracker');

// Get API usage statistics
router.get('/stats', (req, res) => {
  const apiStats = apiTracker.getStats();
  const cacheStats = getCacheStats();
  
  res.json({
    status: 'success',
    data: {
      api: apiStats,
      cache: cacheStats,
      server: {
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        nodeVersion: process.version,
        environment: process.env.NODE_ENV || 'development'
      }
    }
  });
});

// Clear cache (for testing purposes)
router.post('/cache/clear', (req, res) => {
  cache.flushAll();
  res.json({
    status: 'success',
    message: 'Cache cleared successfully'
  });
});

// Get cache details
router.get('/cache', (req, res) => {
  const keys = cache.keys();
  const stats = getCacheStats();
  
  res.json({
    status: 'success',
    data: {
      keys: keys,
      count: keys.length,
      stats: stats
    }
  });
});

// Reset API counter (for testing)
router.post('/api/reset-counter', (req, res) => {
  if (process.env.NODE_ENV === 'production') {
    return res.status(403).json({
      status: 'error',
      message: 'This endpoint is disabled in production'
    });
  }
  
  apiTracker.hits = 0;
  res.json({
    status: 'success',
    message: 'API counter reset successfully',
    stats: apiTracker.getStats()
  });
});

module.exports = router;
