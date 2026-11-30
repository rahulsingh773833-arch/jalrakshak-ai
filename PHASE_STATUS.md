# JalRakshak AI 4.2 (development) — Phase Status and Honest Limitations

This is an incremental upgrade of the supplied v3.0 source. It is **not** a claim that every item in the full five-phase specification is complete.

## Foundation inspection

- Preserved the supplied React + Vite architecture, source modules, map integration, data import, sensor gateway, 3D scene, training workflow, persistent local data and existing tests.
- Added a 12-section command-center navigation hub.
- Connected navigation to the existing measurement, map, hologram, sensor, data import, predictive training and report controls.
- Added a context-aware local assistant that answers from the selected investigation's current data.
- Added an image preview workspace which explicitly states that no CV model is configured.
- Versioned the application as 4.0.0.

## Usability upgrade — Beginner guided workflow

- Added a three-step "Water investigation, made simple" start panel: find a waterbody, add readings, understand the result.
- Added one-click navigation from each step to the relevant existing laboratory.
- Added an expandable advanced-capabilities and data-limitations guide so first-time users see a simple workflow without losing access to advanced modules.
- Added continuous browser GPS tracking (`watchPosition`) with live coordinates, reported accuracy, heading/speed when the device provides them, timestamp, and a clear stop control.
- GPS tracking requires user permission and a secure browser context (HTTPS or localhost). The browser/device determines actual accuracy.
- GPS tracking currently updates the location search field; it is not turn-by-turn road navigation and does not yet draw a live moving-position marker on the map.

## Phase 1 — Foundation and Command Center

**Implemented in this upgrade:** unified command-center navigation, futuristic dashboard panel, module shortcuts, existing shared measurement fusion across sensor/lab/manual records, preserved application architecture and responsive module navigation.

**Inherited from v3.0:** central dashboard, map/digital-twin view, manual measurements, data import, sensor gateway, existing data history and training workspace.

**Still needed:** a fully separated page architecture for every module, unified investigation store covering every workflow, and dedicated UI panels for all listed environmental statistics and recent investigations.

## 4.2 explainability and voice update

- Added a local plain-language measurement explainer for common chemistry, nutrient, oxygen-demand, microbial, temperature, water-level and trace-element readings.
- Explanations include what the value means, why it matters, how to read the current result, source context and what the result cannot establish.
- Added browser speech synthesis for reading one explanation or the full measurement set aloud.
- Added a mapped-structure guide to the hologram that creates a written description from the selected feature's map tags, coordinates, category and distance, with a speak/stop control.
- Removed artificial positional jitter from geometry-free contextual models and display the horizontal map scale in the scene caption.
- Important boundary: this is an explainable local assistant, not a connected generative AI model. It cannot inspect untagged physical structures or verify engineering condition. Vertical geometry remains schematic/exaggerated and requires authoritative elevation/building-height data for survey-grade accuracy.
- Tests: 111 passed. Production build not verified here because the environment's installed Rollup package is missing its optional Linux native binary; run `npm ci`, `npm test` and `npm run build` on the target Windows machine.

## Phase 2 — AI Intelligence Laboratory

**Implemented / inherited:** existing explainable water-quality screening, manual input, CSV/JSON and supported document imports, OCR pathway, data fusion, local context-aware assistant, and source-aware results.

**Not complete:** a validated pollution computer-vision model; hosted generative AI; comprehensive parameter-specific scientific reference ranges for all ten requested parameters; and a unified OCR review editor for every file format. The photo workspace only previews an image and does not classify it.

## Phase 3 — 3D Scientific Laboratory

**Inherited:** interactive Three.js waterbody digital-twin scene, camera interaction and map-derived geometry where available.

**Not complete:** dedicated molecular models, selectable molecule explanations, and adjustable pollution-dispersion / cleanup educational simulation.

## Phase 4 — Real-World Environmental Intelligence

**Inherited:** browser GPS, coordinate/place lookup, OpenStreetMap / OpenFreeMap workflows, offline GeoJSON, sensor gateway API and user-provided labelled-dataset model training workflow.

**Not complete:** a production live sensor fleet, global authoritative water-quality feed aggregation, verified pollution hotspot network, automated environmental alert delivery, and a completed forecasting model. Predictions require the user's documented labelled training data and a successful local training run. No readings are fabricated.

## Phase 5 — Reporting and Reliability

**Implemented / inherited:** investigation history and local persistent records where the local gateway is running, existing report text export, CSV/JSON import, Windows launchers, deployment guides, and automated tests.

**Not complete:** PDF/CSV/JSON report export, full investigation compare/delete UI, and a completed production browser test suite.

## Additional navigation limitations

- Live GPS position tracking is implemented in the browser.
- Destination routing, turn-by-turn instructions, rerouting, voice guidance, offline route graph packages and a persistent navigation session are **not yet implemented**.
- A real operational water-quality network still requires actual sensor hardware, a reachable ingestion backend, authenticated device identity, calibration records and ongoing field data. GPS and public map tiles cannot supply water chemistry.
- External datasets must be downloaded from authoritative providers, checked for licensing, schema, dates, geographic coverage and quality before being used for model training.

## Verification performed for this development build

- `npm test`: 104 passed, 0 failed (includes the V4.1 nearby-waterbody filter/sort test).
- Babel JSX parser: all 10 JSX files parsed; `node --check`: all 31 JS/MJS source, test and script files passed.
- Babel JSX parser: JalRakshakV4Hub.jsx and LocationWaterExplorer.jsx parsed successfully after edits.
- Production build: **not verified** in the package-building environment. The supplied archive's `node_modules` lacked the platform-specific Rollup native package, and the package registry connection timed out. On Windows, the launcher will install dependencies; run `npm run build` before deployment.

## Scientific and operational safeguards

- Map data is not a water-quality measurement.
- Missing parameters are unknown, not zero.
- Screening flags are not proof of contamination.
- A photograph cannot establish chemical or microbial contamination.
- Demo sensor data must not be confused with real hardware readings.
- Model outputs are research estimates, not certified measurements.

## V4.1.1 development increment — Expanded geographic search
- Search radius options now include 10 km and 25 km, with the existing smaller choices retained.
- The default remains 5 km to limit unnecessary load on shared public Overpass infrastructure.
- 10 km and 25 km requests have smaller-radius fallback sequences (10→5→3 km; 25→10→5→3 km) if the requested radius cannot be served. Results and status must continue to disclose the actual radius returned.
- This is geographic feature discovery only; it does not establish water quality, pollutant levels, or causal links to mapped facilities.

## 4.3.0-dev update — Wikipedia knowledge assistant

- [x] Add a clearly visible global knowledge-assistant panel above the main workspace.
- [x] Accept free-form user questions and search Wikipedia's public API.
- [x] Present a plain-language explanation with linked source articles.
- [x] Support browser read-aloud and explicit no-result/network error states.
- [x] Disclose the knowledge source and limitations; do not misrepresent retrieval as a hosted generative model.
- [x] Keep the assistant usable across the dashboard without changing the existing water-analysis workflow.
- [ ] Verify live Wikipedia API behaviour and browser speech in a deployed browser session.

## 5.0.0-dev — Major integration increment (2026-11-30)

### Implemented in this increment
- [x] Hybrid public-source assistant: parallel Wikipedia article retrieval and OpenAlex research-record retrieval, linked source records, no-source fallback, and clear distinction between retrieved sources and suggested official portals.
- [x] Current-investigation context: assistant receives the selected site, measurement tuples, data-source label, screening summary/flags, and nearby mapped features. It answers site-specific questions using those values and preserves the distinction between measurements, flags, estimates and map context.
- [x] Browser read-aloud and recent question history.
- [x] Full JSON investigation evidence export, measurement CSV export, and print-to-PDF report flow.
- [x] Browser-local snapshots and a two-snapshot comparison for the same site.
- [x] Optional Three.js flow-path and dispersion particle animations with persistent on-screen disclosure that they are illustrative, not measured flow or validated contaminant transport.
- [x] Added tests for hybrid retrieval answer assembly, site-context grounding, official reference suggestions and safe no-source fallback.

### Still not complete / requires external resources
- [ ] Hosted generative AI / LLM backend. No private model or API key is configured; this build is retrieval-grounded synthesis over public sources and local context.
- [ ] Live CPCB / CGWB / India-WRIS data ingestion. Official portals are linked as further reading; their datasets are not yet automatically fetched, normalized or validated by this increment.
- [ ] Validated computer-vision model for uploaded waterbody photographs. Existing photo workspace is not an automated pollution detector.
- [ ] Survey-grade digital terrain model, building heights, engineering condition inspection, calibrated flow simulation or validated pollutant transport model. New particle animations are educational illustrations only.
- [ ] Turn-by-turn routing and offline routing graph.
- [ ] Production multi-station sensor fleet, authenticated device enrollment, alert delivery and operational hosting. Existing sensor gateway still needs actual devices/backend setup.
- [ ] Independent external validation of predictive models using documented laboratory/field datasets.
- [ ] Deployed-browser verification for live Wikipedia/OpenAlex APIs, browser speech, print/PDF, WebGL particle rendering and Windows production build.

### Verification
- `npm test`: 120 passed, 0 failed.
- Babel parser: 49 JS/JSX files, 0 syntax errors.
- `npm run build`: blocked in this Linux environment because optional `@rollup/rollup-linux-x64-gnu` is missing from installed `node_modules`; run `npm ci` and build on target Windows before deployment.

### Scientific safeguards
- Research abstracts are records, not a substitute for full papers and methods.
- CPCB/BIS/CGWB/WHO/India-WRIS links are marked as further reading unless their data is actually retrieved.
- Mapped assets and proximity do not establish discharge or pollution causation.
- Particle animation is not hydrodynamic simulation or prediction.
- Report flags remain screening prompts; no water-safety certificate is issued.


## 5.0.1-dev — Tavily web and scientific research assistant

- [x] Use V5.0.0-dev as the implementation baseline.
- [x] Replace Wikipedia-led active retrieval with Tavily advanced web search.
- [x] Add same-origin `/api/research` server proxy; keep the Tavily API key server-side.
- [x] Retrieve OpenAlex scholarly records in parallel.
- [x] Filter returned records for query relevance and preserve source links.
- [x] Use Tavily's advanced answer plus retrieved source evidence for detailed responses.
- [x] Add request timeout, explicit provider errors, and basic per-client rate limiting.
- [x] Add local and Render setup instructions for `TAVILY_API_KEY`.
- [x] Automated tests: 124 passed, 0 failed.
- [ ] Configure a real Tavily key and verify live provider responses.
- [ ] Verify the production build on Windows; this environment's dependency installation timed out.
