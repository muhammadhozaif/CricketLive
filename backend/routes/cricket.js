const express = require('express');
const router = express.Router();
const cricketApi = require('../services/cricketApi');

// Get countries with flags
router.get('/countries', async (req, res) => {
  try {
    const { offset = 0 } = req.query;
    const data = await cricketApi.getCountries(offset);
    res.json(data);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Get all cricket series
router.get('/series', async (req, res) => {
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

// Get all matches
router.get('/matches', async (req, res) => {
  try {
    const { offset = 0 } = req.query;
    const data = await cricketApi.getAllMatches(offset);
    res.json(data);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Get current/live matches
router.get('/current-matches', async (req, res) => {
  try {
    const { offset = 0 } = req.query;
    const data = await cricketApi.getCurrentMatches(offset);
    res.json(data);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Get series squad
router.get('/series/:seriesId/squad', async (req, res) => {
  try {
    const { seriesId } = req.params;
    const data = await cricketApi.getSeriesSquad(seriesId);
    res.json(data);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Get all players
router.get('/players', async (req, res) => {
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

// Get series info
router.get('/series/:seriesId', async (req, res) => {
  try {
    const { seriesId } = req.params;
    const data = await cricketApi.getSeriesInfo(seriesId);
    res.json(data);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Get match info
router.get('/matches/:matchId', async (req, res) => {
  try {
    const { matchId } = req.params;
    const data = await cricketApi.getMatchInfo(matchId);
    res.json(data);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Get player info
router.get('/players/:playerId', async (req, res) => {
  try {
    const { playerId } = req.params;
    const data = await cricketApi.getPlayerInfo(playerId);
    res.json(data);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

module.exports = router;
