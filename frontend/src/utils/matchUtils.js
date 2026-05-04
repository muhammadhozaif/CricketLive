/**
 * Normalizes a raw matchType string from the API into one of the
 * canonical keys: 't20', 'odi', 'test', or the lowercased original.
 *
 * cricapi.com can return values like "T20", "T20I", "ODI", "Test",
 * "testMatch", "oneday", "One Day International", etc.
 * This maps them all to a consistent key.
 *
 * @param {string} matchType
 * @returns {string} normalized key
 */
export function normalizeMatchType(matchType) {
  if (!matchType) return "";
  const lower = matchType.toLowerCase().replace(/[\s_-]/g, "");
  if (lower.includes("t20")) return "t20";
  if (
    lower === "odi" ||
    lower === "oneday" ||
    lower.includes("oneday") ||
    lower.includes("onedayinternational")
  )
    return "odi";
  if (lower === "test" || lower === "testmatch" || lower.startsWith("test"))
    return "test";
  return lower;
}

/**
 * Returns true if a match is a TBC placeholder — both teams are unconfirmed.
 * These matches have no useful information and should be hidden from all lists.
 *
 * @param {Object} match
 * @returns {boolean}
 */
export function isTbcMatch(match) {
  if (!match || !match.teams || match.teams.length === 0) return false;
  return match.teams.every((t) => !t || t.trim().toLowerCase() === "tbc");
}

/**
 * Filters out TBC placeholder matches from a list.
 *
 * @param {Array} matches
 * @returns {Array}
 */
export function removeTbcMatches(matches) {
  if (!Array.isArray(matches)) return [];
  return matches.filter((m) => !isTbcMatch(m));
}

export function filterMatches(matches, filterKey) {
  if (!Array.isArray(matches)) return [];
  return matches.filter(
    (m) =>
      m &&
      typeof m.matchType === "string" &&
      normalizeMatchType(m.matchType) === filterKey,
  );
}

/**
 * Returns the CSS custom property reference for a MatchType border accent color.
 *
 * @param {string} matchType - e.g. 'T20', 'ODI', 'Test'
 * @returns {string} CSS custom property reference
 */
export function getMatchTypeColor(matchType) {
  if (!matchType) return "var(--color-border)";
  const normalized = normalizeMatchType(matchType);
  if (normalized === "t20") return "var(--color-t20)";
  if (normalized === "odi") return "var(--color-odi)";
  if (normalized === "test") return "var(--color-test)";
  return "var(--color-border)";
}

/**
 * Returns the CSS custom property reference for a MatchType surface (background) color.
 *
 * @param {string} matchType
 * @returns {string}
 */
export function getMatchTypeSurface(matchType) {
  if (!matchType) return "var(--color-surface-subtle)";
  const normalized = normalizeMatchType(matchType);
  if (normalized === "t20") return "var(--color-t20-surface)";
  if (normalized === "odi") return "var(--color-odi-surface)";
  if (normalized === "test") return "var(--color-test-surface)";
  return "var(--color-surface-subtle)";
}
