import Navbar from "./Navbar";
import RouteChangeFocusManager from "./RouteChangeFocusManager";

export default function Layout({ children }) {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--color-surface-subtle)" }}
    >
      <Navbar />
      <RouteChangeFocusManager />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>
      <footer
        className="mt-auto"
        style={{
          borderTop: "1px solid var(--color-border)",
          backgroundColor: "var(--color-surface)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p
            className="text-center text-xs"
            style={{ color: "var(--color-text-muted)" }}
          >
            CricketLive — Real-time cricket scores and stats
          </p>
        </div>
      </footer>
    </div>
  );
}
