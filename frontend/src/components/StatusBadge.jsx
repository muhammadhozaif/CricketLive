export default function StatusBadge({ status }) {
  if (!status) return null;

  const lower = status.toLowerCase();

  let variant = 'default';
  if (lower.includes('live') || lower.includes('in progress')) {
    variant = 'live';
  } else if (lower.includes('won') || lower.includes('complete')) {
    variant = 'completed';
  } else if (lower.includes('upcoming') || lower.includes('scheduled') || lower.includes('not started')) {
    variant = 'upcoming';
  } else if (lower.includes('draw') || lower.includes('tied') || lower.includes('no result')) {
    variant = 'draw';
  }

  const styles = {
    live: 'bg-green-100 text-green-700 border-green-200',
    completed: 'bg-gray-100 text-gray-700 border-gray-200',
    upcoming: 'bg-blue-100 text-blue-700 border-blue-200',
    draw: 'bg-amber-100 text-amber-700 border-amber-200',
    default: 'bg-gray-100 text-gray-600 border-gray-200',
  };

  const labels = {
    live: 'LIVE',
    upcoming: 'UPCOMING',
    completed: 'COMPLETED',
    draw: 'DRAW',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[variant]}`}
    >
      {variant === 'live' && (
        <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5 animate-pulse" />
      )}
      {labels[variant] || status}
    </span>
  );
}
