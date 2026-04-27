import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

export default function MatchCard({ match }) {
  if (!match) return null;

  return (
    <Link
      to={`/matches/${match.id}`}
      className="block bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:outline-none"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            {match.matchType || 'Match'}
          </span>
          {match.date && (
            <span className="text-xs text-gray-400">
              {new Date(match.dateTimeGMT || match.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              })}
            </span>
          )}
        </div>
        <StatusBadge status={match.status} />
      </div>

      {match.teams && match.teams.length > 0 && (
        <div className="space-y-3">
          {match.score && match.score.length > 0 ? (
            match.teams.map((team, i) => {
              const inning = match.score.find(s =>
                s.inning && s.inning.startsWith(team)
              );
              return (
                <div key={team} className="flex justify-between items-center">
                  <span className="font-semibold text-gray-900 text-sm">{team}</span>
                  {inning ? (
                    <span className="font-bold text-gray-900 font-mono">
                      {inning.r}/{inning.w}{' '}
                      <span className="text-xs font-normal text-gray-400">({inning.o})</span>
                    </span>
                  ) : (
                    <span className="text-xs text-gray-400">Yet to bat</span>
                  )}
                </div>
              );
            })
          ) : (
            match.teams.map(team => (
              <div key={team} className="flex justify-between items-center">
                <span className="font-semibold text-gray-900 text-sm">{team}</span>
                <span className="text-xs text-gray-400">-</span>
              </div>
            ))
          )}
        </div>
      )}

      {match.venue && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-500 truncate">{match.venue}</p>
        </div>
      )}

      {match.status && match.status.toLowerCase().includes('won') && (
        <div className="mt-2">
          <p className="text-xs text-green-600 font-medium truncate">{match.status}</p>
        </div>
      )}
    </Link>
  );
}
