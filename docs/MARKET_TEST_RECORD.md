# Market Information Test Record

## 1. Access

- Dashboard → Market opens the mandi price and market information view.
- Dashboard → Market & Scheme Updates ticker → View → opens Market; select Price Index Analytics for the analysis view.
- Dashboard → Market → Sell My Produce → choose a category and crop opens the buyer listings view.

## 2. Market Data Source & Update Details

- Live integration: Agmarknet / data.gov.in, resource `9ef84268-d588-465a-a308-a864a43d0070`, configured with `DATA_GOV_API_KEY`. Optional state, district, and commodity filters are passed to the provider.
- Live responses identify the source as `Agmarknet / data.gov.in`, include an ISO `fetchedAt` timestamp, set `isSimulated: false`, and use `₹/quintal` for minimum, maximum, and modal prices.
- UI contract test location: Udupi APMC, Udupi. The IST date/update display rendered Sunday, 20 December · Last updated: 20 Dec 2026, 2:18 am IST during the browser run. This was a test timestamp, not a provider-confirmed live observation.
- Live-source UI was tested with a mocked Agmarknet response. No live provider request was made during this verification.

## 3. Simulated Data & Unavailable Behavior

- When the key is missing or the provider is unavailable, the route returns Karnataka sample mandi rows with `source: "Simulated Sample Data"` and `isSimulated: true`. The screen displays the amber `Simulated Sample Data — Not Live Market Data` banner; the dashboard ticker labels sample prices as not live.
- Buyer records are static examples and are explicitly labeled `Simulated Sample Data — Not Live or Verified Buyer Listings`. Unsupported crops show a plain-language empty state and Retry instead of an indefinite search spinner.
- The route validates `response.ok` before parsing and applies a 10-second provider timeout. Frontend network/API errors show a plain-language message and Retry; the client request also has a 12-second timeout.
- Verified with route-handler checks for missing-key fallback, normalized live-shaped data and filters, and HTTP 429 fallback without parsing the error body. Browser-tested the live badge, simulated banner, HTTP 503 unavailable message, Retry control, and retry recovery using mocked responses.
- Historical price-index and margin charts remain illustrative and carry a separate simulated-data notice.

## 4. Phone-Size Layout (375 × 812 px)

- Tested at 375 × 812 px in the integrated browser.
- Market price cards and buyer listings stack in a single column; the measured document scroll width equaled the available client width (367 px with the browser's vertical scrollbar), with no horizontal overflow.
- Refresh, Retry, Return to Home, and buyer Call buttons measured at least 44 px high.

## 5. Build & Validation

- `npm.cmd run build` — Pass.
- `node --check backend/routes/featureRoutes.js` — Pass.
- `git diff --check` — Pass.
