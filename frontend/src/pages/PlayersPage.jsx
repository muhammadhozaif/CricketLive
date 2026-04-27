import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { getAllPlayers, searchPlayers } from '../services/api';
import Loader from '../components/Loader';

export default function PlayersPage() {
  const [search, setSearch] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['players', searchTerm],
    queryFn: () => searchTerm ? searchPlayers(searchTerm) : getAllPlayers(),
    staleTime: 60 * 60 * 1000,
  });

  const players = data?.data || [];

  function handleSearch(e) {
    e.preventDefault();
    setSearchTerm(search);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Players</h1>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search players..."
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none min-h-[44px] w-48"
            aria-label="Search players"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px] transition-colors"
          >
            Search
          </button>
        </form>
      </div>

      {isLoading ? (
        <Loader text="Loading players..." />
      ) : players.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 text-center">
          <p className="text-gray-500">
            {searchTerm ? `No players found for "${searchTerm}"` : 'No player data available.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {players.map(player => (
            <Link
              key={player.id}
              to={`/players/${player.id}`}
              className="flex items-center gap-4 bg-white rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 font-bold text-lg">
                  {player.name ? player.name.charAt(0).toUpperCase() : '?'}
                </span>
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-gray-900 text-sm truncate">{player.name}</h3>
                {player.country && (
                  <p className="text-xs text-gray-500">{player.country}</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}

      {data?.info && (
        <p className="text-center text-xs text-gray-400">
          Showing {players.length} of {data.info.totalRows || players.length} players
        </p>
      )}
    </div>
  );
}
