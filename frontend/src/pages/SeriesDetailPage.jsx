import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getSeriesInfo, getSeriesSquad } from "../services/api";
import MatchCard from "../components/MatchCard";
import Skeleton from "../components/Skeleton";
import ErrorState from "../components/ErrorState";
import { useDelayedLoading } from "../hooks/useDelayedLoading";
import { removeTbcMatches } from "../utils/matchUtils";

function HeaderSkeleton() {
  return (
    <div
      className="rounded-xl p-6 space-y-3"
      style={{
        backgroundColor: "var(--color-surface)",
        border: "1px solid var(--color-border)",
      }}
      aria-hidden="true"
    >
      <Skeleton className="h-6 w-3/4" />
      <div className="flex gap-2">
        <Skeleton className="h-5 w-14 rounded-full" />
        <Skeleton className="h-5 w-14 rounded-full" />
      </div>
      <Skeleton className="h-4 w-1/3" />
    </div>
  );
}

function MatchGridSkeleton() {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      aria-hidden="true"
    >
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="rounded-xl p-4 min-h-[160px] flex flex-col gap-3"
          style={{
            backgroundColor: "var(--color-surface)",
            border: "1px solid var(--color-border)",
          }}
        >
          <div className="flex justify-between">
            <Skeleton className="h-5 w-16" />
            <Skeleton className="h-5 w-20" />
          </div>
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      ))}
    </div>
  );
}

export default function SeriesDetailPage() {
  const { id } = useParams();

  const {
    data: infoData,
    isLoading: infoLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["seriesInfo", id],
    queryFn: () => getSeriesInfo(id),
    staleTime: 60 * 60 * 1000,
    enabled: !!id,
  });

  const { data: squadData } = useQuery({
    queryKey: ["seriesSquad", id],
    queryFn: () => getSeriesSquad(id),
    staleTime: 24 * 60 * 60 * 1000,
    enabled: !!id,
  });

  const showSkeleton = useDelayedLoading(infoLoading);
  const series = infoData?.data;
  const matches = removeTbcMatches(infoData?.data?.matchList || []);
  const squads = squadData?.data || [];

  // Show skeleton while loading OR while data hasn't arrived yet
  if (infoLoading || showSkeleton || (!series && !error)) {
    return (
      <div className="space-y-6">
        <Link
          to="/series"
          className="inline-flex items-center gap-1 text-sm transition-colors duration-150 ease-in-out focus:outline-none focus:ring-2 rounded px-1 min-h-[44px]"
          style={{ color: "var(--color-text-secondary)" }}
        >
          ← Back to Series
        </Link>
        <HeaderSkeleton />
        <MatchGridSkeleton />
      </div>
    );
  }

  if (error || !series) {
    return (
      <div className="space-y-4">
        <Link
          to="/series"
          className="inline-flex items-center gap-1 text-sm transition-colors duration-150 ease-in-out focus:outline-none focus:ring-2 rounded px-1 min-h-[44px]"
          style={{ color: "var(--color-text-secondary)" }}
        >
          ← Back to Series
        </Link>
        <ErrorState
          heading="Couldn't load series details"
          description="We had trouble fetching this series. Please try again."
          onRetry={refetch}
          backLabel="Back to Series"
          backTo="/series"
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to="/series"
        className="inline-flex items-center gap-1 text-sm transition-colors duration-150 ease-in-out focus:outline-none focus:ring-2 rounded px-1 min-h-[44px]"
        style={{ color: "var(--color-text-secondary)" }}
      >
        ← Back to Series
      </Link>

      {/* Series Header */}
      <div
        className="rounded-xl p-6"
        style={{
          backgroundColor: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          boxShadow: "var(--shadow-low)",
        }}
      >
        <h1
          className="text-xl font-bold mb-3"
          style={{ color: "var(--color-text-primary)" }}
          tabIndex={-1}
        >
          {series.name || "Series Details"}
        </h1>
        <div className="flex flex-wrap gap-2 mb-3">
          {series.t20 > 0 && (
            <span
              className="px-3 py-1 rounded-full text-xs font-semibold"
              style={{
                backgroundColor: "var(--color-t20-surface)",
                color: "var(--color-t20)",
              }}
            >
              {series.t20} T20
            </span>
          )}
          {series.odi > 0 && (
            <span
              className="px-3 py-1 rounded-full text-xs font-semibold"
              style={{
                backgroundColor: "var(--color-odi-surface)",
                color: "var(--color-odi)",
              }}
            >
              {series.odi} ODI
            </span>
          )}
          {series.test > 0 && (
            <span
              className="px-3 py-1 rounded-full text-xs font-semibold"
              style={{
                backgroundColor: "var(--color-test-surface)",
                color: "var(--color-test)",
              }}
            >
              {series.test} Test
            </span>
          )}
        </div>
        {(series.startDate || series.endDate) && (
          <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
            {series.startDate} — {series.endDate}
          </p>
        )}
      </div>

      {/* Matches */}
      {matches.length > 0 ? (
        <section aria-labelledby="matches-heading">
          <h2
            id="matches-heading"
            className="text-lg font-bold mb-4"
            style={{ color: "var(--color-text-primary)" }}
          >
            Matches
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {matches.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Squads */}
      {squads.length > 0 && (
        <section aria-labelledby="squads-heading">
          <h2
            id="squads-heading"
            className="text-lg font-bold mb-4"
            style={{ color: "var(--color-text-primary)" }}
          >
            Squads
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {squads.map((squad) => (
              <div
                key={squad.id || squad.name}
                className="rounded-xl p-5"
                style={{
                  backgroundColor: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  boxShadow: "var(--shadow-low)",
                }}
              >
                <h3
                  className="font-semibold text-sm mb-3"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {squad.name || "Squad"}
                </h3>
                {squad.players && squad.players.length > 0 && (
                  <div className="space-y-1.5">
                    {squad.players.slice(0, 11).map((p, i) => (
                      <p
                        key={i}
                        className="text-xs"
                        style={{ color: "var(--color-text-secondary)" }}
                      >
                        {p.name}
                      </p>
                    ))}
                    {squad.players.length > 11 && (
                      <p
                        className="text-xs font-medium"
                        style={{ color: "var(--color-text-muted)" }}
                      >
                        +{squad.players.length - 11} more
                      </p>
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
