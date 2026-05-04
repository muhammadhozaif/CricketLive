// In development, points to the local backend.
// In production, set VITE_API_URL to your deployed backend URL (e.g. https://your-backend.vercel.app)
const API_BASE = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/cricket`;

async function fetchAPI(endpoint, params = {}) {
  const url = new URL(`${API_BASE}${endpoint}`);

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.append(key, value);
    }
  });

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

// Countries
export function getCountries(offset = 0) {
  return fetchAPI("/countries", { offset });
}

// Series
export function getSeriesList(offset = 0) {
  return fetchAPI("/series", { offset });
}

export function searchSeries(search, offset = 0) {
  return fetchAPI("/series", { search, offset });
}

export function getSeriesInfo(seriesId) {
  return fetchAPI(`/series/${seriesId}`);
}

export function getSeriesSquad(seriesId) {
  return fetchAPI(`/series/${seriesId}/squad`);
}

// Matches
export function getAllMatches(offset = 0) {
  return fetchAPI("/matches", { offset });
}

export function getCurrentMatches(offset = 0) {
  return fetchAPI("/current-matches", { offset });
}

export function getMatchInfo(matchId) {
  return fetchAPI(`/matches/${matchId}`);
}

// Players
export function getAllPlayers(offset = 0) {
  return fetchAPI("/players", { offset });
}

export function searchPlayers(search, offset = 0) {
  return fetchAPI("/players", { search, offset });
}

// Admin
export async function getAdminStats() {
  const adminBase = import.meta.env.VITE_API_URL || "http://localhost:5000";
  const response = await fetch(`${adminBase}/api/admin/stats`);
  if (!response.ok) throw new Error("Failed to fetch stats");
  return response.json();
}
