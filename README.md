# StreamVault

StreamVault is a full-stack, Netflix-inspired streaming platform built with React 18, Vite, Zustand, TanStack Query, Tailwind CSS, Framer Motion, Express, Supabase, and TMDB.

Repository: https://github.com/poolanithinreddy/streamvault-netflix-clone

## Features

- Supabase email/password auth with protected routes and persisted sessions
- Express REST API that proxies TMDB and manages Supabase user data
- Browse, Movies, TV Shows, Detail, Watch, Search, My List, Profile, Login, Signup, and Landing pages
- Cinematic hero, responsive horizontal rows, hover cards, skeleton states, FAQ accordion, and custom video controls
- Watchlist, watch history, profile updates, and ratings stored in Supabase
- SQL migration with schema, RLS policies, and profile creation trigger

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment files:

```bash
cp client/.env.example client/.env
cp server/.env.example server/.env
```

3. Fill in `client/.env`:

```bash
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_API_BASE_URL=http://localhost:5000
```

4. Fill in `server/.env`:

```bash
PORT=5000
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
TMDB_API_KEY=your_tmdb_api_key
TMDB_BASE_URL=https://api.themoviedb.org/3
CLIENT_URL=http://localhost:5173
```

5. In Supabase SQL Editor, run:

```text
server/src/db/001_streamvault_schema.sql
```

## Run Locally

Run both apps:

```bash
npm run dev
```

Or run them separately:

```bash
npm run dev --workspace server
npm run dev --workspace client
```

- Client: http://localhost:5173
- API: http://localhost:5000
- Health check: http://localhost:5000/health

## Scripts

- `npm run dev` starts the client and server together
- `npm run build` builds the Vite frontend
- `npm run start` starts the Express server
- `npm run lint` runs frontend ESLint

## Notes

TMDB trailers are used as video stand-ins. Supabase Storage upload can be extended from the profile page; the current app ships with preset avatars for a zero-friction local demo.

StreamVault is an independent portfolio project and is not affiliated with, endorsed by, or sponsored by Netflix.

## Author

Nithin Reddy Poola

Portfolio: https://nithinreddy.com/
