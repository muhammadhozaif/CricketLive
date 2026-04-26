const morgan = require('morgan');

// Development logger
const devLogger = morgan('dev');

// Production logger (compact)
const prodLogger = morgan('combined');

// Custom logger for API calls
function apiLogger(req, res, next) {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    const method = req.method;
    const url = req.originalUrl;
    const status = res.statusCode;
    
    // Only log API routes
    if (url.startsWith('/api')) {
      const color = status >= 400 ? '❌' : status >= 300 ? '🔄' : '✅';
      console.log(`${color} ${method} ${url} - ${status} (${duration}ms)`);
    }
  });
  
  next();
}

const logger = process.env.NODE_ENV === 'development' ? devLogger : prodLogger;
logger.apiLogger = apiLogger;

module.exports = logger;
