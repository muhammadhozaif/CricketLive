# CricketLive

A real-time cricket scores and series tracker built with React and Node.js, powered by the [cricapi.com](https://cricapi.com) free tier API.

![CricketLive](https://img.shields.io/badge/cricket-live-indigo?style=flat-square) ![React](https://img.shields.io/badge/React-19-blue?style=flat-square) ![Node](https://img.shields.io/badge/Node.js-Express-green?style=flat-square)

---

## Features

- **Live & upcoming matches** — real-time scores, match status, venue, and format (T20 / ODI / Test)
- **Match detail** — full scorecard with innings breakdown and result banner
- **Series browser** — browse and search cricket series with match counts and squad info
- **Dark mode** — system-aware with manual toggle, persisted to localStorage
- **Skeleton loading** — shimmer placeholders with a 200ms delay to prevent flicker on fast connections
- **Responsive** — works on mobile, tablet, and desktop

---

## Tech Stack

| Layer    | Technology                                                          |
| -------- | ------------------------------------------------------------------- |
| Frontend | React 19, Vite, Tailwind CSS v4, React Router v7, TanStack Query v5 |
| Backend  | Node.js, Express 5, Axios, node-cache                               |
| API      | [cricapi.com](https://cricapi.com) v1 (free tier — 100 hits/day)    |

---

## Project Structure

```
cricket-app/
├── frontend/          # React + Vite app
│   └── src/
│       ├── components/    # Shared UI components
│       ├── pages/         # Route-level page components
│       ├── hooks/         # Custom React hooks
│       ├── utils/         # Pure utility functions
│       └── services/      # API client
└── backend/           # Express API server
    ├── routes/            # API route handlers
    ├── services/          # cricapi.com client
    └── middleware/        # Cache, logging, error handling
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- A free API key from [cricapi.com](https://cricapi.com)

### 1. Clone and install

```bash
git clone <repo-url>
cd cricket-app

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd ../frontend && npm install
```

### 2. Configure the backend

```bash
cd backend
cp .env.example .env
```

Edit `.env` and add your API key:

```env
CRICKET_API_KEY=your-api-key-here
PORT=5000
```

### 3. Run the app

In one terminal, start the backend:

```bash
cd backend
npm run dev
```

In another terminal, start the frontend:

```bash
cd frontend
npm run dev
```

The app will be available at **http://localhost:5173**.

---

## API Notes

The free cricapi.com tier provides **100 API hits per day**. The backend caches responses aggressively to stay within this limit:

| Endpoint      | Cache duration |
| ------------- | -------------- |
| Matches list  | 10 minutes     |
| Live matches  | 2 minutes      |
| Match detail  | 5 minutes      |
| Series list   | 1 hour         |
| Series detail | 1 hour         |

> **Note:** The `player_info` endpoint is not available on the free tier. The Players feature has been removed accordingly.

---

## Available Scripts

**Backend**

```bash
npm run dev    # Start with nodemon (auto-reload)
npm start      # Start without auto-reload
```

**Frontend**

```bash
npm run dev      # Start Vite dev server
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

## Admin Endpoints

The backend exposes admin utilities at `/api/admin`:

- `GET /api/admin/stats` — API hit count, cache status
- `GET /api/admin/cache` — Cache contents
- `POST /api/admin/cache/clear` — Clear all cached responses
