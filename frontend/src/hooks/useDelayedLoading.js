import { useState, useEffect } from "react";

/**
 * useDelayedLoading — prevents skeleton "strobe" flicker on fast network responses.
 *
 * Returns true only if `isLoading` has been true for longer than `delay` ms.
 * If the request resolves within the delay window, the skeleton never mounts.
 *
 * @param {boolean} isLoading - The loading state from TanStack Query
 * @param {number} delay - Milliseconds to wait before showing skeleton (default: 200)
 * @returns {boolean} showSkeleton
 */
export function useDelayedLoading(isLoading, delay = 200) {
  const [showSkeleton, setShowSkeleton] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      setShowSkeleton(false);
      return;
    }

    const timer = setTimeout(() => {
      setShowSkeleton(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [isLoading, delay]);

  return showSkeleton;
}
