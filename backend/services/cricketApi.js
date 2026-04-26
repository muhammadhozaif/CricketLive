const axios = require('axios');

class CricketAPIService {
  constructor() {
    this.apiKey = process.env.CRICKET_API_KEY;
    this.baseURL = process.env.CRICKET_API_BASE_URL || 'https://api.cricapi.com/v1';
  }

  // Helper method to make API requests
  async makeRequest(endpoint, params = {}) {
    try {
      const response = await axios.get(`${this.baseURL}/${endpoint}`, {
        params: {
          apikey: this.apiKey,
          ...params
        }
      });

      return response.data;
    } catch (error) {
      console.error(`Cricket API Error (${endpoint}):`, error.message);
      throw error;
    }
  }

  // Get list of countries with flags
  async getCountries(offset = 0) {
    return await this.makeRequest('countries', { offset });
  }

  // Get list of all cricket series
  async getSeriesList(offset = 0) {
    return await this.makeRequest('series', { offset });
  }

  // Search for cricket series
  async searchSeries(searchTerm, offset = 0) {
    return await this.makeRequest('series', { offset, search: searchTerm });
  }

  // Get all matches list
  async getAllMatches(offset = 0) {
    return await this.makeRequest('matches', { offset });
  }

  // Get current live matches
  async getCurrentMatches(offset = 0) {
    return await this.makeRequest('currentMatches', { offset });
  }

  // Get series squad list
  async getSeriesSquad(seriesId) {
    return await this.makeRequest('series_squad', { id: seriesId });
  }

  // Get all players list
  async getAllPlayers(offset = 0) {
    return await this.makeRequest('players', { offset });
  }

  // Search for players
  async searchPlayers(searchTerm, offset = 0) {
    return await this.makeRequest('players', { offset, search: searchTerm });
  }

  // Get series information
  async getSeriesInfo(seriesId) {
    return await this.makeRequest('series_info', { id: seriesId });
  }

  // Get match information
  async getMatchInfo(matchId) {
    return await this.makeRequest('match_info', { id: matchId });
  }

  // Get player information
  async getPlayerInfo(playerId) {
    return await this.makeRequest('player_info', { id: playerId });
  }
}

module.exports = new CricketAPIService();
