# Krishi Mithra Development Checklist

This checklist is based on the project review and local preview on 10 December
2026. It separates work needed to make existing features dependable from
optional recommendations. Check items off as they are implemented and verified.

## Current baseline

- [x] React/Vite frontend builds successfully.
- [x] Express backend connects to MongoDB Atlas and responds locally.
- [x] Login session and main dashboard were opened successfully in the browser.
- [x] Weather, marketplace, rental, and schemes API endpoints responded locally.
- [x] Temporary demo profile opens without credentials; journal and task-progress changes stay in session state.
- [ ] ESLint passes; the current full-project lint reports existing errors.
- [ ] All feature flows have automated tests; no project test script is currently configured.
- [ ] Replace demo/simulated content with real, verified functionality where promised.

## Phase 1 — Reliability and security foundations

- [ ] **Protect secrets**
  - Rotate credentials that have been exposed; keep credentials only in ignored
    environment files or a deployment secret manager.
  - Remove the hard-coded JWT signing key from source and require a strong
    `JWT_SECRET` environment value.
  - Verify `.env` files are ignored by Git and are not present in tracked files
    or deployment artifacts.
  - **Done when:** secret scanning finds no committed credentials, and the
    backend refuses to start with required secrets missing.

- [ ] **Secure authentication and user data**
  - Authenticate protected user endpoints with the issued token; do not identify
    a user solely by a client-supplied phone number.
  - Add input validation and sensible password rules to registration, login,
    OTP, reset-password, progress, and journal endpoints.
  - Remove OTP values from API responses and console logs; deliver OTP through a
    configured provider or clearly disable password recovery until one is set up.
  - Ensure authentication tokens and user data are handled and cleared safely
    on logout.
  - **Done when:** unauthenticated callers cannot read or alter another user's
    records, invalid input receives safe errors, and OTPs are not exposed.

- [ ] **Make API errors visible and consistent**
  - Replace silent `catch` blocks and ignored HTTP failures with actionable UI
    messages and server-side error logging that excludes secrets.
  - Check `response.ok` and validate response shapes before using API data.
  - Add health/readiness checks that distinguish API availability from database
    connectivity.
  - **Done when:** backend/network failures are apparent to the user and
    diagnostic logs identify the failing operation without leaking credentials.

- [x] **Fix location detection**
  - The weather screen uses browser GPS coordinates directly, so reverse
    geocoding is not required to load weather for the current location.
  - **Verified:** Udupi coordinates return Udupi, Karnataka from Nominatim; denied
    browser location permission is reported clearly; GPS weather requests use
    the current coordinates.

## Phase 2 — Make existing farmer workflows dependable

- [ ] **Complete farm-plan persistence**
  - Confirm selected crop, stage, and completed tasks load from MongoDB on login
    and persist after every update.
  - Persist the AI-suggestion acceptance path and make stage changes consistent.
  - **Done when:** a browser refresh and a new login retain the same farm plan
    and completed tasks.

- [ ] **Complete journal workflow**
  - Verify creating, listing, and refreshing journal entries against MongoDB.
  - Validate category, activity, amount, and ownership on the server.
  - Show save/loading/error states rather than silently ignoring failures.
  - **Done when:** entries are saved once, belong only to their owner, and
    remain visible after refresh and re-login.

- [x] **Correct weather and location presentation**
  - Current conditions, the next 12 hours, and the seven-day outlook use the
    Open-Meteo API.
  - Loading, cached/offline, and provider-unavailable states are shown
    separately from live readings.
  - **Verified:** live Udupi weather and forecast data returned successfully and
    displayed with source and update time.

- [ ] **Clarify soil reporting**
  - Label current soil nutrient values, yield impacts, lab distances, and
    recommendations as sample/demo data until connected to verified sources.
  - Implement actual test requests and verified lab listings, or change the UI
    so it does not claim that a request or lab result was submitted/authorized.
  - **Done when:** every reported result is sourced from a real test/provider
    or explicitly identified as an example.

- [ ] **Clarify disease diagnosis**
  - Replace the simulated delay, canned diagnoses, random confidence values, and
    decorative detection boxes with a real, validated inference service; or
    clearly present the feature as a demo and avoid treatment certainty.
  - Add upload size/type checks, user-facing errors, and safe handling of
    uploaded images.
  - **Done when:** results are generated by the declared model/service and
    uncertainty and limitations are visible.

- [ ] **Clarify Mithra AI**
  - Either connect chat to a configured AI service with safe error handling or
    label it as a rule-based prototype.
  - Verify language selection for text responses and voice input/output in
    supported browsers.
  - **Done when:** the UI accurately describes the response source and
    unsupported speech features are handled clearly.

- [ ] **Make market and finance information trustworthy**
  - Replace static prices, trend charts, buyer contacts, and profit estimates
    with a verified data source and update timestamps; otherwise label them as
    illustrative sample data.
  - Make finance estimates depend on selected crop, area, and editable
    assumptions; explain uncertainty and units.
  - **Done when:** values are traceable to a source or user-entered assumptions
    and cannot be mistaken for guaranteed live prices or profits.

- [ ] **Implement or relabel rentals, schemes, and local support**
  - Verify vendor listings, phone numbers, government scheme details, and local
    broadcasts before presenting them as verified/current.
  - Replace the rental “booking request sent” alert with a real request flow, or
    label it as a demo that does not submit a booking.
  - Add loading/error/empty states if data is obtained from a service.
  - **Done when:** user actions have the outcome claimed by the interface and
    external information has an identifiable source and freshness date.

## Phase 3 — Quality, usability, and release readiness

- [ ] **Add automated tests**
  - Add backend tests for registration/login, password hashing, authorization,
    journal ownership, progress updates, and feature endpoints.
  - Add frontend tests for sign-in errors, farm-plan progression, journal
    save/failure states, and navigation through key modules.
  - Add a small end-to-end smoke test for sign-in and a core farmer workflow.
  - **Done when:** test commands run repeatably and cover critical success and
    failure paths without relying on production credentials.

- [ ] **Resolve lint and build quality gates**
  - Fix project lint findings, including backend Node globals/configuration and
    frontend unused variables, empty catches, and other reported issues.
  - Add a documented validation command or CI workflow for lint, tests, and
    production build.
  - **Done when:** lint, automated tests, and production build all pass in a
    clean checkout.

- [ ] **Improve accessibility and responsive behavior**
  - Use semantic buttons/links for clickable cards, label form controls, add
    accessible descriptions for images and status messages, and verify keyboard
    navigation.
  - Test dashboard and feature pages at mobile, tablet, and desktop sizes.
  - **Done when:** core tasks work with keyboard navigation and layouts do not
    overflow at supported viewport sizes.

- [ ] **Prepare deployment and operations**
  - Document separate frontend/backend environment variables, deployment steps,
    CORS origins, database access, and recovery procedures.
  - Configure production HTTPS, restricted CORS, rate limits, secure logging,
    database backups, and monitoring.
  - **Done when:** a clean deployment can be configured without committing
    secrets and has documented health checks and rollback steps.

## Suggestions (prioritize with the project owner)

- [ ] Pick a first target user workflow—recommended: sign in → set up farm →
  choose crop → complete a stage task → record a journal entry—and make that
  workflow reliable before expanding integrations.
- [ ] Keep a clear distinction between **live**, **sample/demo**, and
  **unavailable** data throughout the interface.
- [ ] Prioritize safety and source verification for crop disease treatment,
  fertilizer recommendations, market prices, and government benefits.
- [ ] Track each feature in an issue board with an owner, acceptance criteria,
  and status; avoid starting multiple external integrations at once.
- [ ] Decide which providers are available (geocoding, weather, AI/disease
  inference, SMS/OTP, market prices, and rental booking) before promising
  production functionality.
- [ ] Treat this as a prototype until security, data-source validation,
  authorization, tests, and deployment checks are complete.
