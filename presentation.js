/* The project presentation. Risk figures are parsed from assessment/report.html, risk-layers.json and the
   executive report at run time; SAVED below is a generated copy for file:// or a failed read. */
(function(){
'use strict';
const SAVED=/*DATA*/{"deps":[{"id":"DEP-01","name":"Taiwan foundry and advanced packaging (TSMC)","c":5,"s":5,"band":"Critical","score":25,"figure":"TSMC about 90% of AI-scale CoWoS packaging (R; course deck slide 5). The Cambridge paper gives Taiwan about 85%, which would score 4. TSMC 72.5% of world foundry revenue, Q2 2026 (E; TrendForce).","why":"The recorded accelerator chips with a known foundry are made by TSMC and packaged with CoWoS; the next foundry in the records holds 5.9%. Taiwan keeps overseas plants behind its newest process (R).","risks":"TPS-05, TPS-07","layer":"7 Wafer fabrication; 9 Packaging and test","tier":"Tier 2"},{"id":"DEP-02","name":"EUV lithography scanners (ASML) and their optics (Zeiss)","c":5,"s":5,"band":"Critical","score":25,"figure":"One commercial supplier of EUV scanners (R; TechInsights). ASML names Carl Zeiss SMT as its sole supplier of lenses, mirrors and other critical optics (D; ASML annual report 2025).","why":"No second commercial source is in the records for either; leading-edge chips cannot be made without EUV. Dutch export licensing applies (R).","risks":"None in the register","layer":"4 Fab equipment","tier":"Tier 3 (ASML); Tier 4+ (Zeiss)"},{"id":"DEP-03","name":"HBM memory (SK hynix, Samsung, Micron)","c":4,"s":4,"band":"Very high","score":16,"figure":"Two Korean firms hold 83% of HBM revenue; the largest single firm 50%; the third maker, Micron, 18%, Q2 2026 (E; Counterpoint).","why":"Three makers only. A shift needs new capacity and qualification with the accelerator package; the recorded accelerators use HBM.","risks":"None in the register for concentration","layer":"8 HBM memory","tier":"Tier 2"},{"id":"DEP-04","name":"ABF substrate film (Ajinomoto)","c":5,"s":4,"band":"Critical","score":20,"figure":"Ajinomoto 90-95% of ABF substrate film (E; Tom's Hardware).","why":"Other film makers hold only the small remainder; a change needs the substrate and the chip package qualified again.","risks":"TPS-08","layer":"2 Refining, chemicals","tier":"Tier 4+"},{"id":"DEP-05","name":"Gallium (China)","c":5,"s":4,"band":"Critical","score":20,"figure":"China up to 98% of world gallium production (D; US Geological Survey). The concentration record gives about 80% of refining (R), which would score 4.","why":"Recovered as a by-product of alumina refining, so new supply needs refinery capacity elsewhere. Export bans and licensing are recorded (R).","risks":"TPS-08","layer":"1 Mining; 2 Refining, chemicals","tier":"Tier 4+"},{"id":"DEP-06","name":"High-purity quartz (Spruce Pine, USA)","c":4,"s":4,"band":"Very high","score":16,"figure":"One district supplies an estimated 70-90% of high-purity quartz (E; Wikipedia, a secondary source; no USGS figure found).","why":"Quartz of this purity is needed for wafer crucibles; the records name no alternative source at scale.","risks":"TPS-08","layer":"1 Mining; 3 Silicon wafers","tier":"Tier 4+"},{"id":"DEP-07","name":"Germanium (China)","c":3,"s":4,"band":"High","score":12,"figure":"China is the leading producer; no share figure was found (R; Mining Weekly).","why":"Recovered as a by-product of zinc refining and coal, so supply cannot be raised on its own. Export bans and licensing are recorded (R).","risks":"TPS-08","layer":"1 Mining; 2 Refining, chemicals","tier":"Tier 4+"},{"id":"DEP-08","name":"Rare earths (China)","c":3,"s":4,"band":"High","score":12,"figure":"No share figure is in the project records. China licenses seven elements and announced controls reaching foreign-made goods, now suspended (R; The National).","why":"Separation and refining capacity outside the controlling country takes years to build (judgement; not sourced).","risks":"TPS-08","layer":"1 Mining; 2 Refining, chemicals","tier":"Tier 4+"},{"id":"DEP-09","name":"Chip design software (EDA)","c":3,"s":4,"band":"High","score":12,"figure":"Synopsys 32%, Cadence 29% and Siemens 13%: three firms hold 74%, 2024 (E; TrendForce). Another estimate is 85% or more.","why":"Chip designs and flows are built around these tools; switching means re-validating designs. US export controls apply.","risks":"None in the register","layer":"5 EDA software and IP","tier":"Tier 3+"},{"id":"DEP-10","name":"NVIDIA accelerators","c":3,"s":3,"band":"Moderate","score":9,"figure":"No accelerator market share is in the project records. Proxy: NVIDIA takes about 60% of TSMC CoWoS packaging capacity (E; TrendForce). NVIDIA designs these chips; it does not fabricate them.","why":"Anthropic also uses Google TPU and AWS Trainium, and has an AMD agreement with first capacity in 2027 (D), but moving work needs porting and contracted capacity.","risks":"TPS-07","layer":"6 Chip design","tier":"Tier 2"},{"id":"DEP-11","name":"Cloud and compute providers","c":3,"s":3,"band":"Moderate","score":9,"figure":"Amazon Web Services is the largest recorded supplier, over $100 billion across ten years (D; Anthropic). No capacity share by provider is in the records.","why":"Several providers are contracted, so there are alternatives; moving training or serving takes porting and spare capacity.","risks":"TPS-06, TPS-07, TPS-03","layer":"12 Cloud platforms","tier":"Tier 1"}],"risks":[{"rank":1,"id":"AI-01","cat":"Cyber (AI-specific)","title":"Rivals distil Claude outputs into their own models, against terms","L":5,"I":4,"score":20,"band":"Critical","conf":"Medium","rScore":16,"rBand":"Very high","rL":4,"rI":4,"owner":"Head of Trust and Safety (treatment owner)","layer":14,"layerName":"Distribution","tier":"external actor","hitTier":0,"domain":"Cyber","decision":"Mitigate","treatment":"Detection targets for account networks and relayed traffic, verification and reseller controls, quarterly anti-extraction red team, legal route. Critical score justifies the full set; residual stays Very high because campaigns adapt.","due":"2027-06-30"},{"rank":2,"id":"AI-03","cat":"Cyber (AI-specific)","title":"Prompt injection, direct or indirect, hijacks agentic or connected use","L":4,"I":4,"score":16,"band":"Very high","conf":"Medium","rScore":12,"rBand":"High","rL":3,"rI":4,"owner":"Head of Product Security (treatment owner)","layer":14,"layerName":"Distribution","tier":"external actor","hitTier":0,"domain":"Cyber","decision":"Mitigate","treatment":"Untrusted-content handling, confirmation for outbound or irreversible actions, attack-success tracking. Sized to limit what an injection can do, since it cannot be removed.","due":"2027-06-30"},{"rank":3,"id":"AI-04","cat":"Cyber (AI-specific)","title":"Agents with excessive permissions or unsafe tools and connectors act harmfully","L":4,"I":4,"score":16,"band":"Very high","conf":"Medium","rScore":12,"rBand":"High","rL":3,"rI":4,"owner":"Head of Security Engineering (treatment owner)","layer":14,"layerName":"Distribution","tier":0,"hitTier":0,"domain":"Cyber","decision":"Mitigate","treatment":"Agent and connector inventory, least privilege, default-deny egress, connector re-approval, tool-call logs. Acts on reach, which the company controls.","due":"2027-04-30"},{"rank":4,"id":"CYB-03","cat":"Cyber","title":"Malicious or vulnerable dependency reaches build or deployment","L":4,"I":4,"score":16,"band":"Very high","conf":"Medium","rScore":12,"rBand":"High","rL":3,"rI":4,"owner":"Head of Engineering (treatment owner)","layer":13,"layerName":"Model developer: Anthropic","tier":1,"hitTier":0,"domain":"Cyber","decision":"Mitigate","treatment":"SBOM for each release, pinned and reviewed dependencies, signed builds with attestations, protected CI secrets. Score 16 and a compromised build could alter every release, so the full set is proportionate. Residual stays High because a trusted package can still be compromised.","due":"2027-08-31"},{"rank":5,"id":"GOV-01","cat":"Governance (outside the four types)","title":"Government or export action cuts model access","L":4,"I":4,"score":16,"band":"Very high","conf":"Medium","rScore":12,"rBand":"High","rL":3,"rI":4,"owner":"General Counsel (risk owner)","layer":"cross-cutting","layerName":"cross-cutting","tier":"external actor","hitTier":0,"domain":"Enterprise / governance","decision":"Mitigate","treatment":"Export-control map for each model and service, and an access-suspension playbook (customer notice, failover, contract clauses). Score 16 and the 18-day suspension in the site file justify the full set. Residual stays High: policy-driven directives are outside Anthropic's control; export mapping lowers only the compliance-triggered part, and the playbook is untested.","due":"2027-06-30"},{"rank":6,"id":"TPS-06","cat":"Supplier","title":"Cloud provider outage, account suspension or loss of a region","L":4,"I":4,"score":16,"band":"Very high","conf":"Medium","rScore":9,"rBand":"Moderate","rL":3,"rI":3,"owner":"Head of Infrastructure (treatment owner)","layer":12,"layerName":"Cloud platforms","tier":1,"hitTier":1,"domain":"Third-party / supply chain","decision":"Mitigate (transfer element: SLA credits and contract terms)","treatment":"Multi-provider failover for serving, a tested exit plan for AWS-hosted training, and an SLA and credit review. Score 16 with availability and financial impact. The case records capacity contracted from several providers, a base to build on. Residual Moderate because training concentration keeps likelihood at 3.","due":"2027-09-30"},{"rank":7,"id":"CYB-02","cat":"Cyber","title":"Evaluation environment escapes to production or the internet","L":4,"I":4,"score":16,"band":"Very high","conf":"Medium","rScore":8,"rBand":"Moderate","rL":2,"rI":4,"owner":"Head of Security Engineering (treatment owner)","layer":13,"layerName":"Model developer: Anthropic","tier":0,"hitTier":0,"domain":"Cyber","decision":"Mitigate","treatment":"Default-deny egress from evaluation networks, a breakout test before each major campaign, and logging of evaluation traffic. Score 16 comes from impact 4 and an escape path to the weight store; the controls act on that path. Residual falls to Moderate because impact stays 4 and likelihood falls.","due":"2027-06-30"},{"rank":8,"id":"TPS-05","cat":"Supplier","title":"Taiwan concentration in advanced packaging and foundry","L":3,"I":5,"score":15,"band":"Very high","conf":"Medium","rScore":12,"rBand":"High","rL":3,"rI":4,"owner":"Head of Supply Chain, Hardware (treatment owner)","layer":9,"layerName":"Packaging and test","tier":2,"hitTier":2,"domain":"Third-party / supply chain","decision":"Mitigate","treatment":"Qualify a second packaging or foundry source for key accelerators, hold an inventory buffer, and negotiate allocation clauses. Score 15 with impact 5, so single-source exposure cannot be accepted. Residual stays High because dual sourcing takes time.","due":"2027-12-31"},{"rank":9,"id":"AI-02","cat":"Cyber (AI-specific)","title":"Training data or model is poisoned or backdoored","L":3,"I":5,"score":15,"band":"Very high","conf":"Low","rScore":10,"rBand":"High","rL":2,"rI":5,"owner":"Head of Training Data (treatment owner)","layer":13,"layerName":"Model developer: Anthropic","tier":"external actor","hitTier":1,"domain":"Cyber","decision":"Mitigate","treatment":"Training-data provenance, restricted pipeline write access, backdoor tests before release, rollback. Impact 5, so acceptance is not allowed.","due":"2027-09-30"},{"rank":10,"id":"CYB-01","cat":"Cyber","title":"Model weights copied out by an external or insider channel","L":3,"I":5,"score":15,"band":"Very high","conf":"Medium","rScore":10,"rBand":"High","rL":2,"rI":5,"owner":"CISO (risk owner)","layer":13,"layerName":"Model developer: Anthropic","tier":"external actor","hitTier":0,"domain":"Cyber","decision":"Mitigate","treatment":"Weight security standard with two-person approval for any copy or export, egress monitoring, managed keys, and a red-team test of weight access. Score 15 with impact 5: the weights are the core asset, so the full set is justified and acceptance is not allowed. Residual stays High; the CEO and board risk committee approve.","due":"2027-09-30 (standard 2027-06-30)"},{"rank":11,"id":"TPS-01","cat":"Supplier","title":"Software vendor or contractor access to customer data is misused","L":5,"I":3,"score":15,"band":"Very high","conf":"Medium","rScore":9,"rBand":"Moderate","rL":3,"rI":3,"owner":"Head of Vendor Risk (treatment owner)","layer":14,"layerName":"Distribution","tier":1,"hitTier":1,"domain":"Third-party / supply chain","decision":"Mitigate (transfer element: contract clauses)","treatment":"Inventory vendor access, least privilege and time-limited contractor accounts, security and breach-notice clauses, and inclusion of the support vendor in the next exercise. Score 15 is driven by confidentiality and legal impact. The published subprocessor list is transparency only, so the gap is access control. Residual Moderate because vendors still hold some data.","due":"2027-05-31"},{"rank":12,"id":"CYB-04","cat":"Cyber","title":"Sign-on provider or administrator account phished or compromised","L":3,"I":4,"score":12,"band":"High","conf":"Medium","rScore":8,"rBand":"Moderate","rL":2,"rI":4,"owner":"CISO (risk owner)","layer":13,"layerName":"Model developer: Anthropic","tier":"external actor","hitTier":1,"domain":"Cyber","decision":"Mitigate","treatment":"Phishing-resistant multi-factor authentication for all administrators, conditional access, session monitoring, and identity-provider logs fed to monitoring. Score 12 with confidentiality and integrity impact; the set targets administrator takeover, where access is broadest.","due":"2027-04-30"},{"rank":13,"id":"INS-02","cat":"Insider","title":"Loss of one or two people holding critical security knowledge","L":3,"I":4,"score":12,"band":"High","conf":"Low","rScore":8,"rBand":"Moderate","rL":2,"rI":4,"owner":"Chief People Officer (risk owner)","layer":"cross-cutting","layerName":"cross-cutting","tier":0,"hitTier":0,"domain":"Insider","decision":"Mitigate","treatment":"A named deputy for each critical security and operations role, runbooks for key controls, and quarterly cross-training. Score 12 with availability and integrity impact; the measures are low cost. The likelihood of 3 is an assumption (no internal concentration evidence in the record set).","due":"2027-03-31"},{"rank":14,"id":"PHY-01","cat":"Physical","title":"Power, cooling or site failure at a rented data centre","L":3,"I":4,"score":12,"band":"High","conf":"Low","rScore":8,"rBand":"Moderate","rL":2,"rI":4,"owner":"Head of Infrastructure (treatment owner)","layer":11,"layerName":"Data centres, power","tier":1,"hitTier":1,"domain":"Physical","decision":"Mitigate","treatment":"Independent assurance reports from each facility provider, a multi-site failover test, and a documented runbook. Score 12 from a site-level event; the failover test is the step that shortens duration. A cloud-region loss is handled under TPS-06, not here, to avoid double counting.","due":"2027-10-31"},{"rank":15,"id":"PHY-02","cat":"Physical","title":"GPU servers diverted in transit to restricted destinations","L":3,"I":4,"score":12,"band":"High","conf":"Low","rScore":8,"rBand":"Moderate","rL":2,"rI":4,"owner":"Head of Procurement and Trade Compliance (treatment owner)","layer":10,"layerName":"Servers, networking","tier":"external actor","hitTier":2,"domain":"Physical","decision":"Mitigate","treatment":"End-user and end-use certificates in hardware contracts, serial-number tracking from delivery to site, and reseller screening against Sayari and export lists before purchase. Score 12 with legal and reputational impact; certificates and screening are the lowest-cost checks on diversion.","due":"2027-05-31"},{"rank":16,"id":"TPS-03","cat":"Supplier","title":"Supplier that is also a shareholder influences decisions","L":3,"I":4,"score":12,"band":"High","conf":"Medium","rScore":8,"rBand":"Moderate","rL":2,"rI":4,"owner":"General Counsel (risk owner)","layer":"cross-cutting","layerName":"cross-cutting","tier":1,"hitTier":1,"domain":"Third-party / supply chain","decision":"Mitigate","treatment":"A related-party register, board approval for supplier-investor contracts, and information barriers where a shareholder-supplier could see competitor data. Score 12 with legal and reputational impact; a register and approvals make conflicts visible at low cost. Commercial pressure remains.","due":"2027-03-31"},{"rank":17,"id":"TPS-07","cat":"Supplier","title":"NVIDIA chips obtained through cloud providers are cut or delayed","L":3,"I":4,"score":12,"band":"High","conf":"Low","rScore":8,"rBand":"Moderate","rL":2,"rI":4,"owner":"Head of Infrastructure (treatment owner)","layer":6,"layerName":"Chip design","tier":2,"hitTier":2,"domain":"Third-party / supply chain","decision":"Mitigate","treatment":"Keep priority workloads portable across NVIDIA, Google TPU and AWS Trainium, put capacity guarantees in provider contracts, and track the share of work per chip family. Score 12 with availability and financial impact; the measures build on chip families already in use. Residual Moderate because impact stays 4 and likelihood falls.","due":"2027-09-30"},{"rank":18,"id":"TPS-04","cat":"Supplier","title":"Connected suppliers have flagged watchlist record matches","L":3,"I":4,"score":12,"band":"High","conf":"Low","rScore":6,"rBand":"Moderate","rL":2,"rI":3,"owner":"Head of Trade Compliance (treatment owner)","layer":"cross-cutting","layerName":"cross-cutting","tier":2,"hitTier":2,"domain":"Third-party / supply chain","decision":"Mitigate; avoid for any flagged path not cleared","treatment":"Verify each flagged path (registry filings, shipment records, counsel review), record a decision per path (clear, enhanced due diligence or exclude), and screen ownership at 50% and trade partners at two hops. Escalated under the sanctions-adjacent trigger. Records are matches, not findings.","due":"First pass 2027-04-30; all paths 2027-09-30"},{"rank":19,"id":"TPS-08","cat":"Supplier","title":"Critical mineral and materials supply is restricted or disrupted","L":4,"I":3,"score":12,"band":"High","conf":"Low","rScore":12,"rBand":"High","rL":4,"rI":3,"owner":"Head of Supply Chain, Hardware (treatment owner)","layer":2,"layerName":"Refining, chemicals","tier":4,"hitTier":4,"domain":"Third-party / supply chain","decision":"Mitigate","treatment":"Ask cloud and hardware suppliers to disclose their dependence on, and stocks of, gallium, germanium, rare earths, high-purity quartz and ABF substrate film; add notice-of-disruption clauses; keep a dated watch list of export-control measures and suspension end dates; plan capacity against a delay scenario. Score 12; no existing control is evidenced, and the measures are warning and planning steps sized to a risk Anthropic cannot remove. Residual stays High.","due":"2027-09-30 (watch list by 2027-01-09)"},{"rank":20,"id":"GOV-02","cat":"Governance (outside the four types)","title":"Market confidence shock from public claims or rumour","L":4,"I":3,"score":12,"band":"High","conf":"Low","rScore":9,"rBand":"Moderate","rL":3,"rI":3,"owner":"Chief Financial Officer (risk owner)","layer":"cross-cutting","layerName":"cross-cutting","tier":"external actor","hitTier":0,"domain":"Enterprise / governance","decision":"Mitigate","treatment":"A claims-substantiation review for public statements, a disclosure committee, and a rumour-response playbook. Score 12 with financial and reputational impact; the review acts on unsupported claims, which the company controls. Markets still react to news it does not control, so residual stays Moderate.","due":"2027-03-31"},{"rank":21,"id":"GOV-03","cat":"Governance (outside the four types)","title":"Risk ownership, acceptance and ISMS scope not evidenced","L":4,"I":3,"score":12,"band":"High","conf":"Low","rScore":6,"rBand":"Moderate","rL":2,"rI":3,"owner":"CEO (risk owner)","layer":"cross-cutting","layerName":"cross-cutting","tier":0,"hitTier":0,"domain":"Enterprise / governance","decision":"Mitigate","treatment":"Adopt the ISMS scope in Tab 1, assign a role owner to each risk, start a risk acceptance log, and hold a quarterly management review. The score comes from a governance gap that is cheap to close, so no new control platform is needed.","due":"2027-03-31"},{"rank":22,"id":"AI-06","cat":"Cyber (AI-specific)","title":"Tampered model artifacts or compromised evaluation results","L":2,"I":5,"score":10,"band":"High","conf":"Low","rScore":10,"rBand":"High","rL":2,"rI":5,"owner":"Head of Model Release and Evaluation (treatment owner)","layer":13,"layerName":"Model developer: Anthropic","tier":0,"hitTier":0,"domain":"Cyber","decision":"Mitigate","treatment":"Signed and hashed checkpoints, two-person release approval, write-once evaluation records, third-party model approval. Impact 5, so acceptance is not allowed.","due":"2027-08-31"},{"rank":23,"id":"INS-01","cat":"Insider","title":"Privileged insider copies or misuses weights or customer data","L":2,"I":5,"score":10,"band":"High","conf":"Low","rScore":5,"rBand":"Moderate","rL":1,"rI":5,"owner":"CISO (treatment owner)","layer":"cross-cutting","layerName":"cross-cutting","tier":0,"hitTier":0,"domain":"Insider","decision":"Mitigate (acceptance not allowed: impact 5)","treatment":"Quarterly privileged-access review, two-person control on weight export, insider-risk monitoring reviewed by legal, and screening under HR policy. Score 10 is the lowest High, but impact 5 means Tab 2 does not allow acceptance even at residual Moderate 5, so the controls are kept, and kept light.","due":"2027-06-30"},{"rank":24,"id":"AI-05","cat":"Cyber (AI-specific)","title":"Model extraction or inversion leaks training or personal data","L":2,"I":3,"score":6,"band":"Moderate","conf":"Low","rScore":6,"rBand":"Moderate","rL":2,"rI":3,"owner":"Head of Privacy (treatment owner)","layer":14,"layerName":"Distribution","tier":"external actor","hitTier":0,"domain":"Cyber","decision":"Mitigate","treatment":"First test and inventory, then filters and monitoring sized to the result. Score 6 with low confidence, so a full control set is not claimed.","due":"2027-09-30 (likelihood re-scored by 2027-03-31)"}],"findings":[{"id":"F-01","risks":"CYB-02, CYB-01","fields":[["Condition","The public record and the site's plan show evaluation isolation and weight security as planned actions due June 2027 (fmacAnth FC1; course-deck action CYB-03, not register risk CYB-03). No segregation test result or access log is in the record set."],["Criteria","ISO/IEC 27001:2022 8.22 and 8.31 (segregation); 8.2 and 8.3 (access); internal weight security standard (once adopted)."],["Cause","HYPOTHESIS: the controls were scheduled as a 2027 programme and have not yet been designed or tested, rather than being absent in an operating environment. To be verified by interview."],["Effect and risk","A breakout from an evaluation environment could expose the weight store (CYB-02: L4 I4, Very high 16). If weights were exposed the impact would be 5 (CYB-01)."],["Recommendation","Confirm the control status at each planned step. Where no test exists, run a breakout test before the next evaluation campaign and bring the planned date forward if testing shows a gap."],["Management response (proposed)","Owner: CISO. Action: breakout test and written status of each FC1 item. Due: 2027-02-28 for status; 2027-03-31 for the first test."],["Validation evidence","Signed test report; network rules export; updated FC1 status; closure at the next internal audit."]]},{"id":"F-02","risks":"TPS-04","fields":[["Condition","Sayari record matches show two-hop paths from a Super Micro group record to OFAC SDN firms, and from Applied Materials to OFAC SDN and BIS-listed firms (BACKLOG, 2026-12-03). No dated decision on any path is recorded. Trade-record name matches are noisy (PEER-REVIEW item 4)."],["Criteria","ISO/IEC 27001:2022 5.19, 5.21, 5.22, 5.31; internal supplier screening policy (to be confirmed)."],["Cause","HYPOTHESIS: screening was run on parent records and paths, but no owner was assigned to decide the flags. To be verified against the screening log."],["Effect and risk","Possible sanctions or export-control exposure if a flagged link is confirmed. Record matches are not findings of wrongdoing. Escalation trigger applies."],["Recommendation","Verify each path by identifier. Record a decision per path. Assign the decision to General Counsel."],["Management response (proposed)","Owner: Head of Trade Compliance (action); General Counsel (decision). Action: verify each flagged path by identifier and record a dated decision. Due: 2027-04-30 for first pass; 2027-09-30 for all paths."],["Validation evidence","Decision log with one entry per path; registry and shipment evidence attached; counsel memo for each exclusion or clearance."]]},{"id":"F-03","risks":"INS-02, GOV-03","fields":[["Condition","No succession plan, deputy list or runbook for critical security roles is in the record set. Risk owners by role are not named in any document reviewed."],["Criteria","ISO/IEC 27001:2022 5.2 (roles and responsibilities), 5.37 (documented operating procedures), 6.5 (responsibilities after termination)."],["Cause","HYPOTHESIS: roles are carried by a small group without written delegation. Not verified; the absence may be a gap in the public record only."],["Effect and risk","Loss of one person could stop weight-access approvals or incident response (L3 I4, 12)."],["Recommendation","Name a deputy for each critical role. Write the runbook for weight-access approval and incident response. Test one handover."],["Management response (proposed)","Owner: Chief People Officer with CISO. Action: name deputies, write the two runbooks and test one handover. Due: 2027-03-31 for the deputy list; 2027-06-30 for the tested handover."],["Validation evidence","Signed deputy list; runbook; handover test record; re-test at the next internal audit."]]},{"id":"F-04","risks":"AI-04, AI-03","fields":[["Condition","Simulated: no complete inventory of agents and connectors with named owners, and no permission review, is in the record set, so least privilege cannot be shown. Anthropic itself reports that users approved about 93% of permission prompts and that a classifier missed 17% of real overeager actions in a sample of 52 (sources on the AI-04 card)."],["Criteria","ISO/IEC 27001:2022 5.15 (access control), 8.2 (privileged access rights), 8.22 (segregation), 8.15 and 8.16 (logging, monitoring); proposed."],["Cause","HYPOTHESIS: agent and connector permissions are granted product by product, with reliance on user prompts and classifiers and no single owner of the inventory. Not verified; the inventory may exist and not be public."],["Effect and risk","An agent could read, change or send data it should not, by error or through injected instructions (AI-04: L4 I4, Very high 16; AI-03)."],["Recommendation","Build the inventory with named owners; remove default-allow egress and unneeded standing access; require re-approval of changed connectors; review a sample of 25 agents each quarter."],["Management response (proposed)","Owner: Head of Security Engineering (action); CISO (risk owner). Action: inventory, permission review and egress changes. Due: 2027-02-28 for the inventory; 2027-04-30 for closure."],["Validation evidence","Inventory export with owners; signed permission review of 25 agents; egress rules showing default deny; connector change and re-approval records; re-test at the next internal audit."]]}],"treatments":[{"id":"AI-01","action":"Detect and disrupt distillation campaigns; verification and reseller controls; quarterly red team.","who":"CISO","date":"2027-06-30"},{"id":"AI-03","action":"Confirmation for outbound or irreversible actions; attack-success tracking per release.","who":"CISO","date":"2027-06-30"},{"id":"AI-04","action":"Agent and connector inventory; least privilege; default-deny egress.","who":"CISO","date":"2027-04-30"},{"id":"CYB-03","action":"SBOM per release, pinned dependencies, signed builds with provenance, protected CI secrets.","who":"CISO","date":"2027-08-31"},{"id":"GOV-01","action":"Write the access-suspension playbook and the export-control map for each model and service; add suspension clauses to cloud contracts.","who":"General Counsel","date":"2027-06-30"}],"decisions":["AI-01 (CEO and board risk committee): approve the plan and decide whether a Very high residual is accepted for a limited time or more is funded.","AI-03 and AI-04 (executive risk committee): require human confirmation for outbound or irreversible actions, and no default-allow egress or unreviewed agent permissions, by 2027-04-30 (AI-04) and 2027-06-30 (AI-03).","CYB-03 (executive risk committee): make SBOM and verifiable provenance a release condition from 2027-08-31 and fund platform engineering.","GOV-01 (General Counsel): approve the export mapping and access-suspension playbook, with a tabletop exercise, by 2027-06-30.","Flagged supplier paths (TPS-04): General Counsel decides each path; first pass by 2027-04-30.","Governance (CEO): approve the ISMS scope, name a risk owner for each risk and open the acceptance log by 2027-03-31. Residuals are accepted only in writing by the Tab 2 approver.","Also fund: weight security and evaluation isolation (CYB-01, CYB-02), cloud failover (TPS-06), a second packaging source (TPS-05) and chip portability with capacity guarantees (TPS-07), and material disclosures and an export-measure watch list (TPS-08)."],"nextSteps":["By 2027-03-31: scope adopted, risk owners named, AI baselines and attack thresholds set.","By 2027-06-30: agent controls, injection testing, distillation targets and the access-suspension playbook in place; first flagged-path pass done (April).","By 2027-09-30: SBOM and signed builds in place; all flagged paths decided; failover tested."],"staffing":[["ISMS and risk lead","1.0 FTE for 12 months","Scope, statement of applicability, register, management review"],["AI security engineering","2.0 FTE for 12 months","AI-01 detection (0.75), AI-03 (0.5), AI-04 (0.5), data and model integrity (0.25)"],["Platform engineering","2.0 FTE for 8 months","CYB-03: SBOM, pinning, signed builds, CI secrets"],["Legal and trust and safety","0.5 FTE for 6 months","GOV-01: export mapping and playbook; outside export counsel 4 to 6 weeks"],["Security engineering","2.0 FTE for 9 months","Weight security standard, evaluation isolation (CYB-01, CYB-02)"],["Trade compliance analyst","1.0 FTE for 9 months","Flagged paths: about 60 to 120 analyst days (about 20 paths, 3 to 6 days each)"],["Infrastructure resilience","2.0 FTE for 9 months","Failover and exit plan (TPS-06)"],["Compute portability engineering","1.0 FTE for 9 months","Chip-family portability and share tracking (TPS-07)"],["Outside red team","One engagement, 4 to 6 weeks","Breakout and weight-access test; AI attack testing may need more"],["Internal audit","0.5 FTE for 6 months","Run the work programme (Tab 6)"]],"scope":{"cards":[{"h":"Services in scope","items":["Model training and model serving (site: fmacAnth X, Y, Z).","Model weight storage and evaluation environments (fmacAnth functions).","Customer support, billing and messaging (Intercom, Stripe, Twilio, fmacAnth)."]},{"h":"Information in scope","items":["Model weights (highest value; impact 5).","Evaluation data and results.","Customer data and billing records (Stripe, Intercom subprocessors; trust_sub).","Internal identity and access data."]},{"h":"Locations","items":["Not verified. The record set names supplier and facility countries (USA, Taiwan, South Korea, Japan, Netherlands, China and others on the site globe). Anthropic's own office and data-centre locations are not in the record set. In scope: every site or cloud region where model weights, evaluation environments or customer data are held or processed, whoever operates it, and the facilities that supply those sites. Which sites these are must be confirmed by Anthropic."]},{"h":"Teams","items":["Named in the record set only by function: security, infrastructure, trust and safety, legal, procurement and trade compliance, support. No team structure was verified. All of these functions are in scope for the processes listed below."]},{"h":"Key stakeholders","items":["Internal: CEO, CFO, General Counsel, CISO, CHRO, Head of Infrastructure, Head of Procurement and Trade Compliance (roles).","External: cloud providers (AWS, Google Cloud, Microsoft Azure, Fluidstack, CoreWeave), chip and hardware suppliers, investors (listed, site source a_ipo), regulators (BIS, OFAC, US and EU authorities), customers, staff and contractors."]},{"h":"Critical business processes","items":["Training compute procurement and capacity allocation.","Inference serving and regional failover.","Weight storage, access approval and key management.","Evaluation environment operation.","Customer support, billing and identity.","Software build, signing and release.","Export licensing and customer-access screening.","Hardware purchase, delivery and serial tracking."]},{"h":"Assumptions","items":["The public record is the evidence base as of 2026-12-02 (site asOf) and 2026-12-03 (Sayari pass).","Site grades are taken as stated; grade S is a record, not a finding.","Ownership and supplier relationships come from the site and Sayari; they are not checked against Anthropic's contracts."]},{"h":"Exclusions and rationale","items":["Anthropic's internal systems, controls, policies, contracts and staff records: NOT in scope of evidence and UNVERIFIED. Rationale: no access was given; the assessment is outside-in.","Individual people (withheld; roles used instead). Rationale: privacy, and the method scores roles and processes, not persons.","Customer systems and end-user devices. Rationale: outside Anthropic's control and outside the record set.","Physical premises security at Anthropic's offices. Rationale: not in the record set; data-centre and hardware-transit physical risks are included (PHY-01, PHY-02)."]}],"dependencies":"Dependencies: AWS (largest supplier), Google Cloud, Microsoft Azure, Fluidstack, CoreWeave; chip makers (NVIDIA, AMD, Broadcom); packaging and foundry in Taiwan (TSMC); subprocessors listed in the Trust Center (22)."},"method":{"likelihood":[["1","Rare","Not expected in five or more years; no public incidents found for the sector or the actor type."],["2","Unlikely","Could happen; public incidents are known but rare, about once every three to five years."],["3","Possible","Happens about once a year somewhere in the sector, or a credible precursor exists."],["4","Likely","Several times a year in the sector, or the site records this event for Anthropic's supply chain."],["5","Almost certain","Expected within twelve months, or occurring now."]],"anchors":[["Confidentiality (C)","no customer or internal data beyond routine records","a restricted dataset or customer records exposed","model weights or large customer datasets disclosed"],["Integrity (I)","a single error, corrected in hours","a production change or record altered and undetected for days","a released model or safety control altered"],["Availability (A)","under one hour, no customer effect","a service down for hours or a training run lost","model serving or training unavailable for days across regions"],["Safety","no effect on people","a misuse or failure with limited harm that needs correction","serious harm from a deployed model or a failed safety control"],["Legal and contractual","a query from a regulator with no finding","a breach of a contract term or a compliance finding","a sanctions or export-control violation, criminal exposure or loss of a licence"],["Financial","under 0.1% of planned revenue","1 to 5% of planned revenue, or a material contract lost","more than 10%, or a loss that affects funding"],["Reputational","no press interest","sustained critical press or customer churn in one segment","loss of trust at board or government level across markets"]],"bands":[["Low","1-4","Accept with department-head approval; review annually."],["Moderate","5-9","Mitigate, or accept for a limited time with function-head and CISO approval; review every six months."],["High","10-14","Mitigate with a funded plan; executive risk committee approval of residual; review quarterly."],["Very high","15-19","Immediate action; CEO and board risk committee approval; review monthly."],["Critical","20-25","Immediate action; CEO and board risk committee approval; review monthly."]]},"plans":[{"id":"AI-01","f":{"Proposed action":"Detection targets for account networks and relayed traffic; stronger verification and reseller controls; quarterly red team of anti-extraction safeguards; legal and referral route.","Rationale":"Critical (20); Anthropic reports campaigns continuing.","Accountable role":"CISO (risk owner, accountable); Head of Trust and Safety (treatment owner, delivers)","Resources and dependencies":"About 0.75 FTE of detection and trust-and-safety engineering for 12 months, from the AI security engineering line, plus legal time (assumption). Depends on: reseller and cloud-marketplace cooperation, identity verification at sign-up, enforceable usage terms.","Success criteria":"Baseline for median days to detect and disrupt, and a target approved by the CISO, by 2027-03-31; target met in two consecutive months by 2027-06-30; 100% of accounts that meet abuse signals verified or suspended; every high-severity red-team finding closed or accepted in writing.","Target date":"2027-06-30","Residual and approval":"L4 x I4 = 16 Very high. Approver: CEO and board risk committee.","Monitoring indicator":"Attributed distillation exchanges and median days to disrupt; monthly to the board risk committee."}},{"id":"AI-03","f":{"Proposed action":"Treat tool output as untrusted; human confirmation for outbound or irreversible actions; attack-success tracking and adaptive red teaming per release.","Rationale":"Very high (16); no model-layer defence is complete.","Accountable role":"CISO (risk owner, accountable); Head of Product Security (treatment owner, delivers)","Resources and dependencies":"About 0.5 FTE of product security for 12 months, from the AI security engineering line, plus red-team time (assumption). Depends on: the tool and connector inventory from AI-04 and a test harness for adaptive attacks.","Success criteria":"Attack-success threshold approved by the CISO by 2027-03-31; 100% of products with tool access tested against it each release; no release above it without written acceptance; confirmation enforced on 100% of listed outbound or irreversible actions in sampled tests.","Target date":"2027-06-30","Residual and approval":"L3 x I4 = 12 High. Approver: executive risk committee.","Monitoring indicator":"Adaptive attack-success rate per product and release; monthly to CISO."}},{"id":"AI-04","f":{"Proposed action":"Inventory agents, tools and connectors; least privilege and short-lived credentials; default-deny egress; re-approval when a connector changes; log every tool call.","Rationale":"Very high (16); company-reported incidents and measured classifier misses.","Accountable role":"CISO (risk owner, accountable); Head of Security Engineering (treatment owner, delivers)","Resources and dependencies":"About 0.5 FTE of security and identity engineering, from the AI security engineering line (assumption). Depends on: identity provider support for short-lived credentials, product teams declaring agents, connector publishers notifying changes.","Success criteria":"100% of production agents and connectors inventoried with a named owner and a permission review in the last 90 days; 0 with default-allow egress; 0 with standing access to weight or customer-data systems without an approved exception; 100% of changed connectors re-approved before use.","Target date":"2027-04-30","Residual and approval":"L3 x I4 = 12 High. Approver: executive risk committee.","Monitoring indicator":"Agents with standing access to sensitive systems (target 0); monthly to CISO."}},{"id":"CYB-03","f":{"Proposed action":"SBOM per release, pinned dependencies, signed builds with provenance, protected CI secrets.","Rationale":"Very high (16); a compromised build could alter every release.","Accountable role":"CISO (risk owner, accountable); Head of Engineering (treatment owner, delivers, with Head of Platform Security)","Resources and dependencies":"Platform engineering, about 2 FTE for 8 months (assumption). Depends on: build system support for attestations, owners for each dependency, a secrets manager.","Success criteria":"100% of releases ship with an SBOM and provenance that verifies from 2027-08-31; 0 unpinned dependencies in production builds; 0 CI secrets with unrestricted scope in a quarterly review.","Target date":"2027-08-31","Residual and approval":"L3 x I4 = 12 High. Approver: executive risk committee.","Monitoring indicator":"Percentage of releases with signed provenance (target 100%); reported monthly to CISO."}},{"id":"GOV-01","f":{"Proposed action":"Write the access-suspension playbook and the export-control map for each model and service; add suspension clauses to cloud contracts.","Rationale":"Very high (16); government action is outside the company's control and the site records an 18-day suspension (fmacAnth H5).","Accountable role":"General Counsel (risk owner, accountable); Head of Trust and Safety (treatment owner, delivers)","Resources and dependencies":"About 0.5 FTE of legal and trust-and-safety time for 6 months and outside export counsel for 4 to 6 weeks (assumption). Depends on: an inventory of models and services, supplier willingness to amend contracts, regulator guidance.","Success criteria":"By 2027-06-30: 100% of models and services mapped to an export category; playbook signed off; one tabletop exercise completed with actions assigned; suspension terms reviewed in 100% of the top five cloud and chip contracts.","Target date":"2027-06-30","Residual and approval":"L3 x I4 = 12 High. Approver: executive risk committee.","Monitoring indicator":"Percentage of models and services with a mapped export category (target 100%) and open playbook actions; monthly to the executive risk committee until the residual is approved, then quarterly."}},{"id":"TPS-06","f":{"Proposed action":"Multi-provider failover for serving; tested exit plan for AWS-hosted training; SLA review.","Rationale":"Very high (16); AWS is the largest single supplier (a_aws).","Accountable role":"Head of Infrastructure (accountable); CFO (approves budget)","Resources and dependencies":"Infrastructure engineers, about 2 FTE for 9 months (assumption); test capacity.","Success criteria":"Failover test passed for serving in two regions; exit plan approved; SLA gaps documented.","Target date":"2027-09-30","Residual and approval":"L3 x I3 = 9 Moderate. Approval: function head and CISO.","Monitoring indicator":"Time to restore serving in the failover test (target under the agreed recovery time); quarterly to risk owner."}},{"id":"CYB-02","f":{"Proposed action":"Default-deny egress from evaluation networks; sandbox breakout test before each major campaign.","Rationale":"Very high (16); tests run agentic tools; escape could reach the weight store.","Accountable role":"Head of Security Engineering (accountable); CISO (approves)","Resources and dependencies":"Two security engineers for 6 months (assumption); red-team time.","Success criteria":"Zero open paths from evaluation to production in the quarterly test; breakout test passed before each campaign; egress logs retained for 12 months (target).","Target date":"2027-06-30","Residual and approval":"L2 x I4 = 8 Moderate. Approval: CISO and function head.","Monitoring indicator":"Count of failed breakout tests and open egress exceptions; monthly to CISO."}},{"id":"CYB-01","f":{"Proposed action":"Weight security standard: two-person approval for any copy or export, egress monitoring, managed keys, and a red-team test of weight access.","Rationale":"Score 15 with impact 5: weights are the core asset. The site plans these controls (fmacAnth FC1) but none is evidenced in place.","Accountable role":"CISO (accountable); Head of Security Engineering (delivers)","Resources and dependencies":"Security engineering, about 2 FTE for 9 months (assumption, shared with CYB-02); one red-team engagement.","Success criteria":"Standard approved by 2027-06-30; two-person rule enforced for 100% of weight copy or export requests in a sampled 12-month window; red-team test passed or findings closed.","Target date":"2027-09-30 (standard 2027-06-30)","Residual and approval":"L2 x I5 = 10 High. Approval: CEO and board risk committee (impact 5).","Monitoring indicator":"Weight copy or export requests without two-person approval (target 0); reported monthly to the board risk committee."}},{"id":"TPS-04","f":{"Proposed action":"Verify each flagged path (registry, shipment records, counsel review); record a decision per path; screen at 50% ownership and at trade-partner depth.","Rationale":"Escalation trigger (sanctions-adjacent supplier link; unresolved watchlist paths). Record matches only, not findings.","Accountable role":"Head of Trade Compliance (accountable); General Counsel (decides)","Resources and dependencies":"One trade-compliance analyst for 9 months (assumption: 60 to 120 analyst days for about 20 flagged paths); outside sanctions counsel on request.","Success criteria":"100% of flagged paths have a dated decision by 2027-09-30; no supplier used for a flagged path without an approved decision.","Target date":"2027-09-30 (first pass 2027-04-30)","Residual and approval":"L2 x I3 = 6 Moderate. Approval: General Counsel and executive risk committee.","Monitoring indicator":"Open flagged paths with no decision (target 0); reported monthly while Very high, Critical or escalated."}}],"audit":[{"area":"Cyber: weight security, evaluation isolation and build integrity","f":{"Risks addressed":"CYB-01, CYB-02, CYB-03, CYB-04","Objective":"Confirm that weight access is limited, approved and logged, and that evaluation environments cannot reach production or the internet, and that releases are built from pinned dependencies with verifiable provenance.","Scope":"Weight store, key management, evaluation networks, administrator identity, build and release pipeline. Excludes customer systems.","Criteria":"ISO/IEC 27001:2022 8.2, 8.3, 8.15, 8.20, 8.22, 8.31, 5.21, 8.25, 8.32; internal weight security standard once adopted; NIST CSF 2.0 PR.AA, PR.DS, PR.PS, PR.IR, DE.CM, GV.SC (proposed).","Procedures":["Document review: network diagrams, egress rules, access lists.","Interview: security engineering lead and identity lead.","Observation: walk-through of one weight-access request end to end.","Sample testing: 25 privileged grants and approvals over 12 months; egress rule tests in each evaluation network.","Sample testing: SBOM and provenance verification for 5 releases; CI secret scope and dependency pinning."],"Evidence to request":["Access lists and approvals","KMS configuration export","Egress and access logs (12 months)","Breakout test report","SBOMs, attestations, lock files, CI permissions"],"Expected control owner":"CISO; Head of Security Engineering; Head of Engineering (build pipeline)","Possible failure conditions":["Any path to copy weights without two-person approval.","A release with no SBOM or with provenance that does not verify.","Any evaluation network with default-allow egress.","Any privileged account without phishing-resistant MFA."]}},{"area":"Physical: facility resilience and hardware transit","f":{"Risks addressed":"PHY-01, PHY-02, TPS-06","Objective":"Confirm that facilities have independent assurance and tested failover, and that GPU servers are traced from purchase to site.","Scope":"Facility providers for training and serving; hardware purchases in the last 12 months.","Criteria":"ISO/IEC 27001:2022 7.5, 7.11, 5.23, 5.30, 5.21; NIST CSF 2.0 PR.IR (proposed).","Procedures":["Document review: provider assurance reports, SLAs, purchase contracts with certificates.","Observation: remote or on-site walk-through of one facility's power and cooling (where access allows).","Sample testing: 25 serial-number records traced from order to delivery site."],"Evidence to request":["Assurance reports","Failover test logs","Certificates and serial registers"],"Expected control owner":"Head of Infrastructure; Head of Procurement and Trade Compliance","Possible failure conditions":["A facility with no current assurance report.","A serial number that cannot be traced to a delivery site.","No end-use certificate on a sampled purchase."]}},{"area":"Insider and people: access lifecycle and key-person cover","f":{"Risks addressed":"INS-01, INS-02","Objective":"Confirm screening, access removal on exit, periodic privileged access review, and named deputies for critical roles.","Scope":"Joiners, movers and leavers in the last 12 months; privileged roles; critical roles listed in Tab 3.","Criteria":"ISO/IEC 27001:2022 5.2, 5.18, 5.37, 6.1, 6.5, 8.2; NIST CSF 2.0 GV.RR, GV.PO, PR.AA (proposed).","Procedures":["Document review: screening policy; succession list; runbook inventory.","Interview: CHRO delegate and CISO on deputies.","Sample testing: 25 leavers, check accounts removed within the policy window; 10 privileged-access reviews."],"Evidence to request":["Leaver list and account-removal log","Access review sign-offs","Deputy list for each critical role"],"Expected control owner":"Chief People Officer; CISO","Possible failure conditions":["A leaver account active after the policy window.","A critical role with no named deputy.","An access review not signed by the owner."]}},{"area":"Governance and supplier: risk decisions and supplier screening","f":{"Risks addressed":"GOV-01, GOV-02, GOV-03, TPS-01, TPS-03, TPS-04, TPS-05, TPS-07, TPS-08","Objective":"Confirm that risks have owners, that flagged supplier paths have dated decisions, that vendor access is inventoried, and that export mapping, access-suspension, disclosure and second-source decisions exist.","Scope":"Risk register, risk acceptance log, supplier screening records, vendor access inventory, export-control map and suspension playbook, disclosure review, supplier concentration plan.","Criteria":"ISO/IEC 27001:2022 4.3, 6.1.2, 6.1.3, 5.19 to 5.22, 5.31, 9.2 (internal audit); NIST CSF 2.0 GV.OC, GV.RM, GV.OV, GV.SC, ID.RA (proposed).","Procedures":["Document review: risk register, acceptance log, statement of applicability draft.","Sample testing: 15 suppliers; check screening at parent, ownership at 50% and two-hop trade paths.","Test each flagged path in the record set for a dated decision.","Sample testing: export category for each model (GOV-01); 10 public statements for substantiation review (GOV-02); the second-source plan and inventory-days figure (TPS-05); the chip-family share report, portability test and capacity clauses (TPS-07); the supplier material disclosures, watch list and delay scenario (TPS-08).","Sample testing: vendor access inventory against contract list."],"Evidence to request":["Risk register and owners","Screening records per supplier","Decision log for flagged paths","Vendor access inventory","Export-control map, suspension playbook and tabletop record","Disclosure review log; second-source plan","Chip-family share report; portability test report; capacity clauses","Supplier material disclosures; export-measure watch list; delay scenario record"],"Expected control owner":"CISO; General Counsel; Head of Trade Compliance; Chief Financial Officer (disclosure, supply)","Possible failure conditions":["A Very high or Critical risk with no named owner.","A flagged path with no decision after its due date.","A model in service with no export category, or no tested suspension playbook after 2027-06-30.","A vendor with standing access and no contract security clause."]}},{"area":"AI-specific: model abuse, data integrity and agent controls","f":{"Risks addressed":"AI-01, AI-02, AI-03, AI-04, AI-05, AI-06","Objective":"Confirm that distillation is detected, agents are limited, and training data, models and evaluation records are protected and tested.","Scope":"Account verification and abuse detection, agent and connector permissions, training data pipelines, model registry, evaluation records.","Criteria":"ISO/IEC 27001:2022 5.34, 8.2, 8.16, 8.22, 8.29, 8.32 (proposed); NIST AI 600-1 MS-2.7; NIST CSF 2.0 PR.AA, PR.PS, PR.IR, DE.CM, ID.RA (proposed).","Procedures":["Document review: detection rules, data provenance, release approvals.","Interview: trust and safety, training data, product security and privacy leads.","Sample testing: 25 agent permissions; checkpoint signatures for two releases; injection and extraction test results."],"Evidence to request":["Abuse case log and metrics","Agent and connector inventory","Provenance and signature records","Red-team and test reports"],"Expected control owner":"CISO; General Counsel","Possible failure conditions":["An agent with default-allow egress or unreviewed permissions.","A released model with no verified signature.","No extraction or injection test for a release.","No measured time to detect distillation, or a changed connector used before re-approval."]}}],"example":{"id":"CYB-03","steps":[["Confidentiality","3","Leaked build secrets or a restricted dataset (anchor 3)."],["Integrity","4","Released code altered: above anchor 3, short of an altered model or safety control (anchor 5)."],["Availability","3","Service down for hours while a release is withdrawn (anchor 3)."],["Safety","2","No direct harm to people is identified."],["Legal and contractual","3","Breach of a contract term (anchor 3)."],["Financial","3","Response and contract costs within anchor 3; no revenue figure is available."],["Reputational","3","Sustained critical press or churn in one segment (anchor 3)."],["Impact I","4","The highest of the seven values (Integrity). Values are not averaged or added."],["Likelihood L","4","Likely: several times a year in the sector. Source: site riskmap R10 (grade D); no incident at Anthropic is recorded."],["Inherent risk","4 x 4 = 16","Very high (15-19): immediate action; escalation trigger applies."],["Residual risk","3 x 4 = 12","After the Tab 4 treatment (SBOM, pinning, signed builds, protected secrets): L falls to 3; I stays 4. High: executive risk committee approves. A target, not a tested result."]]},"actions":[{"no":"CA-01","risk":"CYB-03","finding":"—","action":"Produce an SBOM and signed provenance for each release; pin dependencies in build configuration; restrict CI secret scope.","owner":"Head of Engineering (accountable); CISO (risk owner)","due":"2027-08-31","evidence":"Sampled releases carry an SBOM and a provenance attestation that verifies; lock files show pinned versions; CI secret-scope list is current."},{"no":"CA-02","risk":"GOV-01","finding":"—","action":"Map each model and service to an export category; write and tabletop-test the access-suspension playbook; add suspension terms to top cloud and chip contracts.","owner":"General Counsel (risk owner); Head of Trust and Safety","due":"2027-06-30","evidence":"Mapping register with one export category per model; signed playbook; tabletop record with actions; clause list for the top five cloud and chip contracts."},{"no":"CA-03","risk":"TPS-06","finding":"—","action":"Run a failover test for serving in two regions; approve an exit plan for AWS-hosted training; document SLA gaps.","owner":"Head of Infrastructure (treatment owner); CFO (risk owner)","due":"2027-09-30","evidence":"Failover test report with measured restore times; approved exit plan; SLA review memo with gaps listed."},{"no":"CA-04","risk":"CYB-02","finding":"F-01 (interim: first breakout test by 2027-03-31)","action":"Enforce default-deny egress from evaluation networks; run a breakout test before each major campaign.","owner":"Head of Security Engineering (treatment owner); CISO (risk owner)","due":"2027-06-30","evidence":"Egress policy configuration; breakout test report for each campaign; open-exception list with approvals."},{"no":"CA-05","risk":"TPS-05","finding":"—","action":"Qualify a second packaging or foundry source for key accelerators; add allocation clauses; record an inventory-days figure.","owner":"Head of Supply Chain, Hardware (treatment owner); CFO (risk owner)","due":"2027-12-31","evidence":"Second-source qualification report; allocation clauses in supply contracts; inventory-days figure with its basis."},{"no":"CA-06","risk":"CYB-01","finding":"F-01","action":"Approve the weight security standard; enforce two-person approval for copy and export; deploy egress monitoring; run a red-team test of weight access.","owner":"CISO (risk owner); Head of Security Engineering (treatment owner)","due":"Standard 2027-06-30; full closure 2027-09-30","evidence":"Approved standard; access logs showing two approvals on sampled copy and export requests; red-team report with findings closed."},{"no":"CA-07","risk":"CYB-04","finding":"—","action":"Enforce phishing-resistant MFA for all administrators; add conditional access; feed identity-provider logs to monitoring.","owner":"CISO (risk owner); Head of IT (treatment owner)","due":"2027-04-30","evidence":"MFA enforcement report for administrator accounts; exported conditional access policy; monitoring-platform evidence of identity-log ingestion."},{"no":"CA-08","risk":"INS-02","finding":"F-03 (interim: tested handover by 2027-06-30)","action":"Name a deputy for each critical security and operations role; write runbooks for key controls; start quarterly cross-training.","owner":"Chief People Officer (risk owner); CISO (treatment owner)","due":"2027-03-31","evidence":"Signed deputy list; runbook index with owners and review dates; cross-training records for two quarters."},{"no":"CA-09","risk":"PHY-01","finding":"—","action":"Collect provider assurance reports for each facility; run a multi-site failover test; write the runbook.","owner":"Head of Infrastructure (treatment owner); CFO (risk owner)","due":"2027-10-31","evidence":"Assurance report on file for each facility with its period; failover test report; runbook version and approval."},{"no":"CA-10","risk":"PHY-02","finding":"—","action":"Add end-user and end-use certificates to hardware contracts; keep a serial-number register from delivery to site; screen resellers before purchase.","owner":"Head of Procurement and Trade Compliance (treatment owner); General Counsel (risk owner)","due":"2027-05-31","evidence":"Contract template with certificate clause; serial-register sample traced from delivery to site; screening log against Sayari and export lists."},{"no":"CA-11","risk":"TPS-03","finding":"—","action":"Keep a related-party register; require board approval for supplier-investor contracts; set information barriers where needed.","owner":"General Counsel (risk owner); Company Secretary (treatment owner)","due":"2027-03-31","evidence":"Register with dated entries; board minutes approving sampled supplier-investor contracts; barrier configuration for the named shareholder-supplier."},{"no":"CA-12","risk":"GOV-02","finding":"—","action":"Run a claims-substantiation review of public statements; set up a disclosure committee; write a rumour-response playbook.","owner":"CFO (risk owner); General Counsel (treatment owner)","due":"2027-03-31","evidence":"Review log for sampled public statements showing substantiation; committee terms of reference; playbook approval."},{"no":"CA-13","risk":"GOV-03","finding":"F-03","action":"Adopt the ISMS scope; assign a role owner to each register risk; start a risk acceptance log; hold the first quarterly management review.","owner":"CEO (risk owner); CISO (treatment owner)","due":"2027-03-31","evidence":"Approved scope document (clause 4.3); owner list for all 24 risks; acceptance log; management review minutes (clause 9.3)."},{"no":"CA-14","risk":"TPS-04","finding":"F-02","action":"Verify each flagged watchlist path; record a decision per path; screen ownership at 50% and trade partners at two hops.","owner":"Head of Trade Compliance (treatment owner); General Counsel (decides)","due":"First pass 2027-04-30; all paths 2027-09-30","evidence":"Decision log with one entry per flagged path, each with evidence and approver; screening rule configuration. Records are matches until verified."},{"no":"CA-15","risk":"INS-01","finding":"—","action":"Run a quarterly privileged-access review; enforce two-person control on weight export; have legal review insider-risk monitoring.","owner":"CISO (treatment owner); Chief People Officer (risk owner)","due":"2027-06-30","evidence":"Access review records for four quarters; two-person approval logs; legal review minutes; HR screening policy as applied."},{"no":"CA-16","risk":"AI-01","finding":"—","action":"Set and report detection targets; extend verification and reseller controls; red-team anti-extraction safeguards each quarter.","owner":"CISO (risk owner); Head of Trust and Safety (treatment owner)","due":"2027-06-30","evidence":"Metrics report with time to detect and attributed volume; verification rule export; red-team reports with findings closed."},{"no":"CA-17","risk":"AI-03","finding":"—","action":"Require confirmation for outbound or irreversible tool actions; track attack-success rate per product and release.","owner":"CISO (risk owner); Head of Product Security (treatment owner)","due":"2027-06-30","evidence":"Confirmation configuration; attack-success results for sampled releases against the threshold."},{"no":"CA-18","risk":"AI-04","finding":"F-04 (interim: inventory by 2027-02-28)","action":"Inventory agents and connectors; apply least privilege and default-deny egress; re-approve changed connectors; log tool calls.","owner":"CISO (risk owner); Head of Security Engineering (treatment owner)","due":"2027-04-30","evidence":"Inventory with owners; permission review of 25 agents; egress rules; connector change records; log ingestion evidence."},{"no":"CA-19","risk":"AI-02","finding":"—","action":"Keep training-data provenance and hashes; restrict pipeline write access; run backdoor tests before release.","owner":"CISO (risk owner); Head of Training Data (treatment owner)","due":"2027-09-30","evidence":"Provenance register; access list and logs; test results for two releases."},{"no":"CA-20","risk":"AI-06","finding":"—","action":"Sign and verify model artifacts; two-person release approval; write-once evaluation records; check train and evaluation overlap.","owner":"CISO (risk owner); Head of Model Release and Evaluation (treatment owner)","due":"2027-08-31","evidence":"Signature verification logs; release approvals; record-store configuration; overlap report."},{"no":"CA-21","risk":"AI-05","finding":"—","action":"Run extraction and membership-inference tests, inventory personal data in training, re-score the likelihood, then set filters and monitoring.","owner":"General Counsel (risk owner); Head of Privacy (treatment owner)","due":"Assessment 2027-03-31; closure 2027-09-30","evidence":"Test reports; data inventory; re-scored likelihood with rationale; filter configuration."},{"no":"CA-22","risk":"TPS-01","finding":"—","action":"Inventory vendor and contractor access; apply least privilege and time limits; add security and breach-notice clauses; include the support vendor in the next exercise.","owner":"Head of Vendor Risk (treatment owner); General Counsel (risk owner)","due":"2027-05-31","evidence":"Vendor access inventory with last-review dates; sampled contractor accounts with expiry; contracts showing the clauses; exercise scope naming the vendor."},{"no":"CA-23","risk":"TPS-07","finding":"—","action":"Keep priority training and serving workloads portable across NVIDIA GPUs, Google TPU and AWS Trainium and test a move; add capacity guarantees to provider contracts; report the share of work on each chip family every quarter.","owner":"Head of Infrastructure (treatment owner); CFO (risk owner)","due":"2027-09-30","evidence":"Portability test report showing a named workload moved between chip families; capacity-guarantee clauses listed for each provider contract; four quarterly share-of-work reports by chip family, or those due since adoption."},{"no":"CA-24","risk":"TPS-08","finding":"—","action":"Collect material dependence and stock disclosures from cloud and hardware suppliers for gallium, germanium, rare earths, high-purity quartz and ABF film; add disruption-notice clauses; keep a dated watch list of export-control measures and suspension end dates; run a capacity delay scenario.","owner":"Head of Supply Chain, Hardware (treatment owner); CFO (risk owner)","due":"2027-09-30 (watch list by 2027-01-09)","evidence":"Supplier responses on file; notice clauses listed for each contract; watch list with dated reviews, including before 2027-01-10 and 2027-01-27; scenario record signed by the CFO."}],"governance":"Reporting line: treatment owners report to the accountable owner above, who reports monthly to the executive risk committee while a risk is rated Very high or Critical (AI-01 to the board risk committee) and quarterly once it is rated High.","cross":{"AI-01":{"iso":["5.10","5.20","5.31","8.5","8.16"],"csf":["PR.AA","DE.CM","DE.AE"]},"AI-03":{"iso":["8.26","8.28","8.29","8.16","8.12"],"csf":["PR.PS","PR.DS","DE.CM"]},"AI-04":{"iso":["5.15","8.2","8.3","8.18","8.22","8.15","8.16"],"csf":["PR.AA","PR.PS","PR.IR","DE.CM"]},"GOV-01":{"iso":["5.31","5.29","5.30"],"csf":["GV.OC","GV.SC"]},"CYB-02":{"iso":["8.20","8.22","8.31","8.29","8.16"],"csf":["PR.PS","PR.IR","DE.CM"]},"CYB-03":{"iso":["5.19","5.21","8.8","8.19","8.25","8.32"],"csf":["GV.SC","PR.PS"]},"TPS-06":{"iso":["5.22","5.23","5.29","5.30","8.14"],"csf":["PR.IR","GV.SC"]},"TPS-07":{"iso":["5.20","5.21","5.22","5.23","5.29","5.30"],"csf":["GV.SC","PR.IR"]},"TPS-08":{"iso":["5.19","5.21","5.22","5.30"],"csf":["GV.SC","ID.RA"]},"CYB-01":{"iso":["5.15","5.18","8.2","8.3","8.12","8.15","8.24"],"csf":["PR.DS","PR.AA","DE.CM"]},"TPS-04":{"iso":["5.19","5.21","5.22","5.31"],"csf":["GV.SC","GV.OC"]},"AI-02":{"iso":["5.21","8.25","8.29","8.32","8.15"],"csf":["PR.DS","GV.SC","ID.RA"]},"AI-05":{"iso":["5.34","8.10","8.11","8.12","8.29"],"csf":["PR.DS","ID.RA"]},"AI-06":{"iso":["5.21","8.4","8.9","8.24","8.31","8.32"],"csf":["PR.DS","PR.PS","GV.SC"]}},"summary":[{"id":"AI-01","name":"Rivals copying Claude","action":"Detect and disrupt copying campaigns; tighten verification and reseller controls; red-team quarterly; use the legal route.","owner":"CISO","due":"June 2027","measure":"Detect-and-disrupt time target met two months running by June 2027.","residual":"16 Very high · CEO and board risk committee"},{"id":"AI-03","name":"Prompt injection","action":"Treat tool output as untrusted; require human confirmation for outbound or irreversible actions; test attacks each release.","owner":"CISO","due":"June 2027","measure":"Confirmation enforced on 100% of listed actions in sampled tests.","residual":"12 High · executive risk committee"},{"id":"AI-04","name":"Over-permitted agents","action":"Inventory agents and connectors; least privilege; block outbound traffic by default; re-approve changed connectors; log tool calls.","owner":"CISO","due":"April 2027","measure":"100% of production agents and connectors have an owner and a permission review in the last 90 days.","residual":"12 High · executive risk committee"},{"id":"CYB-03","name":"Bad software dependency","action":"List components (SBOM) per release; pin dependencies; sign builds; restrict build-pipeline secrets.","owner":"CISO","due":"August 2027","measure":"100% of releases ship with an SBOM and provenance that verifies, from August 2027.","residual":"12 High · executive risk committee"},{"id":"GOV-01","name":"Government or export cut-off","action":"Map models and services to export categories; write a suspension playbook; add suspension clauses to cloud contracts.","owner":"General Counsel","due":"June 2027","measure":"100% of models and services mapped to an export category by June 2027.","residual":"12 High · executive risk committee"}],"chain":[{"n":1,"name":"Mining","desc":"Quartz, gallium, germanium; China about 80% of gallium","choke":true},{"n":2,"name":"Refining, chemicals","desc":"Polysilicon, specialty gases, photoresists","choke":false},{"n":3,"name":"Silicon wafers","desc":"Mostly Japan and Taiwan suppliers","choke":false},{"n":4,"name":"Fab equipment","desc":"ASML (sole EUV), Applied, Lam, Tokyo Electron","choke":true},{"n":5,"name":"EDA software and IP","desc":"Synopsys, Cadence, Siemens EDA, Arm","choke":false},{"n":6,"name":"Chip design","desc":"Nvidia, Google with Broadcom, AWS, AMD","choke":false},{"n":7,"name":"Wafer fabrication","desc":"TSMC leading-edge nodes, Taiwan","choke":true},{"n":8,"name":"HBM memory","desc":"SK hynix, Samsung (about 90%), Micron","choke":true},{"n":9,"name":"Packaging and test","desc":"TSMC CoWoS (about 90%); Amkor, ASE","choke":true},{"n":10,"name":"Servers, networking","desc":"Contract assemblers; switches, optics","choke":false},{"n":11,"name":"Data centres, power","desc":"Grid, cooling; Fluidstack sites in TX, NY","choke":false},{"n":12,"name":"Cloud platforms","desc":"AWS, Google Cloud, Azure (also rivals)","choke":false},{"n":13,"name":"Model developer: Anthropic","desc":"Training, safety testing, inference","choke":false},{"n":14,"name":"Distribution","desc":"API, apps, cloud marketplaces; global customers","choke":false}],"tiers":[{"name":"Tier 1 · Compute and data centres","desc":"Who Anthropic contracts with directly"},{"name":"Tier 2 · Chip design and systems","desc":"Accelerator designers and rack builders"},{"name":"Tier 3 · Fabrication, memory, packaging","desc":"Foundry, HBM, CoWoS, substrates"},{"name":"Tier 4 · Tools and materials","desc":"Lithography, EDA, wafers, gases, minerals"}],"conc":[{"item":"AI-scale advanced packaging (CoWoS-class)","share":90,"label":"about 90%","grade":"R"},{"item":"AI server integration (ODM and EMS)","share":87,"label":"85 to 90%","grade":"E"},{"item":"Leading-edge foundry (TSMC, share of world foundry revenue)","share":72.5,"label":"72.5%","grade":"E"},{"item":"HBM memory revenue held by two Korean firms","share":83,"label":"83%","grade":"E"},{"item":"EUV lithography scanners (sole commercial supplier)","share":100,"label":"1 supplier","grade":"R"},{"item":"Gallium refining","share":80,"label":"about 80%","grade":"R"}],"counts":{"regs":53,"companies":80,"sources":115,"nodes":279,"links":325,"verified":"2026-12-03","direct":"0","both":"10","asOf":"2026-12-02"},"commit":"ef726dc"};
const LIVE='https://carolina-moron.github.io/Anthropic-AI-Supply-Chain/';
const FILES=['assessment/report.html','assessment/risk-layers.json','assessment/executive-report.html','data.json','sayari-network.json'];

const clean=s=>String(s==null?'':s).replace(/\s+/g,' ').trim();
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- parsing ---------- */
const bandOf=n=>n>=20?'Critical':n>=15?'Very high':n>=10?'High':n>=5?'Moderate':'Low';
function parseData(texts,DP){
  const [reportHTML,layersJSON,execHTML,dataJSON,netJSON]=texts;
  const doc=new DP().parseFromString(reportHTML,'text/html'), ex=new DP().parseFromString(execHTML,'text/html');
  const layers=JSON.parse(layersJSON), data=JSON.parse(dataJSON), net=JSON.parse(netJSON);
  const cells=tr=>[...tr.children].map(c=>clean(c.textContent));

  const rl={};
  doc.querySelectorAll('table').forEach(t=>{
    const head=t.querySelector('tr'); if(!head) return;
    const h=cells(head), k=h.indexOf('Residual L x I'); if(k<0) return;
    t.querySelectorAll('tr').forEach(tr=>{ const c=cells(tr), m=(c[k]||'').match(/^(\d)\s*x\s*(\d)/); if(m) rl[c[0]]=[+m[1],+m[2]]; });
  });
  const risks=[];
  doc.querySelectorAll('#prio-register tr').forEach(tr=>{
    const c=cells(tr); if(!tr.querySelector('td')) return;
    const res=(c[9]||'').match(/^(\d+)\s*\((.*)\)/)||[], lj=layers[c[1]]||{}, pair=rl[c[1]]||[];
    risks.push({rank:+c[0],id:c[1],cat:c[2],title:c[3],L:+c[4],I:+c[5],score:+c[6],band:c[7],conf:c[8],
      rScore:+res[1],rBand:res[2]||'',rL:pair[0]||null,rI:pair[1]||null,owner:c[10],
      layer:lj.primaryLayer,layerName:lj.primaryLayerName,tier:lj.tier,hitTier:lj.hitTier});
  });

  const findings=[...doc.querySelectorAll('#t7 .card')].map(card=>{
    const h=card.querySelector('h3'), note=h&&h.querySelector('.note');
    const fields=[...card.querySelectorAll('dt')].map(dt=>[clean(dt.textContent),clean(dt.nextElementSibling&&dt.nextElementSibling.textContent)]);
    return {id:(clean(h&&h.textContent).match(/F-\d+/)||[''])[0],risks:clean(note&&note.textContent).replace(/^Risks:\s*/,''),fields};
  }).filter(f=>f.id);

  let treatments=[];
  doc.querySelectorAll('#t8 table').forEach(t=>{
    if(treatments.length) return;
    const rows=[...t.querySelectorAll('tr')];
    if(rows.length&&cells(rows[0]).join('|')==='ID|Action|Accountable|Target')
      treatments=rows.slice(1).map(tr=>{ const c=cells(tr); return {id:c[0],action:c[1],who:c[2],date:c[3]}; });
  });

  const after=(re,tag)=>{
    const h=[...ex.querySelectorAll('h2,h3,h4')].find(x=>re.test(x.textContent)); let n=h&&h.nextElementSibling;
    while(n){ if(tag.test(n.tagName)) return n; const inner=n.querySelector&&n.querySelector(tag.source.replace(/[\^$()]/g,'').split('|')[0]); if(inner) return inner; if(/^H[234]$/.test(n.tagName)) return null; n=n.nextElementSibling; }
    return null;
  };
  const items=el=>el?[...el.querySelectorAll('li')].map(li=>clean(li.textContent)):[];
  const decisions=items(after(/Recommended decisions/i,/^(OL|UL)$/));
  const nextSteps=items(after(/Recommended next steps/i,/^(UL|OL)$/));
  const st=after(/Funding and staffing/i,/^(TABLE)$/);
  const staffing=st?[...st.querySelectorAll('tr')].filter(tr=>tr.querySelector('td')).map(cells):[];

  const org=(data.tiers||[]).find(t=>t.id==='org')||{facts:[]};
  const fact=re=>((org.facts||[]).find(f=>re.test(f.k))||{}).v;

  const dl=card=>{ const f={}; card.querySelectorAll('dt').forEach(dt=>{ const dd=dt.nextElementSibling; if(!dd) return; const l=[...dd.querySelectorAll('li')]; f[clean(dt.textContent)]=l.length?l.map(x=>clean(x.textContent)):clean(dd.textContent); }); return f; };
  const scope={cards:[...doc.querySelectorAll('#t1 .card')].map(c=>{ const l=[...c.querySelectorAll('li')]; return {h:clean(c.querySelector('h3')&&c.querySelector('h3').textContent),items:l.length?l.map(x=>clean(x.textContent)):[clean((c.querySelector('p')||{}).textContent)]}; }),
    dependencies:clean([...doc.querySelectorAll('#t1 .note')].map(n=>n.textContent).find(t=>/^\s*Dependencies/.test(t)))};
  const tableBy=(sel,first)=>{ const t=[...doc.querySelectorAll(sel+' table')].find(t=>cells(t.querySelector('tr')).join('|').startsWith(first)); return t?[...t.querySelectorAll('tr')].filter(r=>r.querySelector('td')).map(cells):[]; };
  const method={likelihood:tableBy('#t2','Score|Label'),
    anchors:tableBy('#t2','Type|Anchors').map(r=>[r[0],...r[1].split(/(?:^|\s)[135]:\s*/).filter(Boolean).map(x=>x.trim().replace(/\.$/,''))]),
    bands:tableBy('#t2','Rating|Score')};
  const plans=[...doc.querySelectorAll('#t4 .card, #treatment-all .card')].map(c=>({id:clean((c.querySelector('.id')||{}).textContent),f:dl(c)})).filter(p=>p.id&&p.f['Proposed action']);
  const audit=[...doc.querySelectorAll('#t6 .card')].map(c=>({area:clean((c.querySelector('h3')||{}).textContent),f:dl(c)})).filter(x=>x.f['Objective']);
  /* worked example: the report's own step table (a value for each of the seven impact types) */
  const exHead=[...doc.querySelectorAll('#t2 h3')].map(h=>clean(h.textContent)).find(t=>/worked example/i.test(t))||'';
  const example={id:(exHead.match(/[A-Z]+-\d+/)||[''])[0],steps:tableBy('#t2','Step|Value|Why')};
  /* register: domain from the summary table, treatment from the all-risks treatment table */
  const dom={}; tableBy('#t3','ID|Domain|Risk').forEach(r=>{ dom[r[0]]=/cyber/i.test(r[1])?'Cyber':r[1]; });
  const treat={}; tableBy('#treatment-all','Risk ID|Decision').forEach(r=>{ treat[r[0]]={decision:r[1],text:r[2],date:r[6]}; });
  risks.forEach(r=>{ r.domain=dom[r.id]||''; const t=treat[r.id]||{}; r.decision=t.decision||''; r.treatment=t.text||''; r.due=t.date||''; });
  const governance=clean([...doc.querySelectorAll('#t4 p')].map(l=>l.textContent).find(t=>/^\s*Reporting line:/.test(t))||'');
  const summary=tableBy('#t4','Risk|Treatment|Owner|Due').map(r=>({id:(r[0].match(/[A-Z]+-\d+/)||[''])[0],name:r[0].replace(/^[A-Z]+-\d+\s*/,''),action:r[1],owner:r[2],due:r[3],measure:r[4],residual:r[5]}));
  const cross={};
  doc.querySelectorAll('#t5 table').forEach(t=>{ if(cells(t.querySelector('tr')||{children:[]}).join('|').indexOf('Risk|Title|ISO')!==0) return;
    t.querySelectorAll('tr').forEach(tr=>{ const td=tr.querySelectorAll('td'); if(td.length<4) return;
      const iso=(td[2].innerHTML.replace(/<[^>]+>/g,' ; ').match(/(?:^|[^\d.])[4-9]\.\d{1,2}(?![\d.])/g)||[]).map(x=>x.replace(/^[^\d]/,''));
      cross[clean(td[0].textContent)]={iso,csf:clean(td[3].textContent).match(/[A-Z]{2}\.[A-Z]{2}/g)||[]}; }); });
  const actions=tableBy('#t7','No.|Risk ID').map(r=>({no:r[0],risk:r[1],finding:r[2],action:r[3],owner:r[4],due:r[5],evidence:r[6]}));
  const deps=[...doc.querySelectorAll('#dependency-register tr')].filter(tr=>tr.querySelector('td')).map(tr=>{ const c=cells(tr), m=(c[6]||'').match(/(\d) x (\d) = (.*?) (\d+)$/)||[];
    return {id:c[0],name:c[1],c:+m[1],s:+m[2],band:m[3]||'',score:+m[4],figure:c[3],why:c[5],risks:c[7],layer:c[8],tier:c[9]}; });

  return {deps,risks,findings,treatments,decisions,nextSteps,staffing,scope,method,plans,audit,example,actions,governance,cross,summary,
    chain:data.chain14.layers.map(l=>({n:l.n,name:l.name,desc:l.desc,choke:!!l.choke})),
    tiers:data.tiers.filter(t=>/^t\d/.test(t.id)).map(t=>({name:t.name,desc:t.desc})),
    conc:data.concentration.map(c=>({item:c.item,share:c.share,label:c.label,grade:c.grade})),
    counts:{regs:data.regs.length,companies:data.companies.length,sources:data.sources.length,nodes:net.nodes.length,links:net.links.length,
      verified:(net.meta||{}).verified,direct:fact(/direct screen/i),both:fact(/supplier and shareholder/i),asOf:data.asOf}};
}

/* ---------- derived ---------- */
function derive(D){
  const R=D.risks, by={}; R.forEach(r=>{ by[r.id]=r; });
  const bands={}; R.forEach(r=>{ bands[r.band]=(bands[r.band]||0)+1; });
  const crit=R.filter(r=>r.band==='Critical');
  const fte=D.staffing.reduce((s,row)=>{ const m=String(row[1]).match(/([\d.]+) FTE for (\d+) months/); return m?s+(+m[1])*(+m[2])/12:s; },0);
  return {by,bands,crit,fte,onlyAI01:crit.length===1&&crit[0].id==='AI-01',deep:R.filter(r=>r.tier==='3+'||r.tier>=3).length};
}
const bandCls=b=>'b-'+String(b).toLowerCase().replace(/[^a-z]/g,'');
const pill=(b,n)=>`<span class="band ${bandCls(b)}">${esc(b)} ${esc(n)}</span>`;
const layerText=r=>typeof r.layer==='number'?`${r.layer} ${String(r.layerName).replace('Model developer: ','')}`:'Cross-cutting';
/* ---------- demos ---------- */
const DEMOS={
  site:{title:'The rest of the site',views:[
    ['Investigation design','investigation.html','Scroll the six sections: scope, technology stack, beyond Tier 1, frameworks, research questions.'],
    ['Methodology','methodology.html','Open one decision record to show how a score is justified, then the gap list.'],
    ['Assessment report','assessment/report.html','Tabs 1 to 9. Tab 3 is the register; tab 8 holds the report’s own slide deck.']]},
  hardware:{title:'Live: hardware teardown',views:[
    ['Hardware','index.html#hardware','Pick a part to turn it over. “Watch the film” starts the teardown; show 60 to 90 seconds, then close.','#filmTop','▶ Start the film']]},
  providers:{title:'Live: providers and network',views:[
    ['Providers','index.html#providers','Scroll the cards by role; point at the “also builds rival models” tags.'],
    ['Network tour','index.html#netlayers','Press “Autonomous demo” (top bar) for the guided network tour; stop after about a minute.','#tourTop','▶ Start the tour']]},
  views:{title:'Live: “Show me the views”',views:[
    ['Chokepoint story','index.html#globe','Press “Show me the views”. Show two or three stops only; the full story is long.','#viewsTour','▶ Start the story']]},
  matrix:{title:'Live: risk dashboard matrix',views:[
    ['Inherent','risk-dashboard.html#view=inherent','Select a cell to list its risks.'],
    ['Residual','risk-dashboard.html#view=residual','These are targets if the 2027 treatments work, not measurements.'],
    ['Movement','risk-dashboard.html#view=movement','Shows how each risk is expected to move.'],
    ['Layer × Tier','risk-dashboard.html#view=layers','Point at the Tier 3+ column: only the minerals and materials risk (TPS-08) is that deep.']]},
  risk:{title:'Live: one risk record',views:[
    ['CYB-03 record','risk-dashboard.html#risk=CYB-03','Show the statement, rating rationale, treatment and evidence needed.']]},
  audit:{title:'Live: audit findings',views:[
    ['Findings and actions','risk-dashboard.html#page=audit','Scroll one finding, then the corrective action list and the due-date timeline.']]},
  incidents:{title:'Live: incident heatmap',views:[
    ['Heatmap','incidents.html','Select a cell to list its records. Then scroll to “Is four clusters justified?”.']]}
};
const demoShell=(key,staticHTML)=>`<div class="demo" data-demo="${key}">
  <div class="tools"><span class="chip">${esc(DEMOS[key].title)}</span></div>
  <div class="tools">${DEMOS[key].views.map((v,i)=>`<button type="button" data-load="${i}">${DEMOS[key].views.length>1?esc(v[0]):'Load live demo'}</button>`).join('')}
    <button type="button" data-start hidden></button><button type="button" data-expand>Expand (E)</button><button type="button" data-close hidden>Close</button><a data-open href="${esc(DEMOS[key].views[0][1])}" target="_blank" rel="noopener">New tab ↗</a></div>
  <div class="screen"><div class="static">${staticHTML}</div></div>
  <p class="hint">${esc(DEMOS[key].views[0][2])}</p></div>`;
/* a demo that opens over the whole slide */
const demoOverlay=(key,label)=>({btn:`<button type="button" data-overlay="${key}">${esc(label)}</button>`,
  box:demoShell(key,'<p>The live page appears here. If it does not load, close and carry on: the slide holds the same facts.</p>').replace('class="demo"','class="demo overlay"')});

/* ---------- slides ---------- */
/* ISO/IEC 27001:2022 Annex A control -> CSF 2.0 categories that reference it, from NIST's CSF 2.0 Reference Tool export */
const XW=/*XW*/{"5.20":["GV.OC","GV.OV","GV.SC","ID.RA"],"5.31":["GV.OC","GV.PO","GV.SC"],"5.3":["GV.OC","GV.RR","GV.PO","PR.AA","PR.DS"],"5.8":["GV.OC","ID.AM"],"5.1":["GV.RM","GV.PO","GV.OV","GV.SC","PR.AA","PR.DS"],"5.19":["GV.RM","GV.OV","GV.SC","ID.AM","ID.RA","ID.IM"],"5.2":["GV.RR","GV.SC","PR.AT"],"5.4":["GV.RR","GV.SC"],"6.6":["GV.RR","PR.IR"],"6.1":["GV.RR","GV.PO","PR.DS"],"6.2":["GV.RR","GV.PO","PR.DS"],"6.3":["GV.RR","PR.AT"],"6.4":["GV.RR","GV.PO"],"6.5":["GV.RR","GV.PO","PR.DS"],"6.7":["GV.RR","GV.PO"],"6.8":["GV.RR","GV.PO","RS.MA"],"5.36":["GV.PO","GV.OV"],"5.37":["GV.PO"],"5.32":["GV.PO"],"5.34":["GV.PO"],"5.5":["GV.OV"],"5.6":["GV.OV"],"5.24":["GV.OV","ID.IM","DE.AE","RS.MA"],"5.27":["GV.OV","ID.IM","RS.MA","RS.AN","RC.RP"],"5.35":["GV.OV","ID.IM"],"8.30":["GV.OV"],"8.32":["GV.OV","ID.RA"],"8.34":["GV.OV"],"5.21":["GV.SC"],"5.22":["GV.SC","ID.AM","ID.RA","DE.CM"],"5.26":["GV.SC","ID.IM","DE.AE","RS.MA","RS.AN","RS.CO","RS.MI","RC.RP"],"5.9":["ID.AM","PR.PS"],"5.12":["ID.AM","PR.DS"],"5.13":["ID.AM","PR.DS"],"5.14":["ID.AM","PR.AA","PR.DS"],"8.20":["ID.AM","PR.DS","PR.IR"],"8.21":["ID.AM","PR.IR"],"8.22":["ID.AM","PR.DS","PR.IR"],"7.10":["ID.AM","PR.DS"],"7.13":["ID.AM","PR.IR"],"7.14":["ID.AM","PR.IR"],"5.11":["ID.AM"],"8.8":["ID.RA","PR.DS","PR.PS"],"5.7":["ID.RA","DE.AE"],"8.16":["ID.RA","DE.CM","DE.AE"],"5.15":["PR.AA","PR.DS"],"5.18":["PR.AA"],"8.2":["PR.AA","PR.DS"],"8.3":["PR.AA","PR.DS"],"8.5":["PR.AA","PR.PS"],"5.16":["PR.AA"],"5.17":["PR.AA"],"8.18":["PR.AA"],"8.4":["PR.AA","PR.DS"],"7.1":["PR.AA"],"7.2":["PR.AA"],"7.3":["PR.AA"],"7.4":["PR.AA","DE.CM"],"7.12":["PR.AA","PR.IR"],"5.33":["PR.DS"],"5.10":["PR.DS"],"7.7":["PR.DS","PR.IR"],"8.7":["PR.DS","PR.PS"],"8.17":["PR.DS","PR.PS","PR.IR"],"8.19":["PR.DS","PR.PS"],"8.26":["PR.DS","PR.PS"],"7.9":["PR.DS"],"8.10":["PR.DS"],"8.11":["PR.DS"],"8.12":["PR.DS"],"8.13":["PR.DS","RC.RP"],"8.33":["PR.DS"],"8.24":["PR.DS"],"5.23":["PR.DS"],"8.9":["PR.PS"],"8.14":["PR.PS","PR.IR"],"8.1":["PR.PS"],"8.15":["PR.PS","DE.CM","DE.AE"],"8.25":["PR.PS"],"8.28":["PR.PS"],"8.29":["PR.PS"],"8.31":["PR.PS"],"8.27":["PR.IR"],"8.23":["PR.IR"],"7.5":["PR.IR"],"7.6":["PR.IR"],"7.8":["PR.IR"],"7.11":["PR.IR"],"5.29":["PR.IR","RC.RP"],"8.6":["PR.IR","DE.CM"],"5.25":["DE.AE","RS.MA","RS.AN"],"5.28":["RS.MA","RS.AN","RC.CO"],"5.30":["RC.RP"]};
const XW_URL='https://csrc.nist.gov/extensions/nudp/services/json/csf/download?olirids=all';
const MEANING={'5.10':'Rules for acceptable use','5.15':'Who may access what','5.19':'Security in supplier relationships','5.20':'Security terms in supplier contracts','5.21':'Risk in the ICT supply chain','5.29':'Keep security during disruption','5.30':'ICT ready to continue the business','5.31':'Meet legal and contract duties','8.2':'Limit privileged rights','8.3':'Restrict access to information','8.5':'Secure sign-in','8.8':'Find and fix vulnerabilities','8.12':'Stop data leaking out','8.15':'Keep logs','8.16':'Watch for unusual activity','8.18':'Control powerful utility programs','8.19':'Control software installation','8.22':'Separate networks','8.25':'Secure development life cycle','8.26':'Security requirements for applications','8.28':'Secure coding','8.29':'Security testing before acceptance','8.32':'Controlled change',
  'GV.OC':'Govern: organisational context','GV.SC':'Govern: supply chain risk management','PR.AA':'Protect: identity and access','PR.DS':'Protect: data security','PR.PS':'Protect: platform security','PR.IR':'Protect: infrastructure resilience','DE.CM':'Detect: continuous monitoring','DE.AE':'Detect: adverse event analysis','ID.RA':'Identify: risk assessment'};
const FUNC={GV:'Govern',ID:'Identify',PR:'Protect',DE:'Detect',RS:'Respond',RC:'Recover'};
const supported=(code,cats)=>(XW[code]||[]).some(c=>cats.indexOf(c)>=0);
const DOMAINS=['Enterprise / governance','Cyber','Physical','Insider','Third-party / supply chain'];
/* shown on the two register slides: ranks 1 to 7, plus the two highest-ranked risks of every domain */
function registerSet(D){
  const rank=D.risks.slice().sort((a,b)=>a.rank-b.rank), pick=new Set(rank.slice(0,7).map(r=>r.id));
  DOMAINS.forEach(d=>rank.filter(r=>r.domain===d).slice(0,2).forEach(r=>pick.add(r.id)));
  ['TPS-07','TPS-08'].forEach(id=>{ if(rank.some(r=>r.id===id)) pick.add(id); });
  return rank.filter(r=>pick.has(r.id));
}
/* an audience question: the answer stays out of sight until Reveal (and is printed) */
function question(q){
  const input=q.range?`<div class="qrange"><input type="range" min="${q.range.min}" max="${q.range.max}" step="${q.range.step}" value="${q.range.start}" data-def="${q.range.start}" aria-label="Your guess, in trillions of US dollars"><output>$${q.range.start.toFixed(2)} trillion</output></div>`
    :`<div class="qchoices">${q.choices.map((c,i)=>`<button type="button" data-choice="${i}" aria-pressed="false"${i===q.right?' data-right':''}>${esc(c)}</button>`).join('')}</div>`;
  return `<p class="kicker">Question for the room</p><h2 class="qtext">${esc(q.q)}</h2>
  <div class="q">${input}
    <div class="openrow"><button type="button" class="primary" data-reveal>Reveal answer (R)</button><button type="button" data-timer>Start 20 s countdown</button><span class="clock" aria-live="polite"></span></div>
    <div class="answer" aria-live="polite"><p class="a">${q.a}</p>${q.range?'<p class="yours"></p>':''}<p><b class="ice">Why it matters:</b> ${esc(q.why)}</p><p class="src"><b class="amber">Evidence:</b> ${esc(q.src)}</p></div>
  </div>`;
}
function matrix(D,which){
  /* empty columns and rows are narrowed so the occupied cells have room */
  const L_=which==='inherent'?'L':'rL', I_=which==='inherent'?'I':'rI';
  const cols=[1,2,3,4,5].map(i=>D.risks.some(r=>r[I_]===i)?'minmax(0,1.5fr)':'minmax(0,.55fr)').join(' ');
  const rows=[5,4,3,2,1].map(l=>D.risks.some(r=>r[L_]===l)?'minmax(var(--rowmin),auto)':'40px').join(' ');
  let h=`<div class="mx" style="--cols:${cols};grid-template-rows:${rows} 24px">`;
  for(let L=5;L>=1;L--){
    h+=`<div class="ax">L${L}</div>`;
    for(let I=1;I<=5;I++){
      const here=D.risks.filter(r=>which==='inherent'?r.L===L&&r.I===I:r.rL===L&&r.rI===I);
      h+=`<div class="cell c-${bandOf(L*I).toLowerCase().replace(' ','')}" data-l="${L}" data-i="${I}"><small>${L*I}</small>${here.map((r,k)=>`<span style="--d:${(which==='inherent'?0:14)+(5-L)*3+k}" title="${esc(r.title)}">${esc(r.id)}</span>`).join('')}</div>`;
    }
  }
  return h+'<div></div>'+[1,2,3,4,5].map(i=>`<div class="ax">I${i}</div>`).join('')+'</div>';
}
function slides(D,state){
  const X=derive(D), by=X.by, N=D.risks.length;
  const src=state.live?'Read live from assessment/report.html.':`Saved copy of assessment/report.html at commit ${esc(D.commit||'unknown')}.`;
  const SECTIONS=['Scope and context','Risk method','Register and matrix','Treatment plan','Framework alignment','Audit programme','Findings and actions','Executive report'];
  const marker=n=>n?`<div class="sec" aria-label="Section ${n} of ${SECTIONS.length}: ${esc(SECTIONS[n-1])}">${SECTIONS.map((s,i)=>`<span${i===n-1?' class="on"':''}>${i+1}${i===n-1?' · '+esc(s):''}</span>`).join('')}</div>`:'';
  const S=[];
  const add=(sec,title,notes,html)=>S.push({sec,title,notes,html:marker(sec)+html});
  const head=(k,h)=>`<p class="kicker">${esc(k)}</p><h2>${h}</h2>`;
  const rank=D.risks.slice().sort((a,b)=>a.rank-b.rank);
  const five=D.treatments.map(t=>t.id);
  const plan=id=>D.plans.find(p=>p.id===id)||{f:{}};
  const sc=k=>D.scope.cards.find(c=>c.h.toLowerCase().startsWith(k))||{items:[]};
  const count=b=>X.bands[b]||0;
  const li=a=>`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
  const noSite=s=>String(s).replace(/\s*\((?:site|trust_sub|Stripe, Intercom subprocessors; trust_sub)[^)]*\)/g,'').replace(/\s*\([^)]*(?:trust_sub|fmacAnth)[^)]*\)/g,'').replace(/,\s*fmacAnth/g,'').replace(/, site source a_ipo/g,'');

  add(0,'Title','Say who this is for and that it is independent academic work from public records. Right arrow to start.',
  `<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:22px">
    <p class="kicker rise">Briefing for national and international cyber organisations</p>
    <h1 class="rise" style="--d:1">Anthropic: Supply Chain, Third-Party and Integrated Risk Assessment</h1>
    <p class="rise" style="--d:2;font-size:26px;max-width:1040px">Scope, method, register, treatment, audit and decisions, with the cyber organisations and frameworks that bear on the case.</p>
    <p class="rise" style="--d:3;font:600 28px var(--display)">Carolina de Almeida Pernambuco Moron · December 2026</p>
  </div>
  <p class="foot"><b>Independent academic work, not affiliated with or endorsed by Anthropic or any organisation named in it.</b> Public records only. Anthropic’s internal controls are unverified. Audit findings in this deck are simulated.</p>`);

  add(0,'Question: what was the IPO valuation?','Drag the slider (arrow keys work), take two guesses, press R. Say valuation is not the money raised.',
  question({q:'What was Anthropic worth at its initial public offering in November 2026?',range:{min:0.1,max:3,step:0.05,start:0.5},
    a:'<b>About $1.5 trillion</b>, fully diluted, at the $83 offer price (press). That is not the money raised: about $81.3 billion at pricing, about $93.5 billion with the underwriters’ option, about $119.5 billion with a private placement.',
    why:'Company size sets the scale of financial impact, market scrutiny and the stakes of a confidence shock (GOV-02).',
    src:'Price and amounts raised: anthropic.com/news/ipo-close (disclosed, D). Valuation: TechCrunch, 18 November 2026 (press, R). The company announcement states no valuation and the prospectus was not opened; other bases give other figures.'}));

  const deps=D.deps||[], depBand=b=>deps.filter(d=>d.band===b), depBy=id=>deps.find(d=>d.id===id)||{};
  const ds=id=>depBy(id).score, ai=by['AI-01']||{};
  const POINTS=[
    ['Anthropic obtains its computing capacity mainly by contracting with cloud and data-centre providers.',
     'Largest recorded commitment: Amazon Web Services, over $100 billion across ten years (company disclosure; TPS-06).','Dependencies, assumptions, exclusions'],
    ['Anthropic’s supply chain depends critically on a few suppliers and countries for chips, equipment and materials.',
     `Structural dependency, out of 25: Taiwan foundry and packaging ${ds('DEP-01')}, EUV lithography ${ds('DEP-02')}, substrate film ${ds('DEP-04')}, gallium ${ds('DEP-05')} (Critical); HBM memory ${ds('DEP-03')} (${depBy('DEP-03').band}); NVIDIA accelerators ${ds('DEP-10')} (${depBy('DEP-10').band}).`,'Critical dependencies'],
    ['The strategic investors that bought into the private placement alongside the IPO are Anthropic’s suppliers, and some of them are also its competitors.',
     'AMD, Broadcom, Google, Micron, Microsoft, NVIDIA, TSMC Partners (anthropic.com/news/ipo-close). Google and Microsoft develop competing AI models, as does Amazon, a holder of notes and shares.','Investors that are also suppliers'],
    ['Government action can suspend access to Anthropic’s models and services.',
     'June 2026: after a US export directive, two models were suspended for 18 days (register risk GOV-01).','Treatment plan: top five'],
    ['Anthropic reports that other developers collect Claude’s outputs to train their own models, against its terms.',
     `AI-01 scores ${ai.band} ${ai.score} on likelihood × impact. Supplier dependencies are rated Critical on a separate measure (point 2).`,'Register and matrices']];
  add(0,'The five major points','One sentence and one piece of evidence each. Say that two measures are used: likelihood × impact for risks, concentration × substitution difficulty for dependencies. Point 4: the company says access was restored from 1 July.',
  `${head('The five major points','Five conclusions')}
  <ol class="five">${POINTS.map((t,i)=>`<li class="rise" style="--d:${i}"><b class="n">${i+1}</b><span><span class="t">${esc(t[0])}</span><span class="ev">${esc(t[1])}</span></span><button type="button" data-gotitle="${esc(t[2])}" aria-label="Show the slide for point ${i+1}">Show</button></li>`).join('')}</ol>
  <p class="foot">Sources: assessment report tab 3 (register and dependencies); <a href="https://www.anthropic.com/news/redeploying-fable-5" target="_blank" rel="noopener">anthropic.com/news/redeploying-fable-5</a> (point 4, company disclosure). ${src}</p>`);

  add(0,'Critical dependencies','Read the four Critical rows. Say concentration times substitution difficulty, that it is a measure proposed here (not NIST or ISO), and that it changes no likelihood or impact score. NVIDIA designs chips; TSMC fabricates them. NVIDIA rates Moderate because the records show other chip families and no market share figure for NVIDIA.',
  `${head('Critical dependencies · structural dependency',`${depBand('Critical').length} supplier dependencies are Critical`)}
  <div class="tw"><table class="deps-t"><tr><th>Dependency</th><th>Concentration × substitution</th><th>Rating</th><th>Linked risks</th><th>Layer · tier</th></tr>
  ${deps.slice().sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id)).map((d,i)=>`<tr class="rise" style="--d:${i*.4}" data-dep="${esc(d.id)}"><td>${esc(d.name)}</td><td>${d.c} × ${d.s} = ${d.score}</td><td>${pill(d.band,d.score)}</td><td>${esc(d.risks.replace('None in the register for concentration','none (gap)').replace('None in the register','none (gap)'))}</td><td>${esc(d.layer.replace(/(\d+) [^;]+/g,'$1').replace(/;/g,','))} · ${esc(d.tier.replace(/Tier /g,'T'))}</td></tr>`).join('')}</table></div>
  <p class="foot">Concentration (1–5) × substitution difficulty (1–5); same five bands as risk. A proposed analytical measure, not NIST or ISO, and not likelihood × impact. Assessment judgement; figures, grades and sources in report tab 3. ${src}</p>`);

  add(0,'Investors that are also suppliers','Name the seven in the placement, then Amazon separately. Do not say they hold most of the IPO: who bought the public shares is not in the records. Series G and H participants are mostly financial investors.',
  `${head('Suppliers, investors and competitors','Strategic investors in the private placement are also suppliers')}
  <div class="tw"><table class="inv"><tr><th>Investor</th><th>Supply role in the records</th><th>Holding recorded</th><th>Develops competing models</th></tr>
  ${[['Google','Cloud compute and TPU capacity; reseller','Private placement','Yes (Anthropic filing)'],['Microsoft','Azure compute; reseller','Private placement','Yes (Anthropic filing)'],['NVIDIA','Chips reach Anthropic through cloud providers; design collaboration','Private placement','Not stated in the records'],['AMD','Hardware framework agreement, first capacity 2027','Private placement','Not stated in the records'],['Broadcom','Leases of TPU-based accelerators','Private placement','Not stated in the records'],['Micron','Memory, two tiers down','Private placement','Not stated in the records'],['TSMC (TSMC Partners)','Chip fabrication, further down the chain','Private placement','Not stated in the records'],['Amazon','AWS, largest recorded supplier; reseller','Convertible notes and non-voting stock','Yes (Anthropic filing)']]
    .map((r,i)=>`<tr class="rise" style="--d:${i*.4}">${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>
  <p class="small">Private placement: Class N non-voting stock, closed with the IPO. Who bought the public IPO shares is not in the records. Related risks: TPS-03, TPS-06.</p>
  <p class="foot">Sources: <a href="https://www.anthropic.com/news/ipo-close" target="_blank" rel="noopener">anthropic.com/news/ipo-close</a> (placement list); prospectus 424B4 as recorded, not opened (Amazon); <a href="https://www.sec.gov/Archives/edgar/data/2130357/000162828026072953/anthropicpbc-fwpauswrapcap.htm" target="_blank" rel="noopener">Anthropic filing</a> (competing models).</p>`);

  const card=(h,body,d)=>`<div class="panel small rise" style="--d:${d}"><h3>${esc(h)}</h3>${body}</div>`;
  add(1,'Scope and organisational context','Scope statement, services, information, processes. Say that locations and team structure are not verified.',
  `${head('Scope · proposed information security management system',`In scope: training and serving the models, and the suppliers behind them`)}
  <div class="body three">
    <div class="stack">${card('Services',li(sc('services').items.map(x=>noSite(x).replace(/\.$/,''))),0)}${card('Information',li(sc('information').items.map(x=>noSite(x).replace(/ \([^)]*\)/,'').replace(/\.$/,''))),1)}</div>
    <div class="stack">${card('Critical processes',li(sc('critical').items.map(x=>x.replace(/\.$/,''))),2)}</div>
    <div class="stack">${card('Stakeholders',`<p>Internal: CEO, CFO, General Counsel, CISO, CHRO, infrastructure and procurement heads. External: clouds, chip suppliers, investors, regulators, customers, staff and contractors.</p>`,3)}${card('Teams',`<p>By function only: security, infrastructure, trust and safety, legal, procurement and trade compliance, support. No structure verified.</p>`,4)}${card('Locations',`<p>In scope: every site or cloud region holding weights, evaluation environments or customer data. Which sites: not verified.</p>`,5)}</div>
  </div>
  <p class="foot">A proposed ISMS scope (ISO/IEC 27001:2022 clause 4.3), not a certification. Tab 1 maps each process to dependencies, team and risks. ${src}</p>`);

  add(1,'Question: how many layers in the supply chain?','Click a choice for the room, press R. Then show the chain.',
  question({q:'How many layers do you think Anthropic’s supply chain has, from the ground to the user?',choices:['5','9','14','There is no single number'],right:3,
    a:'<b>There is no single number.</b> This deck draws 14, but that is a model choice. The site holds three different 14-layer models, and they do not match layer for layer.',
    why:'A risk placed “at layer 9” only means something once the model is named; an empty layer is not a safe layer.',
    src:'The site’s hardware research page compares the three models (this project’s own judgement); the grid used here comes from the course deck.'}));

  const hw=demoOverlay('hardware','Hardware'), pv=demoOverlay('providers','Providers'), vw=demoOverlay('views','Chokepoint story');
  add(1,'Dependencies, assumptions, exclusions','Chain, dependencies, then assumptions and exclusions with reasons. Buttons open optional demos; Esc closes.',
  `${head('Dependencies · assumptions · exclusions','Compute is rented, and the physical chokepoints sit several layers down')}
  <div class="body deps">
    <div class="stack">
      <div class="layers">${D.chain.map(l=>`<div class="lay${l.choke?' choke':''}${l.n===13?' own':''}"><b>${l.n}</b><span>${esc(l.name.replace('Model developer: ',''))}</span></div>`).join('')}</div>
      <p class="small">Red = chokepoint layer; packaging about 90% concentrated (R).</p>
      <div class="panel small"><h3>Dependencies</h3><p>AWS (largest), Google Cloud, Azure, Fluidstack, CoreWeave; NVIDIA, AMD, Broadcom; TSMC in Taiwan; listed subprocessors.</p></div>
    </div>
    <div class="stack">
      <div class="panel small rise" style="--d:2"><h3>Assumptions</h3>${li(['The public record is the evidence base (December 2026).','Site evidence grades are taken as stated.','Supplier and ownership links are not checked against contracts.'])}</div>
      <div class="panel small warn rise" style="--d:3"><h3>Exclusions and why</h3>${li(['Anthropic’s internal systems and records: no access.','Individual people: privacy; roles are scored.','Customer systems and devices: outside its control.','Office physical security: not in the record.'])}</div>
      <div class="panel small rise" style="--d:4"><p><b class="amber">Sanctions:</b> no direct flag on Anthropic’s record is not zero exposure. Connected suppliers carry record matches that need verification; they are not findings.</p></div>
      <div class="openrow">${hw.btn}${pv.btn}${vw.btn}</div>
    </div>
  </div>
  <p class="foot">Chain after the course deck; shares as graded on the site (R press, E estimate). ${src}</p>${hw.box}${pv.box}${vw.box}`);

  add(1,'Question: rare earths in the hardware?','Click a choice, press R. Say what counts as a rare earth and that no bill of materials exists.',
  question({q:'Of the 17 rare earth elements, how many does our research record in the hardware behind AI systems?',choices:['2','7','All 17','No idea: count the parts'],right:1,
    a:'<b>Seven.</b> Neodymium, praseodymium, dysprosium, terbium (magnets in motors, fans, drives); cerium (wafer polishing); lanthanum and yttrium (coatings in etch chambers). Hafnium is not one. No public bill of materials exists, so there is no count of components.',
    why:'Rare earths sit far down the chain, where export controls can bite and Anthropic has no direct contract.',
    src:'17 = 15 lanthanides plus scandium and yttrium (Wikipedia, secondary). Magnet and polishing chemistry: sourced; the lanthanum and yttrium use and the wafer application of cerium: document claims, not verified. Industry hardware, not confirmed for Anthropic.'}));

  const orgTable=rows=>`<div class="tw"><table class="orgs"><tr><th>Organisation</th><th>What it does</th><th>Contribution to this assessment</th></tr>
    ${rows.map((r,i)=>`<tr class="rise" style="--d:${i}"><td class="id">${esc(r[0])}<small>${esc(r[1])}</small></td><td>${esc(r[2])}</td><td><span class="chip ${r[3]==='Used'?'used':''}">${esc(r[3])}</span> ${esc(r[4])}</td></tr>`).join('')}</table></div>`;
  add(1,'National cyber organisations','Say what is national, then separate what I used from what I only propose. Do not imply endorsement.',
  `${head('Organisational context · national cyber organisations','National bodies set guidance and receive warnings')}
  ${orgTable([
    ['NIST','National · USA, Department of Commerce','Standards and measurement body; publishes the Cybersecurity Framework, SP 800 guidance and the AI Risk Management Framework.','Used','CSF 2.0 categories mapped to the risks; AI 600-1 (generative AI profile) cited for AI risks.'],
    ['CISA','National · USA','Leads the national effort to understand, manage and reduce risk to cyber and physical infrastructure.','Reading','Listed as background reading. Proposed: advisory source for CYB-03 and CYB-04, and an incident reporting contact.'],
    ['NCSC','National · UK, part of GCHQ','The UK’s technical authority for cyber security: guidance and incident support.','Proposed','Not used in scoring. Proposed: second reference on supply chain and cloud guidance.'],
    ['MITRE','US organisation, used worldwide','Maintains the ATT&CK and ATLAS knowledge bases of adversary tactics and techniques.','Used','ATLAS technique and case study IDs on the AI risks. ATT&CK not applied.']])}
  <div class="panel small"><b class="ice">What a national body can take from this:</b> a concentrated AI supply chain, flagged supplier record matches that need verification, and an export directive recorded as an availability event.</div>
  <p class="foot">Mandates checked December 2026: nist.gov; cisa.gov/about; ncsc.gov.uk (“What we do”); attack.mitre.org; atlas.mitre.org (search listing).</p>`);

  add(1,'International and regional organisations','One line each. Stress that most are context or next steps, not inputs to the scores.',
  `${head('Organisational context · international and regional','International bodies give common standards, language and channels')}
  ${orgTable([
    ['ISO/IEC JTC 1/SC 27','International standards','Committee for information security, cybersecurity and privacy standards, including 27001 and 27005.','Used','27001 clauses and Annex A as criteria; method adapted from 27005-style practice.'],
    ['ENISA','Regional · European Union','EU cybersecurity agency: certification, cross-border incidents. Mandate revision proposed January 2026.','Proposed','Reference for EU supplier and incident duties; not assessed here.'],
    ['ITU','International · UN agency','Helps states build cybersecurity strategy and response teams; Global Cybersecurity Index; standards.','Context','Not used. Country-level view, not company risk.'],
    ['UN Global Mechanism','International · states','Permanent UN forum on ICT security, successor to the 2021–2025 working group; thematic groups 7–11 December 2026.','Context','Setting for state action such as GOV-01; supply chain and AI threats.'],
    ['FIRST','International · response teams','Coordination and shared language among incident response teams; maintains CVSS and EPSS.','Proposed','CVSS and EPSS to test likelihood for dependency risk (CYB-03).'],
    ['INTERPOL','International · police','Supports police in 196 member countries, including against cybercrime.','Proposed','Possible referral route (through national police) in the AI-01 legal route.'],
    ['OECD','International · policy','Recommendation on digital security risk management; AI Incidents and Hazards Monitor.','Proposed','Outside check on AI incident likelihood. Not used.']])}
  <p class="foot">Checked December 2026: itu.int; meetings.unoda.org (A/RES/80/16); digital-strategy.ec.europa.eu; first.org. ISO, INTERPOL and OECD: official pages seen in search listings only.</p>`);

  const fw=[
    ['ISO/IEC 27001:2022','ISO and IEC','Clauses 4.3, 6.1.2, 6.1.3, 9.2; Annex A controls as criteria','No certification, conformity audit or full statement of applicability'],
    ['ISO/IEC 27005:2022','ISO and IEC','Scales and bands adapted from 27005-style practice','Not followed clause by clause'],
    ['NIST CSF 2.0','NIST (USA)','Function and category for each risk','No profiles or tiers; official mapping not used to build the crosswalk'],
    ['NIST SP 800-30 Rev. 1','NIST (USA)','Not used','Risk assessment guide (2012): its process and tables not applied'],
    ['NIST SP 800-161 Rev. 1','NIST (USA)','Not used','Supply chain risk practices: the obvious next check for supplier risks'],
    ['NIST AI RMF 1.0 · AI 600-1','NIST (USA)','AI 600-1 profile cited (2.9, MS-2.7-007)','The RMF’s Govern, Map, Measure, Manage not run; RMF under revision'],
    ['MITRE ATLAS','MITRE','Technique IDs for AI risks','Cited data v5.6.0 is marked deprecated: IDs need checking'],
    ['MITRE ATT&CK','MITRE','Not used','No technique mapping for the general cyber risks']];
  add(2,'Frameworks','Say the one sentence at the bottom twice. Be open about what was not applied.',
  `${head('Frameworks · who publishes, what was used','A mapping is a navigation aid, not proof of conformity')}
  <div class="tw"><table class="fw"><tr><th>Framework</th><th>Publisher</th><th>Used here for</th><th>Not applied</th></tr>
  ${fw.map((r,i)=>`<tr class="rise" style="--d:${i}"><td class="id">${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td class="no">${esc(r[3])}</td></tr>`).join('')}</table></div>
  <p class="foot">Publication status checked December 2026: nist.gov, csrc.nist.gov, iso.org (search listing). “Used” means cited in the assessment report. The organisation is not certified.</p>`);

  const steps=[
    ['Set the scope','Services, information, processes and suppliers.','So every risk ties to something that matters.'],
    ['State each risk','Cause, event, consequence; one type, one owner role.','So it can be tested and treated.'],
    ['Score likelihood, 1 to 5','Frequency anchors: how often, on what evidence.','So two assessors can argue from the same definitions.'],
    ['Score impact, 1 to 5','Seven impact types; the highest one is the impact.','Averaging would hide one severe harm among mild ones.'],
    ['Multiply, band and rank','Score = L × I, from 1 to 25; five bands.','Simple, visible, and each band has a required response.'],
    ['Treat and re-score','Action, owner, date, test; residual L × I.','So the expected benefit is stated and can be checked.'],
    ['Approve and review','Approver and review rhythm follow the band.','So bigger risks reach more senior decision makers.']];
  add(2,'Method, step by step','Go slowly. Say the why for each step; the examiner is looking for it.',
  `${head('Risk method · seven steps','How a risk gets its score, and why each choice')}
  <div class="tw"><table class="steps"><tr><th>Step</th><th>What I did</th><th>Why</th></tr>
  ${steps.map((s,i)=>`<tr class="rise" style="--d:${i}"><td class="id">${i+1} · ${esc(s[0])}</td><td>${esc(s[1])}</td><td class="ice">${esc(s[2])}</td></tr>`).join('')}</table></div>
  <p class="foot">Ties are ordered by score, then impact, then residual score, then risk ID. Scales are this assessment’s own, not a published standard’s. ${src}</p>`);

  add(2,'Likelihood and impact scales','Read the five likelihood words, then two anchor rows. Levels 2 and 4 sit between the anchors.',
  `${head('Risk method · the two scales','Likelihood asks how often; impact asks how badly')}
  <div class="scale">${D.method.likelihood.map((r,i)=>`<div class="panel rise" style="--d:${i}"><b>L${esc(r[0])} ${esc(r[1])}</b><p>${esc(r[2])}</p></div>`).join('')}</div>
  <div class="tw"><table class="anchors"><tr><th>Impact type</th><th>1 · Negligible</th><th>3 · Material</th><th>5 · Severe</th></tr>
  ${D.method.anchors.map(a=>`<tr><td class="id">${esc(a[0].replace(/ \(.\)$/,'').replace(' and contractual',''))}</td>${a.slice(1).map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</table></div>
  <p class="foot">Impact = the highest of the seven. 2 and 4 lie between the anchors; “contractual” is part of the legal row. ${src}</p>`);

  const med=D.risks.filter(r=>r.conf==='Medium').length, low=D.risks.filter(r=>r.conf==='Low').length;
  add(2,'Score, bands, residual, escalation, confidence','Formula, then bands, then inherent against residual, then who approves.',
  `${head('Risk method · score, bands and approval','Score = likelihood × impact, and the band decides who must act')}
  <div class="tw"><table><tr><th>Band</th><th>Score</th><th>Required response and approval</th></tr>
  ${D.method.bands.map(b=>`<tr><td><span class="band ${bandCls(b[0])}">${esc(b[0])}</span></td><td class="id">${esc(b[1])}</td><td>${esc(b[2])}</td></tr>`).join('')}</table></div>
  <div class="body three">
    <div class="panel small rise"><h3>Inherent and residual</h3><p><b class="ice">Inherent</b>: the position before the proposed treatment.</p><p><b class="ice">Residual</b>: the expected position if the treatment works. It is a target, not a measurement.</p></div>
    <div class="panel small rise" style="--d:2"><h3>Escalate when</h3>${li(['Score 15 or more, inherent or residual','A sanctions-adjacent supplier link','An unverified watchlist path','Impact 5, whatever the likelihood','No named owner, or a date has passed'])}</div>
    <div class="panel small warn rise" style="--d:4"><h3>Evidence confidence and limits</h3><p>Medium: ${med} risks. Low: ${low}. High: none, because no internal evidence or test was examined.</p><p>The scales are ordinal: 16 is not “twice” 8. Scores are judgements, not calibrated.</p></div>
  </div>
  <p class="foot">Approver follows the residual band: Low, department head; Moderate, function head and CISO; High, executive risk committee; Very high or Critical, CEO and board. Impact-5 residual: CEO and board; sanctions link: General Counsel and committee. ${src}</p>`);

  const a=by[D.example.id]||rank[0], exSteps=D.example.steps;
  const types=exSteps.slice(0,7), step=k=>exSteps.find(r=>r[0].indexOf(k)===0)||['','',''];
  const rk=demoOverlay('risk',`Open the ${a.id} record`);
  add(2,`Worked example: ${a.id}`,'The most important method slide. Read the seven values, take the highest, then say why likelihood is what it is.',
  `${head(`Worked example · how the score is calculated · ${a.id}`,esc(a.title))}
  <div class="body example">
    <div class="tw"><table class="calcsteps"><tr><th>Impact type</th><th>Value</th><th>Why</th></tr>
    ${types.map((r,i)=>`<tr class="rise${+r[1]===a.I?' top':''}" style="--d:${i}"><td class="id">${esc(r[0])}</td><td class="id">${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</table></div>
    <div class="stack">
      <div class="panel small rise" style="--d:7"><h3>Impact = ${esc(step('Impact')[1])}</h3><p>The highest of the seven, never the average.</p></div>
      <div class="panel small rise" style="--d:8"><h3>Likelihood = ${esc(step('Likelihood')[1])}</h3><p>${esc(step('Likelihood')[2])}</p></div>
      <div class="panel hot rise calc" style="--d:9"><p>${a.L} × ${a.I} = <b>${a.score}</b> ${pill(a.band,'inherent')}</p></div>
      <div class="panel rise calc" style="--d:10"><p>${a.rL} × ${a.rI} = <b>${a.rScore}</b> ${pill(a.rBand,'residual')}</p><p class="small">If the treatment works: likelihood falls, impact stays.</p></div>
      <div class="openrow">${rk.btn}<span class="small">Confidence: ${esc(a.conf)}</span></div>
    </div>
  </div>
  <p class="foot">The values by impact type are assessment judgements set out to show the calculation; they are not measurements. ${src}</p>${rk.box}`);

  add(3,'Question: how many risks are Critical?','Show of hands for each choice, press R.',
  question({q:`Of the ${N} risks in the register, how many are rated Critical on likelihood × impact before treatment?`,choices:['1','5','11',String(N)],right:['1','5','11',String(N)].indexOf(String(count('Critical'))),
    a:`<b>${count('Critical')}</b>: ${D.risks.filter(r=>r.band==='Critical').map(r=>esc(r.id+', '+r.title)).join('; ')}. Another ${count('Very high')} are Very high. Separately, ${depBand('Critical').length} supplier dependencies are Critical on structural dependency.`,
    why:'A board that only looks at Critical would miss most of what needs immediate action: Very high escalates too.',
    src:'This assessment’s own scores (judgement), assessment report tab 3.'}));

  const mx=demoOverlay('matrix','Open the live matrix');
  const counts=['Critical','Very high','High','Moderate','Low'].map(b=>`${count(b)} ${b}`).join(' · ');
  add(3,'Register and matrices','Left is today, right is the 2027 target. Name the Critical risk on likelihood × impact and the cluster at 16, then repeat that supplier dependencies are rated separately and four are Critical.',
  `${head(`Integrated register · ${N} risks`,`${count('Critical')+count('Very high')} of ${N} risks are Very high or above on likelihood × impact`)}
  <div class="mxs">
    <div><h3>Inherent: before treatment</h3>${matrix(D,'inherent')}</div>
    <div><h3>Residual: target after treatment</h3>${matrix(D,'residual')}</div>
  </div>
  <div class="openrow">${mx.btn}<span class="small">Inherent: ${counts}. Likelihood up, impact across.</span></div>
  <p class="foot">Full register with owner, confidence, layer and tier: assessment report, tab 3. ${X.deep?'':'No register risk is placed at Tier 3 or deeper. '}${src}</p>${mx.box}`);

  const shortT=t=>{ const x=String(t||'').split(/(?<=\.)\s/)[0].split(';')[0]; if(x.length<=44) return x.replace(/[.,]$/,''); const c=x.slice(0,44); return c.slice(0,c.lastIndexOf(' ')).replace(/[,:]$/,'')+'…'; };
  const owner=o=>String(o||'').replace(/ \((risk|treatment) owner\)/,'');
  const set=registerSet(D), perDomain=DOMAINS.map(d=>`<span class="chip">${esc(d)}: ${D.risks.filter(r=>r.domain===d).length}</span>`).join('');
  const regPage=(n,domains,title,note)=>{
    const rows=domains.flatMap(d=>set.filter(r=>r.domain===d));
    add(3,`Register ${n} of 2: ${domains.join(', ')}`,note,
    `${head(`Integrated register · ${set.length} of ${N} risks shown, five domains · ${n} of 2`,title)}
    <div class="openrow domains"><span class="small">All ${N}:</span>${perDomain}</div>
    <div class="tw"><table class="reg"><tr><th>ID · domain</th><th>Risk</th><th>L</th><th>I</th><th>Score</th><th>Residual</th><th>Owner</th><th>Treatment</th></tr>
    ${rows.map((r,i)=>`<tr class="rise" style="--d:${i*.5}" data-reg="${esc(r.id)}" data-domain="${esc(r.domain)}"><td class="id"><button type="button" data-detail="${esc(r.id)}" aria-label="Details of ${esc(r.id)}">${esc(r.id)}</button><small>${esc(r.domain.replace('Third-party / supply chain','Supply chain').replace(' / governance',''))}</small></td><td>${esc(r.title)}</td><td>${r.L}</td><td>${r.I}</td><td>${pill(r.band,r.score)}</td><td>${pill(r.rBand,r.rScore)}</td><td>${esc(owner(r.owner))}</td><td><b>${esc(r.decision.split(' (')[0])}</b>: ${esc(shortT(r.treatment))}</td></tr>`).join('')}</table></div>
    ${rows.map(r=>`<div class="detail panel" data-box="${esc(r.id)}" hidden><div class="openrow"><h3>${esc(r.id)} · ${esc(r.title)}</h3><button type="button" data-shut>Close</button></div><p><b class="ice">Domain:</b> ${esc(r.domain)} · <b class="ice">Layer:</b> ${esc(layerText(r))} · <b class="ice">Confidence:</b> ${esc(r.conf)}</p><p><b class="ice">Inherent:</b> L${r.L} × I${r.I} = ${pill(r.band,r.score)} · <b class="ice">Residual:</b> L${r.rL} × I${r.rI} = ${pill(r.rBand,r.rScore)}</p><p><b class="ice">Owner:</b> ${esc(r.owner)} · <b class="ice">Target:</b> ${esc(r.due)}</p><p><b class="ice">${esc(r.decision)}.</b> ${esc(noSite(r.treatment))}</p><p><a href="assessment/report.html#risk-${esc(r.id.toLowerCase())}" target="_blank" rel="noopener">Full record in the report ↗</a></p></div>`).join('')}
    <p class="foot">Press an ID for detail; every field for all ${N} risks is in assessment/report.html, tab 3. ${src}</p>`);
  };
  regPage(1,DOMAINS.slice(0,2),'Enterprise and cyber risks, including AI-specific ones','Read the top row of each domain. Press an ID only if asked; Close or Esc returns.');
  regPage(2,DOMAINS.slice(2),'Physical, insider and supply-chain risks','These rank lower on score, but each domain must be seen. Point at TPS-06, TPS-05 and TPS-08.');

  /* shortened resources and monitoring wording for the five current plans; any other plan shows the report's text */
  const PLAIN={
    'AI-01':['About 0.75 FTE detection and trust-and-safety engineering, 12 months, plus legal time. Needs reseller and marketplace cooperation, sign-up identity checks, enforceable terms.','Attributed distillation exchanges and median days to disrupt; monthly to board risk committee'],
    'AI-03':['About 0.5 FTE product security, 12 months, plus red-team time. Needs the AI-04 inventory and an adaptive-attack test harness.','Adaptive attack-success rate per product and release; monthly to CISO'],
    'AI-04':['About 0.5 FTE security and identity engineering. Needs short-lived credentials, teams declaring agents, publishers notifying changes.','Agents with standing access to sensitive systems (target 0); monthly to CISO'],
    'CYB-03':['About 2 FTE platform engineering, 8 months. Needs build attestations, an owner per dependency, a secrets manager.','Releases with signed provenance (target 100%); monthly to CISO'],
    'GOV-01':['About 0.5 FTE legal and trust-and-safety, 6 months; outside export counsel 4 to 6 weeks. Needs a model inventory, supplier agreement, regulator guidance.','Models and services with a mapped category (target 100%) and open actions; monthly to executive risk committee, then quarterly']};
  const plain=(id,k,full)=>PLAIN[id]?PLAIN[id][k]:full;
  const delivers=t=>(String(t||'').split(';')[1]||'').replace(/\s*\(treatment owner[^)]*\)/,'').trim();
  const line=D.governance||'';

  add(4,'Treatment plan: top five','Read each row left to right and end on the reporting line. “Mapping” jumps to the crosswalk; Back returns.',
  `<p class="kicker">4 · Treatment plan</p><h2 class="big-h">Top five risks: who fixes what, by when</h2>
  <div class="tw"><table class="plan who"><tr><th>Risk</th><th>Treatment</th><th>Owner</th><th>Due</th><th>Success measure</th><th>Residual · approver</th></tr>
  ${D.summary.map((r,i)=>{ const x=by[r.id]; return `<tr class="rise" style="--d:${i}" data-treat="${esc(r.id)}"><td><b>${esc(r.id)}</b> · ${esc(r.name)}<br><button type="button" data-map="${esc(r.id)}" aria-label="Framework mapping for ${esc(r.id)}">Mapping →</button></td><td>${esc(r.action)}</td><td>${esc(r.owner)}</td><td>${esc(r.due)}</td><td>${esc(r.measure)}</td><td>${x?`<span class="band ${bandCls(x.rBand)}">${esc(r.residual.split(' · ')[0])}</span> · `:''}${esc(r.residual.split(' · ')[1]||'')}</td></tr>`; }).join('')}</table></div>
  <div class="banner">${esc(line)}</div>
  <button type="button" class="primary returnbtn" data-return hidden>← Back to the findings</button>
  <p class="foot">Five by the register rule; TPS-06 and CYB-02 also score 16 and keep their own plans. ${src}</p>`);

  add(4,'Treatment plan: resources, dependencies, monitoring','Say who delivers, what it costs in people, what it depends on and the indicator. Press an ID for the full report text.',
  `<p class="kicker">4 · Treatment plan · companion</p><h2>What each plan needs, and what is watched</h2>
  <div class="tw"><table class="plan need"><tr><th>Risk · why</th><th>Delivers</th><th>Resources and dependencies (assumption)</th><th>Monitoring indicator</th></tr>
  ${five.map((id,i)=>{ const f=plan(id).f; return `<tr class="rise" style="--d:${i}"><td><button type="button" data-detail="${esc(id)}" aria-label="Full plan for ${esc(id)}">${esc(id)}</button> ${esc(noSite(f['Rationale']).replace(/;? ?(government action is outside the company's control and )?the site records an 18-day suspension\.?/,'; outside company control; 18-day suspension on record.').replace(/\.;/,';'))}</td><td>${esc(delivers(f['Accountable role']))}</td><td>${esc(plain(id,0,f['Resources and dependencies']))}</td><td>${esc(plain(id,1,f['Monitoring indicator']))}</td></tr>`; }).join('')}</table></div>
  ${five.map(id=>`<div class="detail panel plandetail" data-box="${esc(id)}" hidden><div class="openrow"><h3>${esc(id)} · full plan as in the report</h3><button type="button" data-shut>Close</button></div>${Object.entries(plan(id).f).map(([k,v])=>`<p><b class="ice">${esc(k)}:</b> ${esc(noSite(v))}</p>`).join('')}</div>`).join('')}
  <p class="foot">Press a risk ID for every field. FTE figures are planning assumptions, not quotes. ${src}</p>`);

  const al=x=>Array.isArray(x)?`<ul>${x.map(v=>`<li>${esc(v)}</li>`).join('')}</ul>`:`<p>${esc(noSite(x||''))}</p>`;
  /* one short sample test per area; all sizes are the report's proposals */
  const TEST={Cyber:'25 privileged grants over 12 months; egress rule tests; SBOM and provenance for 5 releases',Physical:'25 serial numbers traced from order to delivery site',Insider:'25 leavers’ accounts removed in time; 10 privileged-access reviews',Governance:'15 suppliers screened; every flagged path for a dated decision',AI:'25 agent permissions; checkpoint signatures for 2 releases'};
  const TITLE={Cyber:'weights, isolation, builds',Physical:'facilities and transit',Insider:'access and key people',Governance:'decisions and screening',AI:'abuse, data, agents'};
  const area=x=>x.area.split(/[: ]/)[0].replace('AI-specific','AI');
  const first=v=>Array.isArray(v)?v[0]:v;
  const fields=['Objective','Scope','Criteria','Risks addressed','Procedures','Evidence to request','Expected control owner','Possible failure conditions'];
  const NUM=['','one','two','three','four','five','six','seven'];
  const codes=five.flatMap(id=>D.cross[id].iso.filter(c=>MEANING[c]||XW[c]).map(c=>supported(c,D.cross[id].csf))), nSup=codes.filter(Boolean).length;
  const isoChips=id=>D.cross[id].iso.map(c=>{ const ok=supported(c,D.cross[id].csf); return `<span class="code${ok?'':' tail'}">${/^[5-8]\./.test(c)?'A.':'Cl. '}${esc(c)}${ok?'':' †'}</span>`; }).join(' ');
  const csfText=cats=>{ const g={}; cats.forEach(c=>{ (g[c.slice(0,2)]=g[c.slice(0,2)]||[]).push(c); }); return Object.keys(g).map(k=>`${FUNC[k]||k} · ${g[k].join(', ')}`).join('; '); };
  const LABEL={'AI-01':'Detection, verification, red team','AI-03':'Untrusted input, human confirmation','AI-04':'Agent inventory, least privilege','CYB-03':'SBOM, signed builds, CI secrets','GOV-01':'Export map, suspension playbook'};
  const rowCls=r=>r.band==='Critical'?'rc':'rv';
  const legend=[...new Set(five.map(id=>by[id]).filter(Boolean).map(r=>rowCls(r)+'|'+r.band+' before treatment, '+r.rBand+' after'))].map(x=>x.split('|'));
  const mapDetail=id=>{ const f=plan(id).f, c=D.cross[id], r=by[id];
    const line=(k,v)=>`<p><b class="ice">${k}:</b> ${esc(noSite(v))}</p>`;
    return `<div class="detail panel mapdetail" data-box="${esc(id)}" hidden><div class="openrow"><h3>${esc(id)} · treatment plan and mapping</h3><button type="button" class="primary" data-back>← Back</button></div>
    <div class="mapcols"><div>${line('Action',f['Proposed action'])}${line('Owner',f['Accountable role'])}${line('Due',f['Target date'])}${line('Resources and dependencies',f['Resources and dependencies'])}${line('Success measure',f['Success criteria'])}${line('Residual and approver',f['Residual and approval'])}${line('Monitoring',f['Monitoring indicator'])}</div>
    <ul>${c.iso.map(x=>`<li><span class="code${supported(x,c.csf)?'':' tail'}">A.${esc(x)}${supported(x,c.csf)?'':' †'}</span> ${esc(MEANING[x]||'')}${supported(x,c.csf)?'':` <small>(NIST export: ${XW[x]?esc(XW[x].join(', ')):'no category'})</small>`}</li>`).join('')}${c.csf.map(x=>`<li><span class="code">${esc(x)}</span> ${esc(MEANING[x]||'')}</li>`).join('')}</ul></div></div>`; };
  add(5,'Framework alignment: crosswalk','Press the AI-04 row, then Back; GOV-01, then Back. Dagger means our tailoring. The report built the crosswalk from control titles.',
  `<p class="kicker">5 · Framework alignment</p><h2>Crosswalk: ISO 27001 and NIST CSF 2.0</h2>
  <div class="tw"><table class="cross"><tr><th>Risk and treatment (press a row)</th><th>ISO/IEC 27001:2022 Annex A</th><th>NIST CSF 2.0</th></tr>
  ${five.map((id,i)=>{ const r=by[id]; return `<tr class="${rowCls(r)}" tabindex="0" role="button" data-detail="${esc(id)}" aria-label="${esc(id)}: ${esc(r.band)} before treatment, ${esc(r.rBand)} after. Open plan and mapping"><td><b>${esc(id)}</b> · ${esc(LABEL[id]||r.title)}<small>${esc(r.band)} ${r.score} → ${esc(r.rBand)} ${r.rScore}</small></td><td>${isoChips(id)}</td><td>${esc(csfText(D.cross[id].csf))}</td></tr>`; }).join('')}</table></div>
  <p class="legend">${legend.map(l=>`<span class="sw ${l[0]}"></span>${esc(l[1])}`).join(' · ')} · <span class="code">solid</span> listed by NIST under that category · <span class="code tail">† dashed</span> our tailoring</p>
  <p class="small">Built from control titles, then checked against the 27001 references in NIST’s CSF 2.0 Reference Tool export: <b class="ice">${nSup} of ${codes.length}</b> codes supported. Feeds risk assessment (6.1.2), treatment (6.1.3) and the Statement of Applicability.</p>
  <div class="banner">A mapping helps us navigate. It does not prove a control works.</div>
  <p class="foot">No incident response row: the report maps no 5.24–5.27 control to these plans. Checked December 2026: <a href="${XW_URL}" target="_blank" rel="noopener">csrc.nist.gov, CSF 2.0 export</a> (a tool export, not a NIST publication). ${src}</p>${five.map(mapDetail).join('')}`);

  add(6,'Question: who supplies compute and also competes?','Click a choice, take answers, press R. Then move to the audit plan: supplier risk is one of its areas.',
  question({q:'Which of these supply Anthropic’s computing capacity and also compete with it?',choices:['Only Amazon','Amazon and Google','Amazon, Google and Microsoft','None of them'],right:2,
    a:'<b>All three.</b> Amazon, Google and Microsoft provide compute, resell Claude through their clouds and develop their own AI models. Amazon and Google have also invested, and Microsoft announced an investment.',
    why:'Three clouds protect against one failing, not against all three being rivals (TPS-03, TPS-06). Their chips and capacity are also how NVIDIA supply reaches Anthropic (TPS-07).',
    src:'Company announcements and filings as recorded on the site’s providers page (disclosed, D). “Competes” is a judgement from their public AI model products.'}));

  add(6,'Internal audit work programme','Name the five audits, open the Cyber card to show every field, then Back. Sample sizes are proposals.',
  `<p class="kicker">6 · Audit programme · not yet run</p><h2>Audit plan for approval: ${NUM[D.audit.length]||D.audit.length} audits</h2>
  <div class="cards three">${D.audit.map((x,i)=>{ const k=area(x), sample=TEST[k]||[].concat(x.f['Procedures']).filter(v=>/^Sample/.test(v)).join(' ');
    return `<button type="button" class="card panel rise" style="--d:${i}" data-detail="a${i}"><b class="h">${esc(x.area.split(':')[0])} · ${esc(TITLE[k]||x.area.split(': ')[1]||'')}</b><span><b>Test (proposed):</b> ${esc(sample)}</span><span><b>Criteria:</b> ${esc(String(x.f['Criteria']).replace('ISO/IEC 27001:2022 ','').replace('NIST CSF 2.0 ','CSF ').replace('NIST AI 600-1','AI 600-1').replace(' (proposed);',';').replace(/; internal weight.*$/,'.').replace(' (internal audit)',''))}</span><span><b>Owner:</b> ${esc(String(x.f['Expected control owner']).replace(/ \([^)]*\)/g,'').replace(/Head of /g,'Head, ').replace('Chief Financial Officer','CFO').replace('Chief People Officer','CHRO'))}</span><span><b>Fails if:</b> ${esc(first(x.f['Possible failure conditions']))}</span></button>`; }).join('')}
  <div class="panel rise methods"><b class="h">Methods</b><p>Document review, interviews, observation and sample testing.</p><p>Independent of the control owner (ISO/IEC 27001:2022 9.2).</p><p>Press a card for all fields. CSF categories are proposed.</p></div></div>
  <p class="foot">Sample sizes are proposals. ${src}</p>
  ${D.audit.map((x,i)=>`<div class="detail panel audetail" data-box="a${i}" hidden><div class="openrow"><h3>${esc(x.area)}</h3><button type="button" class="primary" data-shut>← Back</button></div><div class="mapcols">${[fields.slice(0,4),fields.slice(4,5).concat(fields[6]),[fields[5],fields[7]]].map(col=>`<div>${col.map(k=>`<h4>${esc(k)}</h4>${al(x.f[k])}`).join('')}</div>`).join('')}</div></div>`).join('')}`);

  const au=demoOverlay('audit','Open the live audit view');
  /* conditions say what public sources do or do not show; the seven fields behind each card are the report's own */
  const CARD={
    'F-01':['Cyber','Isolation and weight tests not shown in public sources','Evaluation isolation and weight security appear as planned actions due June 2027*; no segregation test result or access log is shown in public sources.'],
    'F-02':['Third-party / supply chain','Decisions on flagged supplier paths not shown','Sayari record matches show two-hop paths from Super Micro and Applied Materials records to listed firms; no dated decision is shown in the sources reviewed. Matches are not findings.'],
    'F-03':['Insider and governance','Deputies and runbooks not shown in public sources','A succession plan, deputy list, runbook and named risk owners for critical security roles are not shown in public sources.'],
    'F-04':['AI-specific (cyber)','Agent inventory not shown in public sources','A complete inventory of agents and connectors with owners and a permission review is not shown in public sources. Anthropic reports users approved about 93% of permission prompts.']};
  const crit=x=>String(x.fields[1][1]).replace('ISO/IEC 27001:2022 ','ISO ').replace(/ \((segregation|access|logging, monitoring|logging|monitoring|roles and responsibilities|documented operating procedures|responsibilities after termination|privileged access rights|access control)\)/g,'').replace(/; proposed\.$/,' (proposed).');
  const linkTo=c=>five.indexOf(c.risk)>=0
    ?`<button type="button" data-treatlink="${esc(c.risk)}">${esc(c.risk)}: treatment plan →</button>`
    :`<button type="button" data-detail="${esc(c.no)}">${esc(c.risk)}: ${esc(c.no)} →</button>`;
  add(7,'Expected findings (simulated)','Say “simulated” first. F-01: “All seven fields”, read, Back. F-04: “AI-04: treatment plan”, then “Back to the findings”.',
  `<p class="kicker">7 · Expected findings (simulated)</p><h2>What we expect the audit to find</h2>
  <div class="cards two">${D.findings.map((x,i)=>{ const c=CARD[x.id]||[x.risks,x.fields[3][1],x.fields[0][1]], acts=D.actions.filter(a=>a.finding.indexOf(x.id)===0);
    return `<div class="card panel rise" style="--d:${i}" data-finding-card="${esc(x.id)}"><b class="k">${esc(x.id)} · ${esc(c[0])}</b><b class="h">${esc(c[1])}</b><span><b>Condition:</b> ${esc(c[2])}</span><span><b>Criteria:</b> ${esc(crit(x))}</span><span class="acts"><b>Action:</b> ${acts.map(linkTo).join(' ')} <button type="button" class="primary" data-detail="${esc(x.id)}">All seven fields</button></span></div>`; }).join('')}</div>
  <div class="openrow"><p class="foot">Simulated from public information and the course scenario (*): what we expect the audit to confirm. Causes are hypotheses. No breach is assumed.</p>${au.btn}</div>
  ${D.findings.map(x=>`<div class="detail panel fdetail" data-box="${esc(x.id)}" hidden><div class="openrow"><h3>${esc(x.id)} (simulated) · ${esc(x.risks)}</h3><button type="button" class="primary" data-shut>← Back</button></div>${x.fields.map((v,k)=>`<p><b class="ice">${k+1} · ${esc(v[0])}:</b> ${esc(noSite(v[1]))}</p>`).join('')}</div>`).join('')}
  ${D.actions.filter(a=>a.finding.indexOf('F-')===0&&five.indexOf(a.risk)<0).map(a=>`<div class="detail panel fdetail" data-box="${esc(a.no)}" hidden><div class="openrow"><h3>${esc(a.no)} · ${esc(a.risk)} · treatment action</h3><button type="button" class="primary" data-shut>← Back</button></div><p><b class="ice">Action:</b> ${esc(noSite(a.action))}</p><p><b class="ice">Owner:</b> ${esc(a.owner)}</p><p><b class="ice">Due:</b> ${esc(a.due)}</p><p><b class="ice">Validation evidence:</b> ${esc(a.evidence)}</p><p><b class="ice">Linked finding:</b> ${esc(a.finding)}</p></div>`).join('')}${au.box}`);

  const SHORT=['AI-01: approve the plan; decide on the Very high residual (CEO and board committee)','AI-03, AI-04: human confirmation; no default-allow egress (2027-06-30, 2027-04-30)','CYB-03: SBOM and provenance a release condition from 2027-08-31; fund it','GOV-01: export mapping and suspension playbook by 2027-06-30','TPS-04: General Counsel decides each flagged path; first pass 2027-04-30','CEO: approve scope, name risk owners, open acceptance log by 2027-03-31','Also fund weight security, failover, second source, chip portability (TPS-07), materials watch (TPS-08)'];
  const dec=D.decisions.map((d,i)=>D.decisions.length===SHORT.length?SHORT[i]:d);
  add(8,'Executive summary: top risks and decisions','The page for the board: top risks, then ask for the seven decisions.',
  `${head('Executive summary · top risks and decisions',`Likelihood × impact: ${count('Critical')} Critical, ${count('Very high')} Very high. ${D.decisions.length} decisions needed`)}
  <div class="body treat">
    <div class="stack">
      <div class="tw"><table class="toprisks"><tr><th>ID</th><th>Top risk</th><th>Inherent</th><th>Residual</th></tr>
      ${five.map((id,i)=>{ const r=by[id]; return r?`<tr class="rise" style="--d:${i}" data-risk="${esc(id)}"><td class="id">${esc(id)}</td><td>${esc(r.title)}</td><td>${pill(r.band,r.score)}</td><td>${pill(r.rBand,r.rScore)}</td></tr>`:''; }).join('')}</table></div>
      <div class="panel small"><p><b class="ice">Also watch:</b> TPS-06 and CYB-02 (16); CYB-01 weights (15, impact 5); TPS-04 flagged supplier paths (escalated)${by['TPS-07']?'; TPS-07 chip supply through clouds ('+by['TPS-07'].score+')':''}${by['TPS-08']?'; TPS-08 minerals and materials ('+by['TPS-08'].score+')':''}. Critical dependencies: ${depBand('Critical').length} (separate measure).</p></div>
    </div>
    <div class="panel rise" style="--d:2"><h3>Decisions requested</h3><ol class="small">${dec.map(d=>`<li>${esc(d)}</li>`).join('')}</ol></div>
  </div>
  <p class="foot">Executive report, assessment/executive-report.html. ${src}</p>`);

  add(8,'Funding, staffing, limitations','Ask for the people, give the roadmap, then be candid about limits.',
  `${head('Executive summary · funding, staffing, limitations',`About ${X.fte.toFixed(2)} FTE-years plus one outside red team`)}
  <div class="body treat">
    <div class="stack">
      <div class="tw"><table class="staff"><tr><th>Role</th><th>Planning assumption</th></tr>${D.staffing.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table></div>
      <p class="small">No currency figure: cost = FTE × loaded annual cost, which Finance supplies.</p>
    </div>
    <div class="stack">
      <div class="panel small"><h3>Roadmap 2027</h3>${li(['By 31 March: scope, risk owners, AI baselines.','By 30 June: agent controls, injection tests, suspension playbook.','By 30 September: SBOM and signing, flagged paths decided, failover tested.'])}</div>
      <div class="panel warn small rise" style="--d:2"><h3>Limitations</h3>${li(['Outside-in: no internal system or interview.','Scores are judgements, not independently reviewed.','Supplier matches are records, often by name.','AI risks rest mainly on Anthropic’s publications.','CSF–ISO crosswalk partly our tailoring.','Audit not run; findings simulated.'])}</div>
    </div>
  </div>
  <p class="foot">Executive report. Staffing and durations are planning assumptions, not quotes. ${src}</p>`);

  const inc=demoOverlay('incidents','Incident heatmap'), st=demoOverlay('site','Report and methodology');
  add(8,'Dashboard demonstration and close','Press Inherent, then Residual; Expand if needed. Close, thank the audience, invite questions.',
  `${head('Dashboard · live demonstration','The register can be explored, record by record')}
  <div class="body demo-right">
    <div class="stack">
      <div class="panel rise"><h3>Show in this order</h3><ol><li>Inherent matrix: pick the cell at 16.</li><li>Residual: what treatment should change.</li><li>Movement, then layer and tier.</li></ol></div>
      <div class="panel hot rise" style="--d:2"><h3>To take away</h3><p>Verify the flagged paths, test the controls, and name an owner for every risk.</p></div>
      <div class="openrow">${inc.btn}${st.btn}</div>
      <div class="panel small"><h3>Main sources</h3><p>Anthropic filings and publications (2026); Sayari records; ISO/IEC 27001:2022; NIST CSF 2.0 and AI 600-1; MITRE ATLAS; Gabaldon (2026). Full list: assessment report, tab 9.</p></div>
      <p class="small"><b>carolina-moron.github.io/Anthropic-AI-Supply-Chain</b></p>
    </div>
    ${demoShell('matrix',`<h3>Risk dashboard</h3><p>${N} risks: ${counts}.</p><p>Load a view with the buttons above.</p>`)}
  </div>
  <p class="foot">Thank you. Independent academic work, not affiliated with or endorsed by Anthropic.</p>${inc.box}${st.box}`);
  return S;
}

if(typeof module!=='undefined'&&module.exports) module.exports={parseData,derive,slides,bandOf,FILES,registerSet,DOMAINS,XW};
if(typeof document==='undefined'||!document.getElementById('stage')) return;

/* ---------- runtime ---------- */
const $=s=>document.querySelector(s);
const params=new URLSearchParams(location.search);
const EMBED=params.get('embed')==='1', PRESENTER=params.get('presenter')==='1'&&!EMBED;
const stage=$('#stage'), viewport=$('#viewport'), body=document.body;
let S=[], cur=0, reading=false, timer=null, child=null, loadedBox=null;
if(EMBED) body.classList.add('embed');

function render(D,live){
  unload();
  S=slides(D,{live});
  stage.innerHTML=S.map((s,i)=>`<section class="slide${/^(Register [12]|Treatment plan: top|Internal audit)/.test(s.title)?' dense':''}" data-n="${i}" aria-label="Slide ${i+1}: ${esc(s.title)}">${s.html}</section>`).join('');
  go(Math.min(cur,S.length-1),true);
}
const slideEl=i=>stage.children[i];

function go(i,silent){
  if(!S.length) return;
  const next=Math.max(0,Math.min(S.length-1,i)), changed=next!==cur;
  if(changed||silent){
    unload();
    if(slideEl(cur)){ slideEl(cur).classList.remove('on'); reset(slideEl(cur)); }
    cur=next; slideEl(cur).classList.add('on'); reset(slideEl(cur));
    /* a side demo loads by itself only in full presentation mode */
    clearTimeout(timer);
    const box=slideEl(cur).querySelector('.demo:not(.overlay)');
    if(box&&!EMBED&&!reading&&!PRESENTER) timer=setTimeout(()=>load(box,0),900);
  }
  $('#count').textContent=`${cur+1} / ${S.length}`;
  $('#notes').innerHTML=`<b>${cur+1}. ${esc(S[cur].title)}</b><p>${esc(S[cur].notes)}</p>`;
  if(reading&&(changed||silent)) viewport.scrollTop=slideEl(cur).offsetTop;
  if(!EMBED&&!PRESENTER&&params.get('s')===null){ try{ history.replaceState(null,'','#'+(cur+1)); }catch(e){} }
  tell();
}

/* ---- audience questions and register details: closed again on every visit ---- */
let tick=null;
const money=v=>`$${(+v).toFixed(2)} trillion`;
function reset(el){
  if(el.isConnected) clearInterval(tick);
  el.querySelectorAll('[data-return]').forEach(x=>{ x.hidden=true; });
  el.querySelectorAll('tr.hl').forEach(x=>x.classList.remove('hl'));
  el.querySelectorAll('.detail').forEach(x=>{ delete x.dataset.from; });
  el.querySelectorAll('.detail').forEach(x=>{ x.hidden=true; });
  el.querySelectorAll('.q').forEach(q=>{
    q.classList.remove('revealed');
    q.querySelectorAll('[data-choice]').forEach(b=>b.setAttribute('aria-pressed','false'));
    q.querySelectorAll('input[type=range]').forEach(r=>{ r.value=r.dataset.def; r.nextElementSibling.textContent=money(r.value); r.dataset.moved=''; });
    q.querySelectorAll('.yours').forEach(x=>{ x.textContent=''; });
    q.querySelector('.clock').textContent='';
  });
}
function reveal(q){
  clearInterval(tick); q.querySelector('.clock').textContent='';
  q.classList.add('revealed');
  const r=q.querySelector('input[type=range]');
  if(r&&r.dataset.moved) q.querySelector('.yours').textContent=`Your guess: ${money(r.value)}.`;
}
function countdown(q){
  clearInterval(tick); let n=20; const c=q.querySelector('.clock'); c.textContent=n+' s';
  tick=setInterval(()=>{ c.textContent=--n>0?n+' s':'Time'; if(n<=0) clearInterval(tick); },1000);
}
stage.addEventListener('input',e=>{ const r=e.target; if(r.type!=='range') return; r.dataset.moved='1'; r.nextElementSibling.textContent=money(r.value); });

/* ---- demo loading: one frame at a time, removed when its slide is left ---- */
const base=()=>location.protocol==='file:'?LIVE:'';
function unload(){
  clearTimeout(timer);
  stage.querySelectorAll('.demo iframe').forEach(f=>{ f.src='about:blank'; f.remove(); });
  stage.querySelectorAll('.demo.full').forEach(x=>x.classList.remove('full'));
  stage.querySelectorAll('.overlay.on').forEach(x=>x.classList.remove('on'));
  stage.querySelectorAll('[data-close],[data-start]').forEach(b=>{ if(!b.closest('.overlay')) b.hidden=true; });
  loadedBox=null;
}
function fit(box){
  const f=box.querySelector('iframe'); if(!f) return;
  const sc=box.querySelector('.screen'), w=sc.clientWidth, h=sc.clientHeight;
  if(!w||!h) return;
  /* the small box shows the desktop layout scaled down; expanded it is shown close to full size */
  const vw=reading?w:Math.max(w,1100), k=w/vw;
  f.style.width=vw+'px'; f.style.height=(h/k)+'px'; f.style.transform=`scale(${k})`;
}
function load(box,i){
  const key=box.dataset.demo, v=DEMOS[key].views[i]; if(!v) return;
  const url=base()+v[1];
  stage.querySelectorAll('.demo iframe').forEach(f=>f.remove());
  const f=document.createElement('iframe'); f.title=DEMOS[key].title+': '+v[0]; f.setAttribute('allow','fullscreen');
  f.src=url; box.querySelector('.screen').appendChild(f); loadedBox=box; fit(box);
  box.querySelector('[data-open]').href=url;
  box.querySelector('.hint').textContent=v[2];
  box.querySelector('[data-close]').hidden=false;
  const start=box.querySelector('[data-start]'); start.hidden=true;
  f.addEventListener('load',()=>{
    viewport.scrollTop=reading?viewport.scrollTop:0; if(!reading) stage.scrollTop=0;
    let doc=null; try{ doc=f.contentDocument; }catch(e){}
    if(!v[3]||!doc) return;
    /* the start button appears only if the page really has that control */
    let tries=0; const look=()=>{ if(!f.isConnected) return; const t=f.contentDocument&&f.contentDocument.querySelector(v[3]);
      if(t){ start.textContent=v[4]; start.hidden=false; start.onclick=()=>{ expand(box,true); t.click(); }; } else if(++tries<40) setTimeout(look,300); };
    look();
  });
}
function expand(box,on){
  if(box.classList.contains('overlay')) return fit(box);
  box.classList.toggle('full',on===undefined?!box.classList.contains('full'):on); fit(box);
}
function closeDemo(box){
  box.querySelectorAll('iframe').forEach(f=>{ f.src='about:blank'; f.remove(); });
  box.classList.remove('full','on'); loadedBox=null;
  if(!box.classList.contains('overlay')){ box.querySelector('[data-close]').hidden=true; box.querySelector('[data-start]').hidden=true; }
}

function openDetail(slide,key){
  slide.querySelectorAll('.detail').forEach(x=>{ x.hidden=x.dataset.box!==key; });
  const d=[...slide.querySelectorAll('.detail')].find(x=>!x.hidden); const b=d&&d.querySelector('button'); if(b) b.focus({preventScroll:true});
}
stage.addEventListener('click',e=>{
  const t=e.target.closest('button,a,[data-detail]'), box=e.target.closest('.demo');
  if(t){
    if(t.dataset.choice!==undefined) t.parentNode.querySelectorAll('[data-choice]').forEach(b=>b.setAttribute('aria-pressed',b===t));
    else if(t.hasAttribute('data-reveal')) reveal(t.closest('.q'));
    else if(t.hasAttribute('data-timer')) countdown(t.closest('.q'));
    else if(t.dataset.detail!==undefined) openDetail(t.closest('.slide'),t.dataset.detail);
    else if(t.dataset.map!==undefined){ const from=cur, i=S.findIndex(x=>/crosswalk/.test(x.title)); go(i); openDetail(slideEl(i),t.dataset.map); slideEl(i).querySelectorAll('.detail').forEach(x=>{ x.dataset.from=from; }); }
    else if(t.dataset.treatlink!==undefined){ const from=cur, i=S.findIndex(x=>x.title==='Treatment plan: top five'); go(i); const el=slideEl(i), row=el.querySelector(`tr[data-treat="${t.dataset.treatlink}"]`); if(row) row.classList.add('hl'); const b=el.querySelector('[data-return]'); b.hidden=false; b.dataset.from=from; }
    else if(t.hasAttribute('data-return')) go(+t.dataset.from);
    else if(t.hasAttribute('data-back')){ const d=t.closest('.detail'), from=d.dataset.from; d.hidden=true; if(from!==undefined){ delete d.dataset.from; go(+from); } }
    else if(t.hasAttribute('data-shut')) t.closest('.detail').hidden=true;
    else if(t.dataset.go!==undefined) go(+t.dataset.go);
    else if(t.dataset.gotitle!==undefined) go(S.findIndex(x=>x.title===t.dataset.gotitle));
    else if(t.dataset.load!==undefined) load(box,+t.dataset.load);
    else if(t.hasAttribute('data-expand')){ if(!box.querySelector('iframe')) load(box,0); expand(box); }
    else if(t.hasAttribute('data-close')) closeDemo(box);
    else if(t.dataset.overlay){ const o=t.closest('.slide').querySelector(`.overlay[data-demo="${t.dataset.overlay}"]`); o.classList.add('on'); o.querySelector('[data-close]').hidden=false; load(o,0); }
    else if(t.dataset.finding!==undefined){ const s=t.closest('.slide'); s.querySelectorAll('[data-finding]').forEach(b=>b.setAttribute('aria-pressed',b===t)); s.querySelectorAll('[data-fpanel]').forEach(p=>{ p.hidden=p.dataset.fpanel!==t.dataset.finding; }); }
    return;
  }
  if(!box&&!e.target.closest('.q,.detail,table.reg,table.need,table.who,table.cross,.cards')&&!reading&&!String(window.getSelection&&window.getSelection()).length) go(cur+1);
});

/* ---- layout ---- */
function layout(){
  const w=window.innerWidth, was=reading;
  reading=w<700&&!PRESENTER;
  body.classList.toggle('reading',reading);
  if(EMBED&&w<700){ /* on a phone a 16:9 box is too short to read in: ask for a taller one when the host allows it */
    try{ const fe=window.frameElement; if(fe){ fe.style.aspectRatio='auto'; fe.style.height='75vh'; } }catch(e){} }
  const h=window.innerHeight-46;
  stage.style.setProperty('--s',Math.max(0.05,Math.min(w/1280,h/720)));
  if(was!==reading&&S.length) go(cur,true);
  if(loadedBox) fit(loadedBox);
}
window.addEventListener('resize',layout);

/* reading mode: the counter follows what is on screen */
viewport.addEventListener('scroll',()=>{
  if(!reading||!S.length) return;
  const y=viewport.scrollTop+viewport.clientHeight/3;
  let i=0; [...stage.children].forEach((el,k)=>{ if(el.offsetTop<=y) i=k; });
  if(i!==cur){ slideEl(cur).classList.remove('on'); cur=i; slideEl(cur).classList.add('on'); $('#count').textContent=`${cur+1} / ${S.length}`; }
},{passive:true});

/* ---- controls ---- */
function full(){
  const el=document.documentElement;
  if(document.fullscreenElement) document.exitFullscreen();
  else if(el.requestFullscreen) el.requestFullscreen().catch(()=>window.open(location.pathname,'_blank','noopener'));
  else window.open(location.pathname,'_blank','noopener');
}
function overview(on){
  const o=$('#overview'); if(EMBED) return;
  on=on===undefined?o.hidden:on; o.hidden=!on;
  if(!on){ o.innerHTML=''; return; }
  o.innerHTML='';
  S.forEach((s,i)=>{
    const b=document.createElement('button'); b.type='button'; b.className='thumb'; b.setAttribute('aria-label',`Slide ${i+1}: ${s.title}`); b.setAttribute('aria-current',i===cur);
    const c=slideEl(i).cloneNode(true); c.classList.remove('on'); c.querySelectorAll('iframe,.overlay').forEach(x=>x.remove()); reset(c); c.setAttribute('aria-hidden','true'); c.inert=true;
    b.appendChild(c); b.addEventListener('click',()=>{ overview(false); go(i); }); o.appendChild(b);
  });
}
const notes=()=>{ if(!EMBED) $('#notes').hidden=!$('#notes').hidden; };
function presenter(){
  if(EMBED) return;
  child=window.open(location.pathname+'?presenter=1','deck-presenter','width=900,height=700');
  setTimeout(tell,800);
}
function tell(){ if(child&&!child.closed) child.postMessage({deck:'state',i:cur},'*'); if(PRESENTER) presenterView(); }
const ACT={prev:()=>go(cur-1),next:()=>go(cur+1),full,overview:()=>overview(),notes,presenter,print:()=>window.print(),
  read:()=>{ const on=body.classList.toggle('scrolling'); const b=$('[data-act="read"]'); b.setAttribute('aria-pressed',on); b.textContent=on?'Stop scrolling':'Scroll to read'; }};
$('#bar').addEventListener('click',e=>{ const b=e.target.closest('[data-act]'); if(b) ACT[b.dataset.act](); });
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey) return;
  if(e.target&&e.target.type==='range'&&/^(Arrow|Home|End|Page)/.test(e.key)) return;
  if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('tr[data-detail]')){ e.preventDefault(); openDetail(e.target.closest('.slide'),e.target.dataset.detail); return; }
  const k=e.key, onButton=e.target.closest&&e.target.closest('button,a,input,select,textarea');
  if(onButton&&(k===' '||k==='Enter')) return;
  if(reading&&[' ','ArrowUp','ArrowDown','PageUp','PageDown','Home','End'].includes(k)) return;
  const map={ArrowRight:()=>go(cur+1),ArrowDown:()=>go(cur+1),PageDown:()=>go(cur+1),' ':()=>go(cur+(e.shiftKey?-1:1)),
    ArrowLeft:()=>go(cur-1),ArrowUp:()=>go(cur-1),PageUp:()=>go(cur-1),Backspace:()=>go(cur-1),Home:()=>go(0),End:()=>go(S.length-1),
    r:()=>{ const q=slideEl(cur).querySelector('.q'); if(q) reveal(q); },
    f:full,o:()=>overview(),n:notes,p:presenter,
    e:()=>{ const box=slideEl(cur).querySelector('.demo:not(.overlay)'); if(box){ if(!box.querySelector('iframe')) load(box,0); expand(box); } },
    Escape:()=>{ overview(false); $('#notes').hidden=true; const s=slideEl(cur); s.querySelectorAll('.overlay.on').forEach(closeDemo); s.querySelectorAll('.demo.full').forEach(x=>expand(x,false)); s.querySelectorAll('.detail').forEach(x=>{ x.hidden=true; }); }};
  const fn=map[k]||map[k.toLowerCase()];
  if(fn){ e.preventDefault(); fn(); }
});
/* printing shows the static panels, never live frames */
window.addEventListener('beforeprint',unload);

window.addEventListener('message',e=>{
  const m=e.data||{};
  if(PRESENTER&&m.deck==='state'&&e.source===window.opener){ cur=m.i; presenterView(); }
  else if(!PRESENTER&&m.deck==='cmd'&&child&&e.source===child) go(cur+m.step);
  else if(!PRESENTER&&m.deck==='hello'&&child&&e.source===child) tell();
});
let started=Date.now();
function presenterView(){
  const el=$('#presenter'); if(!S.length) return;
  el.hidden=false;
  el.innerHTML=`<div class="row"><span id="clock"></span><button type="button" data-step="-1">&larr; Prev</button><button type="button" data-step="1">Next &rarr;</button><button type="button" data-reset>Reset timer</button></div>
    <h2>${cur+1} / ${S.length}: ${esc(S[cur].title)}</h2><p>${esc(S[cur].notes)}</p><p style="color:var(--dim)">Next: ${esc(S[cur+1]?S[cur+1].title:'end')}</p>`;
  clock();
}
function clock(){ const c=$('#clock'); if(c){ const s=Math.floor((Date.now()-started)/1000); c.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`; } }
if(PRESENTER){
  setInterval(clock,1000);
  $('#presenter').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return;
    if(b.hasAttribute('data-reset')){ started=Date.now(); clock(); }
    else if(window.opener) window.opener.postMessage({deck:'cmd',step:+b.dataset.step},'*');
    else go(cur+(+b.dataset.step)); });
  setTimeout(()=>{ if(window.opener) window.opener.postMessage({deck:'hello'},'*'); },300);
}

const start=parseInt(params.get('s')||(!EMBED&&location.hash.slice(1))||'1',10);
cur=(start>0?start:1)-1;
layout();
if(SAVED) render(SAVED,false);
if(typeof fetch==='function'&&location.protocol!=='file:'){
  Promise.all(FILES.map(u=>fetch(u).then(r=>{ if(!r.ok) throw new Error(u); return r.text(); })))
    .then(t=>{ const D=parseData(t,DOMParser); if(!D.risks.length||!D.findings.length||!D.treatments.length||!D.plans.length||!D.audit.length||D.scope.cards.length<6||D.method.anchors.length!==7||D.example.steps.length<9||!D.governance||D.treatments.some(t=>!D.cross[t.id])||D.summary.length!==D.treatments.length||D.risks.some(r=>!r.domain||!r.treatment)) return; D.commit=SAVED&&SAVED.commit; render(D,true); })
    .catch(()=>{});
}
})();
