import { useParams, Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getMatchInfo } from "../services/api";
import {
  getMatchTypeColor,
  getMatchTypeSurface,
  normalizeMatchType,
  isTbcMatch,
} from "../utils/matchUtils";

const TYPE_LABELS = { t20: "T20", odi: "ODI", test: "Test" };
import Skeleton from "../components/Skeleton";
import ErrorState from "../components/ErrorState";
import StatusBadge from "../components/StatusBadge";
import { useDelayedLoading } from "../hooks/useDelayedLoading";

function DetailSkeleton() {
  return (
    <div
      className="space-y-6"
      aria-busy="true"
      aria-label="Loading match details"
    >
      {/* Header skeleton */}
      <div
        className="rounded-xl p-6"
        style={{
          backgroundColor: "var(--color-surface)",
          border: "1px solid var(--color-border)",
        }}
      >
        <div className="flex justify-between items-start mb-4">
          <div className="space-y-2 flex-1">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
          <Skeleton className="h-6 w-20 rounded-full ml-4" />
        </div>
        <Skeleton className="h-4 w-2/5" />
      </div>
      {/* Scorecard skeleton */}
      <div
        className="rounded-xl overflow-hidden"
        style={{
          backgroundColor: "var(--color-surface)",
          border: "1px solid var(--color-border)",
        }}
      >
        <div
          className="px-6 py-3"
          style={{
            backgroundColor: "var(--color-surface-subtle)",
            borderBottom: "1px solid var(--color-border)",
          }}
        >
          <Skeleton className="h-4 w-24" />
        </div>
        {[1, 2].map((i) => (
          <div
            key={i}
            className="px-6 py-4 flex justify-between items-center"
            style={{ borderBottom: "1px solid var(--color-border-subtle)" }}
          >
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-8 w-24" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MatchDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["match", id],
    queryFn: () => getMatchInfo(id),
    staleTime: 5 * 60 * 1000,
    enabled: !!id,
  });

  const showSkeleton = useDelayedLoading(isLoading);
  const match = data?.data;

  // Redirect TBC matches back to the matches list — nothing useful to show
  if (match && isTbcMatch(match)) {
    navigate("/matches", { replace: true });
    return null;
  }

  const accentColor = match
    ? getMatchTypeColor(match.matchType, match.name)
    : "var(--color-border)";
  const typeSurface = match
    ? getMatchTypeSurface(match.matchType, match.name)
    : "var(--color-surface-subtle)";
  const typeLabel = match
    ? TYPE_LABELS[normalizeMatchType(match.matchType, match.name)] ||
      match.matchType ||
      "Match"
    : "Match";
  const hasResult = match?.status && match.status.toLowerCase().includes("won");

  if (showSkeleton || (isLoading && !match)) return <DetailSkeleton />;

  if (error || !match) {
    return (
      <div className="space-y-4">
        <Link
          to="/matches"
          className="inline-flex items-center gap-1 text-sm transition-colors duration-150 ease-in-out focus:outline-none focus:ring-2 rounded px-1 min-h-[44px]"
          style={{ color: "var(--color-text-secondary)" }}
        >
          ← Back to Matches
        </Link>
        <ErrorState
          heading="Couldn't load match details"
          description="We had trouble fetching this match. Please try again."
          onRetry={refetch}
          backLabel="Back to Matches"
          backTo="/matches"
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to="/matches"
        className="inline-flex items-center gap-1 text-sm transition-colors duration-150 ease-in-out focus:outline-none focus:ring-2 rounded px-1 min-h-[44px]"
        style={{ color: "var(--color-text-secondary)" }}
      >
        ← Back to Matches
      </Link>

      {/* Match Header */}
      <div
        className="rounded-xl p-6 overflow-hidden"
        style={{
          backgroundColor: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          boxShadow: "var(--shadow-low)",
          borderTop: `4px solid ${accentColor}`,
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
          <div className="flex-1">
            <h1
              className="text-xl font-bold mb-1"
              style={{ color: "var(--color-text-primary)" }}
              tabIndex={-1}
            >
              {match.name}
            </h1>
            {match.venue && (
              <p
                className="text-sm"
                style={{ color: "var(--color-text-secondary)" }}
              >
                📍 {match.venue}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span
              className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
              style={{ backgroundColor: typeSurface, color: accentColor }}
            >
              {typeLabel}
            </span>
            <StatusBadge status={match.status} />
          </div>
        </div>

        {match.date && (
          <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
            {new Date(match.dateTimeGMT || match.date).toLocaleString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        )}

        {/* Result banner */}
        {hasResult && (
          <div
            className="mt-4 p-3 rounded-lg"
            style={{
              backgroundColor: "var(--color-success-surface)",
              border: "1px solid var(--color-success)",
            }}
          >
            <p
              className="text-sm font-semibold"
              style={{ color: "var(--color-success)" }}
            >
              🏆 {match.status}
            </p>
          </div>
        )}
      </div>

      {/* Scorecard */}
      {match.score && match.score.length > 0 && (
        <div
          className="rounded-xl overflow-hidden"
          style={{
            backgroundColor: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            boxShadow: "var(--shadow-low)",
          }}
        >
          <div
            className="px-6 py-3"
            style={{
              backgroundColor: "var(--color-surface-subtle)",
              borderBottom: "1px solid var(--color-border)",
            }}
          >
            <h2
              className="font-semibold text-sm"
              style={{ color: "var(--color-text-primary)" }}
            >
              Scorecard
            </h2>
          </div>
          <div>
            {match.score.map((inning, i) => {
              const isWinner =
                hasResult &&
                match.status.includes(inning.inning?.split(" Inning")[0]);
              return (
                <div
                  key={i}
                  className="px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                  style={{
                    borderBottom:
                      i < match.score.length - 1
                        ? "1px solid var(--color-border-subtle)"
                        : "none",
                    backgroundColor: isWinner
                      ? "var(--color-success-surface)"
                      : "transparent",
                  }}
                >
                  <p
                    className="font-semibold text-sm"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {inning.inning}
                    {isWinner && (
                      <span
                        className="ml-2 text-xs"
                        style={{ color: "var(--color-success)" }}
                      >
                        ★ Winner
                      </span>
                    )}
                  </p>
                  <div className="flex items-center gap-3">
                    <span
                      className="text-2xl font-bold font-mono"
                      style={{ color: "var(--color-text-primary)" }}
                    >
                      {inning.r}/{inning.w}
                    </span>
                    <span
                      className="text-sm font-mono"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      ({inning.o} ov)
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Teams */}
      {match.teams && match.teams.length > 0 && (
        <div
          className="rounded-xl p-6"
          style={{
            backgroundColor: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            boxShadow: "var(--shadow-low)",
          }}
        >
          <h2
            className="font-semibold text-sm mb-3"
            style={{ color: "var(--color-text-primary)" }}
          >
            Teams
          </h2>
          <div className="flex flex-wrap gap-3">
            {match.teams.map((team) => (
              <span
                key={team}
                className="px-4 py-2 rounded-lg text-sm font-medium"
                style={{
                  backgroundColor: "var(--color-surface-subtle)",
                  border: "1px solid var(--color-border)",
                  color: "var(--color-text-primary)",
                }}
              >
                {team}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Fantasy */}
      {match.fantasyEnabled && (
        <div
          className="rounded-xl p-4"
          style={{
            backgroundColor: "var(--color-primary-50)",
            border: "1px solid var(--color-primary-200)",
          }}
        >
          <p
            className="text-sm font-medium"
            style={{ color: "var(--color-primary-700)" }}
          >
            ✨ Fantasy scorecard is available for this match!
          </p>
        </div>
      )}
    </div>
  );
}
