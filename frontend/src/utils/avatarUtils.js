/**
 * Avatar color palette — CSS custom property references.
 * Values adapt automatically to light/dark mode via :root and .dark overrides in index.css.
 */
const AVATAR_COLORS = [
  { bg: "var(--color-avatar-1-bg)", text: "var(--color-avatar-1-text)" },
  { bg: "var(--color-avatar-2-bg)", text: "var(--color-avatar-2-text)" },
  { bg: "var(--color-avatar-3-bg)", text: "var(--color-avatar-3-text)" },
  { bg: "var(--color-avatar-4-bg)", text: "var(--color-avatar-4-text)" },
  { bg: "var(--color-avatar-5-bg)", text: "var(--color-avatar-5-text)" },
  { bg: "var(--color-avatar-6-bg)", text: "var(--color-avatar-6-text)" },
];

/**
 * Derives a deterministic avatar color pair from a player's name.
 * Pure function — same name always returns the same color.
 *
 * @param {string} name - Player name
 * @returns {{ bg: string, text: string }} CSS custom property references
 */
export function getAvatarColor(name) {
  if (!name || typeof name !== "string" || name.length === 0) {
    return AVATAR_COLORS[0];
  }
  const index = name.charCodeAt(0) % AVATAR_COLORS.length;
  return AVATAR_COLORS[index];
}

export { AVATAR_COLORS };
