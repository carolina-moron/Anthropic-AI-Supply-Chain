# Peer review: Anthropic Compute Supply Chain site

Reviewer: a single reviewer (the author's AI assistant, not an independent person). Treat this as a self-review. An independent reviewer should read it before anyone relies on the ratings.

Scope: `index.html`, `data.json`, and the claims made on the Findings, Companies, Network 3D and Anatomy tabs.

## What holds up

- Sources are graded (S, D, R, E, A) and each row carries its grade.
- Trade and ownership links are described as name-matched or record matches, not as findings of wrongdoing.
- The synthetic network and the schematic chip are labelled on their pages, with a disclosure block.
- Data references validate: every tier, country, regulation and product id used by a company resolves.

## Problems found

1. **Not visually verified.** The test browser has no WebGL, so the 3D network and the chip anatomy have not been rendered. The DOM, the text, and the script syntax are checked; the 3D view is not. Check both in a normal browser before sharing.
2. **Network graph still carries wrong merges.** Etron (Taiwanese owners), ELB, Megaspeed, xFusion, NationGate and Fluidstack are described on the old graph as the Sayari reports later corrected them. The Companies tab has the corrections; the graph does not.
3. **Ratings rule is ours, not an external standard.** The High / Elevated / Moderate / Low / Not rated rule is written on the Companies page. It has not been tested against any other firm's method.
4. **Trade matches are noisy.** Several "High" ratings rest on a single trade-record name match (for example Amazon's OFAC-listed supplier, Quanta's Russian buyer). They are flagged as matches, but a reader skimming the rating will not see the caveat unless they open the profile.
5. **Allegations.** Two companies (Hao Global, ALX Solutions) are named as allegations from third-party sources. The individuals behind them are not named. Both need checking against the court record before anyone relies on them.
6. **Some unverified facts remain** from the earlier backlog: Foxconn's share of GB200/GB300 racks, ASML's 2025 revenue, the $65B Series H and $26B IPO placement, Ajinomoto's ABF share, Shin-Etsu and SUMCO's share (2018), TSMC's CoWoS wafer capacity, the "$2.5B alleged" figure, and the "3 of 7 customs records" count.
7. **Anatomy model.** The HBM stack group is drawn at the wrong height, separate from the HBM part; the part list is right, the 3D placement is not. Schematic, but visibly off.
8. **Editorial judgement.** One company (Janford Realtor LLC) was left off because the research found no link to the chain. That is a call the author made, not a documented rule.
9. **Privacy.** Individual shareholders, directors and officers are removed from the Companies profiles. The Network graph still contains named public officers of Anthropic and a few other firms; check each against "public company officer or director only".

## What would change the verdict

- A normal-browser check of both 3D views.
- A second source for each High rating, or a downgrade to Elevated where the only link is a trade-record name match.
- Correcting the Network graph to match the Companies tab.
