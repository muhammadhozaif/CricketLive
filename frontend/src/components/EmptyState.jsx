export default function EmptyState({
  icon,
  heading,
  description,
  searchTerm,
  onClear,
  cta,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {icon && <div className="mb-4 opacity-40">{icon}</div>}
      <h3
        className="text-lg font-semibold mb-2"
        style={{ color: "var(--color-text-primary)" }}
      >
        {heading}
      </h3>
      <p
        className="text-sm mb-6 max-w-md"
        style={{ color: "var(--color-text-secondary)" }}
      >
        {description}
      </p>
      <div className="flex gap-3">
        {searchTerm && onClear && (
          <button
            onClick={onClear}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ease-in-out min-h-[44px]"
            style={{
              backgroundColor: "var(--color-surface)",
              color: "var(--color-text-primary)",
              border: "1px solid var(--color-border)",
            }}
          >
            Clear search
          </button>
        )}
        {cta && (
          <button
            onClick={cta.onClick}
            className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors duration-150 ease-in-out min-h-[44px]"
            style={{
              backgroundColor: "var(--color-accent)",
            }}
          >
            {cta.label}
          </button>
        )}
      </div>
    </div>
  );
}
