/**
 * Normalizes a match type to one of: 't20', 'odi', 'test', or ''.
 *
 * cricapi.com only populates matchType on T20 matches.
 * ODI and Test matches come through with matchType as null/undefined,
 * so we fall back to inferring the type from the match name.
 *
 * @param {string} matchType - raw matchType field from API
 * @param {string} [matchName] - match name to infer type from when matchType is missing
 * @returns {string} normalized key
 */
export function normalizeMatchType(matchType, matchName = "") {
  const source = (matchType || "").toLowerCase().replace(/[\s_-]/g, "");
  const name = (matchName || "").toLowerCase();

  // Try matchType field first
  if (source.includes("t20")) return "t20";
  if (
    source === "odi" ||
    source.includes("oneday") ||
    source.includes("onedayinternational")
  )
    return "odi";
  if (source === "test" || source === "testmatch" || source.startsWith("test"))
    return "test";

  // Fall back to inferring from match name
  if (
    name.includes(" odi") ||
    name.includes("one day") ||
    name.includes("oneday")
  )
    return "odi";
  if (name.includes(" test") || name.includes("test match")) return "test";
  if (name.includes("t20") || name.includes("twenty20")) return "t20";

  return source || "";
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

/**
 * Filters an array of match objects by normalized matchType.
 * Uses both matchType field and match name for inference.
 *
 * @param {Array} matches
 * @param {string} filterKey - one of 't20', 'odi', 'test'
 * @returns {Array}
 */
export function filterMatches(matches, filterKey) {
  if (!Array.isArray(matches)) return [];
  return matches.filter(
    (m) => m && normalizeMatchType(m.matchType, m.name) === filterKey,
  );
}

/**
 * Returns the CSS custom property reference for a MatchType border accent color.
 *
 * @param {string} matchType
 * @param {string} [matchName]
 * @returns {string}
 */
export function getMatchTypeColor(matchType, matchName = "") {
  const normalized = normalizeMatchType(matchType, matchName);
  if (normalized === "t20") return "var(--color-t20)";
  if (normalized === "odi") return "var(--color-odi)";
  if (normalized === "test") return "var(--color-test)";
  return "var(--color-border)";
}

/**
 * Returns the CSS custom property reference for a MatchType surface (background) color.
 *
 * @param {string} matchType
 * @param {string} [matchName]
 * @returns {string}
 */
export function getMatchTypeSurface(matchType, matchName = "") {
  const normalized = normalizeMatchType(matchType, matchName);
  if (normalized === "t20") return "var(--color-t20-surface)";
  if (normalized === "odi") return "var(--color-odi-surface)";
  if (normalized === "test") return "var(--color-test-surface)";
  return "var(--color-surface-subtle)";
}
