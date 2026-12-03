/* The project presentation. Risk figures are parsed from assessment/report.html, risk-layers.json and the
   executive report at run time; SAVED below is a generated copy for file:// or a failed read. */
(function(){
'use strict';
const SAVED=/*DATA*/{"risks":[{"rank":1,"id":"AI-01","cat":"Cyber (AI-specific)","title":"Rivals distil Claude outputs into their own models, against terms","L":5,"I":4,"score":20,"band":"Critical","conf":"Medium","rScore":16,"rBand":"Very high","rL":4,"rI":4,"owner":"Head of Trust and Safety (treatment owner)","layer":14,"layerName":"Distribution","tier":"external actor","hitTier":0},{"rank":2,"id":"AI-03","cat":"Cyber (AI-specific)","title":"Prompt injection, direct or indirect, hijacks agentic or connected use","L":4,"I":4,"score":16,"band":"Very high","conf":"Medium","rScore":12,"rBand":"High","rL":3,"rI":4,"owner":"Head of Product Security (treatment owner)","layer":14,"layerName":"Distribution","tier":"external actor","hitTier":0},{"rank":3,"id":"AI-04","cat":"Cyber (AI-specific)","title":"Agents with excessive permissions or unsafe tools and connectors act harmfully","L":4,"I":4,"score":16,"band":"Very high","conf":"Medium","rScore":12,"rBand":"High","rL":3,"rI":4,"owner":"Head of Security Engineering (treatment owner)","layer":14,"layerName":"Distribution","tier":0,"hitTier":0},{"rank":4,"id":"CYB-03","cat":"Cyber","title":"Malicious or vulnerable dependency reaches build or deployment","L":4,"I":4,"score":16,"band":"Very high","conf":"Medium","rScore":12,"rBand":"High","rL":3,"rI":4,"owner":"Head of Engineering (treatment owner)","layer":13,"layerName":"Model developer: Anthropic","tier":1,"hitTier":0},{"rank":5,"id":"GOV-01","cat":"Governance (outside the four types)","title":"Government or export action cuts model access","L":4,"I":4,"score":16,"band":"Very high","conf":"Medium","rScore":12,"rBand":"High","rL":3,"rI":4,"owner":"General Counsel (risk owner)","layer":"cross-cutting","layerName":"cross-cutting","tier":"external actor","hitTier":0},{"rank":6,"id":"TPS-06","cat":"Supplier","title":"Cloud provider outage, account suspension or loss of a region","L":4,"I":4,"score":16,"band":"Very high","conf":"Medium","rScore":9,"rBand":"Moderate","rL":3,"rI":3,"owner":"Head of Infrastructure (treatment owner)","layer":12,"layerName":"Cloud platforms","tier":1,"hitTier":1},{"rank":7,"id":"CYB-02","cat":"Cyber","title":"Evaluation environment escapes to production or the internet","L":4,"I":4,"score":16,"band":"Very high","conf":"Medium","rScore":8,"rBand":"Moderate","rL":2,"rI":4,"owner":"Head of Security Engineering (treatment owner)","layer":13,"layerName":"Model developer: Anthropic","tier":0,"hitTier":0},{"rank":8,"id":"TPS-05","cat":"Supplier","title":"Taiwan concentration in advanced packaging and foundry","L":3,"I":5,"score":15,"band":"Very high","conf":"Medium","rScore":12,"rBand":"High","rL":3,"rI":4,"owner":"Head of Supply Chain, Hardware (treatment owner)","layer":9,"layerName":"Packaging and test","tier":2,"hitTier":2},{"rank":9,"id":"AI-02","cat":"Cyber (AI-specific)","title":"Training data or model is poisoned or backdoored","L":3,"I":5,"score":15,"band":"Very high","conf":"Low","rScore":10,"rBand":"High","rL":2,"rI":5,"owner":"Head of Training Data (treatment owner)","layer":13,"layerName":"Model developer: Anthropic","tier":"external actor","hitTier":1},{"rank":10,"id":"CYB-01","cat":"Cyber","title":"Model weights copied out by an external or insider channel","L":3,"I":5,"score":15,"band":"Very high","conf":"Medium","rScore":10,"rBand":"High","rL":2,"rI":5,"owner":"CISO (risk owner)","layer":13,"layerName":"Model developer: Anthropic","tier":"external actor","hitTier":0},{"rank":11,"id":"TPS-01","cat":"Supplier","title":"Software vendor or contractor access to customer data is misused","L":5,"I":3,"score":15,"band":"Very high","conf":"Medium","rScore":9,"rBand":"Moderate","rL":3,"rI":3,"owner":"Head of Vendor Risk (treatment owner)","layer":14,"layerName":"Distribution","tier":1,"hitTier":1},{"rank":12,"id":"CYB-04","cat":"Cyber","title":"Sign-on provider or administrator account phished or compromised","L":3,"I":4,"score":12,"band":"High","conf":"Medium","rScore":8,"rBand":"Moderate","rL":2,"rI":4,"owner":"CISO (risk owner)","layer":13,"layerName":"Model developer: Anthropic","tier":"external actor","hitTier":1},{"rank":13,"id":"INS-02","cat":"Insider","title":"Loss of one or two people holding critical security knowledge","L":3,"I":4,"score":12,"band":"High","conf":"Low","rScore":8,"rBand":"Moderate","rL":2,"rI":4,"owner":"Chief People Officer (risk owner)","layer":"cross-cutting","layerName":"cross-cutting","tier":0,"hitTier":0},{"rank":14,"id":"PHY-01","cat":"Physical","title":"Power, cooling or site failure at a rented data centre","L":3,"I":4,"score":12,"band":"High","conf":"Low","rScore":8,"rBand":"Moderate","rL":2,"rI":4,"owner":"Head of Infrastructure (treatment owner)","layer":11,"layerName":"Data centres, power","tier":1,"hitTier":1},{"rank":15,"id":"PHY-02","cat":"Physical","title":"GPU servers diverted in transit to restricted destinations","L":3,"I":4,"score":12,"band":"High","conf":"Low","rScore":8,"rBand":"Moderate","rL":2,"rI":4,"owner":"Head of Procurement and Trade Compliance (treatment owner)","layer":10,"layerName":"Servers, networking","tier":"external actor","hitTier":2},{"rank":16,"id":"TPS-03","cat":"Supplier","title":"Supplier that is also a shareholder influences decisions","L":3,"I":4,"score":12,"band":"High","conf":"Medium","rScore":8,"rBand":"Moderate","rL":2,"rI":4,"owner":"General Counsel (risk owner)","layer":"cross-cutting","layerName":"cross-cutting","tier":1,"hitTier":1},{"rank":17,"id":"TPS-04","cat":"Supplier","title":"Connected suppliers have flagged watchlist record matches","L":3,"I":4,"score":12,"band":"High","conf":"Low","rScore":6,"rBand":"Moderate","rL":2,"rI":3,"owner":"Head of Trade Compliance (treatment owner)","layer":"cross-cutting","layerName":"cross-cutting","tier":2,"hitTier":2},{"rank":18,"id":"GOV-02","cat":"Governance (outside the four types)","title":"Market confidence shock from public claims or rumour","L":4,"I":3,"score":12,"band":"High","conf":"Low","rScore":9,"rBand":"Moderate","rL":3,"rI":3,"owner":"Chief Financial Officer (risk owner)","layer":"cross-cutting","layerName":"cross-cutting","tier":"external actor","hitTier":0},{"rank":19,"id":"GOV-03","cat":"Governance (outside the four types)","title":"Risk ownership, acceptance and ISMS scope not evidenced","L":4,"I":3,"score":12,"band":"High","conf":"Low","rScore":6,"rBand":"Moderate","rL":2,"rI":3,"owner":"Chief Information Security Officer (treatment owner)","layer":"cross-cutting","layerName":"cross-cutting","tier":0,"hitTier":0},{"rank":20,"id":"AI-06","cat":"Cyber (AI-specific)","title":"Tampered model artifacts or compromised evaluation results","L":2,"I":5,"score":10,"band":"High","conf":"Low","rScore":10,"rBand":"High","rL":2,"rI":5,"owner":"Head of Model Release and Evaluation (treatment owner)","layer":13,"layerName":"Model developer: Anthropic","tier":0,"hitTier":0},{"rank":21,"id":"INS-01","cat":"Insider","title":"Privileged insider copies or misuses weights or customer data","L":2,"I":5,"score":10,"band":"High","conf":"Low","rScore":5,"rBand":"Moderate","rL":1,"rI":5,"owner":"CISO (treatment owner)","layer":"cross-cutting","layerName":"cross-cutting","tier":0,"hitTier":0},{"rank":22,"id":"AI-05","cat":"Cyber (AI-specific)","title":"Model extraction or inversion leaks training or personal data","L":2,"I":3,"score":6,"band":"Moderate","conf":"Low","rScore":6,"rBand":"Moderate","rL":2,"rI":3,"owner":"Head of Privacy (treatment owner)","layer":14,"layerName":"Distribution","tier":"external actor","hitTier":0}],"findings":[{"id":"F-01","risks":"CYB-02, CYB-01","fields":[["Condition","The public record and the site's plan show evaluation isolation and weight security as planned actions due June 2027 (fmacAnth FC1; deck CYB-03). No segregation test result or access log is in the record set."],["Criteria","ISO/IEC 27001:2022 8.22 and 8.31 (segregation); 8.2 and 8.3 (access); internal weight security standard (once adopted)."],["Cause","HYPOTHESIS: the controls were scheduled as a 2027 programme and have not yet been designed or tested, rather than being absent in an operating environment. To be verified by interview."],["Effect and risk","A breakout from an evaluation environment could expose the weight store (Very high, 16). Impact 5."],["Recommendation","Confirm the control status at each planned step. Where no test exists, run a breakout test before the next evaluation campaign and bring the planned date forward if testing shows a gap."],["Management response (proposed)","Owner: CISO. Action: breakout test and written status of each FC1 item. Due: 2027-02-28 for status; 2027-03-31 for the first test."],["Validation evidence","Signed test report; network rules export; updated FC1 status; closure at the next internal audit."]]},{"id":"F-02","risks":"TPS-04","fields":[["Condition","Sayari record matches show two-hop paths from a Super Micro group record to OFAC SDN firms, and from Applied Materials to OFAC SDN and BIS-listed firms (BACKLOG, 2026-12-03). No dated decision on any path is recorded. Trade-record name matches are noisy (PEER-REVIEW item 4)."],["Criteria","ISO/IEC 27001:2022 5.19, 5.21, 5.22, 5.31; internal supplier screening policy (to be confirmed)."],["Cause","HYPOTHESIS: screening was run on parent records and paths, but no owner was assigned to decide the flags. To be verified against the screening log."],["Effect and risk","Possible sanctions or export-control exposure if a flagged link is confirmed. Record matches are not findings of wrongdoing. Escalation trigger applies."],["Recommendation","Verify each path by identifier. Record a decision per path. Assign the decision to General Counsel."],["Management response (proposed)","Owner: Head of Trade Compliance (action); General Counsel (decision). Due: 2027-04-30 for first pass; 2027-09-30 for all paths."],["Validation evidence","Decision log with one entry per path; registry and shipment evidence attached; counsel memo for each exclusion or clearance."]]},{"id":"F-03","risks":"INS-02, GOV-03","fields":[["Condition","No succession plan, deputy list or runbook for critical security roles is in the record set. Risk owners by role are not named in any document reviewed."],["Criteria","ISO/IEC 27001:2022 5.2 (roles and responsibilities), 5.37 (documented operating procedures), 6.5 (responsibilities after termination)."],["Cause","HYPOTHESIS: roles are carried by a small group without written delegation. Not verified; the absence may be a gap in the public record only."],["Effect and risk","Loss of one person could stop weight-access approvals or incident response (L3 I4, 12)."],["Recommendation","Name a deputy for each critical role. Write the runbook for weight-access approval and incident response. Test one handover."],["Management response (proposed)","Owner: Chief People Officer with CISO. Due: 2027-03-31 for the deputy list; 2027-06-30 for the tested handover."],["Validation evidence","Signed deputy list; runbook; handover test record; re-test at the next internal audit."]]}],"treatments":[{"id":"AI-01","action":"Detect and disrupt distillation campaigns; verification and reseller controls; quarterly red team.","who":"CISO","date":"2027-06-30"},{"id":"AI-03","action":"Confirmation for outbound or irreversible actions; attack-success tracking per release.","who":"CISO","date":"2027-06-30"},{"id":"AI-04","action":"Agent and connector inventory; least privilege; default-deny egress.","who":"CISO","date":"2027-04-30"},{"id":"CYB-03","action":"SBOM per release, pinned dependencies, signed builds with provenance, protected CI secrets.","who":"Head of Engineering","date":"2027-08-31"},{"id":"GOV-01","action":"Write the access-suspension playbook and the export-control map for each model and service; add suspension clauses to cloud contracts.","who":"General Counsel","date":"2027-06-30"}],"decisions":["Approve this scope and name a risk owner for each risk by role (GOV-03), by 2027-03-31.","Direct the CISO to bring the weight security standard and evaluation isolation to the board risk committee (CYB-01, CYB-02), by 2027-06-30.","Direct General Counsel to decide every flagged supplier path, starting with those in TPS-04, with a first pass by 2027-04-30.","Fund the failover and exit plan for cloud training (TPS-06) and the second packaging source (TPS-05).","Take AI-01 to the board risk committee now; approve AI-03 and AI-04 controls and re-score AI-05 from tests, by 2027-03-31.","Accept the residual rating only in writing, by the approver named in Tab 2, and record it in the acceptance log."],"nextSteps":["By 2027-03-31: scope adopted, role owners named, first flagged-path pass started.","By 2027-06-30: weight security standard and evaluation isolation tested; access-suspension playbook approved.","By 2027-09-30: all flagged paths decided; failover tested; SBOM and signed builds in place."],"staffing":[["ISMS and risk lead","1.0 FTE for 12 months","Scope, statement of applicability, register, management review (assumption)"],["Security engineering","2.0 FTE for 9 months","Weight security standard, evaluation isolation, CI supply-chain controls (assumption)"],["Trade compliance analyst","1.0 FTE for 9 months","Verification of flagged paths; about 60 to 120 analyst days (assumption)"],["Infrastructure resilience","1.0 FTE for 9 months","Failover and exit plan (assumption)"],["AI security engineering","2.0 FTE for 12 months","Distillation detection, agent controls, data and model integrity (assumption)"],["Outside red team","One engagement, 4 to 6 weeks","Breakout and weight-access test (assumption)"],["Internal audit","0.5 FTE for 6 months","Run the work programme in Tab 6 (assumption)"]],"chain":[{"n":1,"name":"Mining","desc":"Quartz, gallium, germanium; China about 80% of gallium","choke":true},{"n":2,"name":"Refining, chemicals","desc":"Polysilicon, specialty gases, photoresists","choke":false},{"n":3,"name":"Silicon wafers","desc":"Mostly Japan and Taiwan suppliers","choke":false},{"n":4,"name":"Fab equipment","desc":"ASML (sole EUV), Applied, Lam, Tokyo Electron","choke":true},{"n":5,"name":"EDA software and IP","desc":"Synopsys, Cadence, Siemens EDA, Arm","choke":false},{"n":6,"name":"Chip design","desc":"Nvidia, Google with Broadcom, AWS, AMD","choke":false},{"n":7,"name":"Wafer fabrication","desc":"TSMC leading-edge nodes, Taiwan","choke":true},{"n":8,"name":"HBM memory","desc":"SK hynix, Samsung (about 90%), Micron","choke":true},{"n":9,"name":"Packaging and test","desc":"TSMC CoWoS (about 90%); Amkor, ASE","choke":true},{"n":10,"name":"Servers, networking","desc":"Contract assemblers; switches, optics","choke":false},{"n":11,"name":"Data centres, power","desc":"Grid, cooling; Fluidstack sites in TX, NY","choke":false},{"n":12,"name":"Cloud platforms","desc":"AWS, Google Cloud, Azure (also rivals)","choke":false},{"n":13,"name":"Model developer: Anthropic","desc":"Training, safety testing, inference","choke":false},{"n":14,"name":"Distribution","desc":"API, apps, cloud marketplaces; global customers","choke":false}],"tiers":[{"name":"Tier 1 · Compute and data centres","desc":"Who Anthropic contracts with directly"},{"name":"Tier 2 · Chip design and systems","desc":"Accelerator designers and rack builders"},{"name":"Tier 3 · Fabrication, memory, packaging","desc":"Foundry, HBM, CoWoS, substrates"},{"name":"Tier 4 · Tools and materials","desc":"Lithography, EDA, wafers, gases, minerals"}],"conc":[{"item":"AI-scale advanced packaging (CoWoS-class)","share":90,"label":"about 90%","grade":"R"},{"item":"AI server integration (ODM and EMS)","share":87,"label":"85 to 90%","grade":"E"},{"item":"Leading-edge foundry (TSMC, share of world foundry revenue)","share":72.5,"label":"72.5%","grade":"E"},{"item":"HBM memory revenue held by two Korean firms","share":83,"label":"83%","grade":"E"},{"item":"EUV lithography scanners (sole commercial supplier)","share":100,"label":"1 supplier","grade":"R"},{"item":"Gallium refining","share":80,"label":"about 80%","grade":"R"}],"counts":{"regs":53,"companies":80,"sources":115,"nodes":279,"links":325,"verified":"2026-12-03","direct":"0","both":"10","asOf":"2026-12-02"},"commit":"0327922"}/*END*/;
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
  return {risks,findings,treatments,decisions,nextSteps,staffing,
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
  return {by,bands,crit,fte,onlyAI01:crit.length===1&&crit[0].id==='AI-01',deep:R.filter(r=>r.tier==='3+'||r.tier===3).length};
}
const bandCls=b=>'b-'+String(b).toLowerCase().replace(/[^a-z]/g,'');
const pill=(b,n)=>`<span class="band ${bandCls(b)}">${esc(b)} ${esc(n)}</span>`;
const layerText=r=>typeof r.layer==='number'?`${r.layer} ${String(r.layerName).replace('Model developer: ','')}`:'Cross-cutting';
const tierText=r=>r.tier==='external actor'?`External, hits ${r.hitTier}`:`Tier ${r.tier}`;
const POINTS=D=>[
  'Anthropic rents its compute; the chain turns physical only two layers down',
  'Its biggest suppliers are also its rivals, and some are investors',
  'The chokepoints sit in the physical middle of the chain',
  'Governments can switch the product off',
  derive(D).onlyAI01?'The model itself is a target: distillation is currently the only Critical risk':'The model itself is a target of distillation'];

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
    ['Layer × Tier','risk-dashboard.html#view=layers','Point at the empty Tier 3+ column.']]},
  risk:{title:'Live: one risk record',views:[
    ['AI-01 record','risk-dashboard.html#risk=AI-01','Show the statement, rating rationale, treatment and evidence needed.']]},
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
function heat(){
  const inc=window.INCIDENTS; if(!inc) return {html:'<div class="panel">The incident data file did not load. Open the incident heatmap page.</div>',n:null};
  const r=inc.results.real, keep=inc.features.map((f,i)=>i).filter(i=>r.clusters.some(c=>c.means[i]>0));
  let h=`<div class="heat" style="grid-template-columns:330px repeat(${keep.length},1fr)"><div></div>${keep.map(i=>`<div class="hh">${esc(inc.features[i].label.replace('Availability Disruption','Availability').replace('Social Engineering','Social eng.').replace('System Alteration','System altered').replace('Data Compromise','Data loss'))}</div>`).join('')}`;
  r.clusters.forEach((c,row)=>{
    h+=`<div class="rh rise" style="--d:${row+1}">${esc(c.name)} (${c.n})</div>`+keep.map(i=>`<div class="rise" style="--d:${row+1};background:rgba(255,107,98,${(0.08+0.82*c.means[i]).toFixed(2)})">${c.means[i].toFixed(2)}</div>`).join('');
  });
  return {html:'<div class="tw heatwrap">'+h+'</div></div>',n:r.n,r,dropped:inc.features.length-keep.length};
}

function slides(D,state){
  const X=derive(D), by=X.by, P=POINTS(D), N=D.risks.length;
  const src=state.live?'Risk figures read live from assessment/report.html.':`Risk figures: saved copy of assessment/report.html at commit ${esc(D.commit||'unknown')}.`;
  const kick=(n,t)=>`<p class="kicker">${n?`Point ${n} of 5 · `:''}${esc(t)}</p>`;
  const H=heat();
  const rank=D.risks.slice().sort((a,b)=>a.rank-b.rank), top=rank.filter(r=>r.score>=16), at15=rank.filter(r=>r.score===15);
  const f=D.findings;
  const S=[];
  const add=(title,notes,html)=>S.push({title,notes,html});

  add('Title','Say who you are, that this is independent academic work, and that everything is from public records.',
  `<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:22px">
    <p class="kicker rise">Student research case study · NYU SPS Center for Global Affairs</p>
    <h1 class="rise" style="--d:1">Anthropic: Supply Chain, Third-Party and Integrated Risk Assessment</h1>
    <p class="rise" style="--d:2;font-size:26px;max-width:1000px">From the organization to its global value chain, its third parties and its risks, assessed with ISO/IEC 27001:2022 and NIST CSF 2.0.</p>
    <p class="rise" style="--d:3;font:600 28px var(--display)">Carolina de Almeida Pernambuco Moron · December 2026</p>
  </div>
  <p class="foot"><b>Independent academic work, not affiliated with or endorsed by Anthropic.</b> Public facts come from the sources listed on the last slide and on the site. Internal control gaps marked * come from the course scenario and are illustrative only; they are not claims about Anthropic.</p>`);

  add('Introduction and research question','Frame the problem: a software company whose product depends on a physical chain it does not own.',
  `${kick(0,'Introduction')}<h2>A model company depends on a physical chain it does not own</h2>
  <div class="body cols">
    <div class="stack">
      <div class="panel hot rise"><h3>Research question</h3><p style="font-size:27px;line-height:1.3">What does Anthropic depend on, which of those dependencies and third parties could stop or harm it, and what should be done first?</p></div>
      <div class="panel rise" style="--d:2"><h3>The organization</h3><p>Anthropic builds the Claude models and sells them through its apps, its API and the AWS, Google Cloud and Microsoft clouds. It rents most of its computing capacity from partners.</p></div>
    </div>
    <div class="stack">
      <div class="panel rise" style="--d:3"><h3>Method in three moves</h3><ol><li><b>Map</b> the dependencies: layers, tiers, providers, owners.</li><li><b>Score</b> likelihood and impact, before and after treatment.</li><li><b>Treat and prove</b>: actions, owners, dates, audit evidence.</li></ol></div>
      <div class="stats rise" style="--d:4"><div class="panel"><b>$16.3B</b><span>first-half 2026 revenue (S-1 and reporting)</span></div><div class="panel"><b>&lt;1%</b><span>of revenue from U.S. government contracts</span></div><div class="panel"><b>${N}</b><span>risks in the register</span></div></div>
    </div>
  </div>
  <p class="foot">Sources: Anthropic Form S-1 (Oct 2026); Morningstar on the S-1 (2026). Company figures are as cited in the original deck.</p>`);

  const site=demoOverlay('site','Open investigation design, methodology, report');
  add('The site and how to read it','Tour the menu in one breath; then give the reading keys. Optionally open one page.',
  `${kick(0,'What was built · how to read it')}<h2>The project is a working website, not only a slide deck</h2>
  <div class="body cols">
    <div class="tw rise"><table>
      <tr><th>Part of the site</th><th>What it answers</th></tr>
      <tr><td class="id">Globe, flat map, layers</td><td>Where each step of the chain is</td></tr>
      <tr><td class="id">Providers</td><td>Who supplies what to Anthropic</td></tr>
      <tr><td class="id">Network (Sayari)</td><td>${D.counts.nodes} records, ${D.counts.links} links</td></tr>
      <tr><td class="id">Hardware and film</td><td>The physical parts and their risks</td></tr>
      <tr><td class="id">Companies, rules</td><td>${D.counts.companies} profiles, ${D.counts.regs} measures</td></tr>
      <tr><td class="id">Risk dashboard</td><td>Matrix, register, treatments, audit</td></tr>
      <tr><td class="id">Methodology</td><td>Why each score; what is missing</td></tr>
      <tr><td class="id">Investigation design</td><td>How I would investigate</td></tr>
      <tr><td class="id">Incident heatmap</td><td>What goes wrong at AI companies</td></tr>
      <tr><td class="id">Report, executive report, deck</td><td>The written assessment</td></tr>
    </table></div>
    <div class="stack">
      <div class="panel rise" style="--d:2"><h3>Evidence grades</h3><p><b>S</b> Sayari record · <b>D</b> disclosed · <b>R</b> press report · <b>E</b> analyst estimate · <b>A</b> allegation or open case</p></div>
      <div class="panel rise" style="--d:3"><h3>Keys used here</h3><p><b class="amber">*</b> internal gap from the course scenario, illustrative, not a claim about Anthropic. <b class="amber">Simulated</b> audit findings show the format only.</p><p><b class="risk">Red</b> marks a chokepoint or a Critical risk.</p></div>
      <div class="panel rise" style="--d:4"><h3>Standards</h3><p>ISO/IEC 27001:2022 (clauses 6.1.2, 6.1.3, 9.2) and NIST CSF 2.0. A proposed assessment, not a certification.</p></div>
      <div class="openrow">${site.btn}</div>
    </div>
  </div>
  <p class="foot">Site data as of ${esc(D.counts.asOf)}; network verified ${esc(D.counts.verified)} (Sayari records shared with Sayari permission, plus public filings and reporting). ${D.counts.sources} source records.</p>${site.box}`);

  add('The five major points','State all five, slowly. This is the slide the audience should remember.',
  `${kick(0,'The five major points')}<h2>Five conclusions to take away</h2>
  <ol class="five">${P.map((t,i)=>`<li class="rise${i===4?' last':''}" style="--d:${i*2}"><b class="n">${i+1}</b><span class="t">${esc(t)}</span><button type="button" data-go="${[4,5,6,7,9][i]}">Show</button></li>`).join('')}</ol>`);

  add('1 Rented compute, physical two layers down','Point to layer 13 (Anthropic), then walk down. Customs data shows no hardware trail at tier 1.',
  `${kick(1,'14 layers and the tiers')}<h2>${esc(P[0])}</h2>
  <div class="body demo-right">
    <div class="stack">
      <div class="layers">${D.chain.map((l,i)=>`<div class="lay rise${l.choke?' choke':''}${l.n===13?' own':''}" style="--d:${(14-i)/2}"><b>${l.n}</b><span>${esc(l.name.replace('Model developer: ',''))}</span></div>`).join('')}</div>
      <div class="panel small"><b>Tiers on the map:</b> ${D.tiers.map(t=>esc(t.name.replace('Tier ','T').replace(' · ',' '))).join(' · ')}. Imports show no hardware trail at tier 1; the chain is visible from fabrication down.</div>
    </div>
    ${demoShell('hardware',`<h3>Rented, then physical</h3><p>Tier 1: cloud and data-centre contracts Anthropic pays directly.</p><p>Tier 2: chip designers and rack builders.</p><p>Tiers 3 and 4: foundry, memory, packaging, tools and materials, in Taiwan, South Korea, Japan, the Netherlands and China.</p>`)}
  </div>
  <p class="foot">Red layers are chokepoints. Layer grid after the course deck; the Sayari network view uses a different research layering (Liu et al. 2026).</p>`);

  add('2 Suppliers are rivals and investors','Name the three clouds. Say clearly which figure was not independently checked.',
  `${kick(2,'Providers and ownership')}<h2>${esc(P[1])}</h2>
  <div class="body demo-right">
    <div class="stack">
      <div class="tw rise"><table>
        <tr><th>Provider</th><th>Provides</th><th>Also</th></tr>
        <tr><td class="id">Amazon (AWS)</td><td>$100B+, ten years</td><td>Rival, investor</td></tr>
        <tr><td class="id">Google / Broadcom</td><td>TPU capacity</td><td>Rival, investor</td></tr>
        <tr><td class="id">Microsoft</td><td>$30B Azure</td><td>Rival, investor</td></tr>
        <tr><td class="id">Nvidia</td><td>GPUs</td><td>Investor</td></tr>
        <tr><td class="id">Fluidstack</td><td>$50B data centres</td><td>Builder</td></tr>
      </table></div>
      <div class="stats rise" style="--d:2">
        <div class="panel"><b>${esc(D.counts.both)}</b><span>are supplier and shareholder</span></div>
        <div class="panel"><b>48%</b><span>of revenue via the three clouds (R)</span></div>
        <div class="panel"><b>&gt;3/5</b><span>compute pledged to rivals (unchecked)</span></div>
      </div>
      <div class="panel small rise" style="--d:3"><b class="ice">Control:</b> the Long-Term Benefit Trust elects 4 of 7 directors; founders hold 50.1% of general votes.</div>
    </div>
    ${demoShell('providers',`<h3>One company, several roles</h3><p>The same names appear as supplier, reseller, shareholder and competitor.</p><p>Diversifying across three clouds protects against one failing, not against all three having their own models.</p>`)}
  </div>
  <p class="foot">Sources: site data and Sayari network; SEC free writing prospectus; Morningstar commentary as excerpted by the author (share not checked); original deck for governance figures.</p>`);

  add('3 Chokepoints in the physical middle','Read two or three bars. Then the twist: policy barely sees the tools underneath.',
  `${kick(3,'Chokepoints, and what policy does not see')}<h2>${esc(P[2])}</h2>
  <div class="body demo-right">
    <div class="stack">
      <div class="bars">${D.conc.map(c=>`<div class="bar"><span>${esc(c.item.replace(/ \(.*\)/,''))}</span><i><u style="--w:${c.share}%"></u></i><span class="ice">${esc(c.label)} (${esc(c.grade)})</span></div>`).join('')}</div>
      <div class="panel warn rise" style="--d:5"><h3>Policy is largely blind to the middle</h3><p><b class="amber">46</b> of 137 supply-chain elements get <b>no</b> policy mention; four dominant ones take <b class="amber">37.2%</b> of 573 mentions. EUV optics and light source: zero references.</p></div>
    </div>
    ${demoShell('views',`<h3>Five chokepoint layers</h3><p>1 Mining (gallium, China)<br>4 Fab equipment (ASML, EUV)<br>7 Wafer fabrication (TSMC)<br>8 HBM memory (Korea)<br>9 Packaging and test (CoWoS)</p><p>In the register, TPS-05 (Taiwan concentration) is ${by['TPS-05']?pill(by['TPS-05'].band,by['TPS-05'].score):'not read'}.</p>`)}
  </div>
  <p class="foot">Shares as graded on the site. Policy counts: Liu, Turobov, Coyle, Harding, Krook (2026), “The invisible AI supply chain”, AIxGEO, University of Cambridge (117 policy documents).</p>`);

  const g=by['GOV-01'], g2=by['GOV-02'];
  add('4 Governments can switch it off; sanctions','Tell the 18-day story, then be precise on sanctions: no direct flag is not zero exposure.',
  `${kick(4,'Government action and sanctions')}<h2>${esc(P[3])}</h2>
  <div class="body cols">
    <div class="stack">
      <div class="panel rise"><h3>March 2026</h3><p>Pentagon designates Anthropic a supply-chain risk, after a dispute over two use limits: no mass domestic surveillance, no fully autonomous weapons.</p></div>
      <div class="panel hot rise" style="--d:2"><h3>12 to 30 June 2026</h3><p>A Commerce export directive suspends two frontier models for <b class="risk">18 days</b>.</p></div>
      ${g?`<div class="panel rise" style="--d:3"><p><b>${g.id}</b> ${esc(g.title)}<br>L${g.L} × I${g.I} = ${pill(g.band,g.score)} · residual ${pill(g.rBand,g.rScore)}</p></div>`:''}
      <div class="panel small rise" style="--d:4">Market signal${g2?` (${g2.id}, ${esc(g2.band)} ${g2.score})`:''}: priced at $83 on 18 Nov; $81.91 on 24 Nov; +15.86% to $106.45 on 30 Nov during a quantum rumour. Prices and rumour as given in the course brief, which names no publisher.</div>
    </div>
    <div class="stack">
      <div class="panel warn rise" style="--d:2"><h3>Sanctions: what the records show</h3>
        <p><b class="ice">Anthropic’s own record:</b> ${esc(D.counts.direct)} flagged parties on the direct screen.</p>
        <p style="margin-top:8px"><b class="amber">Connected suppliers do have flags:</b></p>
        <ul><li>Amazon’s profile records a direct supplier that is a name-matched OFAC SDN trade record.</li><li>Super Micro and Applied Materials have two-hop paths to listed parties.</li><li>Megaspeed-linked firms carry U.S. Entity List flags.</li></ul>
        <p class="small" style="margin-top:8px">Record matches, not findings of wrongdoing; each needs verification. The earlier “zero within two steps” claim is withdrawn.</p></div>
      ${by['TPS-04']?`<div class="panel rise" style="--d:4"><p><b>TPS-04</b> ${esc(by['TPS-04'].title)}: ${pill(by['TPS-04'].band,by['TPS-04'].score)}, escalated for verification.</p></div>`:''}
    </div>
  </div>
  <p class="foot">Sources: Mayer Brown (Mar 2026); Greenberg Traurig and Digital Policy Alert (Jun 2026); Sayari screen; assessment report tabs 1 and 3.</p>`);

  const mx=demoOverlay('matrix','Open the live matrix');
  const counts=['Critical','Very high','High','Moderate','Low'].map(b=>`${X.bands[b]||0} ${b}`).join(' · ');
  add('Method and the 5 × 5 matrix','Explain L, I and the bands. Left is today, right is the 2027 target. Residual is not measured.',
  `${kick(0,'Risk method: likelihood × impact')}<h2>Treatment should move risks down and left; today ${(X.bands.Critical||0)+(X.bands['Very high']||0)} of ${N} are Very high or above</h2>
  <p class="small"><b>L</b> likelihood 1 to 5 × <b>I</b> impact 1 to 5 (worst of confidentiality, integrity, availability, safety, legal, financial, reputation). Bands: Low 1–4, Moderate 5–9, High 10–14, Very high 15–19, Critical 20–25.</p>
  <div class="mxs">
    <div><h3>Inherent: before treatment</h3>${matrix(D,'inherent')}</div>
    <div><h3>Residual: target after 2027 treatment</h3>${matrix(D,'residual')}</div>
  </div>
  <div class="openrow">${mx.btn}<span class="small">Inherent: ${counts}. Scores are judgements.</span></div>
  <p class="foot">${src}</p>${mx.box}`);

  const rk=demoOverlay('risk','Open the AI-01 record');
  add('5 The model is a target; top risks','Distillation first. Say that attributions are Anthropic’s allegations. Note no Tier 3+ risk.',
  `${kick(5,'Top risks, with likelihood, impact, layer and tier')}<h2>${esc(P[4])}</h2>
  <div class="tw"><table class="toprisks">
    <tr><th>ID</th><th>Risk</th><th>L</th><th>I</th><th>Inherent</th><th>Residual</th><th>Layer</th><th>Tier</th></tr>
    ${top.map((r,i)=>`<tr class="rise" style="--d:${i}" data-risk="${esc(r.id)}"><td class="id">${esc(r.id)}</td><td style="width:430px">${esc(r.title)}</td><td>${r.L}</td><td>${r.I}</td><td>${pill(r.band,r.score)}</td><td>${pill(r.rBand,r.rScore)}</td><td>${esc(layerText(r))}</td><td>${esc(tierText(r))}</td></tr>`).join('')}
  </table></div>
  <div class="openrow">${rk.btn}<span class="small">Next at 15: ${at15.map(r=>esc(r.id)).join(', ')}. ${X.deep?'':'No register risk is placed at Tier 3 or deeper.'}</span></div>
  <p class="foot">Distillation campaigns and their attribution are Anthropic’s own account. ${src}</p>${rk.box}`);

  const short=['Name a risk owner for every risk','Bring weight security and evaluation isolation to the board','Decide every flagged supplier path','Fund cloud failover and a second packaging source','Take AI-01 to the board now; approve agent and injection controls','Accept residual risk only in writing'];
  const whenOf=t=>(String(t||'').match(/\d{4}-\d{2}-\d{2}/g)||[]).join(', ');
  add('Treatments, decisions, cost, roadmap','Walk the table top to bottom, then ask for the decisions. Effort is in FTE, illustrative.',
  `${kick(0,'Treatments · decisions · cost · roadmap')}<h2>Five treatments, six decisions and about ${X.fte.toFixed(2)} FTE-years start the work</h2>
  <div class="body treat">
    <div class="stack">
      <div class="tw"><table><tr><th>Risk</th><th>Treatment (proposed)</th><th>Owner</th><th>Due</th></tr>
      ${D.treatments.map((t,i)=>`<tr class="rise" style="--d:${i}" data-treat="${esc(t.id)}"><td class="id">${esc(t.id)}</td><td>${esc(t.action.replace(/^Write the access-suspension playbook and the export-control map.*$/,'Access-suspension playbook, export map, cloud contract clauses.'))}</td><td>${esc(t.who)}</td><td style="white-space:nowrap">${esc(t.date)}</td></tr>`).join('')}</table></div>
      <div class="panel warn"><h3>Cost <span class="chip sim">Illustrative</span></h3><p class="small">About ${X.fte.toFixed(2)} FTE-years plus one outside red-team engagement. Planning assumptions, not quotes; the report gives no currency figure.</p></div>
    </div>
    <div class="stack">
      <div class="panel rise" style="--d:2"><h3>Decisions requested</h3><ol class="small">${D.decisions.map((d,i)=>`<li>${esc(short[i]||d)}${whenOf(d)?` <span class="ice">(${esc(whenOf(d))})</span>`:''}</li>`).join('')}</ol></div>
      <div class="panel rise" style="--d:4"><h3>Roadmap 2027</h3>${D.nextSteps.map(s=>`<p class="small">${esc(s.replace(/^By /,'By '))}</p>`).join('')}</div>
    </div>
  </div>
  <p class="foot">Treatments and dates from the assessment report; decisions, roadmap and staffing from the executive report. Staffing is a planning assumption.</p>`);

  const au=demoOverlay('audit','Open the live audit view');
  add('Audit findings: seven fields','Say “simulated” first. Read condition, hypothesis cause, then the evidence that closes it.',
  `${kick(0,'Audit findings and corrective actions')}<h2>A finding closes only when an auditor can see the evidence</h2>
  <div class="openrow"><span class="chip sim">Simulated / illustrative: not findings about Anthropic</span><span class="tabs">${f.map((x,i)=>`<button type="button" data-finding="${i}" aria-pressed="${i===0}">${esc(x.id)}</button>`).join('')}</span>${au.btn}</div>
  ${f.map((x,i)=>`<div class="fields" data-fpanel="${i}"${i?' hidden':''}>${x.fields.map((p,k)=>`<div class="panel rise" style="--d:${k}"><h3>${esc(p[0].replace(' and risk',' / risk'))}${k===0?` · ${esc(x.id)} (${esc(x.risks)})`:''}</h3><p>${esc(p[1])}</p></div>`).join('')}</div>`).join('')}
  <p class="foot">Cause is a hypothesis until verified. Source: assessment report, tab 7.</p>${au.box}`);

  const inc=demoOverlay('incidents','Open the live heatmap'), rs=H.r&&H.r.stability, k4=H.r&&H.r.diagnostics.find(d=>d.k===H.r.k);
  add('Incident heatmap, with its caveat','Show the pattern, then immediately say the clusters are not stable.',
  `${kick(0,'AI company incident heatmap')}<h2>Incidents group into access, abuse, exposure and rule-breaking, but the groups are unstable</h2>
  ${H.html}
  ${H.r?`<div class="panel warn rise" style="--d:5"><p><b class="amber">Do not treat the clusters as findings.</b> ${H.n} disclosed incidents; k-means with k = ${H.r.k}; silhouette ${k4.silhouette.toFixed(2)}; mean adjusted Rand index ${rs.mean_ari.toFixed(2)} over ${rs.bootstraps} resamples (1 = identical). Public disclosures only, coded by one coder, mostly about Anthropic.</p></div>`:''}
  <div class="openrow">${inc.btn}<span class="small">Share of each cluster’s records with the feature. Columns with no records are left out.</span></div>
  <p class="foot">Source: incident heatmap page; layout after Gabaldon (2026), Figure 3. Its data are not reused.</p>${inc.box}`);

  add('Limitations, next steps, sources','Close on honesty: outside-in, untested, unverified. Then the next steps and thank you.',
  `${kick(0,'Limitations · next steps · sources')}<h2>This is an outside-in judgement; verification is the next step</h2>
  <div class="body cols">
    <div class="stack">
      <div class="panel warn rise"><h3>Limitations</h3><ul class="small"><li>No internal system, contract or interview was examined.</li><li>Scores are judgements; none is calibrated or independently reviewed.</li><li>Sayari matches are often by name and need verification.</li><li>Methodology gaps: no definition for impact levels 2 and 4; per-type impact scores not recorded.</li><li>No register risk at Tier 3 or deeper; incident clusters unstable.</li></ul></div>
      <div class="panel rise" style="--d:2"><h3>Next steps</h3><ul class="small"><li>Verify flagged paths by identifier and record a decision.</li><li>Get internal evidence and re-score; add deeper-tier risks.</li><li>Independent review of ratings and methodology.</li></ul></div>
    </div>
    <div class="panel rise" style="--d:3"><h3>Sources</h3><ul class="small">
      <li>Anthropic Form S-1 and SEC filings (2026); company announcements</li>
      <li>Sayari knowledge graph: registry, watchlist, trade records</li>
      <li>Liu et al. (2026), AIxGEO, Cambridge, doi 10.17863/CAM.136717</li>
      <li>Gabaldon (2026), The Human Architecture of Cyber Risk, NYU SPS</li>
      <li>ISO/IEC 27001:2022; NIST CSF 2.0; NIST AI 600-1; MITRE ATLAS</li>
      <li>Mayer Brown; Greenberg Traurig; Digital Policy Alert (2026)</li>
      <li>Morningstar (excerpt, not opened); market figures from the course brief, no publisher named</li>
      <li>Full list: Methodology page, source register</li></ul>
      <p class="foot" style="margin-top:8px"><b>carolina-moron.github.io/Anthropic-AI-Supply-Chain</b></p></div>
  </div>
  <p class="foot">Independent academic work, not affiliated with or endorsed by Anthropic. * and “simulated” mark illustrative material.</p>`);
  return S;
}

if(typeof module!=='undefined'&&module.exports) module.exports={parseData,derive,slides,bandOf,FILES,POINTS};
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
  stage.innerHTML=S.map((s,i)=>`<section class="slide" data-n="${i}" aria-label="Slide ${i+1}: ${esc(s.title)}">${s.html}</section>`).join('');
  go(Math.min(cur,S.length-1),true);
}
const slideEl=i=>stage.children[i];

function go(i,silent){
  if(!S.length) return;
  const next=Math.max(0,Math.min(S.length-1,i)), changed=next!==cur;
  if(changed||silent){
    unload();
    if(slideEl(cur)) slideEl(cur).classList.remove('on');
    cur=next; slideEl(cur).classList.add('on');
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

stage.addEventListener('click',e=>{
  const t=e.target.closest('button,a'), box=e.target.closest('.demo');
  if(t){
    if(t.dataset.go!==undefined) go(+t.dataset.go);
    else if(t.dataset.load!==undefined) load(box,+t.dataset.load);
    else if(t.hasAttribute('data-expand')){ if(!box.querySelector('iframe')) load(box,0); expand(box); }
    else if(t.hasAttribute('data-close')) closeDemo(box);
    else if(t.dataset.overlay){ const o=t.closest('.slide').querySelector(`.overlay[data-demo="${t.dataset.overlay}"]`); o.classList.add('on'); o.querySelector('[data-close]').hidden=false; load(o,0); }
    else if(t.dataset.finding!==undefined){ const s=t.closest('.slide'); s.querySelectorAll('[data-finding]').forEach(b=>b.setAttribute('aria-pressed',b===t)); s.querySelectorAll('[data-fpanel]').forEach(p=>{ p.hidden=p.dataset.fpanel!==t.dataset.finding; }); }
    return;
  }
  if(!box&&!reading&&!String(window.getSelection&&window.getSelection()).length) go(cur+1);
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
    const c=slideEl(i).cloneNode(true); c.classList.remove('on'); c.querySelectorAll('iframe,.overlay').forEach(x=>x.remove()); c.setAttribute('aria-hidden','true'); c.inert=true;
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
  const k=e.key, onButton=e.target.closest&&e.target.closest('button,a,input,select,textarea');
  if(onButton&&(k===' '||k==='Enter')) return;
  if(reading&&[' ','ArrowUp','ArrowDown','PageUp','PageDown','Home','End'].includes(k)) return;
  const map={ArrowRight:()=>go(cur+1),ArrowDown:()=>go(cur+1),PageDown:()=>go(cur+1),' ':()=>go(cur+(e.shiftKey?-1:1)),
    ArrowLeft:()=>go(cur-1),ArrowUp:()=>go(cur-1),PageUp:()=>go(cur-1),Backspace:()=>go(cur-1),Home:()=>go(0),End:()=>go(S.length-1),
    f:full,o:()=>overview(),n:notes,p:presenter,
    e:()=>{ const box=slideEl(cur).querySelector('.demo:not(.overlay)'); if(box){ if(!box.querySelector('iframe')) load(box,0); expand(box); } },
    Escape:()=>{ overview(false); $('#notes').hidden=true; const s=slideEl(cur); s.querySelectorAll('.overlay.on').forEach(closeDemo); s.querySelectorAll('.demo.full').forEach(x=>expand(x,false)); }};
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
    .then(t=>{ const D=parseData(t,DOMParser); if(!D.risks.length||!D.findings.length||!D.treatments.length) return; D.commit=SAVED&&SAVED.commit; render(D,true); })
    .catch(()=>{});
}
})();
