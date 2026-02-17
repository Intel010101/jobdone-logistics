# JobDone Logistics Console

Simulation control tower for **JobDone**, a Dublin-based formwork contractor. The app tracks owned + hired stock (Doka / PERI), active site demand, transfers, and spend history across multiple projects.

## Features

- **Live overview** – inventory valuation, hire spend, low-stock alert.
- **Active project dashboard** – PM, scope, current risks, outstanding material needs.
- **Inventory snapshot** – yard + per-site quantities with category filter and low-stock highlighting.
- **Transfers + ledger forms** – log dispatches and cost events, persisted in `localStorage`.
- **Transit tracker** – trucks on the road with ETA + status.

## Tech stack

- Vanilla HTML/CSS/JS
- No build step (static)
- LocalStorage persistence for updates

## Run locally

```bash
python3 -m http.server 4173
# or
npx serve
```

Then open `http://localhost:4173`.

## Deployment

Published via GitHub Pages. Update by pushing to `main`.
