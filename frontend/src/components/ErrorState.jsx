import { Link } from "react-router-dom";

export default function ErrorState({
  heading = "Something went wrong",
  description = "We couldn't load this content. Please try again.",
  onRetry,
  backLabel,
  backTo,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {/* Error icon */}
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
        style={{ backgroundColor: "var(--color-error-surface)" }}
      >
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          style={{ color: "var(--color-error)" }}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
          />
        </svg>
      </div>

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

      <div className="flex items-center gap-3">
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors duration-150 ease-in-out min-h-[44px]"
            style={{ backgroundColor: "var(--color-accent)" }}
          >
            Try again
          </button>
        )}
        {backTo && backLabel && (
          <Link
            to={backTo}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ease-in-out min-h-[44px] flex items-center"
            style={{
              backgroundColor: "var(--color-surface)",
              color: "var(--color-text-primary)",
              border: "1px solid var(--color-border)",
            }}
          >
            ← {backLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
