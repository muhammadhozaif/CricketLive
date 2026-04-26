// Global error handler
function errorHandler(err, req, res, next) {
  console.error('[ERROR]', err.message);
  
  // Log full error in development
  if (process.env.NODE_ENV === 'development') {
    console.error(err.stack);
  }
  
  // Handle specific error types
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      status: 'error',
      message: 'Validation Error',
      errors: err.message
    });
  }
  
  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({
      status: 'error',
      message: 'Unauthorized access'
    });
  }
  
  if (err.code === 'ECONNREFUSED' || err.code === 'ENOTFOUND') {
    return res.status(503).json({
      status: 'error',
      message: 'External service unavailable. Please try again later.'
    });
  }
  
  // Default error response
  res.status(err.status || 500).json({
    status: 'error',
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
}

// 404 handler
function notFoundHandler(req, res) {
  res.status(404).json({
    status: 'error',
    message: `Route ${req.originalUrl} not found`
  });
}

module.exports = {
  errorHandler,
  notFoundHandler
};
