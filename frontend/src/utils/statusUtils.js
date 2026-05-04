/**
 * Classifies a match status string into one of five known variants.
 * Pure function — no side effects, fully testable.
 *
 * @param {string} status
 * @returns {'live' | 'upcoming' | 'completed' | 'draw' | 'default'}
 */
export function getStatusVariant(status) {
  if (!status || typeof status !== "string") return "default";
  const lower = status.toLowerCase();

  if (lower.includes("live") || lower.includes("in progress")) return "live";
  if (lower.includes("won") || lower.includes("complete")) return "completed";
  if (
    lower.includes("upcoming") ||
    lower.includes("scheduled") ||
    lower.includes("not started")
  )
    return "upcoming";
  if (
    lower.includes("draw") ||
    lower.includes("tied") ||
    lower.includes("no result")
  )
    return "draw";

  return "default";
}

/**
 * Returns the display label for a status string.
 * For known variants, returns a short canonical label.
 * For unknown (default) variants, returns the raw string unchanged —
 * visual truncation is handled by CSS (overflow: hidden, text-overflow: ellipsis).
 *
 * @param {string} status
 * @returns {string}
 */
export function getDisplayLabel(status) {
  const variant = getStatusVariant(status);
  const labels = {
    live: "LIVE",
    upcoming: "UPCOMING",
    completed: "COMPLETED",
    draw: "DRAW",
  };
  return labels[variant] ?? status;
}
