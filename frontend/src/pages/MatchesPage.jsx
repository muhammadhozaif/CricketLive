import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { getAllMatches, getCurrentMatches } from "../services/api";
import { filterMatches, removeTbcMatches } from "../utils/matchUtils";
import MatchCard from "../components/MatchCard";
import Skeleton from "../components/Skeleton";
import EmptyState from "../components/EmptyState";
import { useDelayedLoading } from "../hooks/useDelayedLoading";

function MatchCardSkeleton() {
  return (
    <div
      className="rounded-xl p-4 min-h-[160px] flex flex-col gap-3"
      style={{
        backgroundColor: "var(--color-surface)",
        border: "1px solid var(--color-border)",
      }}
      aria-hidden="true"
    >
      <div className="flex justify-between items-center">
        <Skeleton className="h-5 w-16" />
        <Skeleton className="h-5 w-20" />
      </div>
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-2/3" />
      <div
        className="mt-auto pt-3"
        style={{ borderTop: "1px solid var(--color-border-subtle)" }}
      >
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  );
}

const filters = [
  { key: "all", label: "All" },
  { key: "live", label: "Live" },
  { key: "t20", label: "T20" },
  { key: "odi", label: "ODI" },
  { key: "test", label: "Test" },
];

export default function MatchesPage() {
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();

  const { data: allData, isLoading: allLoading } = useQuery({
    queryKey: ["matches"],
    queryFn: () => getAllMatches(),
    staleTime: 10 * 60 * 1000,
  });

  const { data: liveData, isLoading: liveLoading } = useQuery({
    queryKey: ["currentMatches"],
    queryFn: () => getCurrentMatches(),
    staleTime: 2 * 60 * 1000,
  });

  const isLoading = allLoading || liveLoading;
  const showSkeleton = useDelayedLoading(isLoading);

  const baseMatches =
    filter === "live" ? liveData?.data || [] : allData?.data || [];

  // Strip TBC placeholder matches before filtering
  const knownMatches = removeTbcMatches(baseMatches);

  const filteredMatches =
    filter === "t20" || filter === "odi" || filter === "test"
      ? filterMatches(knownMatches, filter)
      : knownMatches;

  const emptyCtaMap = {
    live: { label: "View all matches", onClick: () => setFilter("all") },
    t20: { label: "View all matches", onClick: () => setFilter("all") },
    odi: { label: "View all matches", onClick: () => setFilter("all") },
    test: { label: "View all matches", onClick: () => setFilter("all") },
    all: { label: "Browse series", onClick: () => navigate("/series") },
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1
          className="text-2xl font-bold"
          style={{ color: "var(--color-text-primary)" }}
          tabIndex={-1}
        >
          Matches
        </h1>

        {/* Filter bar — horizontally scrollable on narrow viewports */}
        <div
          className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide"
          role="tablist"
          aria-label="Filter matches"
        >
          {filters.map((f) => {
            const isActive = filter === f.key;
            return (
              <button
                key={f.key}
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(f.key)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ease-in-out min-h-[44px] shrink-0 focus:outline-none focus:ring-2"
                style={{
                  backgroundColor: isActive
                    ? "var(--color-accent)"
                    : "var(--color-surface)",
                  color: isActive ? "white" : "var(--color-text-secondary)",
                  border: isActive ? "none" : "1px solid var(--color-border)",
                  "--tw-ring-color": "var(--color-accent)",
                }}
              >
                {f.key === "live" && (
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${isActive ? "animate-pulse-dot" : ""}`}
                    style={{
                      backgroundColor: isActive
                        ? "white"
                        : "var(--color-success)",
                    }}
                    aria-hidden="true"
                  />
                )}
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Match count */}
      {!showSkeleton && !isLoading && (
        <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
          {filteredMatches.length}{" "}
          {filteredMatches.length === 1 ? "match" : "matches"} found
        </p>
      )}

      {showSkeleton ? (
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          aria-busy="true"
          aria-label="Loading matches"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <MatchCardSkeleton key={i} />
          ))}
        </div>
      ) : filteredMatches.length === 0 ? (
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
                d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
              />
            </svg>
          }
          heading={
            filter === "live"
              ? "No live matches right now"
              : `No ${filter === "all" ? "" : filter.toUpperCase() + " "}matches found`
          }
          description={
            filter === "live"
              ? "There are no matches in progress at the moment."
              : "No matches match the selected filter."
          }
          cta={emptyCtaMap[filter]}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMatches.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      )}
    </div>
  );
}
