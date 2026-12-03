# Anthropic Compute Supply Chain

**Live site:** https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/

A single-page investigation site: a globe and flat map of Anthropic's compute and hardware supply chain, with risk, vendor, regulation, framework and 3D component views.

## Pages

Open the site and use the top bar, or go to `#<page-id>` in the address (for example `#riskmap`).

| # | Page | Id | What it shows |
|---|---|---|---|
| 0 | [Globe](https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/) | globe | Countries by layer on a globe; each layer a country takes part in shows as a coloured dot. |
| 0 | [Flat map](https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/#globe) | globe (Flat map button) | The same countries and layers on a flat map. |
| 1 | [Hardware](https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/#hardware) | hardware | Thirteen physical things between Anthropic's rented compute and the ground. Pick one to turn it over and see who makes it. |
| 2 | [Layers](https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/#layers) | layers | What procurement teams usually see is the first table. The concentration that matters sits in the three below it. |
| 3 | [14 layers (3D)](https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/#chain14) | chain14 | Click a layer to see the components it is made of, in 3D. Rust marks chokepoints; charcoal marks Anthropic. |
| 4 | [Chips](https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/#chips) | chips | Anthropic says it trains and serves Claude on AWS Trainium, Google TPUs and Nvidia GPUs, with AMD added in July 2026. Foundry and memory details come mostly from analysts, because the chip owners rarely disclose them. |
| 5 | [Ownership](https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/#ownership) | ownership | Registry data and public filings answer different questions. Registries show who signs for the company; filings show who holds the equity. |
| 6 | [Network](https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/#network) | network | Shareholders, control persons, suppliers and their owners on one graph, tested for two things: a name that sits on both sides of a deal, and a supplier whose parent is a flagged or sanctioned company. |
| 7 | [Diversion](https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/#diversion) | diversion | None of this involves Anthropic as a party. It matters to Anthropic because diverted chips are the hardware its restricted competitors train on, and because its suppliers sit inside these cases. |
| 8 | [MSPs](https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/#msp) | msp | Any outside company that remotely hosts, manages, secures or supports part of Anthropic's systems on an ongoing basis. Anthropic publishes 22 of them. The ones behind this year's incidents are not on that list. |
| 9 | [Risk](https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/#risk) | risk | The five-step method: scope the assets, identify threats, rate likelihood and impact, rank and treat, then record and monitor. Ratings use NIST SP 800-30, controls map to NIST CSF 2.0, and four scenarios carry FAIR dollar ranges. |
| 10 | [FMA-C (shop)](https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/#fmac) | fmac | The mission, the tools it runs on, the hazards and losses, and the constraints that stop one person being the only point of failure. Drawn from the Gabaldon (2026) thesis, Appendix A. |
| 11 | [NIST CSF 2.0](https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/#nist) | nist | Pick a function on the ring to see its categories. Pick a category to see what it means here and which risks on this site it touches. |
| 12 | [Companies](https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/#companies) | companies | Every company on the site, grouped by layer, country or risk. Each profile sets out ownership, trade records, the listed parties it touches, and the caveats. |
| 13 | [Findings](https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/#findings) | findings | What this site found, what the words mean, and how sure we are. Start here if the acronyms are new. |
| 14 | [Network 3D](https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/#network3d) | network3d | A made-up supply network with the same shape as the real chain: each firm has three suppliers and three buyers. Use it to see how links fan out. It is not a map of real firms. |
| 15 | [Anatomy](https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/#anatomy) | anatomy | Take one AI accelerator apart. Start at the company and work down to the raw material. Slide the explode control to pull the layers apart. |
| 16 | [Regulations](https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/#regulations) | regulations | Fifty-three measures that govern a link between Anthropic and the ground, with their status on 2 December 2026. Filter by status; each country's rules also appear on its globe readout. |
| 17 | [Methodology & sources](https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/#methodology) | methodology | How this map was built, how firm each part is, and what it cannot show. |

## Files

- `index.html`: the whole app (vanilla JS, globe.gl, three.js, topojson). Renders every page from `data.json`.
- `investigation.html`: the investigation design page. It also opens as the "Investigation design" tab (`#investigation`).
- `data.json`: all content. Tiers, countries, companies, risks (`risks`, `riskmap`, `riskcats`), regulations (`regs`), NIST CSF 2.0 (`nist`), the 14-layer grid (`chain14`), the FMA-C analysis (`fmac` for the plant-shop case, `fmacAnth` for Anthropic), ownership graph (`graph`), sources (`sources`), pages (`pages`).
- The top menu opens `risk-dashboard.html`, `methodology.html`, `investigation.html` and, when present, `incidents.html` as tabs inside the page (`#risk-dashboard`, `#methodology`, `#investigation`, `#incidents`).
- `providers.js`: the “Who provides what to Anthropic” section, built from the supply, distribution and investment links in `sayari-network.json`.
- `hw-brief.js`: what is recorded about each hardware product's risks (shares, register entries, rules, cases), for the film and the part drawer.
- `views-tour.js`: “Show me the views”, the guided story of the recorded chokepoints and the highest-rated register risks.
- `register.js`: reads the risk register out of `assessment/report.html`.
- `hw-risk.js`: risk rules for the hardware view (a recorded share of 50% or more flags the matched part) and the reader's own risk feed.
- `hw-extras.js`: hardware view tools: fans, minimap, rack row, local parts-list edits, risk feed.
- `hw-models.js`: schematic models of the server rack and GPU server (ported from teardown-3D, MIT notice inside), the accelerator package and the EUV scanner.
- `hw-stage.js`: the full-screen hardware stage: studio light, framing, leader-line part labels and its styles.
- `teardown-film.js`: the self-playing teardown film ("Watch the film").
- `net-data.js`: the network model (`{nodes, links}`), its rules for real and illustrative records, and the seeded generator.
- `net-walk.js`: the walk tour (orbit, zoom visits, supply-path walks). `net-tools.css`: styles for it and the tools panel.
- `felementum-LICENSE.txt`: the MIT notice of [Felementum](https://github.com/Ethical-Tech-CoLab/felementum), whose design the network, walk tour and tools follow.
- `net-tools.js`: the tools panel under the network. `net-views.js`: its material and mine/Earth tabs. `net-facts.js`: which `data.json` records belong to which material, and the concentration index.
- `net-tags.js`: your own tags on network points, kept in the browser, with JSON export and import.
- `net-assistant.js`: the Data Assistant. It answers from the loaded data with no key. A reader may instead use their own AI provider (OpenAI-compatible, Anthropic or local Ollama).
- `net-dashboard.js`: telemetry, datasets, and the seeded synthetic data generator with stress sizes.
- `sayari-network.json`: the real network records.
- `stage-key.js`: the colour key on the globe and flat map, and the hover text for countries.
- `stage-layout.js`: the full-page stage: sizing under the header, wheel scroll or zoom, and the pointer to the readout below.
- `countries-110m.json`: world-atlas topology for the map.
- `BACKLOG.md`: open items. `PEER-REVIEW.md`: self-review of the claims.

## Network data

The 3D network, walk tour, tags, assistant and tools all read one object, `{ nodes, links, meta }` (see `net-data.js`):

    node  { id, name, layer (1-14 or null), iso, illustrative, stage?, hub?, at?, focal?, materials?, sources?, flags?, pos? }
    link  { source, target, illustrative, sources?, rel? }

`illustrative: true` means invented (drawn as wireframe and dashed). Such records never keep `sources`, `flags` or `materials`, a link touching one is illustrative, and a missing value counts as illustrative. A source is a `data.json` source id or `{ title, url }`. `rel` is `supplies` (the default), `invests`, `owns`, `distributes`, `trade_record` or `watchlist_path`; only `supplies` is a supplier relationship. `meta.layers` may name the network's own layers.

The view loads `sayari-network.json`: 279 real records and 325 links verified 2026-12-03 from Sayari Graph (shared with Sayari permission) and public filings and reporting, with evidence, confidence and Sayari ids shown on click. Individuals are excluded; one care-of line naming a person was removed from a trade-record name. By default only confirmed and high-confidence supply, investment, ownership and distribution links show. Name-matched trade records and watchlist screening paths are off until switched on. Layers are the Cambridge layers (Liu et al. 2026), only where the research assigns one. Invented suppliers are added at run time only to layers with no real supplier or funder (raw materials, data, talent), and never link to a company with a screening label. If the file does not load, the view falls back to a wholly invented network. To load another network, set `window.SC_NETWORK` before the main script runs.

## Run locally

    python3 -m http.server 8000

then open http://localhost:8000. Note: the page loads `data.json` with `fetch`, so it must be served over http; opening `index.html` directly from disk fails in most browsers.

## Credits

The teardown controls, tools and film are modelled on [teardown-3D](https://github.com/yorkerhodes3/teardown-3D) by yorkerhodes3 (MIT licence; the notice is kept in `teardown-film.js` and `hw-models.js`, which ports its rack and server model). The Lenovo bill of materials in `data.json` comes from the same repository.

## Data and privacy

The Data Assistant sends nothing unless a reader picks an AI provider and presses send. The key stays in memory only, and the panel says what will be sent before the first send. Tags are kept in the reader's browser and are never sent.

Ratings and Sayari data are as of the `asOf` date in `data.json`. Individuals are not named as a rule. Known exceptions are listed in `PEER-REVIEW.md` (item 9) and are open. The 3D components are schematic and not to scale. The 3D network mixes real records with invented, labelled ones (see Network data).
