#!/usr/bin/env python3
"""Build methodology-data.js for methodology.html from the committed assessment report and data files.

Usage:  python3 tools/build_methodology.py [--research DIR]

Everything quoted on the page is copied from assessment/report.html, data.json, sayari-network.json and hw-risk.js.
The only text written here is the set of consistency notes (NOTES), which the page labels as page notes and never as
a rationale. A rationale that the report does not record is marked "rationale not recorded".
--research optionally adds the public-source table of the research folder's evidence.md (access status per source).
Without it, the rows already in methodology-data.js are kept.
"""
import argparse, hashlib, html, json, pathlib, re, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "methodology-data.js"
NR = "rationale not recorded"


def read(p):
    return (ROOT / p).read_text(encoding="utf-8")


def text(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", s or ""))).strip()


def clean(s):
    """Keep only simple formatting and https/anchor links from report markup."""
    def tag(m):
        end, name, rest = m.group(1), m.group(2).lower(), m.group(3)
        if name not in ("a", "br", "b", "ul", "ol", "li", "table", "tr", "th", "td", "h4"):
            return " " if name == "span" else ""
        if name == "a" and not end:
            h = re.search(r'href="([^"]*)"', rest)
            url = h.group(1) if h else ""
            if url.startswith("#"):
                url = "assessment/report.html" + url
            return '<a href="%s" target="_blank" rel="noopener">' % url if url.startswith(("https://", "assessment/")) else "<a>"
        return "<%s%s>" % (end, name)
    return re.sub(r"<(/?)([a-zA-Z0-9]+)([^>]*)>", tag, s or "").strip()


def tables(chunk):
    out = []
    for t in re.findall(r"<table[^>]*>(.*?)</table>", chunk, re.S):
        out.append([re.findall(r"<t[hd][^>]*>(.*?)</t[hd]>", r, re.S) for r in re.findall(r"<tr[^>]*>(.*?)</tr>", t, re.S)])
    return out


def section(report, n):
    i = report.index('id="t%d"' % n)
    j = report.find('<section class="tab"', i)
    return report[report.index(">", i) + 1: j if j > 0 else len(report)]


def table_after(report, marker):
    i = report.index(marker)
    tag = report.rfind("<", 0, i)
    return tables(report[tag if report.startswith("<table", tag) else i:])[0]


# Consistency notes by this page's author, from reading the report. Not rationales.
NOTES = {
    "GOV-01": ["The residual text says the playbook can reduce how long access is lost, not how often a directive happens. Duration is an impact matter, yet likelihood moves from 4 to 3 and impact stays 4. The reason for the likelihood change is not recorded."],
    "AI-01": ["The residual text explains why the risk is not reduced further (campaigns shorter, not stopped). It does not say why likelihood moves from 5 to 4 while the Tab 2 definition of 5 (occurring now) would still apply."],
    "INS-02": ["The residual text says deputies and runbooks reduce the impact of an absence, but residual impact stays 4 and likelihood moves from 3 to 2."],
    "TPS-04": ["The residual text speaks about the chance of an undetected link. Why impact also falls from 4 to 3 is not recorded.", "The treatment plan sends approval to General Counsel and the executive risk committee, above what Tab 2 requires for a Moderate residual."],
    "TPS-06": ["The residual text says training concentration keeps likelihood at 3. Why it falls from 4 to 3 at all is not recorded."],
    "TPS-01": ["Tab 7 notes this risk had no corrective action (Not yet covered). The consolidated corrective-action list still has none."],
    "GOV-03": ["No role is labelled risk owner: the card names a treatment owner and an executive sponsor, although Tab 2 makes the risk owner the accountable executive and lists no named owner as an escalation trigger."],
    "CYB-01": ["The card cites deck CYB-03 for weight protection. In this report CYB-03 is the dependency risk: deck and report IDs do not correspond.", "Residual is High, but approval is by the CEO and board risk committee because impact is 5. The Tab 2 approval table does not state an impact-5 rule; the escalation triggers do."],
    "CYB-02": ["The card cites deck CYB-03 for isolation. Deck and report IDs do not correspond (deck CYB-02 is administrator MFA).", "Not re-assessed against the newer publications (report Tab 9)."],
    "AI-05": ["Impact driver is given as Privacy, which is not one of the seven impact types in Tab 2 (confidentiality is the nearest)."],
}
NOTES["AI-01"].append("Impact lists Competitive, which is not one of the seven impact types in Tab 2.")
# (likelihood level, impact level) the report gives no reason for. A pointer to another score, "our judgement", or a bare
# list of impact types does not say why that level was chosen.
L_GAP = {"CYB-01", "CYB-02", "CYB-03", "CYB-04", "GOV-02", "PHY-01", "PHY-02", "TPS-01", "TPS-03", "TPS-04", "TPS-05", "TPS-06"}
I_GAP = {"GOV-01", "GOV-02", "CYB-02", "CYB-03", "CYB-04", "AI-03", "AI-04", "PHY-01", "PHY-02", "INS-02", "TPS-01", "TPS-03", "TPS-05", "TPS-06"}
RES_GAP = {"GOV-01": "likelihood", "AI-01": "likelihood", "TPS-04": "impact", "TPS-06": "likelihood"}


def band(score):
    return "Low" if score <= 4 else "Moderate" if score <= 9 else "High" if score <= 14 else "Very high" if score <= 19 else "Critical"


def build(research):
    report = read("assessment/report.html")
    data = json.loads(read("data.json"))
    net = json.loads(read("sayari-network.json"))
    t2, t3, t4 = section(report, 2), section(report, 3), section(report, 4)
    t7, t9, t1 = section(report, 7), section(report, 9), section(report, 1)

    def rows(marker):
        tb = table_after(report, marker)
        return {text(r[0]): r for r in tb[1:] if r}

    prio_tb = table_after(report, 'id="prio-register"')
    prio = {text(r[1]): [text(c) for c in r] for r in prio_tb[1:]}
    why = rows('id="matrix-why"')
    treat = rows('id="treatment-all"')
    cross = {}
    for tb in tables(section(report, 5)):
        for r in tb[1:]:
            cross[text(r[0])] = r
    actions = {}
    for tb in tables(t7):
        if tb and text(tb[0][0]) == "No.":
            for r in tb[1:]:
                actions.setdefault(text(r[1]), []).append({"no": text(r[0]), "finding": text(r[2]), "action": text(r[3]), "owner": text(r[4]), "due": text(r[5]), "evidence": text(r[6])})

    src = {s["id"]: s for s in data["sources"]}
    sitepage = next(p for p in data["pages"] if p["id"] == "risk")
    site_rows = {}
    for b in sitepage["blocks"]:
        if b.get("type") == "table" and b.get("cols", [""])[0] == "ID":
            for r in b["rows"]:
                site_rows[r[0]] = r
    riskmap = {r["id"]: r for r in data["riskmap"]}

    added = {}
    for rev, when, subj in [l.split("|", 2) for l in git("log", "--reverse", "--format=%h|%ad|%s", "--date=short", "--", "assessment/report.html").splitlines()]:
        for rid in re.findall(r'class="id">([A-Z]+-\d\d)<', git("show", rev + ":assessment/report.html")):
            added.setdefault(rid, {"commit": rev, "date": when, "subject": subj})

    layers = json.loads(read("assessment/risk-layers.json")) if (ROOT / "assessment/risk-layers.json").exists() else {}
    records = []
    for c in re.split(r'(?=<div class="card"[^>]*id="risk-)', report)[1:]:
        c = c[: c.index("</dl>") + 5]
        rid = re.search(r'class="id">([^<]+)<', c).group(1)
        f, labels = {}, {}
        for k, v in re.findall(r"<dt>(.*?)</dt><dd>(.*?)</dd>", c, re.S):
            key = re.sub(r"\s*\(proposed\)", "", text(k))
            f[key], labels[key] = v, text(k)

        def lis(key):
            m = re.search(r"L\s*(\d)\s*x\s*I\s*(\d)\s*=\s*<span[^>]*>([^<]*?)\s*(\d+)</span>", f[key])
            return {"L": int(m.group(1)), "I": int(m.group(2)), "band": m.group(3).strip(), "score": int(m.group(4)),
                    "text": clean(f[key][m.end():]).lstrip(". ")}
        inh, res = lis("Inherent rating"), lis("Residual rating")
        w = why["%s" % rid]
        p = prio[rid]
        note = re.search(r'<span class="note">(.*?)</span>', f["Treatment"], re.S)
        owner = text(note.group(1)) if note else ""
        treatment = clean(f["Treatment"][: note.start()] if note else f["Treatment"])
        driver = re.search(r"Impact driver:\s*([^.]+)\.", text(f["Inherent rating"])) or re.search(r"Impact \d \(([^)]+)\)", text(f["Inherent rating"])) or re.search(r"Impact \d: ([^.;]+)", text(f["Inherent rating"]))
        tr = treat[rid]

        # sources: links on the card, then site records the card names
        links, seen = [], set()
        layer = layers.get(rid)

        def add(title, url, how, grade=""):
            if (title, url) not in seen:
                seen.add((title, url))
                links.append({"title": title, "url": url, "how": how, "grade": grade})
        for url, title in re.findall(r'<a href="(https://[^"]+)"[^>]*>(.*?)</a>', c, re.S):
            add(text(title), html.unescape(url), "linked on the risk card")
        body = text(c) + " " + text(w[2])
        site_evidence = []
        refs = []
        for m in re.finditer(r"riskmap ([A-Z]\d+)((?:\s*(?:and|,)\s*[A-Z]\d+)*)|\((?:riskmap )?([RGMBVX]\d+)\)", body):
            refs += re.findall(r"[RGMBVX]\d+", m.group(0))
        for ref in dict.fromkeys(refs):
            rm = riskmap.get(ref)
            if not rm:
                continue
            site_evidence.append("%s %s: L%s I%s, grade %s. %s" % (ref, rm["name"], rm["L"], rm["I"], rm["g"], rm["note"]))
            row = site_rows.get(ref)
            if row:
                ev = row[3]
                site_evidence.append("%s evidence on the site Risk page: %s (grade %s)." % (ref, ev.get("t", ""), ev.get("g", "")))
                for sid in ev.get("s", []):
                    if sid in src:
                        add(src[sid]["title"], src[sid]["url"], "site evidence for %s" % ref, ev.get("g", ""))
        for sid in src:
            if re.search(r"\b%s\b" % re.escape(sid), body):
                add(src[sid]["title"], src[sid]["url"], "source id %s named in the report" % sid)
        if "site concentration sheet" in text(c):
            for con in data["concentration"]:
                if con["iso"] == "TWN":
                    for sid in con["src"]:
                        add(src[sid]["title"], src[sid]["url"], "site concentration record the card quotes: " + con["item"], con["grade"])
        plain = [x for x in ["Gabaldon (2026) thesis, no URL" if re.search(r"thesis|Gabaldon", body) else "",
                             "Course deck (slide references), no URL" if re.search(r"deck", body) or any("deck" in e for e in site_evidence) else "",
                             "BACKLOG.md in the repository (Sayari pass, pending review)" if "BACKLOG" in body else "",
                             "PEER-REVIEW.md in the repository" if "PEER-REVIEW" in body else ""] if x]

        triggers = []
        if inh["score"] >= 15 or res["score"] >= 15:
            triggers.append("Very high or Critical (15 or more)")
        if inh["I"] == 5 or res["I"] == 5:
            triggers.append("impact 5")
        if rid == "TPS-04":
            triggers += ["sanctions-adjacent supplier link", "unresolved watchlist path"]

        gaps = []
        if rid in L_GAP:
            gaps.append({"kind": "Likelihood level", "what": "why likelihood is %d" % inh["L"], "recorded": text(w[2])})
        if rid in I_GAP:
            gaps.append({"kind": "Impact level", "what": "why impact is %d" % inh["I"], "recorded": text(w[3])})
        if rid in RES_GAP:
            dim = RES_GAP[rid]
            k = "L" if dim == "likelihood" else "I"
            gaps.append({"kind": "Residual change", "what": "why %s moves from %d to %d" % (dim, inh[k], res[k]), "recorded": text(w[5])})

        assert (int(p[4]), int(p[5]), int(p[6])) == (inh["L"], inh["I"], inh["score"]), (rid, "register differs from card")
        records.append({
            "id": rid, "anchor": "risk-" + rid.lower(), "rank": int(p[0]), "category": p[2], "title": p[3],
            "statement": text(f["Risk statement"]), "cause": text(f["Cause, event, consequence"]), "assets": text(f["Assets and processes"]),
            "inherent": inh, "residual": res, "driver": driver.group(1).strip() if driver else "",
            "lWhy": text(w[2]), "iWhy": text(w[3]), "rWhy": text(w[5]), "confidence": text(w[6]), "needed": text(w[7]),
            "controls": clean(f["Existing controls"]), "controlGaps": clean(f["Control gaps"]),
            "decision": text(tr[1]), "decisionWhy": text(tr[2]), "isoProposed": text(tr[3]), "csf": text(tr[4]),
            "accountable": text(tr[5]), "target": text(tr[6]), "treatment": treatment, "owner": owner, "ownerRegister": p[10], "registerResidual": p[9],
            "added": added.get(rid), "mapping": clean(f.get("Framework mapping", "")),
            "mappingLabel": labels.get("Framework mapping", "Framework mapping"),
            "crosswalk": clean(cross[rid][2]) if rid in cross else "",
            "evidenceNeeded": text(f.get("Evidence needed", "")), "threats": text(f.get("Threat types (Tab 3 ledger)", "")),
            "actions": actions.get(rid, []), "sources": links, "plainSources": plain, "siteEvidence": site_evidence,
            "layer": layer, "triggers": triggers, "gaps": gaps, "notes": NOTES.get(rid, []),
        })
    records.sort(key=lambda r: r["rank"])

    # ---- source register ----
    reg = {}

    def entry(url, title, publisher="", date="", key=None):
        k = url or key or title
        e = reg.setdefault(k, {"url": url, "title": title, "publisher": publisher, "date": date, "access": [], "supports": [], "grades": [], "ids": []})
        e["publisher"] = e["publisher"] or publisher
        e["date"] = e["date"] or date
        return e

    def push(lst, v):
        if v and v not in lst:
            lst.append(v)

    cited = {}

    def walk(o, where):
        if isinstance(o, dict):
            ids = list(o.get("s") or []) if isinstance(o.get("s"), list) else []
            ids += list(o.get("src") or []) if isinstance(o.get("src"), list) else []
            for sid in ids:
                if isinstance(sid, str):
                    c = cited.setdefault(sid, ([], []))
                    label = o.get("k") or o.get("label") or o.get("n") or o.get("name") or o.get("t") or o.get("item") or ""
                    push(c[0], where + (": " + text(str(label))[:90] if label else ""))
                    push(c[1], o.get("g") or o.get("grade") or "")
            for v in o.values():
                walk(v, where)
        elif isinstance(o, list):
            for v in o:
                walk(v, where)
    for k, v in data.items():
        if k == "pages":
            for pg in v:
                walk(pg, "page " + pg["id"])
        elif k != "sources":
            walk(v, k)
    for s in data["sources"]:
        e = entry(s["url"], s["title"], s["publisher"], s["date"], s["id"])
        e["ids"].append("data.json " + s["id"])
        sup, gr = cited.get(s["id"], ([], []))
        for x in sup:
            push(e["supports"], x)
        for g in gr:
            push(e["grades"], g)

    old = {}
    if OUT.exists():
        m = re.search(r"window\.METHOD_DATA=(.*);\s*$", OUT.read_text(encoding="utf-8"), re.S)
        old = json.loads(m.group(1)) if m else {}
    research_rows = old.get("researchRows", [])
    research_hash = old.get("researchHash", "")
    if research:
        ev = (pathlib.Path(research) / "evidence.md").read_bytes()
        research_hash = hashlib.sha256(ev).hexdigest()[:16]
        block = ev.decode().split("## Public sources", 1)[1].split("\n## ", 1)[0]
        research_rows = []
        for line in block.splitlines():
            cells = [x.strip() for x in line.strip().strip("|").split("|")]
            if line.startswith("|") and len(cells) == 6 and cells[5].startswith("http"):
                research_rows.append(cells)
    for key, pub, title, date, access, url in research_rows:
        e = entry(url, title, pub, date, key)
        push(e["ids"], "research " + key)
        push(e["access"], access + " (research evidence register)")

    names = {n["id"]: n["name"] for n in net["nodes"]}
    for kind, items in (("node", net["nodes"]), ("link", net["links"])):
        for it in items:
            what = it["name"] if kind == "node" else "%s to %s (%s, %s)" % (names.get(it["source"]), names.get(it["target"]), it["rel"], it["confidence"])
            for s in (it.get("sources") or []) if kind == "node" else (it.get("evidence") or []):
                url = s.get("url") or ""
                if not url.startswith("http") or "graph.sayari.com/resource" in url:
                    continue
                e = entry(url, s.get("title") or url)
                push(e["ids"], "network")
                push(e["supports"], "network " + kind + ": " + what)

    for url, title in re.findall(r'<a href="(https://[^"]+)"[^>]*>(.*?)</a>', report, re.S):
        url = html.unescape(url)
        e = entry(url, text(title))
        push(e["ids"], "assessment report")
        push(e["access"], "accessed 2026-12-03 (stated in the report)")
    for url in re.findall(r"https://[^\s<\"';]+", section(report, 9)):
        e = entry(url.rstrip(".,)"), url.rstrip(".,)"))
        push(e["ids"], "assessment report")
        if "424b4" in url:
            push(e["access"], "NOT opened: HTTP 403 (assessment report, Tab 9)")
        else:
            push(e["access"], "accessed 2026-12-03 (stated in the report)")
    for r in records:
        for s in r["sources"]:
            if s["url"] in reg:
                push(reg[s["url"]]["supports"], "risk " + r["id"])

    hw = read("hw-research.js")
    block = hw[hw.index("const SOURCES={"): hw.index("const c=(s,text")]
    for key, title, url in re.findall(r"^\s*(\w+):\['((?:[^'\\]|\\.)*)','([^']+)'\]", block, re.M):
        e = entry(url, title.replace("\\'", "'"))
        push(e["ids"], "hardware research " + key)
        push(e["supports"], "hardware teardown research claims")
        push(e["access"], "listed in hw-research.js, accessed 2026-12-03 (a page counts as opened only for claims marked sourced)")

    for title, publisher, date, supports, access in [
        ("The Human Architecture of Cyber Risk (thesis), Gabaldon, B.", "Thesis", "2026", "threat types TT1 to TT8, FMA-C method, INS-01, INS-02", "local document; no URL"),
        ("NYU SPS course deck: Anthropic Supply Chain, Third-Party and Integrated Risk Assessment", "Project author (student case study)", "2026-12", "riskmap G1, G2, G3, M1, M2, V1; planned actions cited as deck CYB-02, CYB-03; illustrative internal gaps", "local document; no URL"),
        ("ISO/IEC 27001:2022", "ISO/IEC", "2022", "control and clause references", "licensed standard; report says exact wording should be checked against it"),
        ("ISO/IEC 27001:2022 to NIST CSF 2.0 informative reference", "NIST", "", "framework crosswalk", "NOT retrieved (report Tab 5)"),
        ("Reference reading: Clinton, Jones, McCarthy; Axiom and FTK; CISA and SANS guidance", "Various", "", "background only", "edition details not added; not to be cited yet"),
        ("Sayari Graph records", "Sayari", "2026-12-03", "network links, company flags, grade S items", "queried through Sayari tools; no record ids returned (research gap 29)"),
        ("Morningstar article citing the S-1", "Morningstar", "", "AI-01 revenue context", "NOT opened: HTTP 403 (assessment report, Tab 9)"),
    ]:
        e = entry("", title, publisher, date, title)
        push(e["supports"], supports)
        push(e["access"], access)

    hwcounts = json.loads(subprocess.check_output(["node", "-e", (
        "const R=require('./hw-risk.js'),D=require('./data.json');const s=R.shareRecords(D);"
        "console.log(JSON.stringify({threshold:R.THRESHOLD,shares:s.length,flagging:s.filter(x=>x.flags).map(x=>[x.product,x.maker,x.share,x.pct,x.grade,!!x.parts]),"
        "notCounted:s.filter(x=>x.pct==null).map(x=>[x.product,x.maker,x.share,x.why]),"
        "conc:D.concentration.map(c=>[c.item,c.label,R.concPct(c),c.grade])}))")], cwd=ROOT))

    def count(items, key):
        out = {}
        for it in items:
            k = str(it.get(key))
            out[k] = out.get(k, 0) + 1
        return out

    claims = {}
    for s in re.findall(r"\bc\('([SDGX])'", hw):
        claims[s] = claims.get(s, 0) + 1

    method_tables = {
        "likelihood": clean_table(tables(t2)[0]), "impact": clean_table(tables(t2)[1]), "bands": clean_table(tables(t2)[2]),
        "options": clean_table(tables(t2)[3]), "approval": clean_table(tables(t2)[4]), "types": clean_table(tables(report[report.index("Risk types used in this assessment</h3>"):])[0]),
        "grades": clean_table(tables(t3[t3.index("Evidence grades"):])[0]),
    }

    def para(sec, pattern):
        m = re.search(pattern, sec, re.S)
        return clean(m.group(1)) if m else ""
    quotes = {
        "scope": para(t1, r"(The proposed ISMS covers.*?)</"),
        "outside": text(re.search(r"Outside-in evidence only\..*?</(?:div|p)>", t1, re.S).group(0)),
        "formula": para(t2, r"Formula\.</b>(.*?)</div>"),
        "impactHow": para(t2, r"(How each type is assessed:.*?)</p>"),
        "triggers": para(t2, r"Escalation triggers.*?(<ul>.*?</ul>)"),
        "scaleNote": para(t2, r"(Scales and bands are.*?)</p>"),
        "confidence": text(re.search(r"<p[^>]*>((?:(?!</p>).)*No score is rated High confidence(?:(?!</p>).)*)</p>", report, re.S).group(1)),
        "layerTier": clean(re.search(r"Risk by layer and tier</h3><div class=\"box\">(.*?)</div>", report, re.S).group(1).replace("</p>", "<br><br>")),
        "impactScale": text(t3[t3.find("Impact scale"):t3.find("Inherent (before treatment)")]),
        "selection": text(t4).split("Selection rule.")[1].split(" AI-01 Rivals")[0].strip(),
        "controlLabels": text(t4).split("Control labels:")[1].split("Risk ID")[0].strip(),
        "navAid": text(t4).split("Navigation aid, not proof of conformity.")[1].split("Control labels")[0].strip(),
        "limits": clean(t9[t9.index("Limitations"):].split("</h3>", 1)[1]),
        "t9method": clean(t9[t9.index(">Method</h3>") + 12: t9.index("Limitations")].rsplit("<h3", 1)[0]),
        "t9sources": text(t9).split("Sources ")[1].split("Threat types:")[0].strip(),
    }

    return {
        "commit": git("log", "-1", "--format=%h", "--", "assessment/report.html", "assessment/risk-layers.json", "data.json", "sayari-network.json", "hw-risk.js", "hw-research.js").strip(),
        "reportCommit": git("log", "-1", "--format=%h", "--", "assessment/report.html").strip(),
        "reportSha": hashlib.sha256(report.encode()).hexdigest()[:16],
        "reportDirty": bool(git("status", "--porcelain", "--", "assessment/report.html", "assessment/risk-layers.json", "data.json").strip()),
        "asOf": data["asOf"], "records": records, "tables": method_tables, "quotes": quotes,
        "sources": sorted(reg.values(), key=lambda e: (e["publisher"] or "zz", e["title"])),
        "researchRows": research_rows, "researchHash": research_hash,
        "companies": count(data["companies"], "lvl"), "companyRule": next(p for p in data["pages"] if p["id"] == "companies")["blocks"][0]["html"],
        "network": {"nodes": len(net["nodes"]), "links": len(net["links"]), "confidence": count(net["links"], "confidence"), "rel": count(net["links"], "rel"),
                    "relationship": count(net["links"], "relationship"), "tierRule": net["meta"]["tierRule"], "layerSource": net["meta"]["layerSource"],
                    "layers": net["meta"]["layers"], "verified": net["meta"]["verified"]},
        "chain14": [[l["n"], l["name"], l["choke"]] for l in data["chain14"]["layers"]],
        "tiers": [[t["id"], t["name"], t.get("explain", "")] for t in data["tiers"]],
        "hardware": hwcounts, "claimStatus": claims,
    }


def clean_table(tb):
    return [[clean(c) for c in r] for r in tb]


def git(*a):
    return subprocess.check_output(["git", "-C", str(ROOT)] + list(a)).decode()


def check(d):
    r = d["records"]
    assert len(r) == 22, "expected 22 records, got %d" % len(r)
    assert len({x["id"] for x in r}) == 22
    assert sorted(x["rank"] for x in r) == list(range(1, 23))
    for x in r:
        for k in ("inherent", "residual"):
            v = x[k]
            assert v["L"] * v["I"] == v["score"], (x["id"], k, "score")
            assert band(v["score"]).lower() == v["band"].lower(), (x["id"], k, v["band"])
        assert x["registerResidual"].startswith(str(x["residual"]["score"]) + " ("), (x["id"], "register residual differs from card")
        assert x["lWhy"] and x["iWhy"] and x["rWhy"] and x["decision"] and x["decisionWhy"] and x["added"], x["id"]


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--research")
    args = ap.parse_args()
    d = build(args.research)
    check(d)
    OUT.write_text("// Generated by tools/build_methodology.py. Do not edit by hand.\nwindow.METHOD_DATA=" +
                   json.dumps(d, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/") + ";\n", encoding="utf-8")
    g = [x for r in d["records"] for x in r["gaps"]]
    kinds = {}
    for x in g:
        kinds[x["kind"]] = kinds.get(x["kind"], 0) + 1
    print("records", len(d["records"]), "gaps", len(g), kinds, "sources", len(d["sources"]), "commit", d["commit"], "dirty", d["reportDirty"])
