import { getStatusVariant, getDisplayLabel } from "../utils/statusUtils";

const variantStyles = {
  live: {
    backgroundColor: "#dcfce7",
    color: "#15803d",
    border: "1px solid #bbf7d0",
  },
  completed: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-text-secondary)",
    border: "1px solid var(--color-border)",
  },
  upcoming: {
    backgroundColor: "var(--color-primary-50)",
    color: "var(--color-primary-700)",
    border: "1px solid var(--color-primary-200)",
  },
  draw: {
    backgroundColor: "#fef3c7",
    color: "#92400e",
    border: "1px solid #fde68a",
  },
  default: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-text-muted)",
    border: "1px solid var(--color-border)",
  },
};

export default function StatusBadge({ status }) {
  if (!status) return null;

  const variant = getStatusVariant(status);
  const label = getDisplayLabel(status);
  const styles = variantStyles[variant];

  return (
    <span
      data-testid="status-badge"
      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold max-w-[140px] overflow-hidden whitespace-nowrap text-ellipsis"
      style={styles}
      title={status}
    >
      {variant === "live" && (
        <span
          className="w-1.5 h-1.5 rounded-full shrink-0 animate-pulse-dot"
          style={{ backgroundColor: "#16a34a" }}
          aria-hidden="true"
        />
      )}
      <span className="overflow-hidden text-ellipsis whitespace-nowrap">
        {label}
      </span>
    </span>
  );
}
