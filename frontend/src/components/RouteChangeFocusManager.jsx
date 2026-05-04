import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * RouteChangeFocusManager — moves focus to the page's main <h1> on every route change.
 *
 * Fixes the SPA focus trap: React Router does not natively manage focus on navigation,
 * so keyboard users and screen readers stay stranded at the previously clicked link.
 *
 * Each page's <h1> must have tabIndex={-1} so it can receive programmatic focus
 * without appearing in the natural tab order.
 */
export default function RouteChangeFocusManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Small timeout lets the new page render before we attempt to focus
    const timer = setTimeout(() => {
      const h1 = document.querySelector("main h1");
      if (h1) {
        h1.focus({ preventScroll: false });
      }
    }, 50);

    return () => clearTimeout(timer);
  }, [pathname]);

  // Renders nothing — purely a side-effect component
  return null;
}
