export default function Skeleton({ className = "", count = 1 }) {
  return (
    <div aria-busy="true" aria-label="Loading content">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`skeleton-shimmer rounded ${className}`}
          style={{
            backgroundColor: "var(--color-border-subtle)",
          }}
        />
      ))}
    </div>
  );
}
