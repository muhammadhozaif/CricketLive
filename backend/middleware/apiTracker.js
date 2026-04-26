// Track API hits to stay within 500/day limit
const apiTracker = {
  hits: 0,
  limit: 500,
  resetTime: null,
  
  initialize() {
    this.resetTime = new Date();
    this.resetTime.setHours(24, 0, 0, 0); // Reset at midnight
    
    // Auto-reset at midnight
    const timeUntilReset = this.resetTime - new Date();
    if (timeUntilReset > 0) {
      setTimeout(() => {
        this.hits = 0;
        this.resetTime.setDate(this.resetTime.getDate() + 1);
        console.log('[API TRACKER] Daily hit counter reset');
        this.initialize();
      }, timeUntilReset);
    }
    
    console.log(`[API TRACKER] Initialized. Hits: ${this.hits}/${this.limit}`);
  },
  
  increment() {
    this.hits++;
    
    const remaining = this.limit - this.hits;
    const percentage = (this.hits / this.limit) * 100;
    
    console.log(`[API TRACKER] Hit #${this.hits}/${this.limit} (${percentage.toFixed(1)}%) - ${remaining} remaining`);
    
    // Warning at 80%
    if (percentage >= 80 && percentage < 90) {
      console.warn('[API TRACKER] ⚠️ Warning: 80% of daily limit used');
    }
    
    // Critical warning at 90%
    if (percentage >= 90 && percentage < 95) {
      console.error('[API TRACKER] 🚨 Critical: 90% of daily limit used');
    }
    
    // Limit reached
    if (this.hits >= this.limit) {
      console.error('[API TRACKER] ❌ DAILY LIMIT REACHED');
      return false;
    }
    
    return true;
  },
  
  getStats() {
    return {
      hits: this.hits,
      limit: this.limit,
      remaining: this.limit - this.hits,
      percentage: (this.hits / this.limit) * 100,
      resetTime: this.resetTime
    };
  },
  
  canMakeRequest() {
    return this.hits < this.limit;
  }
};

// Initialize tracker
apiTracker.initialize();

// Middleware to track API calls
function trackApiUsage(req, res, next) {
  // Only track cricket API endpoints
  if (req.path.startsWith('/api/cricket')) {
    if (!apiTracker.increment()) {
      return res.status(429).json({
        status: 'error',
        message: 'Daily API limit reached. Please try again tomorrow.',
        info: apiTracker.getStats()
      });
    }
  }
  next();
}

module.exports = {
  apiTracker,
  trackApiUsage
};
