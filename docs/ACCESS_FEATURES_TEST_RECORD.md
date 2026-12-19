# Access Features Verification Record

## 1. Implemented Features and Limits

- Disease Lab now accepts image files up to 10 MB and rejects missing, non-image, and oversized uploads with plain-language guidance and a Retry action.
- The screen clearly states that it does not analyze images or confirm a disease. A valid online upload only displays an illustrative example alongside the user's photo; no inference is made from the image.
- If the browser is offline, the screen explains that image review is unavailable in this prototype and provides Retry after reconnecting.
- A language selector is visible near the top of the dashboard, and language options remain available in Settings. Interactive controls have a minimum 44 px target.
- The existing dashboard translations are prototype text and have not been independently reviewed; the UI labels them as unreviewed and not confirmed expert advice.

## 2. Sources, Uncertainty, and Example Labels

- Every displayed disease example is labeled **“Simulated Example — Not a Confirmed Diagnosis”**. The screen does not show confidence scores, disease-specific treatment, or a claim that the uploaded photo was analyzed.
- The uncertainty note says the photo was not analyzed and the fixed leaf-spotting example may not describe the crop.
- The next step is to document symptoms and consult a local agricultural officer or KVK/GKVK expert. The screen warns against applying pesticides based only on it.
- Expert-support links: [ICAR Farmers Corner](https://icar.org.in/farmers-corner/introduction) and [Karnataka Raitha Mitra](https://raitamitra.karnataka.gov.in/). These links help farmers find support; no disease-specific advice is attributed to them here.

## 3. Phone-Size Check (375 × 812 px)

- Requested viewport: 375 × 812 px.
- Navigation and language selector: **Not verified in an interactive browser** in this run; the integrated browser automation tools were unavailable.
- Disease result and language settings use single-column layouts at phone widths, with wrapping text, constrained image sizing, and controls sized to at least 44 px.
- Zero horizontal overflow: **Not verified in an interactive browser** in this run.

## 4. Build Verification

- `npm run build` — **Pass**.
- `git diff --check` — **Pass**.
- Targeted ESLint on `src/App.jsx` — **Existing errors remain** in unrelated code paths (including the existing user-loading effect and empty catch blocks); no lint errors were reported in the new disease or language code.
