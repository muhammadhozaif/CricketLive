import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getMatchInfo } from '../services/api';
import Loader from '../components/Loader';
import StatusBadge from '../components/StatusBadge';

export default function MatchDetailPage() {
  const { id } = useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ['match', id],
    queryFn: () => getMatchInfo(id),
    staleTime: 5 * 60 * 1000,
    enabled: !!id,
  });

  const match = data?.data;

  if (isLoading) return <Loader text="Loading match details..." />;

  if (error || !match) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 mb-4">Failed to load match details.</p>
        <Link to="/matches" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
          ← Back to Matches
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link to="/matches" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-1">
        ← Back to Matches
      </Link>

      {/* Match Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900">{match.name}</h1>
            <p className="text-sm text-gray-500 mt-1">{match.venue}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full uppercase">
              {match.matchType}
            </span>
            <StatusBadge status={match.status} />
          </div>
        </div>

        {match.date && (
          <p className="text-sm text-gray-500">
            {new Date(match.dateTimeGMT || match.date).toLocaleString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        )}

        {match.status && match.status.toLowerCase().includes('won') && (
          <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm font-medium text-green-700">{match.status}</p>
          </div>
        )}
      </div>

      {/* Scorecard */}
      {match.score && match.score.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-3 bg-gray-50 border-b border-gray-200">
            <h2 className="font-semibold text-gray-900 text-sm">Scorecard</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {match.score.map((inning, i) => (
              <div key={i} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{inning.inning}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold text-gray-900 font-mono">
                    {inning.r}/{inning.w}
                  </span>
                  <span className="text-sm text-gray-500 font-mono">
                    ({inning.o} ov)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Teams */}
      {match.teams && match.teams.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 text-sm mb-3">Teams</h2>
          <div className="flex flex-wrap gap-3">
            {match.teams.map(team => (
              <span key={team} className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700">
                {team}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Fantasy Enabled */}
      {match.fantasyEnabled && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-blue-700 font-medium">
            Fantasy scorecard is available for this match!
          </p>
        </div>
      )}
    </div>
  );
}
