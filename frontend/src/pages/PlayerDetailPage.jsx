import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getPlayerInfo } from '../services/api';
import Loader from '../components/Loader';

export default function PlayerDetailPage() {
  const { id } = useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ['player', id],
    queryFn: () => getPlayerInfo(id),
    staleTime: 24 * 60 * 60 * 1000,
    enabled: !!id,
  });

  const player = data?.data;

  if (isLoading) return <Loader text="Loading player details..." />;

  if (error || !player) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 mb-4">Failed to load player details.</p>
        <Link to="/players" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
          ← Back to Players
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link to="/players" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-1">
        ← Back to Players
      </Link>

      {/* Player Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-blue-600 font-bold text-2xl">
              {player.name ? player.name.charAt(0).toUpperCase() : '?'}
            </span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{player.name}</h1>
            {player.country && (
              <p className="text-sm text-gray-500 mt-1">{player.country}</p>
            )}
          </div>
        </div>
      </div>

      {/* Player Info */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="font-semibold text-gray-900 text-sm mb-4">Player Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {player.dateOfBirth && (
            <div>
              <p className="text-xs text-gray-500">Date of Birth</p>
              <p className="text-sm font-medium text-gray-900">{player.dateOfBirth}</p>
            </div>
          )}
          {player.role && (
            <div>
              <p className="text-xs text-gray-500">Role</p>
              <p className="text-sm font-medium text-gray-900">{player.role}</p>
            </div>
          )}
          {player.battingStyle && (
            <div>
              <p className="text-xs text-gray-500">Batting Style</p>
              <p className="text-sm font-medium text-gray-900">{player.battingStyle}</p>
            </div>
          )}
          {player.bowlingStyle && (
            <div>
              <p className="text-xs text-gray-500">Bowling Style</p>
              <p className="text-sm font-medium text-gray-900">{player.bowlingStyle}</p>
            </div>
          )}
          {player.placeOfBirth && (
            <div>
              <p className="text-xs text-gray-500">Place of Birth</p>
              <p className="text-sm font-medium text-gray-900">{player.placeOfBirth}</p>
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      {player.stats && player.stats.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-3 bg-gray-50 border-b border-gray-200">
            <h2 className="font-semibold text-gray-900 text-sm">Career Statistics</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Format</th>
                  {player.stats[0] && Object.keys(player.stats[0]).filter(k => k !== 'matchtype' && k !== 'matchType').map(key => (
                    <th key={key} className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase">{key}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {player.stats.map((stat, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-6 py-3 font-medium text-gray-900">
                      {stat.matchtype || stat.matchType || 'Format'}
                    </td>
                    {Object.entries(stat).filter(([k]) => k !== 'matchtype' && k !== 'matchType').map(([key, value]) => (
                      <td key={key} className="text-right px-4 py-3 text-gray-600 font-mono">{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
