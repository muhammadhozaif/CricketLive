const NodeCache = require("node-cache");

// Cache duration configurations (in seconds)
const CACHE_TTL = {
  countries: 86400, // 24 hours
  series: 3600, // 1 hour
  seriesSearch: 1800, // 30 minutes
  seriesInfo: 3600, // 1 hour
  seriesSquad: 86400, // 24 hours
  matches: 600, // 10 minutes
  currentMatches: 120, // 2 minutes
  matchInfo: 300, // 5 minutes
  players: 3600, // 1 hour
  playerSearch: 1800, // 30 minutes
};

// ─────────────────────────────────────────────────────────────────────────────
// Cache adapter — Vercel KV in production, node-cache in development.
//
// Vercel KV persists across serverless invocations (critical on Vercel).
// node-cache is in-memory and works fine for local development.
// ─────────────────────────────────────────────────────────────────────────────

const isVercelKvAvailable =
  process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN;

// In-memory fallback (development / non-Vercel environments)
const localCache = new NodeCache({
  stdTTL: 300,
  checkperiod: 600,
  useClones: false,
});

// Unified async cache interface
const cacheAdapter = {
  async get(key) {
    if (isVercelKvAvailable) {
      const { kv } = await import("@vercel/kv");
      return kv.get(key);
    }
    return localCache.get(key) ?? null;
  },

  async set(key, value, ttl) {
    if (isVercelKvAvailable) {
      const { kv } = await import("@vercel/kv");
      await kv.set(key, value, { ex: ttl });
    } else {
      localCache.set(key, value, ttl);
    }
  },

  async del(key) {
    if (isVercelKvAvailable) {
      const { kv } = await import("@vercel/kv");
      await kv.del(key);
    } else {
      localCache.del(key);
    }
  },

  async flushAll() {
    if (isVercelKvAvailable) {
      // KV doesn't support full flush — clear known key patterns instead
      console.warn("[CACHE] flushAll not supported on Vercel KV");
    } else {
      localCache.flushAll();
    }
  },

  keys() {
    // Only available for local cache
    if (!isVercelKvAvailable) {
      return localCache.keys();
    }
    return [];
  },

  getStats() {
    if (!isVercelKvAvailable) {
      const stats = localCache.getStats();
      return {
        keys: localCache.keys().length,
        hits: stats.hits,
        misses: stats.misses,
        hitRate: (stats.hits / (stats.hits + stats.misses)) * 100 || 0,
        backend: "node-cache (in-memory)",
      };
    }
    return {
      keys: null,
      hits: null,
      misses: null,
      hitRate: null,
      backend: "Vercel KV (Redis)",
    };
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Cache middleware factory
// ─────────────────────────────────────────────────────────────────────────────

function createCacheMiddleware(endpointType) {
  const ttl = CACHE_TTL[endpointType] || CACHE_TTL.matches;

  return async (req, res, next) => {
    const key = req.originalUrl || req.url;

    try {
      const cached = await cacheAdapter.get(key);
      if (cached) {
        console.log(`[CACHE HIT] ${key}`);
        return res.json(cached);
      }
    } catch (err) {
      // Cache read failure — proceed without cache rather than crashing
      console.error(`[CACHE ERROR] read failed for ${key}:`, err.message);
    }

    // Intercept res.json to store the response in cache
    const originalJson = res.json.bind(res);
    res.json = (body) => {
      if (res.statusCode === 200) {
        cacheAdapter.set(key, body, ttl).catch((err) => {
          console.error(`[CACHE ERROR] write failed for ${key}:`, err.message);
        });
        console.log(`[CACHE SET] ${key} (TTL: ${ttl}s)`);
      }
      return originalJson(body);
    };

    next();
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Helpers (used by admin routes)
// ─────────────────────────────────────────────────────────────────────────────

function getCacheStats() {
  return cacheAdapter.getStats();
}

// Expose a cache object compatible with the admin route's cache.flushAll() call
const cache = {
  flushAll: () => cacheAdapter.flushAll(),
  keys: () => cacheAdapter.keys(),
};

module.exports = {
  cache,
  createCacheMiddleware,
  getCacheStats,
  CACHE_TTL,
};
