# Tickfinity (1 million checkboxes)

## Project Overview

A backend service for real-time checkbox synchronization. It uses:

- Redis to store checkbox state and rate-limit data
- Socket.io for live updates between clients and server
- OAuth-backed session auth for access control
- Redis Pub/Sub to broadcast updates across server instances

## Tech Stack

- Node.js
- Express 5
- Socket.io
- Redis (`ioredis`)
- `express-session`
- `dotenv`
- JavaScript (ES modules)

## Features Implemented

- Protected checkbox state endpoint
- Real-time checkbox state updates via WebSockets
- Persistent checkbox state stored in Redis
- Redis Pub/Sub event broadcast
- Per-socket rate limiting to prevent spam
- Health check endpoint (`/health`)
- Static frontend hosting from `public/`

## How to Run Locally

1. Clone the repository.
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Start Redis locally.
4. Create a `.env` file with the required variables.
5. Start the backend server:
   ```bash
   node src/server.js
   ```

The server listens on `PORT` or defaults to `8000`.

## Environment Variables Required

- `SESSION_SECRET` - secret for Express sessions
- `CLIENT_ID` - OAuth client ID
- `CLIENT_SECRET` - OAuth client secret
- `REDIRECT_URI` - OAuth callback URL
- `PORT` (optional) - server port

> Note: Redis is currently configured to `localhost:6379` in `src/redis-connection.js`.

## Redis Setup Instructions

1. Install Redis on your machine.
2. Start the Redis server.
3. Verify access with `redis-cli ping`.

Redis is used for:

- saving checkbox state under `checkbox-state:v6`
- storing rate-limit keys for socket requests
- Pub/Sub channel `internal-server:checkbox:change`

## Auth Flow Explanation

1. User visits `/auth/login`.
2. The backend redirects to the OAuth provider with `client_id`, `redirect_uri`, and `scope`.
3. After login, the provider redirects to `/auth/callback` with an auth code.
4. The backend exchanges the code for tokens at `/oauth/token`.
5. The access token is stored in `req.session.user`.
6. Authenticated users can fetch checkbox state from `/checkboxes/`; unauthenticated users receive `401`.

## WebSocket Flow Explanation

1. `src/server.js` starts an HTTP server and attaches Socket.io.
2. The backend subscribes to Redis channel `internal-server:checkbox:change`.
3. Updates published on that channel are emitted as `server:checkbox:change` to clients.
4. Clients send changes with `client:checkbox:change`.
5. The server validates rate limiting, updates Redis state, and publishes the update.
6. All connected clients receive the new checkbox state in real time.

## Rate Limiting Logic Explanation

- Each socket connection has its own Redis rate-limit key.
- `src/services/rate-limit.service.js` checks the last action timestamp.
- If no prior timestamp exists, the update is allowed.
- If a timestamp exists, the server enforces a `500ms` cooldown.
- If the cooldown is not met, the server emits `server:error` with `Please wait`.
- When allowed, the timestamp is updated in Redis.

## Screenshots or Demo Link

No screenshots or demo link are currently available. Add UI images or a hosted demo URL here when ready.
