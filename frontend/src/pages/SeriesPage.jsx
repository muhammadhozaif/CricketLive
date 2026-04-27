import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { getSeriesList, searchSeries } from '../services/api';
import Loader from '../components/Loader';

export default function SeriesPage() {
  const [search, setSearch] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['series', searchTerm],
    queryFn: () => searchTerm ? searchSeries(searchTerm) : getSeriesList(),
    staleTime: 60 * 60 * 1000,
  });

  const series = data?.data || [];

  function handleSearch(e) {
    e.preventDefault();
    setSearchTerm(search);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Cricket Series</h1>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search series..."
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none min-h-[44px] w-48"
            aria-label="Search series"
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
        <Loader text="Loading series..." />
      ) : series.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 text-center">
          <p className="text-gray-500">
            {searchTerm ? `No series found for "${searchTerm}"` : 'No series data available.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {series.map(s => (
            <Link
              key={s.id}
              to={`/series/${s.id}`}
              className="block bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <h3 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-2">{s.name}</h3>
              <p className="text-xs text-gray-500 mb-3">
                {s.startDate} — {s.endDate}
              </p>
              <div className="flex gap-3 text-xs flex-wrap">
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
              {(s.matches > 0 || s.squads > 0) && (
                <div className="mt-3 pt-3 border-t border-gray-100 flex gap-4 text-xs text-gray-400">
                  {s.matches > 0 && <span>{s.matches} matches</span>}
                  {s.squads > 0 && <span>{s.squads} squads</span>}
                </div>
              )}
            </Link>
          ))}
        </div>
      )}

      {data?.info && (
        <p className="text-center text-xs text-gray-400">
          Showing {series.length} of {data.info.totalRows || series.length} series
        </p>
      )}
    </div>
  );
}
