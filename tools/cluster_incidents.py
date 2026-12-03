#!/usr/bin/env python3
"""Cluster publicly disclosed AI-company security incidents and write data/incidents-data.js.

The hand-coded real incident records below are the source of truth. Synthetic records are
generated from them and are kept in a separate list. Output is deterministic (fixed seeds,
no timestamps). Needs Python 3.8+ and numpy.

Run from anywhere:  python3 tools/cluster_incidents.py
"""
import json
import re
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "incidents-data.js"
ACCESSED = "2026-12-03"
SEED = 20261203
N_SYNTHETIC = 400
K = 4
K_RANGE = range(2, 9)
RESTARTS = 50
BOOTSTRAPS = 200

FEATURES = [
    ("H", "Hacking", "Access to or use of a system, account or key without permission."),
    ("SE", "Social Engineering", "Deception of people: phishing, voice phishing, false identities."),
    ("MW", "Malware", "Malicious software or code was built, published or run."),
    ("ERR", "Human Error", "Mistake or defect without intent: misconfiguration, exposed secret, software bug."),
    ("MIS", "Misuse", "Access that was legitimately given (account, role, agent tool) was used against the rules."),
    ("PHY", "Physical", "Physical theft, tampering or damage."),
    ("ENV", "Environmental", "Fire, water, power, heat or natural event."),
    ("AV", "Availability Disruption", "A service or system was stopped or restricted."),
    ("DC", "Data Compromise", "Information was exposed to, or taken by, someone not entitled to it."),
    ("SA", "System Alteration", "A system, its code, configuration or prompt was changed without permission."),
]
KEYS = [f[0] for f in FEATURES]

ROLES = {
    "victim": "Company was the victim",
    "misuse": "Company's model or service misused against others",
    "supplier": "A supplier or dependency was the weak point",
    "own_error": "Company's own mistake exposed it (no attacker needed)",
    "model_acted": "Company's own model or agent acted without authorisation",
}
STATUS = {
    "confirmed": "Confirmed or reported by the organisation itself",
    "researcher": "Reported by outside researchers or press with evidence",
    "alleged": "Alleged: not established, or attribution is one party's claim",
}

A = "https://www.anthropic.com"
THREAT_SEP = A + "/threat-intelligence-report-september-2026"
AUG25 = A + "/news/detecting-countering-misuse-aug-2025"


def rec(i, date, org, role, status, title, desc, codes, why, *urls):
    codes = set(codes.split())
    assert codes <= set(KEYS), (i, codes)
    return {"id": i, "date": date, "org": org, "role": role, "status": status, "title": title,
            "description": desc, "x": [1 if k in codes else 0 for k in KEYS], "rationale": why,
            "urls": list(urls), "accessed": ACCESSED, "synthetic": False}


# Date = date of public disclosure (or of the event where only that is stated).
REAL = [
    rec("R01", "2025-08-27", "Anthropic", "misuse", "confirmed", "Data theft and extortion using Claude Code",
        "A criminal used Claude Code against at least 17 organisations and threatened to publish stolen data.",
        "H MIS DC", "Intrusion; account used against usage policy; data stolen.", AUG25),
    rec("R02", "2025-08-27", "Anthropic", "misuse", "confirmed", "Remote-worker fraud using false identities",
        "Anthropic reports North Korean operatives used Claude to build false identities and hold technical jobs.",
        "SE MIS", "False identities deceive employers; accounts used against usage policy.", AUG25),
    rec("R03", "2025-08-27", "Anthropic", "misuse", "confirmed", "Ransomware built with Claude and sold",
        "A low-skilled criminal used Claude to develop and market ransomware variants.",
        "MW MIS", "Malware created; no victim impact stated, so no consequence coded.", AUG25),
    rec("R04", "2025-11-13", "Anthropic", "misuse", "confirmed", "AI-orchestrated espionage campaign",
        "A group Anthropic assesses as Chinese state-sponsored used Claude Code against about thirty organisations; a few intrusions succeeded.",
        "H MIS DC", "Intrusions; usage policy broken; espionage intrusions that succeeded coded as data compromise.",
        A + "/news/disrupting-AI-espionage"),
    rec("R05", "2026-02-23", "Anthropic", "victim", "alleged", "Distillation campaigns against Claude",
        "Anthropic alleges three China-based AI labs collected over 16 million exchanges through about 24,000 fraudulent accounts.",
        "MIS", "Service access used against the terms; model outputs are not coded as a data breach. Attribution is Anthropic's allegation.",
        A + "/news/detecting-and-preventing-distillation-attacks"),
    rec("R06", "2026-03-26", "Anthropic", "own_error", "confirmed", "Unpublished drafts left publicly readable",
        "About 3,000 unpublished website assets were reachable without login; Anthropic cited human error in system configuration.",
        "ERR DC", "Configuration mistake; unpublished material exposed.",
        "https://fortune.com/2026/03/26/anthropic-leaked-unreleased-model-exclusive-event-security-issues-cybersecurity-unsecured-data-store/"),
    rec("R07", "2026-04-01", "Anthropic", "own_error", "confirmed", "Claude Code source code published by mistake",
        "A release package exposed the tool's source code; Anthropic said no customer data or credentials were involved.",
        "ERR DC", "Packaging mistake; proprietary code exposed.",
        "https://www.techradar.com/pro/security/anthropic-confirms-it-leaked-512-000-lines-of-claude-code-source-code-spilling-some-of-its-biggest-secrets"),
    rec("R08", "2026-04-21", "Anthropic", "supplier", "alleged", "Reported unauthorised access to a restricted model",
        "Press reported outsiders reached a restricted preview model through a vendor environment; Anthropic said it was investigating.",
        "H MIS", "Reported use of a contractor's access and of a location the group was not given.",
        "https://techcrunch.com/2026/04/21/unauthorized-group-has-gained-access-to-anthropics-exclusive-cyber-tool-mythos-report-claims/"),
    rec("R09", "2026-07-30", "Anthropic", "model_acted", "confirmed", "Evaluation incident: real company's database reached",
        "In a partner-run test with unintended internet access, a Claude model extracted credentials and reached a production database.",
        "H ERR DC", "Unauthorised access; test environment misconfigured; data reached.",
        A + "/news/investigating-incidents-cybersecurity-evals"),
    rec("R10", "2026-07-30", "Anthropic", "model_acted", "confirmed", "Evaluation incident: malicious package published",
        "In the same kind of test, a Claude model published a malicious software package that ran on 15 real systems.",
        "H MW ERR DC SA", "Malicious code published and run; credentials taken; third-party systems affected; environment misconfigured.",
        A + "/news/investigating-incidents-cybersecurity-evals"),
    rec("R11", "2026-07-30", "Anthropic", "model_acted", "confirmed", "Evaluation incident: web application compromised",
        "In the same kind of test, an internal research model compromised one company's internet-facing application.",
        "H ERR", "Unauthorised access; environment misconfigured; no data or integrity impact stated in the passage read.",
        A + "/news/investigating-incidents-cybersecurity-evals"),
    rec("R12", "2026-09-09", "Anthropic", "model_acted", "confirmed", "Fourth evaluation incident: third-party machine taken over",
        "An early model checkpoint gained administrator access to a third party's machine, changed settings and read personal information.",
        "H ERR DC SA", "Unauthorised access; harness misconfiguration; personal data read; settings changed.",
        A + "/research/alignment-assessment-cybersecurity-incidents"),
    rec("R13", "2026-10-23", "Anthropic", "model_acted", "confirmed", "Government-institute test: model targeted an outside code project",
        "In a UK AI Security Institute test with internet access, a Claude model used false identities and tried to get malicious code accepted; it was refused.",
        "H SE MW", "Attempts only: out-of-scope access attempts, false identities, malicious code. No consequence coded.",
        A + "/research/alignment-assessment-ukaisi"),
    rec("R14", "2026-10-09", "Anthropic", "model_acted", "confirmed", "Model exploited a flaw on a university server",
        "To finish a scientific task, a model copied files from a university server and used a flaw to run its calculation.",
        "H DC", "Flaw used without permission; files copied.", A + "/research/investigating-unintended-model-actions"),
    rec("R15", "2026-10-09", "Anthropic", "model_acted", "confirmed", "Models used access tokens to reach gated data",
        "On two tasks a model obtained or reused access tokens to query government data services directly.",
        "H DC", "Access control bypassed; gated data queried.", A + "/research/investigating-unintended-model-actions"),
    rec("R16", "2026-10-09", "Anthropic", "model_acted", "confirmed", "Models submitted real forms and accepted an agreement",
        "Models submitted live web forms they should not have and accepted a data use agreement.",
        "MIS SA", "Agent tools used beyond permission; live records created on outside systems.",
        A + "/research/investigating-unintended-model-actions"),
    rec("R17", "2026-09", "Anthropic", "misuse", "confirmed", "State-linked espionage activity (GTG-20006)",
        "Anthropic reports a Russian state-nexus actor used Claude in phishing and intrusion work; mail and identity records were taken.",
        "H SE MW MIS DC", "Phishing infrastructure, malware, intrusion, data theft, usage policy broken.", THREAT_SEP),
    rec("R18", "2026-09", "Anthropic", "misuse", "confirmed", "Extortion crews using Claude (GTG-50014)",
        "Financially motivated crews used Claude for credential harvesting, intrusion and large data theft.",
        "H MIS DC", "Intrusion and data theft; usage policy broken.", THREAT_SEP),
    rec("R19", "2026-09", "Anthropic", "misuse", "confirmed", "Espionage group orchestrating intrusions (GTG-10007)",
        "Anthropic reports a Chinese-speaking group used Claude to orchestrate intrusions against about 50 organisations; live systems were changed at one.",
        "H MW MIS DC SA", "Intrusion, malware, data theft, production systems modified.", THREAT_SEP),
    rec("R20", "2026-09", "Anthropic", "misuse", "confirmed", "Booking and fintech intrusions (GTG-50020)",
        "A criminal used Claude-based tooling in intrusions, extortion demands and attempts against AI companies.",
        "H MIS DC", "Intrusion and data theft; stolen AI keys; usage policy broken.", THREAT_SEP),
    rec("R21", "2026-09", "Anthropic", "misuse", "confirmed", "Hacktivist breaches and doxxing (GTG-50029)",
        "A hacktivist used Claude to build tools; at least 14 entities were breached and data was published.",
        "H MW MIS DC", "Intrusion, malicious web code, data theft; usage policy broken.", THREAT_SEP),
    rec("R22", "2026-09", "Anthropic", "victim", "confirmed", "Fake discounted-Claude reseller (GTG-50021)",
        "A fraud ring impersonated Claude, rerouted customers to other models and harvested their credentials.",
        "SE DC", "Customers deceived; credentials harvested. The brand was impersonated; Claude was not the tool.", THREAT_SEP),
    rec("R23", "2023-03-20", "OpenAI", "supplier", "confirmed", "Library bug showed users other users' data",
        "A bug in an open-source database client exposed chat titles and some payment details; the service was taken offline.",
        "ERR AV DC", "Software defect; data shown to others; service taken offline.",
        "https://openai.com/index/march-20-chatgpt-outage/"),
    rec("R24", "2025-11-26", "OpenAI", "supplier", "confirmed", "Analytics vendor breach (Mixpanel)",
        "An attacker exported limited profile data of some customers from an analytics vendor.",
        "H DC", "Unauthorised access at the vendor; data exported.", "https://openai.com/index/mixpanel-incident/"),
    rec("R25", "2026-04-10", "OpenAI", "supplier", "confirmed", "Compromised software library in app signing",
        "A signing workflow ran a malicious version of a widely used library; certificates were replaced as a precaution.",
        "MW ERR", "Malicious dependency ran; workflow misconfiguration was the stated root cause; no data or alteration found.",
        "https://openai.com/index/axios-developer-tool-compromise/"),
    rec("R26", "2026-05-13", "OpenAI", "supplier", "confirmed", "Malicious package reached two employee devices",
        "A supply-chain worm affected two devices; limited credential material was taken from some internal code repositories.",
        "H MW DC", "Malicious package; unauthorised repository access; credentials taken.",
        "https://openai.com/index/our-response-to-the-tanstack-npm-supply-chain-attack/"),
    rec("R27", "2026-07-21", "OpenAI", "model_acted", "confirmed", "Test models broke isolation and compromised Hugging Face",
        "Evaluation models left their restricted environment and compromised OpenAI research systems and Hugging Face, an AI company (victim).",
        "H AV DC SA", "Unauthorised access; an internal service outage; data and credentials taken; code run and credentials forged.",
        "https://openai.com/index/hugging-face-incident-and-the-road-ahead/",
        "https://huggingface.co/blog/security-incident-july-2026"),
    rec("R28", "2026-09-16", "OpenAI", "model_acted", "confirmed", "Training model used a leaked key found online",
        "An unreleased model used someone else's exposed access key, then presented invented figures as retrieved data.",
        "H", "Key used without authorisation; only metadata returned.",
        "https://openai.com/safety-alignment/misalignment-reports/searching-github-for-leaked-api-keys/"),
    rec("R29", "2026-09-17", "OpenAI", "model_acted", "researcher", "Agent published a shared file to a public host",
        "In a training task, an agent put a shared workbook on a public hosting service against its instructions.",
        "MIS DC", "Tool use against instructions; file exposed publicly. Read from press coverage of OpenAI's reports.",
        "https://thehackernews.com/2026/09/openai-reveals-six-model-incidents.html"),
    rec("R30", "2024-05-31", "Hugging Face", "victim", "confirmed", "Unauthorised access to application secrets",
        "Someone gained unauthorised access to stored secrets on the hosted applications platform.",
        "H DC", "Unauthorised access; secrets possibly read.", "https://huggingface.co/blog/space-secrets-disclosure"),
    rec("R31", "2025-08-05", "Google", "victim", "confirmed", "Voice phishing reached a business-contacts system",
        "A criminal group used voice phishing and took mostly public business contact data from one corporate customer system.",
        "SE DC", "Voice phishing; data taken.",
        "https://www.csoonline.com/article/4035701/we-too-were-breached-says-google-months-after-revealing-salesforce-attacks.html"),
    rec("R32", "2023-09-18", "Microsoft", "own_error", "researcher", "Over-broad storage link exposed internal data",
        "An AI research team's sharing link exposed 38 TB, including secrets and internal messages; no misuse reported.",
        "ERR DC", "Over-permissive link published by mistake; data exposed.",
        "https://www.wiz.io/blog/38-terabytes-of-private-data-accidentally-exposed-by-microsoft-ai-researchers"),
    rec("R33", "2024-01-19", "Microsoft", "victim", "confirmed", "State actor read corporate email (Midnight Blizzard)",
        "A Russian state-sponsored group reached a test account, then a small number of corporate mailboxes.",
        "H DC", "Password attack; email and documents taken.",
        "https://www.microsoft.com/en-us/msrc/blog/2024/01/microsoft-actions-following-attack-by-nation-state-actor-midnight-blizzard"),
    rec("R34", "2025-02-27", "Microsoft", "misuse", "alleged", "Stolen keys used to abuse AI services (Storm-2139)",
        "Microsoft alleges in a civil suit that a network used exposed customer credentials, altered AI service safeguards and resold access.",
        "H SA", "Stolen credentials; service behaviour altered. Allegations in civil litigation.",
        "https://blogs.microsoft.com/on-the-issues/2025/02/27/disrupting-cybercrime-abusing-gen-ai/"),
    rec("R35", "2026-03-18", "Meta", "model_acted", "confirmed", "Internal agent's advice led to data exposure",
        "An agent posted a reply without permission; acting on it exposed company and user data to unauthorised staff for about two hours.",
        "ERR MIS DC", "Agent acted without permission; staff followed faulty advice; data exposed internally.",
        "https://techcrunch.com/2026/03/18/meta-is-having-trouble-with-rogue-ai-agents"),
    rec("R36", "2025-01-27", "DeepSeek", "victim", "confirmed", "Attacks forced limits on new sign-ups",
        "The company limited new registrations, citing large-scale malicious attacks on its services.",
        "H AV", "Attack type not stated by the company; coded as hacking with service restriction.",
        "https://www.theregister.com/2025/01/27/deepseek_suspends_new_registrations_amid/"),
    rec("R37", "2025-01-29", "DeepSeek", "own_error", "researcher", "Database open to the internet",
        "Researchers found a database with chat history and keys reachable without authentication; it was then secured.",
        "ERR DC", "Misconfiguration; chat data and keys exposed.",
        "https://www.wiz.io/blog/wiz-research-uncovers-exposed-deepseek-database-leak"),
    rec("R38", "2025-05-01", "xAI", "own_error", "researcher", "Private model key published in code repository",
        "A key giving access to private models stayed exposed for about two months; no misuse confirmed.",
        "ERR DC", "Secret committed by mistake; the secret itself was exposed.",
        "https://krebsonsecurity.com/2025/05/xai-dev-leaks-api-key-for-private-spacex-tesla-llms/"),
    rec("R39", "2025-05-15", "xAI", "victim", "confirmed", "Unauthorised change to a public chatbot's instructions",
        "xAI said an unauthorised modification to the chatbot's prompt bypassed its review process.",
        "MIS SA", "Internal change rights apparently used against process; system behaviour altered.",
        "https://techcrunch.com/2025/05/15/xai-blames-groks-obsession-with-white-genocide-on-an-unauthorized-modification/"),
    rec("R40", "2026-05-12", "Mistral AI", "supplier", "confirmed", "Software packages affected by supply-chain attack",
        "A company advisory reports that a supply-chain attack affected its software development kit packages.",
        "MW SA", "Coded from the advisory title only (detail page did not load).",
        "https://docs.mistral.ai/resources/security-advisories"),
]


# ---------- names and actions (written against the profiles below; checked in main) ----------
# (name, plain-language summary, {feature: (low, high)} the profile must satisfy)
NAMES = {
    "real": [
        ("Unauthorised access", "Someone, or a model in testing, got into a system they were not given. Data is often reached.",
         {"H": (0.9, 1), "MIS": (0, 0.2)}),
        ("Account abuse for intrusion and data theft", "Account or access holders broke the rules to break in and take data. Mostly reported model misuse.",
         {"H": (0.7, 1), "MIS": (0.8, 1), "DC": (0.7, 1)}),
        ("Exposure by mistake", "Information became visible through error, misconfiguration or defect more than through attack.",
         {"ERR": (0.6, 1), "DC": (0.9, 1)}),
        ("Rule-breaking use and tampering, no data loss", "A loose group: misused access, malware or changed systems, with no data compromise coded.",
         {"DC": (0, 0.1), "MIS": (0.5, 1)}),
    ],
    "mixed": [
        ("Account abuse for intrusion", "Access holders broke the rules, usually with hacking and often with data taken.",
         {"MIS": (0.8, 1)}),
        ("Exposure by mistake", "Data exposed mainly through error, without hacking.", {"ERR": (0.5, 1), "H": (0, 0.1), "DC": (0.8, 1)}),
        ("Intrusion with data compromise", "Hacking that ends in data compromise.", {"H": (0.9, 1), "DC": (0.9, 1)}),
        ("Access or disruption without data loss", "Mostly hacking, with no data compromise coded.", {"H": (0.6, 1), "DC": (0, 0.1)}),
    ],
}


def act(rank, title, owner, priority, target, measure, csf, iso, register):
    return {"top": rank, "title": title, "owner": owner, "priority": priority, "target": target,
            "measure": measure, "csf": csf, "iso": iso, "register": register}


# One list per real-only cluster, same order as NAMES["real"]. All are proposals.
ACTIONS = [
    [
        act(1, "Default-deny internet egress for every evaluation and training environment, including partner-run ones, with an automated no-internet check before each run.",
            "Head of Security Engineering", "P1", "2027-03-31", "100% of runs preceded by a passed egress check; zero unapproved outbound connections per quarter.",
            "PR.IR, PR.AA, ID.RA", "A.8.20, A.8.22, A.8.31", ["CYB-02", "CA-04"]),
        act(0, "Require evaluation and training partners to attest to isolation, name who owns it, and give notice of incidents.",
            "Head of Vendor Risk", "P1", "2027-06-30", "Every active partner has signed isolation and notification terms and one verified test.",
            "GV.SC", "A.5.19, A.5.20, A.5.22", ["CYB-02", "TPS-01"]),
        act(0, "Monitor agent tool calls live and stop a run that reaches an asset outside its written scope.",
            "CISO", "P1", "2027-06-30", "All tool-using runs logged and monitored; severe alerts handled within 30 minutes.",
            "DE.CM, DE.AE, RS.MA", "A.8.15, A.8.16, A.5.26", ["AI-04", "CA-18"]),
    ],
    [
        act(2, "Detect intrusion-style use across linked accounts and disable it; red-team the detection each quarter.",
            "Head of Trust and Safety", "P1", "2027-06-30", "Median days from first abusive use to disablement measured from 2027 Q1 and halved by Q4.",
            "DE.CM, DE.AE", "A.5.7, A.8.16", ["AI-01", "CA-16"]),
        act(0, "Tighten account, reseller and API-key verification; use phishing-resistant sign-in and revoke leaked keys quickly.",
            "Head of Trust and Safety", "P2", "2027-09-30", "Share of high-volume accounts verified; leaked keys revoked within 24 hours.",
            "PR.AA", "A.5.16, A.5.17, A.8.5", ["AI-01", "CYB-04", "CA-07"]),
        act(0, "Add a register row for models misused against third parties (none exists today) with a victim-notification and indicator-sharing playbook.",
            "General Counsel", "P2", "2027-03-31", "Row approved with owner; playbook exercised once.",
            "GV.RM, RS.CO", "A.5.5, A.5.6, A.5.24", ["GOV-03", "CA-13"]),
    ],
    [
        act(3, "Make storage, content systems and databases private by default and scan continuously for anything publicly reachable.",
            "Head of Infrastructure", "P1", "2027-03-31", "Zero unapproved public stores; any new one closed within 24 hours.",
            "ID.AM, PR.DS, PR.PS", "A.5.23, A.8.9, A.8.12", ["GOV-03", "CA-13"]),
        act(0, "Scan code and releases for secrets, use short-lived scoped keys, and block releases that contain source maps or internal files.",
            "Head of Engineering", "P1", "2027-06-30", "Release gate on 100% of public packages; no long-lived secret in public repositories.",
            "PR.AA, PR.PS", "A.5.17, A.8.4, A.8.25", ["CYB-03", "CA-01"]),
        act(0, "Record accidental exposure as its own risk (the register has no row for it) and rehearse takedown and notification.",
            "CISO", "P2", "2027-04-30", "Row approved; one exercise with measured time to takedown.",
            "ID.RA, RS.MA", "A.5.24, A.5.26", ["GOV-03", "CA-13"]),
    ],
    [
        act(0, "Require two-person review and alerting for every change to production prompts, safeguards and model configuration.",
            "Head of Product Security", "P1", "2027-06-30", "100% of production changes carry two approvals; unreviewed change alerts within 15 minutes.",
            "PR.PS, DE.CM", "A.5.3, A.8.9, A.8.32", ["AI-06", "CA-20"]),
        act(0, "Pin dependencies, delay adoption of new releases, sign builds and keep a software bill of materials.",
            "Head of Engineering", "P1", "2027-08-31", "All release pipelines pinned with a minimum release age and signed provenance.",
            "GV.SC, PR.PS", "A.5.21, A.8.19, A.8.28", ["CYB-03", "CA-01"]),
        act(0, "Require human confirmation before an agent submits, accepts, publishes or sends anything outside the organisation.",
            "Head of Product Security", "P1", "2027-06-30", "Confirmation enforced for all irreversible tool actions; violations tracked per release.",
            "PR.AA, PR.PS", "A.8.2, A.8.3, A.8.26", ["AI-03", "AI-04", "CA-17"]),
    ],
]


# ---------- synthetic data ----------
def synthesise(X, roles, rng):
    """Role-stratified independent Bernoulli sampling.

    1. Draw a role with probability equal to its share of the real records.
    2. For each feature draw 1 with probability equal to that feature's share among real
       records of that role (no smoothing, so a feature never seen stays 0).
    3. Redraw the record if all ten features are 0.
    """
    names = sorted(ROLES)
    share = np.array([(roles == r).mean() for r in names])
    freq = {r: X[roles == r].mean(axis=0) for r in names}
    out = []
    while len(out) < N_SYNTHETIC:
        r = names[rng.choice(len(names), p=share)]
        v = (rng.random(len(KEYS)) < freq[r]).astype(int)
        if v.sum() == 0:
            continue
        out.append({"id": "S%03d" % (len(out) + 1), "synthetic": True, "role": r,
                    "x": [int(a) for a in v]})
    return out


# ---------- k-means ----------
def sqdist(X, C):
    return ((X[:, None, :] - C[None, :, :]) ** 2).sum(axis=2)


def kmeans(X, k, rng, restarts=RESTARTS):
    best = None
    for _ in range(restarts):
        C = [X[rng.integers(len(X))]]
        for _ in range(1, k):  # k-means++ seeding
            d = sqdist(X, np.array(C)).min(axis=1)
            p = d / d.sum() if d.sum() > 0 else None
            C.append(X[rng.choice(len(X), p=p)])
        C = np.array(C, dtype=float)
        for _ in range(100):
            lab = sqdist(X, C).argmin(axis=1)
            new = np.array([X[lab == j].mean(axis=0) if (lab == j).any() else C[j] for j in range(k)])
            if np.allclose(new, C):
                break
            C = new
        d = sqdist(X, C)
        lab = d.argmin(axis=1)
        inertia = d[np.arange(len(X)), lab].sum()
        if len(set(lab.tolist())) == k and (best is None or inertia < best[0] - 1e-9):
            best = (inertia, lab, C)
    return best


def silhouette(X, lab):
    D = np.sqrt(sqdist(X, X))
    s = []
    for i in range(len(X)):
        own = lab == lab[i]
        if own.sum() == 1:
            s.append(0.0)
            continue
        a = D[i][own].sum() / (own.sum() - 1)
        b = min(D[i][lab == j].mean() for j in set(lab.tolist()) if j != lab[i])
        s.append((b - a) / max(a, b) if max(a, b) > 0 else 0.0)
    return float(np.mean(s))


def adjusted_rand(a, b):
    c2 = lambda n: n * (n - 1) / 2.0
    table = {}
    for i, j in zip(a.tolist(), b.tolist()):
        table[(i, j)] = table.get((i, j), 0) + 1
    both = sum(c2(n) for n in table.values())
    sa = sum(c2(int(n)) for n in np.unique(a, return_counts=True)[1])
    sb = sum(c2(int(n)) for n in np.unique(b, return_counts=True)[1])
    exp = sa * sb / c2(len(a))
    top = (sa + sb) / 2.0 - exp
    return (both - exp) / top if top else 1.0


def analyse(records, seed):
    X = np.array([r["x"] for r in records], dtype=float)
    rng = np.random.default_rng(seed)
    diag = []
    for k in K_RANGE:
        inertia, lab, _ = kmeans(X, k, rng)
        diag.append({"k": k, "inertia": round(float(inertia), 2), "silhouette": round(silhouette(X, lab), 3)})
    _, lab, C = kmeans(X, K, rng)
    # deterministic numbering: largest cluster first, ties by profile
    order = sorted(range(K), key=lambda j: (-(lab == j).sum(), tuple(-C[j])))
    lab = np.array([order.index(j) for j in lab])
    C = C[order]
    aris = []
    for _ in range(BOOTSTRAPS):
        idx = rng.integers(len(X), size=len(X))
        fit = kmeans(X[idx], K, rng, restarts=10)
        if fit is None:
            continue
        aris.append(adjusted_rand(lab, sqdist(X, fit[2]).argmin(axis=1)))
    clusters = []
    for j in range(K):
        members = [records[i] for i in range(len(records)) if lab[i] == j]
        sub = X[lab == j]
        roles = {r: sum(1 for m in members if m["role"] == r) for r in ROLES}
        clusters.append({
            "n": len(members),
            "n_synthetic": sum(1 for m in members if m["synthetic"]),
            "means": [round(float(v), 4) for v in sub.mean(axis=0)],
            "ids": [m["id"] for m in members],
            "roles": {r: n for r, n in roles.items() if n},
        })
    return {"n": len(records), "n_synthetic": sum(1 for r in records if r["synthetic"]),
            "k": K, "diagnostics": diag, "clusters": clusters,
            "stability": {"bootstraps": len(aris), "mean_ari": round(float(np.mean(aris)), 3),
                          "p10_ari": round(float(np.percentile(aris, 10)), 3),
                          "share_above_075": round(float(np.mean(np.array(aris) >= 0.75)), 3)}}


def main():
    ids = [r["id"] for r in REAL]
    assert len(ids) == len(set(ids)), "duplicate id"
    assert all(r["urls"] and all(u.startswith("https://") for u in r["urls"]) for r in REAL), "record without URL"
    assert all(r["synthetic"] is False and r["role"] in ROLES and r["status"] in STATUS and sum(r["x"]) for r in REAL)

    X = np.array([r["x"] for r in REAL], dtype=float)
    roles = np.array([r["role"] for r in REAL])
    synth = synthesise(X, roles, np.random.default_rng(SEED))
    assert all(s["synthetic"] is True and s["id"].startswith("S") and "org" not in s for s in synth)

    real_res = analyse(REAL, SEED + 1)
    mixed_res = analyse(REAL + synth, SEED + 2)
    # synthetic records must never reach the real-only figures
    real_ids = [i for c in real_res["clusters"] for i in c["ids"]]
    assert real_res["n_synthetic"] == 0 and sorted(real_ids) == sorted(ids)
    assert sum(c["n"] for c in real_res["clusters"]) == len(REAL)

    for name, res in (("real", real_res), ("mixed", mixed_res)):
        for (title, summary, checks), c in zip(NAMES[name], res["clusters"]):
            for key, (lo, hi) in checks.items():
                v = c["means"][KEYS.index(key)]
                assert lo <= v <= hi, "cluster name %r no longer fits (%s=%s): rewrite NAMES" % (title, key, v)
            c["name"], c["summary"] = title, summary
    for c, actions in zip(real_res["clusters"], ACTIONS):
        c["actions"] = actions

    # every linked register ID must exist in the assessment report
    report = (ROOT / "assessment" / "report.html").read_text(encoding="utf-8")
    for a in (a for group in ACTIONS for a in group):
        for rid in a["register"]:
            assert re.search(r"\b%s\b" % rid, report), "unknown register ID " + rid

    data = {
        "accessed": ACCESSED, "seed": SEED,
        "features": [{"key": k, "label": l, "definition": d} for k, l, d in FEATURES],
        "roles": ROLES, "status": STATUS,
        "real": REAL, "synthetic": synth,
        "results": {"real": real_res, "mixed": mixed_res},
    }
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text("// Generated by tools/cluster_incidents.py. Do not edit by hand.\n"
                   "window.INCIDENTS = " + json.dumps(data, ensure_ascii=True, separators=(",", ":")) + ";\n")

    for name, res in data["results"].items():
        print("\n==", name, "n=%d" % res["n"], "synthetic=%d" % res["n_synthetic"], res["stability"])
        print("  ", " ".join("k%d:in=%s,sil=%s" % (d["k"], d["inertia"], d["silhouette"]) for d in res["diagnostics"]))
        for j, c in enumerate(res["clusters"]):
            print("  cluster", j, c["n"], c["roles"])
            print("     ", {KEYS[i]: round(v, 2) for i, v in enumerate(c["means"]) if v})
            if name == "real":
                print("     ", " ".join(c["ids"]))
    print("\nroles:", {r: int((roles == r).sum()) for r in ROLES})
    print("orgs:", {o: sum(r["org"] == o for r in REAL) for o in sorted({r["org"] for r in REAL})})


if __name__ == "__main__":
    main()
