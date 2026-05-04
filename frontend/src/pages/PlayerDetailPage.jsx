import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getPlayerInfo } from "../services/api";
import { getAvatarColor } from "../utils/avatarUtils";
import Skeleton from "../components/Skeleton";
import ErrorState from "../components/ErrorState";
import { useDelayedLoading } from "../hooks/useDelayedLoading";

function DetailSkeleton() {
  return (
    <div
      className="space-y-6"
      aria-busy="true"
      aria-label="Loading player details"
    >
      {/* Header skeleton */}
      <div
        className="rounded-xl p-6 flex items-center gap-4"
        style={{
          backgroundColor: "var(--color-surface)",
          border: "1px solid var(--color-border)",
        }}
        aria-hidden="true"
      >
        <Skeleton className="w-16 h-16 rounded-full shrink-0" />
        <div className="space-y-2 flex-1">
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-4 w-1/4" />
        </div>
      </div>
      {/* Info grid skeleton */}
      <div
        className="rounded-xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
        style={{
          backgroundColor: "var(--color-surface)",
          border: "1px solid var(--color-border)",
        }}
        aria-hidden="true"
      >
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="space-y-1">
            <Skeleton className="h-3 w-1/3" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        ))}
      </div>
      {/* Stats table skeleton */}
      <div
        className="rounded-xl overflow-hidden"
        style={{
          backgroundColor: "var(--color-surface)",
          border: "1px solid var(--color-border)",
        }}
        aria-hidden="true"
      >
        <div
          className="px-6 py-3"
          style={{
            backgroundColor: "var(--color-surface-subtle)",
            borderBottom: "1px solid var(--color-border)",
          }}
        >
          <Skeleton className="h-4 w-32" />
        </div>
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="px-6 py-3 flex gap-4"
            style={{ borderBottom: "1px solid var(--color-border-subtle)" }}
          >
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-12" />
            <Skeleton className="h-4 w-12" />
            <Skeleton className="h-4 w-12" />
          </div>
        ))}
      </div>
    </div>
  );
}

const infoFields = [
  { key: "dateOfBirth", label: "Date of Birth" },
  { key: "role", label: "Role" },
  { key: "battingStyle", label: "Batting Style" },
  { key: "bowlingStyle", label: "Bowling Style" },
  { key: "placeOfBirth", label: "Place of Birth" },
];

export default function PlayerDetailPage() {
  const { id } = useParams();

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["player", id],
    queryFn: () => getPlayerInfo(id),
    staleTime: 24 * 60 * 60 * 1000,
    enabled: !!id,
  });

  const showSkeleton = useDelayedLoading(isLoading);
  const player = data?.data;
  const avatarColor = player ? getAvatarColor(player.name) : getAvatarColor("");

  if (showSkeleton || (isLoading && !player)) return <DetailSkeleton />;

  if (error || !player) {
    // Detect plan limitation vs real network error
    const isPlanLimit =
      error?.message?.toLowerCase().includes("invalid api") ||
      error?.message?.toLowerCase().includes("plan") ||
      error?.message?.toLowerCase().includes("422");

    return (
      <div className="space-y-4">
        <Link
          to="/players"
          className="inline-flex items-center gap-1 text-sm transition-colors duration-150 ease-in-out focus:outline-none focus:ring-2 rounded px-1 min-h-[44px]"
          style={{ color: "var(--color-text-secondary)" }}
        >
          ← Back to Players
        </Link>
        <ErrorState
          heading={
            isPlanLimit
              ? "Player profiles unavailable"
              : "Couldn't load player details"
          }
          description={
            isPlanLimit
              ? "Detailed player profiles require a paid API plan. Player browsing and search are still available."
              : "We had trouble fetching this player's profile. Please try again."
          }
          onRetry={isPlanLimit ? undefined : refetch}
          backLabel="Back to Players"
          backTo="/players"
        />
      </div>
    );
  }

  const statKeys = player.stats?.[0]
    ? Object.keys(player.stats[0]).filter(
        (k) => k !== "matchtype" && k !== "matchType",
      )
    : [];

  return (
    <div className="space-y-6">
      <Link
        to="/players"
        className="inline-flex items-center gap-1 text-sm transition-colors duration-150 ease-in-out focus:outline-none focus:ring-2 rounded px-1 min-h-[44px]"
        style={{ color: "var(--color-text-secondary)" }}
      >
        ← Back to Players
      </Link>

      {/* Player Header */}
      <div
        className="rounded-xl p-6"
        style={{
          backgroundColor: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          boxShadow: "var(--shadow-low)",
        }}
      >
        <div className="flex items-center gap-5">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center shrink-0 font-bold text-2xl"
            style={{ backgroundColor: avatarColor.bg, color: avatarColor.text }}
            aria-hidden="true"
          >
            {player.name ? player.name.charAt(0).toUpperCase() : "?"}
          </div>
          <div>
            <h1
              className="text-xl font-bold"
              style={{ color: "var(--color-text-primary)" }}
              tabIndex={-1}
            >
              {player.name}
            </h1>
            {player.country && (
              <p
                className="text-sm mt-1"
                style={{ color: "var(--color-text-secondary)" }}
              >
                {player.country}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Player Information */}
      <div
        className="rounded-xl p-6"
        style={{
          backgroundColor: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          boxShadow: "var(--shadow-low)",
        }}
      >
        <h2
          className="font-semibold text-sm mb-4"
          style={{ color: "var(--color-text-primary)" }}
        >
          Player Information
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {infoFields.map(({ key, label }) =>
            player[key] ? (
              <div key={key}>
                <p
                  className="text-xs mb-0.5"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {label}
                </p>
                <p
                  className="text-sm font-medium"
                  style={{ color: "var(--color-text-primary)" }}
                >
                  {player[key]}
                </p>
              </div>
            ) : null,
          )}
        </div>
      </div>

      {/* Career Statistics */}
      {player.stats && player.stats.length > 0 && (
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
              Career Statistics
            </h2>
          </div>

          {/* overflow-x-auto wrapper for horizontal scroll on narrow viewports */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm" style={{ minWidth: "480px" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
                  {/* Sticky first column — Format */}
                  <th
                    className="text-left px-6 py-3 text-xs font-semibold uppercase sticky-col-shadow"
                    style={{
                      position: "sticky",
                      left: 0,
                      zIndex: 10,
                      backgroundColor: "var(--color-surface-subtle)",
                      color: "var(--color-text-muted)",
                      borderRight: "1px solid var(--color-border)",
                    }}
                  >
                    Format
                  </th>
                  {statKeys.map((key) => (
                    <th
                      key={key}
                      className="text-right px-4 py-3 text-xs font-semibold uppercase"
                      style={{
                        color: "var(--color-text-muted)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {key}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {player.stats.map((stat, i) => {
                  const isEven = i % 2 === 0;
                  const rowBg = isEven
                    ? "var(--color-surface)"
                    : "var(--color-surface-subtle)";
                  return (
                    <tr
                      key={i}
                      style={{
                        borderBottom:
                          i < player.stats.length - 1
                            ? "1px solid var(--color-border-subtle)"
                            : "none",
                      }}
                    >
                      {/* Sticky first column — Format value */}
                      <td
                        className="px-6 py-3 font-semibold text-sm sticky-col-shadow"
                        style={{
                          position: "sticky",
                          left: 0,
                          zIndex: 10,
                          backgroundColor: rowBg,
                          color: "var(--color-text-primary)",
                          borderRight: "1px solid var(--color-border)",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {stat.matchtype || stat.matchType || "Format"}
                      </td>
                      {Object.entries(stat)
                        .filter(([k]) => k !== "matchtype" && k !== "matchType")
                        .map(([key, value]) => (
                          <td
                            key={key}
                            className="text-right px-4 py-3 font-mono"
                            style={{
                              backgroundColor: rowBg,
                              color: "var(--color-text-secondary)",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {value}
                          </td>
                        ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
