# Weather Feature Test Record

## 1. Weather View & Reachability

- Users reach the weather view from Dashboard → Live Weather.
- Controls verified: Back to Dashboard, Refresh, Use my location (GPS), and
  manual district dropdown (Bengaluru).

## 2. Weather Context, Source & Update Details

- Live source: Open-Meteo Weather API (`timezone=Asia/Kolkata`).
- Location shown: Bengaluru (manual district selection; GPS mode displays the
  current location using GPS coordinates).
- Date & update timestamp: Sunday, 20 December · Last updated: 20 Dec 2026,
  1:32 am IST.
- Explicit units shown: current temperature (°C), min–max (°C), rainfall
  probability (%), expected rainfall (mm), relative humidity (%), wind speed
  (km/h).
- Live responses include `source: "Open-Meteo Weather API"`, an ISO
  `fetchedAt` timestamp, and `isSimulated: false`. The API returns real current
  conditions, 12 hourly readings, and seven daily readings.

## 3. Simulated Data Label & Unavailable-Data Behavior

- Simulated/sample state: Clearly labeled on screen as
  **“Simulated Sample Data — Not Live Weather”** so sample information is never
  silently shown as live.
- Unavailable/error state: Shows a plain-language message when weather data is
  unavailable, offline, or the API fails, with Retry/Refresh controls and a
  manual district selection fallback.
- GPS permission denial displays an inline explanation and leaves manual
  district selection available. Weather lookup uses GPS coordinates directly,
  so reverse geocoding is not required.
- Browser fallback requests to Open-Meteo are still live weather, not simulated
  data.

## 4. Phone-Size Test Result (375 × 812 px)

- Viewport: 375 × 812 px (browser mobile viewport simulation).
- Navigation check: Back to Dashboard → Live Weather — **Pass**.
- Live weather cards & source badge: Visible and readable — **Pass**.
- Result: **Pass** — readable text, zero horizontal overflow, and usable mobile
  tap targets. The Next 12 hours uses a compact three-column grid; the 7-day
  forecast stacks in a single column. The hourly cards are not single-column
  under the current styling.
- Refresh, Use my location, district selector, and Retry measured at least 44 px
  high — **Pass**.

## 5. Build Checks

- `npm.cmd run build` — **Pass**.
- `node --check backend/routes/featureRoutes.js` — **Pass**.
