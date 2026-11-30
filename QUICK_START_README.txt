JALRAKSHAK AI 4.0 — QUICK START (WINDOWS)

1. Install Node.js LTS from https://nodejs.org/ .
2. Extract the complete ZIP into a normal folder (do not run it inside the ZIP).
3. Open the extracted folder.
4. Double-click START_JALRAKSHAK.bat.
5. Wait while npm installs project packages on the first run.
6. Open http://localhost:5173 in Chrome or Edge.
7. Keep the black command window open while using the website.
8. Press Ctrl+C in that window to stop the website.

FIRST-TIME USER WORKFLOW:
- On the Command Center, follow the 3 guided steps: Find a waterbody, Add water readings, Understand the result.
- In Waterbody Explorer, choose "Use my current location once" for a single GPS fix, or "Start live GPS tracking" for continuous browser GPS updates. Press "Stop live GPS" when finished.
- GPS requires permission and works in a secure browser context (localhost or HTTPS). Accuracy depends on your device and surroundings.
- Live GPS tracking updates the search coordinates. Turn-by-turn route navigation is not included yet.

If setup fails:
- Check your internet connection.
- Confirm Node.js and npm are installed (open Command Prompt and run: node -v, npm -v).
- Run START_JALRAKSHAK.bat again.
- For a diagnostic build, run: npm test and npm run build.

IMPORTANT:
- The 4.0 command-center navigation is an integration layer over the preserved v3.0 workflows.
- The investigation assistant uses local explainable rules; it is not a hosted generative AI.
- The photo workspace previews images only; no computer-vision pollution model is bundled.
- Sensor readings are live only when a real sensor is connected to the configured gateway. Demo mode is labelled.
- A water-quality screening result is not a drinking-water safety certificate.
See README.md and PHASE_STATUS.md for details and limitations.
