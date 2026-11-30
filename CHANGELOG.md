# Changelog

## 5.0.1-dev
- Replaced Wikipedia-led answering with Tavily advanced web search.
- Added same-origin server-side `/api/research` proxy so search credentials stay off the frontend.
- Added parallel OpenAlex scholarly retrieval, source relevance filtering, detailed evidence summaries, and explicit provider status.
- Added Tavily setup instructions for local development and Render deployment.

# Changelog

## 4.2.0-dev — 2026-11-30
- Added a plain-language measurement interpreter for pH, turbidity, dissolved oxygen, TDS, conductivity, nutrients, oxygen-demand indicators, microbial indicators, temperature, level/depth and trace elements, with explicit limits and source context.
- Added read-aloud controls for individual measurement explanations and the complete measurement set using browser speech synthesis.
- Added a selected-feature structural guide in the location hologram, including text explanations and spoken descriptions generated from mapped categories, tags, coordinates and distances.
- Improved hologram coordinate fidelity by removing artificial positional jitter from schematic context objects and added a visible horizontal scene scale.
- Clarified that vertical building heights and geometry-free waterbody shapes remain schematic; no engineering survey or elevation model is implied.
- Added automated tests for measurement explanation content and profile caveats.
- Automated test suite: 111 passed. Production build could not be verified in this Linux environment because the installed dependency tree is missing Rollup's optional Linux native package.

## 4.1.0-dev — 2026-11-30
- Added a searchable nearby-waterbody list with name/type/tag filtering.
- Added nearest-first and name A–Z sorting while preserving the selected feature and map result.
- Added automated coverage for filtering and ordering.


## 4.0.0 — 2026-11-30

- Added 12-module JalRakshak AI 4.0 command-center navigation.
- Added context-aware local investigation assistant with evidence-grounded responses.
- Added local pollution-photo preview with explicit no-model / no-classification disclosure.
- Added navigation shortcuts to the preserved water-quality, map, hologram, sensor, dataset, prediction-training and report workflows.
- Preserved all supplied v3.0 source modules and existing tests.

# Changelog

## v2.6.1 — Fast map lookup
- Query independent public Overpass endpoints concurrently and use the first valid response instead of waiting through sequential 12-second timeouts.
- Set a 7-second per-provider request cap and cancel losing requests after a valid response.
- Remove artificial inter-provider backoff from the live lookup path.
- Reduce failed large-radius retries to one smaller-radius retry, preserving the requested radius on the first attempt.
- Keep waterbody and infrastructure lookups separate so a slow infrastructure inventory cannot erase a successfully retrieved waterbody.
- Automated test suite: 98/98 passing.

## Standalone Digital Twin Edition

- Removed the local QGIS / GeoPackage connection panel.
- Removed the Python GIS backend and its automatic Vite startup plugin.
- Removed the dependency on local `.gpkg` files for app startup.
- Kept the coordinate map explorer and optional browser-based GeoJSON imports.
- Kept the standalone Three.js 3D demo available when map lookup returns no waterbody features.
- Updated setup instructions and launcher messaging.

## Important limitations

- The 3D scene is a schematic demo, not a real surveyed catchment.
- Public map tiles may omit water features and are not a complete spatial inventory.
- Water-quality conclusions require actual sensor or laboratory measurements.


## v2.5.1 — Location analysis upgrade
- Analyse location now automatically inspects currently rendered map features within the selected radius.
- Results are deduplicated, distance-sorted, and separated into water features and surrounding context.
- The scan is bounded to 300 visible features and explicitly marked as incomplete map coverage.
- Retains manual feature inspection and the standalone 3D demo; no QGIS or GeoPackage dependency.


## v2.6.0 — Beginner-first interface and Indian address lookup

- Added a no-technical-knowledge quick-start guide to the dashboard.
- Location search now accepts Indian addresses as well as coordinates and supported map URLs, resolving address text through Nominatim before map analysis.
- Reconnected the live waterbody and infrastructure lookup workflow to the location analyser, with separate water and surrounding-feature requests, cached/offline fallback, and multiple Overpass endpoints.
- Increased the per-endpoint timeout to better tolerate slower connections.
- Added the requested predicted-output warning directly below Sensor network and clarified that simulated readings do not train the model.
- Made the remedies panel a separate full-width section beneath likely causes.
- Kept the existing 3D hologram, manual inputs, lab imports, sensor gateway, model-training workspace, and public deployment setup.
- Automated tests: 98 passed. Production build not run because npm dependency installation timed out in this environment.


## v3.0.0 — reliability and beginner deployment update

- Continue from the supplied v2.6.1 source; retain the existing feature set and tests.
- Keep the map visible when independent Overpass geographic lookup fails, so map tiles and manual workflows remain usable.
- Explicitly label provider failure as unavailable/partial data rather than reporting zero waterbodies.
- Bound India place-name geocoding to an 8-second request timeout with a coordinates-first fallback message.
- Bound the OpenFreeMap map-load wait and show a recoverable status instead of an endless loading indicator.
- Add visible Three.js zoom-in/zoom-out controls and keyboard guidance (`R` zoom in, `F` zoom out).
- Clarify that missing waterbody geometry and geometry-free surrounding features are schematic/approximate, not surveyed assets.
- Update project version, Windows launcher, beginner README and add a Cloudflare Pages deployment guide.


## Usability and GPS update
- Added a beginner-friendly three-step workflow without removing the advanced laboratory navigation.
- Added expandable plain-language guidance explaining data limitations and advanced tools.
- Added opt-in continuous browser GPS tracking with coordinates, accuracy, timestamp, and optional heading/speed.
- Added a visible stop-tracking control and permission/error feedback.
- Verified automated tests: 103 passed, 0 failed.
- Production build remains unverified in this environment because the Linux Rollup optional binary is absent from the supplied dependency cache; run `npm install` then `npm run build` on the target machine.

## 4.1.1-dev — Expanded waterbody discovery
- Expanded selectable nearby-waterbody search radius to 10 km and 25 km while retaining 500 m, 1 km, 1.5 km, 3 km and 5 km choices.
- Added bounded smaller-radius retry sequences for 10 km and 25 km requests when public Overpass providers are overloaded.
- Kept the default at 5 km to avoid unexpectedly heavy public map requests.
- Updated map viewport bounds, user-facing limitations, and radius validation to support up to 25 km.
- Added automated tests for expanded radius options and retry sequences.

## 4.3.0-dev — Wikipedia knowledge assistant

- Added a prominent, always-visible JalRakshak AI Knowledge Assistant directly below the application header.
- Added free-form questions, Wikipedia article search, readable article summaries, and up to three linked source articles.
- Added browser text-to-speech for answers and clear loading, no-result, and network-error states.
- Clearly labels this as Wikipedia-grounded retrieval and explanation; it does not claim to be a private generative AI model or independently verified expert advice.
- Added mobile-responsive styling and accessible form/status labels.

## 5.0.0-dev — 2026-11-30 — Major research, reporting and hologram increment
- Replaced the single-source Wikipedia explainer with a hybrid retrieval assistant that searches Wikipedia and OpenAlex research records in parallel, links retrieved material, and clearly labels official CPCB/BIS/CGWB/WHO/India-WRIS portals as further reading where relevant.
- Connected the assistant to the current investigation's site name, data source, assessment summary, measurement values, screening flags and nearby mapped structures. Context-specific answers distinguish readings, rule-based screening flags, estimates and map context.
- Added browser speech output, source-status fallbacks and a short recent-question history. The assistant remains retrieval-grounded synthesis, not a hosted private LLM.
- Added JSON evidence-bundle export, measurement CSV export and printable report / Save-as-PDF workflow.
- Added browser-local investigation snapshots and latest-two snapshot comparison for the same site.
- Added optional animated flow and dispersion particle illustrations in the 3D hologram, explicitly labelled as illustrative and not measured flow or pollutant transport.
- Added tests for source-grounded explanations, site-context usage, reference-portal recommendations and no-source fallback.
- Automated tests: 120 passed. Babel parser: 49 JavaScript/JSX files parsed with zero syntax errors.
- Production build remains unverified because this Linux package tree is missing optional `@rollup/rollup-linux-x64-gnu`; run `npm ci`, `npm test`, and `npm run build` on Windows before deployment.
