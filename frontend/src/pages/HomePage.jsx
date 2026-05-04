import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import {
  getCurrentMatches,
  getSeriesList,
  getAllMatches,
} from "../services/api";
import MatchCard from "../components/MatchCard";
import Skeleton from "../components/Skeleton";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import { useDelayedLoading } from "../hooks/useDelayedLoading";
import { removeTbcMatches } from "../utils/matchUtils";

// Icons for stat cards
function LiveIcon() {
  return (
    <svg
      className="w-6 h-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
      />
    </svg>
  );
}
function MatchesIcon() {
  return (
    <svg
      className="w-6 h-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
      />
    </svg>
  );
}
function SeriesIcon() {
  return (
    <svg
      className="w-6 h-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0"
      />
    </svg>
  );
}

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

export default function HomePage() {
  const navigate = useNavigate();

  const {
    data: liveData,
    isLoading: liveLoading,
    error: liveError,
    refetch: refetchLive,
  } = useQuery({
    queryKey: ["currentMatches"],
    queryFn: () => getCurrentMatches(),
    staleTime: 2 * 60 * 1000,
  });

  const { data: seriesData } = useQuery({
    queryKey: ["series"],
    queryFn: () => getSeriesList(),
    staleTime: 60 * 60 * 1000,
  });

  const { data: matchesData } = useQuery({
    queryKey: ["matches"],
    queryFn: () => getAllMatches(),
    staleTime: 10 * 60 * 1000,
  });

  const liveMatches = removeTbcMatches(liveData?.data || []);
  const series = seriesData?.data || [];
  const allMatches = matchesData?.data || [];

  const showLiveSkeleton = useDelayedLoading(liveLoading);

  const statCards = [
    {
      label: "Live Matches",
      value: liveMatches.length,
      icon: <LiveIcon />,
      bg: "linear-gradient(135deg, #6366f1, #4f46e5)",
    },
    {
      label: "Total Matches",
      value: allMatches.length,
      icon: <MatchesIcon />,
      bg: "linear-gradient(135deg, #10b981, #059669)",
    },
    {
      label: "Active Series",
      value: series.length,
      icon: <SeriesIcon />,
      bg: "linear-gradient(135deg, #f59e0b, #d97706)",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div
        className="rounded-2xl p-6 sm:p-10 text-white relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #1d4ed8 100%)",
        }}
      >
        {/* Decorative background circles */}
        <div
          className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10"
          style={{ background: "white", transform: "translate(30%, -30%)" }}
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10"
          style={{ background: "white", transform: "translate(-30%, 30%)" }}
          aria-hidden="true"
        />

        <div className="relative">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl" aria-hidden="true">
              🏏
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold" tabIndex={-1}>
              CricketLive
            </h1>
          </div>
          <p className="text-blue-100 text-base sm:text-lg max-w-xl mb-6">
            Follow live scores, browse series, and explore player stats — all in
            real time.
          </p>
          <Link
            to="/matches"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-150 ease-in-out min-h-[44px]"
            style={{ backgroundColor: "white", color: "#4f46e5" }}
          >
            View Live Matches
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </Link>
        </div>
      </div>

      {/* Stat Cards — 3 cards, NO API metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="rounded-xl p-5 text-white flex items-center gap-4"
            style={{ background: card.bg }}
          >
            <div className="opacity-80">{card.icon}</div>
            <div>
              <p className="text-sm font-medium opacity-90">{card.label}</p>
              <p className="text-3xl font-bold mt-0.5">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Live & Recent Matches */}
      <section aria-labelledby="live-matches-heading">
        <div className="flex items-center justify-between mb-4">
          <h2
            id="live-matches-heading"
            className="text-xl font-bold"
            style={{ color: "var(--color-text-primary)" }}
          >
            Live &amp; Recent Matches
          </h2>
          <Link
            to="/matches"
            className="text-sm font-medium transition-colors duration-150 ease-in-out focus:outline-none focus:ring-2 rounded px-2 py-1 min-h-[44px] flex items-center"
            style={{ color: "var(--color-accent)" }}
          >
            View All →
          </Link>
        </div>

        {showLiveSkeleton ? (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            aria-busy="true"
            aria-label="Loading live matches"
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <MatchCardSkeleton key={i} />
            ))}
          </div>
        ) : liveError ? (
          <ErrorState
            heading="Couldn't load live matches"
            description="We had trouble fetching the latest matches. Please try again."
            onRetry={refetchLive}
            cta={{
              label: "View upcoming matches",
              onClick: () => navigate("/matches"),
            }}
          />
        ) : liveMatches.length === 0 ? (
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
            heading="No live matches right now"
            description="There are no matches in progress at the moment. Check back soon!"
            cta={{
              label: "View upcoming matches",
              onClick: () => navigate("/matches"),
            }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {liveMatches.slice(0, 6).map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        )}
      </section>

      {/* Featured Series */}
      <section aria-labelledby="featured-series-heading">
        <div className="flex items-center justify-between mb-4">
          <h2
            id="featured-series-heading"
            className="text-xl font-bold"
            style={{ color: "var(--color-text-primary)" }}
          >
            Featured Series
          </h2>
          <Link
            to="/series"
            className="text-sm font-medium transition-colors duration-150 ease-in-out focus:outline-none focus:ring-2 rounded px-2 py-1 min-h-[44px] flex items-center"
            style={{ color: "var(--color-accent)" }}
          >
            View All →
          </Link>
        </div>

        {series.length === 0 ? (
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
            heading="No series available"
            description="Series data is not available at the moment."
            cta={{
              label: "View all matches",
              onClick: () => navigate("/matches"),
            }}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {series.slice(0, 6).map((s) => (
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
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
