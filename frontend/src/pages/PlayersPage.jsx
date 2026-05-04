import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getAllPlayers, searchPlayers } from "../services/api";
import { getAvatarColor } from "../utils/avatarUtils";
import Skeleton from "../components/Skeleton";
import EmptyState from "../components/EmptyState";
import { useDelayedLoading } from "../hooks/useDelayedLoading";

function PlayerCardSkeleton() {
  return (
    <div
      className="flex items-center gap-4 rounded-xl p-4"
      style={{
        backgroundColor: "var(--color-surface)",
        border: "1px solid var(--color-border)",
      }}
      aria-hidden="true"
    >
      <Skeleton className="w-12 h-12 rounded-full shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  );
}

export default function PlayersPage() {
  const [search, setSearch] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["players", searchTerm],
    queryFn: () => (searchTerm ? searchPlayers(searchTerm) : getAllPlayers()),
    staleTime: 60 * 60 * 1000,
  });

  const players = data?.data || [];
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
          Players
        </h1>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search players..."
            className="px-4 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 min-h-[44px] w-48"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              color: "var(--color-text-primary)",
              "--tw-ring-color": "var(--color-accent)",
            }}
            aria-label="Search players"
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
          aria-label="Loading players"
        >
          {Array.from({ length: 9 }).map((_, i) => (
            <PlayerCardSkeleton key={i} />
          ))}
        </div>
      ) : players.length === 0 ? (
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
                d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
              />
            </svg>
          }
          heading={
            searchTerm
              ? `No players found for "${searchTerm}"`
              : "No players available"
          }
          description={
            searchTerm
              ? "Try a different search term."
              : "Player data is not available at the moment."
          }
          searchTerm={searchTerm}
          onClear={searchTerm ? clearSearch : undefined}
          cta={
            searchTerm
              ? { label: "Clear search", onClick: clearSearch }
              : undefined
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {players.map((player) => {
            const avatarColor = getAvatarColor(player.name);
            return (
              <Link
                key={player.id}
                to={`/players/${player.id}`}
                className="flex items-center gap-4 rounded-xl p-4 transition-all duration-200 ease-out hover:-translate-y-0.5 focus:outline-none focus:ring-2"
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
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 font-bold text-lg"
                  style={{
                    backgroundColor: avatarColor.bg,
                    color: avatarColor.text,
                  }}
                  aria-hidden="true"
                >
                  {player.name ? player.name.charAt(0).toUpperCase() : "?"}
                </div>
                <div className="min-w-0">
                  <h3
                    className="font-semibold text-sm truncate"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {player.name}
                  </h3>
                  {player.country && (
                    <p
                      className="text-xs truncate"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {player.country}
                    </p>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {data?.info && (
        <p
          className="text-center text-xs"
          style={{ color: "var(--color-text-muted)" }}
        >
          Showing {players.length} of {data.info.totalRows || players.length}{" "}
          players
        </p>
      )}
    </div>
  );
}
