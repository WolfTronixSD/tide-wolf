# Changelog

The app shows this history on its "What's new" page (source: `version.js`).

## 1.2.0 (2026-12-15): Whale watch

- New Whale watch card below the tides: a line for the current month, and a 12-month season calendar (`WHALE_SEASON`, `WHALE_MONTH` in data.js) for gray, blue, humpback and fin whales and dolphins.
- Boat-day outlook per harbor (`WHALE_PORTS`: Dana Point, Oceanside, San Diego): Open-Meteo waves, swell period, wind, rain and fog between 8am and 3pm for 4 days, scored Smooth / Bumpy / Rough, best day starred. Harbor choice is saved; data is cached for offline use.
- Links to whale-watching boats per harbor and the Cabrillo National Monument overlook.

## 1.1.0 (2026-11-26): Three days of tides

- Tide card shows today, tomorrow and the day after, each with its own chart and highs/lows list, on one shared height scale.
- Night shading per day (Open-Meteo forecast now asks for 3 days of sunrise/sunset).
- NOAA fetch range raised from 120 to 168 hours, and the app asks NOAA directly if tides.json no longer covers all three days.

## 1.0.2 (2026-10-21): Bigger tide chart

- app.js: chart drawn at 360 wide (phone width) so labels stay readable, more room below the lows, a dot on each high and low.

## 1.0.1 (2026-10-21): First fixes

- style.css: `[hidden]` now beats `.sheet-back { display: flex }`, so the Settings and What's new sheets start closed.
- app.js: tide trend compares now with 15 minutes ahead instead of an hour, so it no longer says "rising" just before a low.

## 1.0.0 (2026-10-21): Tide Wolf is born

- Go / Maybe / Nope verdict with a 0–100 score for 8 San Diego beaches, built from waves, wind, tide height and direction, water temperature, rain in the last 72 hours (county runoff advisory), daylight and storms.
- Best time window for the rest of today, or tomorrow once the sun is down.
- Today's tide curve (NOAA predictions, MLLW) with night shading, next highs and lows, pier water temperature with an Open-Meteo sea-surface fallback.
- Favorites, nearest beach from your location, "I went in!" swim log with confetti and a howl, Wolfie tips.
- Three themes (Night, Kelp, Sunset) with light / dark / auto, °F or °C first, mute and haptics switches, JSON backup.
- Offline: service worker plus saved copies of the last waves, weather and tides.
- `tides.json` refreshed every 3 hours by the "Update tides" GitHub Action; the app asks NOAA directly if that file gets old.
