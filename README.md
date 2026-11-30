# JalRakshak AI 4.2 (development build)

JalRakshak AI 4.1 is an incremental React + Vite water-quality and catchment exploration application. This release preserves the supplied v3.0 project architecture and retains its dashboard, water-quality assessment engine, manual readings, sensor gateway, laboratory/data imports, offline GeoJSON map library and Three.js location hologram.

## Start on Windows (beginner-friendly)

1. Install **Node.js LTS** from https://nodejs.org/ (choose the LTS download).
2. Extract the ZIP into a normal folder, for example `Documents\JalRakshak-AI-v3.0`.
3. Double-click **START_JALRAKSHAK.bat**.
4. On the first run, the script installs the required packages. Keep the window open.
5. When it says the server is ready, open **http://localhost:5173** in Chrome or Edge.
6. To stop the application, return to the black launcher window and press `Ctrl+C`.

If the first installation fails, check your internet connection and run the same BAT file again. Do not delete the project files.

## Main features

- Dashboard and guided water-quality workflow.
- India address lookup and direct latitude/longitude input.
- Browser GPS with permission-denied guidance.
- MapLibre GL JS map using the OpenFreeMap public style.
- Independent OpenStreetMap/Overpass lookup for water features and surrounding context.
- 25 km maximum search radius.
- Rivers, streams, canals, lakes, ponds, wetlands and reservoirs where tagged in the source data.
- Separate mapped context inventory: buildings, roads, bridges, drains, railways, utilities, industrial and agricultural land-use tags.
- 3D Three.js digital-twin scene with object selection, zoom buttons, scroll zoom, `R` zoom-in and `F` zoom-out.
- Manual water-quality measurements and transparent screening.
- Plain-language explanations for recorded water-quality parameters, including what each number means, why it matters and what it cannot prove.
- Read-aloud measurement explanations and spoken descriptions of selected mapped structures using browser speech synthesis.
- Sensor and laboratory record workflows.
- CSV, JSON, XML, text, PDF and spreadsheet import paths as supported by the bundled parsers.
- Local offline GeoJSON/Overpass JSON import and export.

## Location data: what the result means

The map display and geographic lookup are independent systems:
- **Map display:** MapLibre GL JS + OpenFreeMap tiles.
- **Feature lookup:** OpenStreetMap data queried through public Overpass endpoints.
- **Address lookup:** OpenStreetMap Nominatim, India-scoped for place-name search.
- **Offline data:** user-imported GeoJSON or Overpass JSON saved in browser storage.

A provider failure means **data unavailable**, not “no waterbody”. An empty search means no matching mapped features were returned for that query; it is not proof of absence. OpenStreetMap coverage, tag quality, server capacity and map zoom affect results. Use field verification and authoritative local datasets for consequential decisions.

The default search radius is 5 km. Available choices are 500 m, 1 km, 1.5 km, 3 km, 5 km, 10 km and 25 km. Public Overpass services are shared infrastructure; searches are user-initiated and results are cached. Avoid repeated refreshes.

## Explainable measurements and spoken site guide

The measurement interpreter translates supported readings into everyday language and shows the data source, screening context and limitations. It is a deterministic, local explanation layer over the existing transparent screening rules; it is not a hosted generative-AI diagnosis and does not create new measurements. Browser speech synthesis reads the explanations aloud when supported by the device.

The hologram guide describes the currently selected mapped feature using its available map category, tags, coordinates and distance to the selected water feature. It does not infer an unrecorded pipe connection, pollution source or engineering condition. Horizontal placement is based on geographic coordinates and the selected search radius. Vertical heights are schematic/exaggerated, and geometry-free waterbody shapes remain illustrative rather than surveyed.

## 3D digital twin: important accuracy note

When a mapped waterbody includes source geometry, the scene can render that geometry. When the source only supplies a point/centre, the waterbody shape is deliberately schematic. Surrounding objects without source geometry are approximate visual models placed at mapped representative positions; they are not surveyed building footprints, measured heights or proof of real-world structure dimensions. Object descriptions retain source and verification caveats.

## Water-quality interpretation

Enter actual sensor, laboratory or manually measured values before interpreting water quality. The bundled screening logic can flag readings outside configured thresholds and suggest investigation steps. It is a decision-support prototype, not a certified laboratory, regulatory instrument or independently validated contamination-prediction model.

Map proximity does not prove pollution or a drainage connection. Health, drinking-water and regulatory decisions require suitable sampling, accredited laboratory testing and applicable local standards. Empty values are not treated as zero. Synthetic demo/simulator readings must not be confused with real observations or used as training labels.

## Run tests and build

Open Command Prompt in the project folder and run:

```bash
npm install
npm test
npm run build
```

To preview a production build locally:

```bash
npm run preview
```

## Deployment

For a free public static website, follow **DEPLOY_CLOUDFLARE_PAGES.md**. The older `DEPLOY_PUBLIC_WEBSITE.md` and `render.yaml` are retained for the original Render deployment path.

Cloudflare Pages static hosting publishes the frontend. The optional Vite sensor gateway does not become a durable hosted API simply by uploading the static `dist/` folder. Use a separately configured backend if public multi-user sensor history is required.

## Project layout

- `src/App.jsx` — main dashboard and application state.
- `src/locationWaterLookup.js` — coordinate parsing, Overpass lookup, cache and result normalization.
- `src/openFreeMapFeatures.js` — map tile feature classification.
- `src/components/OpenFreeMapCanvas.jsx` — MapLibre map.
- `src/components/LocationWaterExplorer.jsx` — GPS, location search, feature inventory and offline imports.
- `src/components/LocationWaterHologram.jsx` — Three.js digital twin.
- `src/analysisEngine.js` — water-quality screening.
- `src/environmentalAssessment.js` — catchment context and remedy planning.
- `src/universalImport.js`, `src/csvImport.js` — data import.
- `src/sensorGateway.js`, `src/sensorGatewayPlugin.js` — sensor API/dev gateway.
- `tests/` — automated Node.js tests.

## Tests in the supplied baseline

The current 4.1 development source passes **104/104 automated tests** in the available Node.js environment. All 10 JSX source files parsed successfully with Babel, and all 31 plain JavaScript / test / script files passed `node --check`. A production build could not be verified in this isolated environment because the uploaded dependencies were missing the platform-specific Rollup native binary and package-registry access timed out. On Windows, run `npm install`, `npm test`, and `npm run build` before public deployment.

## Data source and attribution

OpenStreetMap contributors: https://www.openstreetmap.org/copyright  
OpenFreeMap: https://openfreemap.org/  
MapLibre: https://maplibre.org/  
Overpass API: https://wiki.openstreetmap.org/wiki/Overpass_API  
Nominatim usage policy: https://operations.osmfoundation.org/policies/nominatim/


## v4.0 command center additions

- A 12-module command-center navigation layer that routes users to the existing working map, 3D scene, measurement, sensor, dataset, training, and report workflows.
- A context-aware local investigation assistant. It summarizes the selected site's current measurements, screening flags, missing parameters and available provenance. It is deterministic local logic, not a hosted generative-AI service.
- A photo inspection workspace with local image preview. A validated computer-vision model is **not** bundled or configured, so no automatic pollution classification or chemical-contamination claim is made.
- Settings shortcut for the existing surface-water and BIS IS 10500 comparison profiles.
- Additional automated tests for the local assistant's evidence-grounded responses.

## v4.0 implementation boundaries

This upgrade preserves the existing map, water-quality screening, Three.js scene, import/OCR, sensor gateway and labelled-dataset training workflows. The following integrations are not automatically operational without external setup: validated pollution computer vision, hosted generative AI, production multi-user backend, real sensor hardware, and trained forecasting models. The interface identifies these boundaries rather than presenting placeholders as successful AI analysis. The pollution photo workspace currently previews the uploaded image only.


## v4.1 development update

The nearby-waterbody result list now supports filtering by waterbody name, type, and mapped tags, plus nearest-first or name A–Z sorting. The map result and selected waterbody remain shared with the existing investigation workflow. This is an incremental development build; the broader V4.1 requirements in the project continuation brief remain in progress.

### JalRakshak AI 5.0.0-dev — Hybrid research assistant and evidence reports

- The prominent research assistant now uses server-side Tavily web search and OpenAlex scholarly records. It filters retrieved sources for relevance, links source records, and uses investigation context carefully. Configure `TAVILY_API_KEY` using SEARCH_ENGINE_SETUP.md.
- When the question refers to the selected site, the assistant incorporates the currently selected site's measurements, provenance label, screening summary, flags and nearby mapped features. It explains that screening flags are not diagnoses and that map proximity does not prove pollution.
- Browser read-aloud and a short recent-question history are included. This is retrieval-grounded synthesis, not a connected private generative model. Questions are sent to public knowledge services.
- Added local report exports: full JSON evidence bundle, measurement CSV, and printable report that can be saved as PDF from the browser print dialog.
- Added browser-local investigation snapshots and a descriptive comparison of the latest two snapshots for the same site.
- Added optional animated flow-path and dispersion particles in the 3D hologram. These are educational illustrations only; their direction and spread are not measured hydrodynamics or pollution forecasts.

### 5.0.0-dev boundaries — read before field use

This increment does **not** claim to complete the full V5.0 roadmap. It does not include a private LLM API/backend, validated computer-vision model, survey-grade digital elevation/structural model, calibrated hydrodynamic or contaminant-transport solver, live CPCB/CGWB data feed, deployed sensor fleet, turn-by-turn route engine, or certified prediction model. The existing local sensor gateway and labelled-data training workflow remain available, but need real devices, documented datasets, credentials/hosting and field validation. Production build and deployed-browser integration tests must still be completed on the target Windows environment.


## Web and scientific research assistant

JalRakshak AI V5.0.1-dev uses server-side Tavily web search and OpenAlex scholarly research discovery. Configure `TAVILY_API_KEY` on the server using the instructions in [SEARCH_ENGINE_SETUP.md](SEARCH_ENGINE_SETUP.md). Do not expose the key with a `VITE_` prefix.
