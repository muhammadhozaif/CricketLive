const axios = require('axios');
const { apiTracker } = require('../middleware/apiTracker');

const apiKey = process.env.CRICKET_API_KEY;
const baseURL = process.env.CRICKET_API_BASE_URL || 'https://api.cricapi.com/v1';

// Helper function to make API requests
async function makeRequest(endpoint, params = {}) {
  try {
    // Check if we can make the request
    if (!apiTracker.canMakeRequest()) {
      throw new Error('Daily API limit reached');
    }
    
    const response = await axios.get(`${baseURL}/${endpoint}`, {
      params: {
        apikey: apiKey,
        ...params
      },
      timeout: 10000 // 10 second timeout
    });

    return response.data;
  } catch (error) {
    if (error.response) {
      // API responded with error status
      console.error(`Cricket API Error (${endpoint}):`, error.response.status, error.response.data);
      throw new Error(error.response.data.message || 'API request failed');
    } else if (error.request) {
      // Request was made but no response
      console.error(`Cricket API Timeout (${endpoint}):`, error.message);
      throw new Error('API request timeout. Please try again.');
    } else {
      // Something else happened
      console.error(`Cricket API Error (${endpoint}):`, error.message);
      throw error;
    }
  }
}

// Get list of countries with flags
async function getCountries(offset = 0) {
  return await makeRequest('countries', { offset });
}

// Get list of all cricket series
async function getSeriesList(offset = 0) {
  return await makeRequest('series', { offset });
}

// Search for cricket series
async function searchSeries(searchTerm, offset = 0) {
  return await makeRequest('series', { offset, search: searchTerm });
}

// Get all matches list
async function getAllMatches(offset = 0) {
  return await makeRequest('matches', { offset });
}

// Get current live matches
async function getCurrentMatches(offset = 0) {
  return await makeRequest('currentMatches', { offset });
}

// Get series squad list
async function getSeriesSquad(seriesId) {
  return await makeRequest('series_squad', { id: seriesId });
}

// Get all players list
async function getAllPlayers(offset = 0) {
  return await makeRequest('players', { offset });
}

// Search for players
async function searchPlayers(searchTerm, offset = 0) {
  return await makeRequest('players', { offset, search: searchTerm });
}

// Get series information
async function getSeriesInfo(seriesId) {
  return await makeRequest('series_info', { id: seriesId });
}

// Get match information
async function getMatchInfo(matchId) {
  return await makeRequest('match_info', { id: matchId });
}

// Get player information
async function getPlayerInfo(playerId) {
  return await makeRequest('player_info', { id: playerId });
}

module.exports = {
  getCountries,
  getSeriesList,
  searchSeries,
  getAllMatches,
  getCurrentMatches,
  getSeriesSquad,
  getAllPlayers,
  searchPlayers,
  getSeriesInfo,
  getMatchInfo,
  getPlayerInfo
};
