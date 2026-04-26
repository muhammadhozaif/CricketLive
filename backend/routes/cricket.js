const express = require('express');
const router = express.Router();
const cricketApi = require('../services/cricketApi');
const { createCacheMiddleware } = require('../middleware/cache');

// Get countries with flags (cache 24 hours)
router.get('/countries', createCacheMiddleware('countries'), async (req, res) => {
  try {
    const { offset = 0 } = req.query;
    const data = await cricketApi.getCountries(offset);
    res.json(data);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Get all cricket series (cache 1 hour)
router.get('/series', createCacheMiddleware('series'), async (req, res) => {
  try {
    const { offset = 0, search } = req.query;
    
    let data;
    if (search) {
      data = await cricketApi.searchSeries(search, offset);
    } else {
      data = await cricketApi.getSeriesList(offset);
    }
    
    res.json(data);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Get all matches (cache 10 minutes)
router.get('/matches', createCacheMiddleware('matches'), async (req, res) => {
  try {
    const { offset = 0 } = req.query;
    const data = await cricketApi.getAllMatches(offset);
    res.json(data);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Get current/live matches (cache 2 minutes)
router.get('/current-matches', createCacheMiddleware('currentMatches'), async (req, res) => {
  try {
    const { offset = 0 } = req.query;
    const data = await cricketApi.getCurrentMatches(offset);
    res.json(data);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Get series squad (cache 24 hours)
router.get('/series/:seriesId/squad', createCacheMiddleware('seriesSquad'), async (req, res) => {
  try {
    const { seriesId } = req.params;
    const data = await cricketApi.getSeriesSquad(seriesId);
    res.json(data);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Get all players (cache 1 hour)
router.get('/players', createCacheMiddleware('players'), async (req, res) => {
  try {
    const { offset = 0, search } = req.query;
    
    let data;
    if (search) {
      data = await cricketApi.searchPlayers(search, offset);
    } else {
      data = await cricketApi.getAllPlayers(offset);
    }
    
    res.json(data);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Get series info (cache 1 hour)
router.get('/series/:seriesId', createCacheMiddleware('seriesInfo'), async (req, res) => {
  try {
    const { seriesId } = req.params;
    const data = await cricketApi.getSeriesInfo(seriesId);
    res.json(data);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Get match info (cache 5 minutes)
router.get('/matches/:matchId', createCacheMiddleware('matchInfo'), async (req, res) => {
  try {
    const { matchId } = req.params;
    const data = await cricketApi.getMatchInfo(matchId);
    res.json(data);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Get player info (cache 24 hours)
router.get('/players/:playerId', createCacheMiddleware('playerInfo'), async (req, res) => {
  try {
    const { playerId } = req.params;
    const data = await cricketApi.getPlayerInfo(playerId);
    res.json(data);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

module.exports = router;
