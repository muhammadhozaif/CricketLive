import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getSeriesList, searchSeries } from "../services/api";
import Skeleton from "../components/Skeleton";
import EmptyState from "../components/EmptyState";
import { useDelayedLoading } from "../hooks/useDelayedLoading";

function SeriesCardSkeleton() {
  return (
    <div
      className="rounded-xl p-5 flex flex-col gap-3"
      style={{
        backgroundColor: "var(--color-surface)",
        border: "1px solid var(--color-border)",
      }}
      aria-hidden="true"
    >
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-3 w-2/3" />
      <div className="flex gap-2">
        <Skeleton className="h-5 w-12 rounded-full" />
        <Skeleton className="h-5 w-12 rounded-full" />
      </div>
    </div>
  );
}

export default function SeriesPage() {
  const [search, setSearch] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["series", searchTerm],
    queryFn: () => (searchTerm ? searchSeries(searchTerm) : getSeriesList()),
    staleTime: 60 * 60 * 1000,
  });

  const series = data?.data || [];
  const showSkeleton = useDelayedLoading(isLoading);

  function handleSearch(e) {
    e.preventDefault();
    setSearchTerm(search);
  }

  function clearSearch() {
    setSearch("");
    setSearchTerm("");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1
          className="text-2xl font-bold"
          style={{ color: "var(--color-text-primary)" }}
          tabIndex={-1}
        >
          Cricket Series
        </h1>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search series..."
            className="px-4 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 min-h-[44px] w-48"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              color: "var(--color-text-primary)",
              "--tw-ring-color": "var(--color-accent)",
            }}
            aria-label="Search series"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors duration-150 ease-in-out min-h-[44px] focus:outline-none focus:ring-2"
            style={{
              backgroundColor: "var(--color-accent)",
              "--tw-ring-color": "var(--color-accent)",
            }}
          >
            Search
          </button>
        </form>
      </div>

      {showSkeleton ? (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          aria-busy="true"
          aria-label="Loading series"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <SeriesCardSkeleton key={i} />
          ))}
        </div>
      ) : series.length === 0 ? (
        <EmptyState
          icon={
            <svg
              className="w-16 h-16"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={1}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0"
              />
            </svg>
          }
          heading={
            searchTerm
              ? `No series found for "${searchTerm}"`
              : "No series available"
          }
          description={
            searchTerm
              ? "Try a different search term."
              : "Series data is not available at the moment."
          }
          searchTerm={searchTerm}
          onClear={searchTerm ? clearSearch : undefined}
          cta={
            searchTerm
              ? { label: "Browse all series", onClick: clearSearch }
              : undefined
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {series.map((s) => (
            <Link
              key={s.id}
              to={`/series/${s.id}`}
              className="block rounded-xl p-5 transition-all duration-200 ease-out hover:-translate-y-0.5 focus:outline-none focus:ring-2"
              style={{
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                boxShadow: "var(--shadow-low)",
                "--tw-ring-color": "var(--color-accent)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "var(--shadow-medium)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "var(--shadow-low)";
              }}
            >
              <h3
                className="font-semibold text-sm mb-2 line-clamp-2"
                style={{ color: "var(--color-text-primary)" }}
              >
                {s.name}
              </h3>
              <p
                className="text-xs mb-3"
                style={{ color: "var(--color-text-muted)" }}
              >
                {s.startDate} — {s.endDate}
              </p>
              <div className="flex gap-2 flex-wrap text-xs">
                {s.t20 > 0 && (
                  <span
                    className="px-2 py-0.5 rounded-full font-medium"
                    style={{
                      backgroundColor: "var(--color-t20-surface)",
                      color: "var(--color-t20)",
                    }}
                  >
                    {s.t20} T20
                  </span>
                )}
                {s.odi > 0 && (
                  <span
                    className="px-2 py-0.5 rounded-full font-medium"
                    style={{
                      backgroundColor: "var(--color-odi-surface)",
                      color: "var(--color-odi)",
                    }}
                  >
                    {s.odi} ODI
                  </span>
                )}
                {s.test > 0 && (
                  <span
                    className="px-2 py-0.5 rounded-full font-medium"
                    style={{
                      backgroundColor: "var(--color-test-surface)",
                      color: "var(--color-test)",
                    }}
                  >
                    {s.test} Test
                  </span>
                )}
              </div>
              {(s.matches > 0 || s.squads > 0) && (
                <div
                  className="mt-3 pt-3 flex gap-4 text-xs"
                  style={{
                    borderTop: "1px solid var(--color-border-subtle)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  {s.matches > 0 && <span>{s.matches} matches</span>}
                  {s.squads > 0 && <span>{s.squads} squads</span>}
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
