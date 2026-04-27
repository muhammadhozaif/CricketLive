import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getAllMatches, getCurrentMatches } from '../services/api';
import MatchCard from '../components/MatchCard';
import Loader from '../components/Loader';

export default function MatchesPage() {
  const [filter, setFilter] = useState('all');

  const { data: allData, isLoading: allLoading } = useQuery({
    queryKey: ['matches'],
    queryFn: () => getAllMatches(),
    staleTime: 10 * 60 * 1000,
  });

  const { data: liveData, isLoading: liveLoading } = useQuery({
    queryKey: ['currentMatches'],
    queryFn: () => getCurrentMatches(),
    staleTime: 2 * 60 * 1000,
  });

  const isLoading = allLoading || liveLoading;
  const matches = filter === 'live' ? (liveData?.data || []) : (allData?.data || []);

  const filteredMatches = filter === 't20' || filter === 'odi' || filter === 'test'
    ? matches.filter(m => m.matchType === filter)
    : matches;

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'live', label: 'Live' },
    { key: 't20', label: 'T20' },
    { key: 'odi', label: 'ODI' },
    { key: 'test', label: 'Test' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Matches</h1>
        <div className="flex gap-2" role="tablist">
          {filters.map(f => (
            <button
              key={f.key}
              role="tab"
              aria-selected={filter === f.key}
              onClick={() => setFilter(f.key)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors min-h-[44px] focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                filter === f.key
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <Loader text="Loading matches..." />
      ) : filteredMatches.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 text-center">
          <p className="text-gray-500">No matches found for this filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMatches.map(match => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      )}

      {allData?.info && (
        <p className="text-center text-xs text-gray-400">
          Showing {filteredMatches.length} of {allData.info.totalRows || filteredMatches.length} matches
        </p>
      )}
    </div>
  );
}
