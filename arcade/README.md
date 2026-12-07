# Ali’s Analytics Rush

An interactive product analyst portfolio game by Alissa Phillips.

## Play

The game runs from `index.html`; the original Analytics Lab is at `lab.html`.
For local preview, run `python3 -m http.server 8000` from this folder and open http://localhost:8000/. No dependencies or API keys are required.

## Gameplay

Serve stakeholder tickets before patience expires: repair a dashboard connection, fix a storefront price, or build and test a feature. Push validated work to prod, wait for the station to be ready, then deliver.

## Project files

- `rush-engine.js`: queue, timers, patience, jobs and scoring
- `rush.js`: game controls and mini-games
- `mini-logic.js`: validation gates
- `rush.css` and `arcade.css`: responsive interface and retro-future design
- `assets/`: illustrated office and Ali character
- `lab.html`, `app.js`, `logic.js`, `styles.css`: original interactive case studies

## Controls

Click a stakeholder, then the matching station. Keys 1/2/3 select stations; P pauses. Escape closes a task. Inputs accept normal keyboard entry. Drag interactions also offer click controls.

## Hosting

This is a static website. If GitHub Pages is enabled for the parent `analyst-portfolio` repository with its main branch and root folder, the game can be opened at `https://alissaphillips17.github.io/analyst-portfolio/arcade/`. That URL becomes live only after Pages is configured and deployed.

## Transparency

All scenarios and storefront data are synthetic. The illustrations were created with AI assistance; the code was developed with AI assistance. The game and case studies are demonstrations rather than employer deliverables.

## Standalone games

- [Feature Factory](https://alissaphillips17.github.io/analyst-portfolio/arcade/feature.html): assemble working features, inspect the customer journey, validate acceptance criteria, and release three scenarios.
- [MarTech Madness](https://alissaphillips17.github.io/analyst-portfolio/arcade/martech.html): map event fields, convert source units, enforce marketing consent, and deduplicate retries across three incidents.

Both games work with clicks or keyboard controls and require no text input. They are independent of Analytics Rush.

## Guided repair practice

The Rush start screen includes **Learn dashboard repair**. It opens a single repair task without a timer, arrivals, scoring, or patience penalties. Completing it returns to pace selection. Normal repair tasks also provide a highlighted first action and instructions that change after each step.

## Experimentation game

[Split Decision](https://alissaphillips17.github.io/analyst-portfolio/arcade/experiment.html) lets players build one-change digital product variants, collect a planned synthetic sample, inspect approximate 95% difference-in-proportions intervals, check a paid-activation non-inferiority margin, and control rollout. Counts are repeatable teaching fixtures, not live results or forecasts.

## Private audience measurement

The public Hits badge has been removed. The owner-controlled GA4 measurement ID is configured in `analytics-config.js`. Confirm incoming events in the private GA4 Realtime report. No public statistics endpoint or dashboard is included. See [ANALYTICS_SETUP.md](ANALYTICS_SETUP.md).
