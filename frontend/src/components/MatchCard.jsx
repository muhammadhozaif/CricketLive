import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";
import {
  getMatchTypeColor,
  getMatchTypeSurface,
  normalizeMatchType,
} from "../utils/matchUtils";

// Label map for normalized match types
const TYPE_LABELS = { t20: "T20", odi: "ODI", test: "Test" };

/**
 * Normalizes team names from the API.
 * "Tbc" → "TBC", trims whitespace.
 */
function normalizeTeamName(name) {
  if (!name) return name;
  const trimmed = name.trim();
  if (trimmed.toLowerCase() === "tbc") return "TBC";
  return trimmed;
}

/**
 * Returns true if the venue string is just a TBC placeholder
 * (e.g. "TBC", "TBC, TBC", "tbc") and should be hidden.
 */
function isTbcVenue(venue) {
  if (!venue) return true;
  return (
    venue.trim().toLowerCase().replace(/,\s*/g, "").replace(/\s+/g, "") ===
      "tbc" ||
    venue
      .trim()
      .toLowerCase()
      .split(",")
      .every((v) => v.trim().toLowerCase() === "tbc")
  );
}

export default function MatchCard({ match }) {
  if (!match) return null;

  const accentColor = getMatchTypeColor(match.matchType, match.name);
  const typeSurface = getMatchTypeSurface(match.matchType, match.name);
  const normalizedType = normalizeMatchType(match.matchType, match.name);
  const typeLabel = TYPE_LABELS[normalizedType] || match.matchType || "Match";
  const hasResult = match.status && match.status.toLowerCase().includes("won");
  const hasScores = match.score && match.score.length > 0;
  const showVenue = match.venue && !isTbcVenue(match.venue);

  return (
    <Link
      to={`/matches/${match.id}`}
      className="flex flex-col min-h-[160px] rounded-xl overflow-hidden transition-all duration-200 ease-out hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2"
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
      {/* Left-border accent by match type */}
      <div
        className="flex flex-1"
        style={{ borderLeft: `4px solid ${accentColor}` }}
      >
        <div className="flex flex-col flex-1 p-4">
          {/* Card header: match type badge + date + status */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span
                className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded"
                style={{ backgroundColor: typeSurface, color: accentColor }}
              >
                {typeLabel}
              </span>
              {match.date && (
                <span
                  className="text-xs"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {new Date(match.dateTimeGMT || match.date).toLocaleDateString(
                    "en-US",
                    {
                      month: "short",
                      day: "numeric",
                    },
                  )}
                </span>
              )}
            </div>
            <StatusBadge status={match.status} />
          </div>

          {/* Teams and scores */}
          {match.teams && match.teams.length > 0 && (
            <div className="flex-1">
              {hasScores ? (
                /* Match in progress or completed — show scores per team */
                <div className="space-y-2.5">
                  {match.teams.map((team, i) => {
                    const inning = match.score.find(
                      (s) => s.inning && s.inning.startsWith(team),
                    );
                    return (
                      <div
                        key={`${team}-${i}`}
                        className="flex items-center justify-between"
                      >
                        <span
                          className="font-semibold text-sm truncate mr-2"
                          style={{ color: "var(--color-text-primary)" }}
                        >
                          {normalizeTeamName(team)}
                        </span>
                        {inning ? (
                          <span
                            className="font-bold text-sm font-mono shrink-0"
                            style={{ color: "var(--color-text-primary)" }}
                          >
                            {inning.r}/{inning.w}{" "}
                            <span
                              className="text-xs font-normal"
                              style={{ color: "var(--color-text-muted)" }}
                            >
                              ({inning.o})
                            </span>
                          </span>
                        ) : (
                          <span
                            className="text-xs shrink-0"
                            style={{ color: "var(--color-text-muted)" }}
                          >
                            Yet to bat
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                /* Upcoming / no scores yet — show teams cleanly without trailing dashes */
                <div className="flex flex-col justify-center gap-1.5">
                  {match.teams.map((team, i) => (
                    <div key={`${team}-${i}`}>
                      <span
                        className="font-semibold text-sm"
                        style={{ color: "var(--color-text-primary)" }}
                      >
                        {normalizeTeamName(team)}
                      </span>
                      {i < match.teams.length - 1 && (
                        <div
                          className="text-xs font-medium mt-1 mb-0.5"
                          style={{ color: "var(--color-text-muted)" }}
                        >
                          vs
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Footer: venue + result */}
          <div
            className="mt-3 pt-3"
            style={{ borderTop: "1px solid var(--color-border-subtle)" }}
          >
            {showVenue && (
              <p
                className="text-xs truncate"
                style={{ color: "var(--color-text-muted)" }}
              >
                📍 {match.venue}
              </p>
            )}
            {hasResult && (
              <p
                className="text-xs font-medium mt-1 truncate"
                style={{ color: "var(--color-success)" }}
              >
                {match.status}
              </p>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
