# Opportunity Dashboard

A responsive React dashboard for browsing six sample opportunities.

## Features
- Six opportunity cards
- Keyword search (case-insensitive)
- Category filter
- Opportunity details dialog
- Save and unsave opportunities
- Saved opportunities persist with browser localStorage
- Responsive layout for mobile and desktop
- Empty-results message and keyboard-visible focus styles

## Run locally
1. Install Node.js (LTS) from https://nodejs.org/
2. Open this folder in VS Code.
3. Open Terminal in VS Code and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed in the terminal (usually http://localhost:5173).

## Build
Run `npm run build`.

## Data note
The six entries in `src/data/opportunities.js` are sample entries based on the project details shared in the conversation. Replace or adjust them if the official starter CSV contains additional exact fields or wording.
