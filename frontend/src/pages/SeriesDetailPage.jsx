import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getSeriesInfo, getSeriesSquad } from '../services/api';
import MatchCard from '../components/MatchCard';
import Loader from '../components/Loader';

export default function SeriesDetailPage() {
  const { id } = useParams();

  const { data: infoData, isLoading: infoLoading, error } = useQuery({
    queryKey: ['seriesInfo', id],
    queryFn: () => getSeriesInfo(id),
    staleTime: 60 * 60 * 1000,
    enabled: !!id,
  });

  const { data: squadData } = useQuery({
    queryKey: ['seriesSquad', id],
    queryFn: () => getSeriesSquad(id),
    staleTime: 24 * 60 * 60 * 1000,
    enabled: !!id,
  });

  const series = infoData?.data;
  const matches = infoData?.data?.matchList || [];
  const squads = squadData?.data || [];

  if (infoLoading) return <Loader text="Loading series details..." />;

  if (error || !series) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 mb-4">Failed to load series details.</p>
        <Link to="/series" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
          ← Back to Series
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link to="/series" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-1">
        ← Back to Series
      </Link>

      {/* Series Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h1 className="text-xl font-bold text-gray-900 mb-2">{series.name || 'Series Details'}</h1>
        <div className="flex flex-wrap gap-3 mt-3">
          {series.t20 > 0 && (
            <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full">{series.t20} T20</span>
          )}
          {series.odi > 0 && (
            <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">{series.odi} ODI</span>
          )}
          {series.test > 0 && (
            <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-full">{series.test} Test</span>
          )}
        </div>
        {(series.startDate || series.endDate) && (
          <p className="text-sm text-gray-500 mt-3">
            {series.startDate} — {series.endDate}
          </p>
        )}
      </div>

      {/* Matches */}
      {matches.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4">Matches</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {matches.map(match => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </section>
      )}

      {/* Squads */}
      {squads.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4">Squads</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {squads.map(squad => (
              <div key={squad.id || squad.name} className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                <h3 className="font-semibold text-gray-900 text-sm mb-2">{squad.name || 'Squad'}</h3>
                {squad.players && squad.players.length > 0 && (
                  <div className="space-y-1">
                    {squad.players.slice(0, 11).map((p, i) => (
                      <p key={i} className="text-xs text-gray-600">{p.name}</p>
                    ))}
                    {squad.players.length > 11 && (
                      <p className="text-xs text-gray-400">+{squad.players.length - 11} more</p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
