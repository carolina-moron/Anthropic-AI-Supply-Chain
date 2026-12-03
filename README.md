# Anthropic Compute Supply Chain

Single-page investigation site: globe and flat-map views of Anthropic's compute and hardware supply chain, tier readouts, a companies directory, risk and regulation tabs, and sources.

- `index.html` is the whole app (vanilla JS, globe.gl, topojson).
- `data.json` holds all content: tiers, countries, traces, companies, risks, regulations, concepts, sources.
- `countries-110m.json` is the world-atlas topology.

Run locally:

    python3 -m http.server 8000

then open http://localhost:8000. Ratings and Sayari data are as of the `asOf` date in `data.json`. Individual people are not named; allegations are marked as allegations.
