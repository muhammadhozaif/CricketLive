import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { getCurrentMatches, getSeriesList, getAllMatches } from '../services/api';
import MatchCard from '../components/MatchCard';
import Loader from '../components/Loader';

export default function HomePage() {
  const { data: liveData, isLoading: liveLoading, error: liveError } = useQuery({
    queryKey: ['currentMatches'],
    queryFn: () => getCurrentMatches(),
    staleTime: 2 * 60 * 1000,
  });

  const { data: seriesData } = useQuery({
    queryKey: ['series'],
    queryFn: () => getSeriesList(),
    staleTime: 60 * 60 * 1000,
  });

  const { data: matchesData } = useQuery({
    queryKey: ['matches'],
    queryFn: () => getAllMatches(),
    staleTime: 10 * 60 * 1000,
  });

  const liveMatches = liveData?.data || [];
  const series = seriesData?.data || [];
  const allMatches = matchesData?.data || [];
  const apiInfo = liveData?.info || matchesData?.info || {};

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 sm:p-8 text-white">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">🏏</span>
          <h1 className="text-2xl sm:text-3xl font-bold">CricketLive</h1>
        </div>
        <p className="text-blue-100 text-sm sm:text-base max-w-xl">
          Follow live scores, browse series, and explore player stats — all in real time.
        </p>
        {apiInfo.hitsToday !== undefined && (
          <div className="mt-4 flex items-center gap-4 text-xs text-blue-200">
            <span>API Hits: {apiInfo.hitsToday}/{apiInfo.hitsLimit}</span>
            <span>Cache: {apiInfo.offsetRows !== undefined ? 'Active' : 'Cold'}</span>
          </div>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-5 text-white">
          <h3 className="text-sm font-medium opacity-90">Live Matches</h3>
          <p className="text-3xl font-bold mt-1">{liveMatches.length}</p>
        </div>
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-5 text-white">
          <h3 className="text-sm font-medium opacity-90">Total Matches</h3>
          <p className="text-3xl font-bold mt-1">{allMatches.length}</p>
        </div>
        <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-5 text-white">
          <h3 className="text-sm font-medium opacity-90">Active Series</h3>
          <p className="text-3xl font-bold mt-1">{series.length}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-5 text-white">
          <h3 className="text-sm font-medium opacity-90">API Remaining</h3>
          <p className="text-3xl font-bold mt-1">{apiInfo.hitsLimit ? apiInfo.hitsLimit - (apiInfo.hitsToday || 0) : '-'}</p>
        </div>
      </div>

      {/* Live Matches Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Live & Recent Matches</h2>
          <Link
            to="/matches"
            className="text-sm font-medium text-blue-600 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2 py-1"
          >
            View All →
          </Link>
        </div>

        {liveLoading ? (
          <Loader text="Fetching live matches..." />
        ) : liveError ? (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">
            Failed to load live matches. The API might be rate-limited.
          </div>
        ) : liveMatches.length === 0 ? (
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 text-center">
            <p className="text-gray-500 text-sm">No live matches at the moment.</p>
            <p className="text-gray-400 text-xs mt-1">Check back later for updates!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {liveMatches.slice(0, 6).map(match => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        )}
      </section>

      {/* Featured Series */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Featured Series</h2>
          <Link
            to="/series"
            className="text-sm font-medium text-blue-600 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2 py-1"
          >
            View All →
          </Link>
        </div>

        {series.length === 0 ? (
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 text-center">
            <p className="text-gray-500 text-sm">No series data available.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {series.slice(0, 6).map(s => (
              <Link
                key={s.id}
                to={`/series/${s.id}`}
                className="block bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <h3 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-2">{s.name}</h3>
                <p className="text-xs text-gray-500 mb-3">
                  {s.startDate} — {s.endDate}
                </p>
                <div className="flex gap-3 text-xs">
                  {s.t20 > 0 && (
                    <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full font-medium">
                      {s.t20} T20
                    </span>
                  )}
                  {s.odi > 0 && (
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full font-medium">
                      {s.odi} ODI
                    </span>
                  )}
                  {s.test > 0 && (
                    <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded-full font-medium">
                      {s.test} Test
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
