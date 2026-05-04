const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const path = require("path");
require("dotenv").config();

const cricketRoutes = require("./routes/cricket");
const adminRoutes = require("./routes/admin");
const requestLogger = require("./middleware/requestLogger");
const { trackApiUsage } = require("./middleware/apiTracker");
const { errorHandler, notFoundHandler } = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        scriptSrc: [
          "'self'",
          "'unsafe-inline'",
          "'unsafe-eval'",
          "'unsafe-hashes'",
        ],
        scriptSrcAttr: ["'unsafe-inline'", "'unsafe-hashes'"],
        imgSrc: ["'self'", "data:", "https:"],
        connectSrc: ["'self'", "http://localhost:5000"],
        fontSrc: ["'self'"],
        objectSrc: ["'none'"],
        mediaSrc: ["'self'"],
        frameSrc: ["'none'"],
      },
    },
  }),
);

// CORS configuration
app.use(
  cors({
    origin:
      process.env.NODE_ENV === "production"
        ? process.env.FRONTEND_URL
          ? process.env.FRONTEND_URL.split(",")
          : true
        : [
            "http://localhost:5173",
            "http://localhost:3000",
            "http://localhost:5000",
          ],
    credentials: true,
  }),
);

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use(requestLogger);
app.use(requestLogger.apiLogger);

// API rate limiting
app.use("/api", trackApiUsage);

// Serve static files from public directory
app.use(express.static(path.join(__dirname, "public")));

// Explicit route for test page
app.get("/test", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "test.html"));
});

// Routes
app.get("/", (req, res) => {
  res.json({
    message: "Cricket App Backend API",
    version: "1.0.0",
    endpoints: {
      health: "/api/health",
      cricket: "/api/cricket",
      admin: "/api/admin",
      docs: "/api/docs",
      test: "/test",
    },
    documentation: {
      cricket: "https://api.cricapi.com/v1",
      local: "/api/docs",
    },
    testInterface: "/test or /test.html",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// API documentation
app.get("/api/docs", (req, res) => {
  res.json({
    status: "success",
    endpoints: {
      cricket: {
        countries: "GET /api/cricket/countries?offset=0",
        series: "GET /api/cricket/series?offset=0&search=IPL",
        seriesInfo: "GET /api/cricket/series/:id",
        seriesSquad: "GET /api/cricket/series/:id/squad",
        matches: "GET /api/cricket/matches?offset=0",
        currentMatches: "GET /api/cricket/current-matches?offset=0",
        matchInfo: "GET /api/cricket/matches/:id",
        players: "GET /api/cricket/players?offset=0&search=Kohli",
        playerInfo: "GET /api/cricket/players/:id",
      },
      admin: {
        stats: "GET /api/admin/stats",
        cache: "GET /api/admin/cache",
        clearCache: "POST /api/admin/cache/clear",
        resetCounter: "POST /api/admin/api/reset-counter (dev only)",
      },
    },
  });
});

// Cricket API routes
app.use("/api/cricket", cricketRoutes);

// Admin routes
app.use("/api/admin", adminRoutes);

// 404 handler
app.use(notFoundHandler);

// Global error handler
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log("\n========================================");
  console.log("🏏 Cricket App Backend Server");
  console.log("========================================");
  console.log(`🚀 Server: http://localhost:${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(`📡 Cricket API: ${process.env.CRICKET_API_BASE_URL}`);
  console.log(`📖 API Docs: http://localhost:${PORT}/api/docs`);
  console.log(`📊 Admin Stats: http://localhost:${PORT}/api/admin/stats`);
  console.log("========================================\n");
});

module.exports = app;
