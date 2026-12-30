# Krishi Mithra

Krishi Mithra is a React/Vite farming workspace for Karnataka. The redesigned interface includes a dashboard, live weather, crop planning, a field journal, mandi prices, equipment-rental estimates, government scheme references, soil and disease guides, finance tools, and Mithra chat.

## Run locally

1. Install the frontend dependencies with `npm install`.
2. Install the backend dependencies with `cd backend` then `npm install`.
3. Configure the backend using `backend/.env.example` as a reference. Set the MongoDB URI and JWT secret; AI and data.gov.in keys are optional.
4. Run `npm run dev` from the repository root. It starts the backend in watch mode, waits for its health endpoint, then starts Vite. Keep this terminal open while using the app.

The backend must connect to MongoDB before the frontend starts. Startup errors are shown in the terminal instead of leaving the frontend proxy to return 502s. To run only the frontend, use `npm run dev:web`; to run the backend separately, use `npm run dev --prefix backend`. Vite proxies `/api` to `http://127.0.0.1:5000`.

Set `VITE_API_BASE_URL` when the API is hosted somewhere other than the default local proxy or production API.

## Data behavior

- Guest/demo edits are stored separately in the current browser.
- Signed-in farm progress and journal entries use the authenticated API; local preferences are isolated per account.
- Weather is fetched from Open-Meteo. Mandi prices use the backend market endpoint and identify simulated fallback data when a live data.gov.in key is unavailable.
- Buyer contacts, rental inventory, disease guides, and scheme summaries are reference/sample content. Confirm details with official sources before acting.
- Mithra chat requires a configured AI provider. Guest mode uses clearly labeled sample replies.

## Checks

- `npm run lint`
- `npm run build`
- `npm test`
- `npm test --prefix backend`
