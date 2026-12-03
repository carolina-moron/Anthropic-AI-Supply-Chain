# Backlog

## Requested in session and not yet done (or only partly done)

Open decisions
- [ ] Remove the names of the officers and directors on the Ownership and Network pages, or keep them as public officers only (PEER-REVIEW item 9). Charged individuals are already removed.
- [ ] Source count: the Cambridge paper says 137 elements; the site cites 112 sources. Confirm which figure is meant.
- [ ] Delete the Concentration tab (tab 04)? Asked, not answered.
- [ ] Verify the Cambridge paper is in the sources and the 137-element note reads correctly on the live site.

Teardown and bills of materials
- [ ] Teardown with bill of materials for the other tech pieces (H100, EPYC, EUV scanner, HBM, substrate, wafer, fibre). Only the Lenovo rack has a sourced BOM.
- [ ] BOMs for Dell R760xa, HPE DL380a Gen11 and Supermicro AS-4125GS. Their rack views are schematic only.
- [ ] Fibre makers (the new fibre product has none).
- [ ] Chip models beyond H100 NVL and EPYC 9554 (for example the other accelerators named in the sources).
- [ ] Use the teardown-3D repository's models. The page could not be read; only the Lenovo BOM file was reached.
- [ ] Materials for every product in the Hardware tab; most say "not stated in the sources yet".
- [ ] Look at the neocloud supply-chain site (yorkerhodes3.github.io/neocloud-supply-os) for ideas. It was not opened.

Sayari checks
- [ ] Screen each component's maker in Sayari, not only the makers already on the site. Unscreened: Amkor, Applied Materials and others marked "not screened on this site". AMD has no Sayari ID on the site.
- [ ] Resolve the three Lenovo Group records to one legal entity.
- [ ] Resolve Dell: the record is labelled Denali Holding; confirm the link to Dell Technologies.
- [ ] Trace the Super Micro to KOMBIT path (the trace timed out twice).
- [ ] Trace the Super Micro Greystone paths to the shipment records behind them.
- [ ] Megaspeed: confirm the ownership flags with a second source.

Sanctions and geography
- [ ] India: no OFAC-listed company found in the site records, so India is not shaded. Check specific Indian entities if they are wanted.
- [ ] Check every layer city placement on the globe and flat map against sources (some coordinates are from memory).
- [ ] Taiwan figures: the "over 90%" claim is not supported by the sources; the page says so. Find a source for a wider figure, or keep the narrower one.

Transport and risk
- [ ] Multi-layer ownership of Anthropic in Sayari. The beneficial-owner trace and the network traversal return only officers, directors and registered agents (30 results, one step out). State-backed investors (GIC, Temasek, QIA, MGX) are not in that trace. Next: search each investor in Sayari, then trace its parents two to three layers up, and record the state funding behind each. Screen at any percentage, not only at 50%.
- [ ] Screen the built-in materials in Sayari: the makers of each material in the bills of materials, not only the chip and server makers.
- [ ] Transport legs and carriers for each route (the Risk teardown page shows trace stages only).
- [ ] Risk scores per product on the Risk teardown page (the page lists gaps but does not score).
- [ ] Owners and due dates for the mitigation plan (not in the data).

Browser checks (WebGL was off in the test browser)
- [ ] 3D views: Network 3D, Anatomy, Hardware, Chips, Teardown rack and stages, 14-layer viewers.
- [ ] Globe layer dots and city placement; flat map labels and the Taiwan ring.
- [ ] Layout checks after the type-size changes (15px body, 24px and 20px titles).


## Done 2026-12-03 (sequence pass)
- Network graph corrected to match the Companies tab (data.json graph): Etron Vietnam no longer owned by the Taiwan holders (their "owns" edges removed; the three owner nodes are now unlinked and need a node for Etron Technology (Taiwan) or removal); ELB shown as a subsidiary of Suzhou Etron; xFusion holders; Megaspeed records; NationGate holding company wording.
- Sayari watchlist pass (results recorded here, NOT yet on the public site, pending review):
  - Super Micro Computer Inc (FY0jHLQ-wpNNXVpBMlmqMg): the record itself is not flagged. Connection paths of two hops run through Super Micro Computer B.V. to OOO KOMBIT (OFAC SDN, Russia) and through Greystone Data Systems Vietnam to ICGOO Electronics (OFAC SDN) and Rayming Technology HK (OFAC SDN, 50% rule). Matches the Greystone path item.
  - Applied Materials Inc (ReZv7glolH1utWS4aG4ACg): the parent record returned no sanctions flag. Two-hop paths run through Applied Materials Web Coating GmbH to OOO Evrosel (OFAC SDN) and through Applied Materials Europe BV to Kroku Nanoelectronika (OFAC SDN). Paths also reach SMIC and Yangtze Memory (BIS-listed).
  - Amkor Technology Inc (aRoZHuOLq_HmwihQ6UHlIA): the record is not flagged. The top five paths do not pass through Amkor's own record (they run through Samsung Vietnam and Flextronics Penang), so this is inconclusive for Amkor itself.
  - Dell: the parent record was not found in the top search results. Denali Holding (432PBeJE4TzzMIfMyPkjfw) is still unresolved.
- Visibility decision: NOT done. Repo is public and Pages is building; the owner has to decide.

## Done in this pass
- Companies directory: 80 entries, with a ratings rule on the page.
- Findings tab: plain-language summary, glossary (17 terms), real vs synthetic disclosure.
- Network 3D tab: synthetic network, three suppliers and three buyers per firm, labelled SYNTHETIC.
- Anatomy tab: schematic chip, explode control, five levels from company to raw material.
- Peer review (`PEER-REVIEW.md`).

## Still to do
- **Check both 3D views in a normal browser.** The test browser had no WebGL.
- **Correct the Network graph** for Etron, ELB, Megaspeed, xFusion, NationGate, Fluidstack, the Nvidia and SK hynix ids, and the Risk tab's "7 customs records" figure.
- **Scroll decomposition.** The top-down zoom from company to technology to parts to materials is only a level selector. Make it scroll-driven, with a click-to-inspect step at each level.
- **Real chip geometry.** The anatomy is a box model. Replace with real dimensions only from a sourced reference.
- **HBM placement** in the anatomy 3D view (see PEER-REVIEW item 7).
- **k-cluster view.** Not built. The request was to adapt our own version of the clustering method; decide the method and the data first.
- **Adapt the frameworks.** The Risk tab uses NIST and FAIR. Write our own short version for a non-specialist reader.
- **Verify the unverified facts** listed in PEER-REVIEW item 6.
- **Re-verify the Megaspeed Thailand and Chinese-name searches**, and the xFusion Jebel Ali and Huawei links.
- **Super Micro and Dell screening** (not done in the Sayari pass).
- **Human-cost tab** (research agent was rate-limited; resume when it returns).
- **Dribbble look** and the earlier claude.ai chat points (never supplied).
- **Pages visibility.** The repo is private. GitHub Pages on a private repo needs a paid plan; a public site would publish the investigation. Decide before deploy.
- **Attached files.** The user said files were attached; none arrived in the message. Ask again.
