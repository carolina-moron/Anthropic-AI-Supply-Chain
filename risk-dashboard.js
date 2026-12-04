/* Risk assessment and response dashboard. Everything shown is read from assessment/report.html at run time.
   Report text only reaches the page through text nodes (and https links), never through innerHTML. */
(function(){
'use strict';
const SRC='assessment/report.html';
const AS_OF='2026-12-03', SOON_DAYS=180;
const BANDS=['Low','Moderate','High','Very high','Critical'];
const FUNCS={GV:'Govern',ID:'Identify',PR:'Protect',DE:'Detect',RS:'Respond',RC:'Recover'};
/* two roles the report writes both long and short; merged for filtering only */
const ROLE_ALIAS={'Chief Information Security Officer':'CISO','Chief Financial Officer':'CFO'};

const bandOf=s=>s>=20?'Critical':s>=15?'Very high':s>=10?'High':s>=5?'Moderate':'Low';
const bandClass=b=>'band-'+String(b).toLowerCase().replace(/\s+/g,'-');
const clean=s=>String(s==null?'':s).replace(/\s+/g,' ').trim();
const uniq=a=>[...new Set(a)];
const datesIn=s=>uniq(String(s||'').match(/\d{4}-\d{2}-\d{2}/g)||[]);
const riskIds=s=>uniq(String(s||'').match(/\b[A-Z]{2,4}-\d{2}\b/g)||[]);
const addDays=(d,n)=>new Date(Date.parse(d+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);

/* ---------- parsing ---------- */
/* text of a node with block boundaries and <br> kept as spaces */
function textOf(node){
  if(!node) return '';
  let out='';
  (function walk(n){
    if(n.nodeType===3){ out+=n.nodeValue; return; }
    if(/^(BR)$/.test(n.nodeName)){ out+=' '; return; }
    n.childNodes.forEach(walk);
    if(/^(LI|P|DIV|DT|DD|TD|TH)$/.test(n.nodeName)) out+=' ';
  })(node);
  return clean(out);
}
/* rows of the first table whose header row starts with these labels, as {header: cell element} */
function tables(doc,...heads){
  return [...doc.querySelectorAll('table')].filter(t=>{
    const h=[...(t.querySelector('tr')||{children:[]}).children].map(c=>clean(c.textContent));
    return heads.every((x,i)=>h[i]===x);
  }).map(t=>{
    const rows=[...t.querySelectorAll('tr')], h=[...rows[0].children].map(c=>clean(c.textContent));
    return rows.slice(1).map(r=>{ const o={}; [...r.children].forEach((c,i)=>{ o[h[i]]=c; }); return o; });
  });
}
const cellText=row=>{ const o={}; for(const k in row) o[k]=textOf(row[k]); return o; };

function position(dd){
  const m=textOf(dd).match(/L\s*(\d)\s*x\s*I\s*(\d)\s*=\s*(Critical|Very high|High|Moderate|Low)\s*(\d+)/i);
  return m?{l:+m[1],i:+m[2],band:m[3],score:+m[4]}:null;
}

function parse(html){
  const doc=new DOMParser().parseFromString(html,'text/html');
  const risks=[], byId={}, warnings=[];
  doc.querySelectorAll('.card[id^="risk-"]').forEach(card=>{
    const fields=[], f={};
    card.querySelectorAll(':scope > dl > dt').forEach(dt=>{
      const dd=dt.nextElementSibling; if(!dd) return;
      const name=clean(dt.textContent); fields.push({name,node:dd,text:textOf(dd)}); f[name]=dd;
    });
    const find=re=>fields.find(x=>re.test(x.name))||{text:''};
    const note=f.Treatment&&f.Treatment.querySelector('.note'), noteText=textOf(note);
    const om=noteText.match(/Risk owner \(accountable\):\s*(.*?)\.\s*Delivery:\s*(.*?)\.\s*Target:\s*([\d-]+)/)||[];
    const ownerPart=om[1]?'Risk owner: '+om[1]+'; delivery: '+om[2]:'';
    const target=om[3]||'';
    let planText=find(/^Treatment$/).text; if(noteText) planText=clean(planText.replace(noteText,''));
    const fw=find(/^Framework mapping/).text;
    const r={
      id:clean((card.querySelector('.id')||{}).textContent),
      anchor:card.id, domain:card.getAttribute('data-dom')||'',
      kind:clean((card.querySelector(':scope > .note')||{}).textContent),
      title:clean((card.querySelector('h3')||{}).textContent),
      fields, statement:find(/^Risk statement$/).text,
      cause:find(/^Cause/).text, assets:find(/^Assets/).text, controls:find(/^Existing controls/).text, gaps:find(/^Control gaps/).text,
      plan:planText, ownerText:ownerPart, target, evidence:find(/^Evidence needed/).text, mapping:fw,
      inherent:position(f['Inherent rating']), residual:position(f['Residual rating']),
      cas:[], threats:[], findings:[], extra:[]
    };
    r.roles=uniq([om[1],om[2]].map(s=>clean(s)).filter(Boolean).map(s=>ROLE_ALIAS[s]||s));
    risks.push(r); byId[r.id]=r;
  });

  (tables(doc,'Rank','Risk ID')[0]||[]).forEach(row=>{
    const c=cellText(row), r=byId[c['Risk ID']]; if(!r) return;
    r.rank=+c.Rank; r.category=c.Category; r.confidence=c['Evidence confidence']; r.ownerShort=c['Risk owner (accountable)']; r.decision=c['Treatment decision'];
    r.extra.push(c['Priority band']);
    if(r.inherent&&(+c.L!==r.inherent.l||+c.I!==r.inherent.i)) warnings.push(r.id+': register table and risk card give different inherent L x I.');
  });
  (tables(doc,'ID','Inherent L x I')[0]||[]).forEach(row=>{
    const c=cellText(row), r=byId[c.ID]; if(!r) return;
    r.likelihoodWhy=c['Likelihood rationale']; r.impactWhy=c['Impact rationale']; r.residualWhy=c['Residual rationale'];
    r.confidence=r.confidence||c['Evidence confidence']; r.whyEvidence=c['Evidence needed'];
  });
  (tables(doc,'Risk ID','Decision')[0]||[]).forEach(row=>{
    const c=cellText(row), r=byId[c['Risk ID']]; if(!r) return;
    const val=re=>{ const k=Object.keys(c).find(x=>re.test(x)); return k?c[k]:''; };
    r.treatment={decision:c.Decision,text:val(/^Proportionate/),iso:val(/^Selected controls/),nist:c['NIST CSF 2.0']||'',role:c['Risk owner (accountable)']?c['Risk owner (accountable)']+' (risk owner); '+(c.Delivery||'')+' (delivery)':'',target:c['Target date']||''};
    r.decision=r.decision||c.Decision;
  });
  (tables(doc,'Risk','Title')[0]||[]).forEach(row=>{
    const c=cellText(row), r=byId[c.Risk]; if(!r) return;
    const k=Object.keys(c);
    r.alignment={iso:c[k[2]]||'',nist:c[k[3]]||''};
  });

  /* corrective actions: the consolidated table (it names linked findings), then any action only in the treatment-plan table */
  const cas={};
  tables(doc,'No.','Risk ID').concat(tables(doc,'No.','Corrective action')).forEach(rows=>rows.forEach(row=>{
    const c=cellText(row), id=c['No.']; if(!/^CA-/.test(id)||cas[id]) return;
    const due=c[Object.keys(c).find(k=>/^Due date/.test(k))]||'';
    const finding=c['Linked finding']||'';
    cas[id]={id,risks:riskIds(c['Risk ID']),finding:/F-\d/.test(finding)?finding:'',action:c['Corrective action'],owner:c['Risk owner and delivery'],due,
      dates:datesIn(due),interim:datesIn(finding),evidence:c['Validation evidence an auditor would check']||''};
  }));
  const caList=Object.values(cas).sort((a,b)=>a.id.localeCompare(b.id));
  caList.forEach(ca=>ca.risks.forEach(id=>{ if(byId[id]) byId[id].cas.push(ca); }));

  (tables(doc,'ID','Threat type','Actor or source')[0]||[]).forEach(row=>{
    const c=cellText(row);
    riskIds(c['Linked risks']).forEach(id=>{ if(byId[id]) byId[id].threats.push(c); });
  });

  const findings=[];
  doc.querySelectorAll('.card > h3').forEach(h=>{
    const m=clean(h.textContent).match(/^(F-\d+)\s*\(simulated\)/); if(!m) return;
    const parts=[...h.parentNode.querySelectorAll('dt')].map(dt=>({name:clean(dt.textContent),text:textOf(dt.nextElementSibling)}));
    const finding={id:m[1],parts,risks:riskIds(textOf(h.querySelector('.note'))),
      label:clean((h.parentNode.querySelector('.sim')||{}).textContent)||'SIMULATED'};
    findings.push(finding);
    finding.risks.forEach(id=>{ if(byId[id]) byId[id].findings.push(finding); });
  });

  risks.forEach(r=>{
    r.rank=r.rank||999;
    r.category=r.category||r.domain; r.decision=r.decision||''; r.confidence=r.confidence||'';
    ['inherent','residual'].forEach(k=>{
      const p=r[k];
      if(!p){ warnings.push(r.id+': no '+k+' rating could be read.'); return; }
      if(p.l*p.i!==p.score||bandOf(p.score).toLowerCase()!==p.band.toLowerCase()) warnings.push(r.id+': '+k+' score and band do not agree in the report.');
      p.band=bandOf(p.score);
    });
    r.dates=uniq([].concat(datesIn(r.target),datesIn(r.treatment&&r.treatment.target),...r.cas.map(c=>c.dates.concat(c.interim)))).sort();
    const allMap=[r.mapping,r.treatment&&r.treatment.nist,r.alignment&&r.alignment.nist].join(' ');
    r.funcs=uniq((allMap.match(/\b(GV|ID|PR|DE|RS|RC)\.[A-Z]{2}\b/g)||[]).map(c=>c.slice(0,2)));
    /* search index: labelled texts, so a result can say where it matched */
    const idx=[['ID',r.id],['Title',r.title],['Type',r.kind+' '+r.category+' '+r.domain]];
    r.fields.forEach(x=>idx.push([x.name,x.text]));
    idx.push(['Owner',r.ownerText+' '+r.roles.join(' ')+' '+(r.ownerShort||'')],['Decision',r.decision],['Evidence confidence',r.confidence],
      ['Rationale',[r.likelihoodWhy,r.impactWhy,r.residualWhy,r.whyEvidence].join(' ')]);
    if(r.treatment) idx.push(['Treatment plan',Object.values(r.treatment).join(' ')]);
    if(r.alignment) idx.push(['Framework alignment',r.alignment.iso+' '+r.alignment.nist]);
    r.cas.forEach(c=>idx.push(['Corrective action '+c.id,[c.id,c.action,c.owner,c.due,c.evidence,c.finding].join(' ')]));
    r.threats.forEach(t=>idx.push(['Threat '+t.ID,Object.values(t).join(' ')]));
    r.findings.forEach(x=>idx.push(['Simulated finding '+x.id,x.id+' '+x.parts.map(p=>p.name+' '+p.text).join(' ')]));
    r.index=idx.map(([label,text])=>({label,text:clean(text),low:clean(text).toLowerCase()}));
  });
  risks.sort((a,b)=>a.rank-b.rank);

  /* axis definitions */
  const lik=(tables(doc,'Score','Label','Definition')[0]||[]).map(cellText);
  const anchors=(tables(doc,'Type','Anchors')[0]||[]).map(cellText);
  const bands=(tables(doc,'Rating','Score','Required response')[0]||[]).map(cellText);
  const scale=name=>{
    const h=[...doc.querySelectorAll('h4')].find(x=>clean(x.textContent)===name);
    return h?[...h.parentNode.querySelectorAll('li')].map(textOf):[];
  };
  /* structural dependency: concentration x substitution difficulty, a separate measure from likelihood x impact */
  const deps=[...doc.querySelectorAll('#dependency-register tr')].filter(tr=>tr.querySelector('td')).map(tr=>{
    const c=[...tr.children], t=c.map(textOf), m=t[6].match(/(\d)\s*x\s*(\d)\s*=\s*(Critical|Very high|High|Moderate|Low)\s*(\d+)/);
    const d={id:t[0],name:t[1],concentration:t[2],figure:t[3],links:[...c[3].querySelectorAll('a')].filter(a=>/^https:/.test(a.getAttribute('href'))).map(a=>({title:textOf(a),url:a.getAttribute('href')})),
      substitution:t[4],why:t[5],c:m?+m[1]:0,s:m?+m[2]:0,score:m?+m[4]:0,band:m?m[3]:'',risks:riskIds(t[7]),risksText:t[7],layer:t[8],tier:t[9]};
    if(!m||d.c*d.s!==d.score||bandOf(d.score)!==d.band) warnings.push(d.id+': structural dependency score and band do not agree in the report.');
    return d;
  });

  return {deps,risks,byId,cas:caList,findings,warnings,axes:{likelihood:lik,anchors,bands,likelihoodScale:scale('Likelihood scale'),impactScale:scale('Impact scale')}};
}

/* the seven parts of an audit finding, in order, matched to the report's own headings */
const FINDING_FIELDS=[['Condition (observed or documented)',/^Condition/],['Criteria (requirement or framework area)',/^Criteria/],
  ['Cause (process or governance weakness)',/^Cause/],['Effect and risk',/^Effect/],['Recommendation',/^Recommendation/],
  ['Management response (proposed owner, action, due date)',/^Management response/],['Validation evidence',/^Validation evidence/]];
const NO_FINDING='No audit finding written yet';
const findingPart=(f,re)=>(f.parts.find(p=>re.test(p.name))||{}).text||'';

/* ---------- supply-chain layer and tier (assessment/risk-layers.json, names from data.json chain14) ---------- */
const TIERS=['0','1','2','3+'];
const tierNum=v=>{ const m=String(v==null?'':v).match(/\d+/); return m?(+m[0]>=3?'3+':m[0]):''; };
function attachLayers(parsed,layers,chain){
  const names={}; ((chain&&chain.layers)||[]).forEach(x=>{ names[x.n]=x.name; });
  parsed.risks.forEach(r=>{ const x=layers&&layers[r.id]; if(x&&!names[x.primaryLayer]&&x.primaryLayerName) names[x.primaryLayer]=x.primaryLayerName; });
  parsed.layerNames=names; parsed.hasLayers=!!layers;
  parsed.risks.forEach(r=>{
    const x=layers&&layers[r.id]; if(!x) return;
    const primary=/^\d+$/.test(String(x.primaryLayer))?+x.primaryLayer:'x';
    const external=/external/i.test(String(x.tier));
    const tier=external?'':tierNum(x.tier), hit=tierNum(x.hitTier)||tier;
    const layerName=n=>n+' '+(names[n]||'');
    const touched=(x.layers||[]).map(Number);
    const primaryText=primary==='x'?'Cross-cutting':'Layer '+layerName(primary);
    const tierText=external?'External actor'+(hit?'; hits Tier '+hit:''):tier?'Tier '+tier+(hit!==tier?'; hits Tier '+hit:''):'Tier not recorded';
    r.loc={primary,external,tier,hit,primaryText,tierText,layers:uniq((primary==='x'?[]:[primary]).concat(touched)),
      touched:touched.map(layerName),path:x.path||'',dependency:x.dependency||'',basis:x.basis||''};
    const text=clean([primaryText,'touches '+r.loc.touched.join(', '),tierText,r.loc.path,r.loc.dependency,r.loc.basis].join('. '));
    r.index.push({label:'Layer and tier',text,low:text.toLowerCase()});
  });
  return parsed;
}
const where=r=>r.loc?r.loc.primaryText+' · '+r.loc.tierText:'Layer and tier not recorded';
const layerFilterName=v=>v==='x'?'Cross-cutting':v+' '+((data&&data.layerNames[v])||'');

/* ---------- search and filters ---------- */
function terms(q){
  const out=[]; String(q||'').toLowerCase().replace(/(^|\s)(tier|layer) (\d{1,2}\+?)(?=\s|$)/g,'$1"$2 $3"').replace(/"([^"]+)"|(\S+)/g,(m,p,w)=>{ const t=clean(p||w.replace(/"/g,'')); if(t) out.push(t); return m; });
  return out;
}
/* a control number must match whole: 8.2 is not 8.20 */
const termRe=t=>{
  const e=t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  if(/^(tier|layer) \d+$/.test(t)) return e+'(?!\\d)';
  return /^\d+(\.\d+)+$/.test(t)?'(?<![\\d.])'+e+'(?![\\d]|\\.\\d)':e;
};
const matches=(r,ts)=>ts.every(t=>{ const re=new RegExp(termRe(t)); return r.index.some(x=>re.test(x.low)); });

const soonEnd=addDays(AS_OF,SOON_DAYS);
const dueTest={overdue:d=>d<AS_OF,soon:d=>d>=AS_OF&&d<=soonEnd};
const FILTERS=[
  {key:'cat',label:'Category',get:r=>[r.category]},
  {key:'ri',label:'Inherent rating',get:r=>r.inherent?[r.inherent.band]:[],order:BANDS.slice().reverse()},
  {key:'rr',label:'Residual rating',get:r=>r.residual?[r.residual.band]:[],order:BANDS.slice().reverse()},
  {key:'own',label:'Risk owner or delivery',get:r=>r.roles},
  {key:'dec',label:'Treatment decision',get:r=>r.decision?[r.decision]:[]},
  {key:'conf',label:'Evidence confidence',get:r=>r.confidence?[r.confidence]:[]},
  {key:'due',label:'Due date',get:r=>r.dates.concat(Object.keys(dueTest).filter(k=>r.dates.some(dueTest[k]))),
    name:v=>v==='overdue'?'Overdue':v==='soon'?'Due within '+SOON_DAYS+' days':v,fixed:['overdue','soon']},
  {key:'fn',label:'NIST CSF function',get:r=>r.funcs,name:v=>v+' '+FUNCS[v],order:Object.keys(FUNCS)},
  {key:'ca',label:'Corrective action',get:r=>[r.cas.length?'has':'none'],name:v=>v==='has'?'Has an action':'No corrective action'},
  {key:'layer',label:'Supply-chain layer',layers:true,get:r=>r.loc?r.loc.layers.map(String).concat(r.loc.primary==='x'?['x']:[]):[],name:v=>layerFilterName(v),
    order:Array.from({length:14},(_,k)=>String(k+1)).concat('x')},
  {key:'tier',label:'Tier',layers:true,get:r=>r.loc?[r.loc.external?'ext':r.loc.tier].filter(Boolean):[],
    name:v=>v==='ext'?'External actor (source)':'Tier '+v,order:TIERS.concat('ext')}
];

function filterRisks(data,state,skip){
  const active=FILTERS.filter(f=>data.hasLayers||!f.layers);
  const ts=terms(state.q);
  return data.risks.filter(r=>{
    if(!matches(r,ts)) return false;
    for(const f of active) if(f.key!==skip&&state[f.key]&&!f.get(r).includes(state[f.key])) return false;
    if(skip!=='lt'&&state.lt&&data.hasLayers){
      const [p,t]=state.lt.split('_');
      if(!r.loc||String(r.loc.primary)!==p||r.loc.hit!==t) return false;
    }
    if(skip!=='cell'&&state.cell){
      const [b,l,i]=state.cell.split('-'), p=r[b==='r'?'residual':'inherent'];
      if(!p||p.l!==+l||p.i!==+i) return false;
    }
    return true;
  });
}

/* ---------- CSV ---------- */
/* a leading = + - @, tab or return would run as a spreadsheet formula, so prefix an apostrophe */
function csvCell(v){
  let s=String(v==null?'':v);
  if(/^[\s ]*[=+\-@＝＋－＠]/.test(s)||/^[\t\r\n]/.test(s)) s="'"+s;
  return '"'+s.replace(/"/g,'""')+'"';
}
function toCSV(list){
  const head=['Rank','Risk ID','Title','Category','Risk statement','Assets and processes','Inherent L','Inherent I','Inherent score','Inherent band',
    'Residual L','Residual I','Residual score','Residual band','Treatment decision','Treatment','Owners','Target date','Corrective actions',
    'Action owners','Action due dates','Validation evidence','Framework mapping','Evidence needed','Evidence confidence',
    'Primary layer','Layers touched','Tier','Supply path','Named dependency','Layer and tier basis',
    'Audit findings',...FINDING_FIELDS.map(x=>'Finding: '+x[0])];
  const p=x=>x?[x.l,x.i,x.score,x.band]:['','','',''];
  const rows=list.map(r=>[r.rank,r.id,r.title,r.category,r.statement,r.assets,...p(r.inherent),...p(r.residual),r.decision,r.plan,r.ownerText,r.target,
    r.cas.map(c=>c.id+': '+c.action).join(' | '),r.cas.map(c=>c.id+': '+c.owner).join(' | '),r.cas.map(c=>c.id+': '+c.due).join(' | '),
    r.cas.map(c=>c.id+': '+c.evidence).join(' | '),r.mapping,r.evidence,r.confidence,
    ...(r.loc?[r.loc.primaryText,r.loc.touched.join('; '),r.loc.tierText,r.loc.path,r.loc.dependency,r.loc.basis]:['','','','','','']),
    r.findings.map(f=>f.id+' ('+f.label+')').join(' | ')||NO_FINDING,
    ...FINDING_FIELDS.map(x=>r.findings.map(f=>f.id+' (SIMULATED): '+findingPart(f,x[1])).join(' | '))]);
  return [head,...rows].map(row=>row.map(csvCell).join(',')).join('\r\n')+'\r\n';
}

/* ---------- DOM helpers ---------- */
const $=s=>document.querySelector(s);
function el(tag,attrs,...kids){
  const n=document.createElement(tag);
  for(const k in attrs||{}){
    const v=attrs[k]; if(v==null||v===false) continue;
    if(k.startsWith('on')) n.addEventListener(k.slice(2),v);
    else n.setAttribute(k,v===true?'':v);
  }
  kids.flat(Infinity).forEach(c=>{ if(c!=null&&c!==false&&c!=='') n.append(c.nodeType?c:document.createTextNode(String(c))); });
  return n;
}
/* rebuild report markup from a short allow-list */
function safeCopy(node,into){
  node.childNodes.forEach(c=>{
    if(c.nodeType===3){ into.append(document.createTextNode(c.nodeValue)); return; }
    if(c.nodeType!==1) return;
    const tag=c.nodeName.toLowerCase();
    if(/^(script|style|iframe|object|template)$/.test(tag)) return;
    let n=into;
    if(['ul','ol','li','br','b','strong','em','i','p'].includes(tag)) n=into.appendChild(document.createElement(tag));
    else if(tag==='a'&&/^https:\/\//i.test(c.getAttribute('href')||'')) n=into.appendChild(el('a',{href:c.getAttribute('href'),target:'_blank',rel:'noopener noreferrer'}));
    else if(tag==='span') n=into.appendChild(document.createElement('span'));
    safeCopy(c,n);
  });
  return into;
}
function highlight(root,ts){
  if(!ts.length) return root;
  const re=new RegExp('('+ts.map(termRe).join('|')+')','gi');
  const walker=document.createTreeWalker(root,4), nodes=[];
  while(walker.nextNode()) if(!/^(OPTION|SELECT)$/.test(walker.currentNode.parentNode.nodeName)) nodes.push(walker.currentNode);
  nodes.forEach(t=>{
    const parts=t.nodeValue.split(re);
    if(parts.length<2) return;
    const frag=document.createDocumentFragment();
    parts.forEach((p,i)=>{ if(p) frag.append(i%2?el('mark',null,p):document.createTextNode(p)); });
    t.replaceWith(frag);
  });
  return root;
}
const pill=p=>p?el('span',{class:'pill '+bandClass(p.band)},p.band+' '+p.score):el('span',{class:'pill'},'not read');
const li=(p)=>'L'+p.l+' I'+p.i;

/* ---------- state ---------- */
const KEYS=['q','cat','ri','rr','own','dec','conf','due','fn','ca','layer','tier','lt','cell','view','risk','page'];
const state={view:'inherent'};
let data=null, shown=[], what=null, pane='list';

function readHash(){
  const p=new URLSearchParams(location.hash.slice(1));
  KEYS.forEach(k=>{ state[k]=p.get(k)||''; });
  if(!['inherent','residual','movement','layers'].includes(state.view)) state.view='inherent';
  if(!/^[ir]-[1-5]-[1-5]$/.test(state.cell)) state.cell='';
  if(!/^(x|\d{1,2})_(0|1|2|3\+)$/.test(state.lt)) state.lt='';
  if(!['audit','deps'].includes(state.page)) state.page='';
  if(data&&state.risk&&!data.byId[state.risk]) state.risk='';
}
function writeHash(){
  const p=new URLSearchParams();
  KEYS.forEach(k=>{ if(state[k]&&!(k==='view'&&state[k]==='inherent')) p.set(k,state[k]); });
  const h=p.toString();
  history.replaceState(null,'',h?'#'+h:location.pathname+location.search);
}
function update(change){ Object.assign(state,change); writeHash(); render(); }
function select(id,open){
  if(state.risk!==id) what=null;
  if(open!==false) pane='detail';
  update({risk:id});
}
function clearAll(){ what=null; pane='list'; KEYS.forEach(k=>{ if(k!=='view'&&k!=='page') state[k]=''; }); update({}); }

/* ---------- rendering ---------- */
function renderFilters(){
  const box=$('#filters');
  if(!box.children.length) FILTERS.forEach(f=>{
    box.append(el('label',null,f.label,el('select',{id:'f-'+f.key,onchange:e=>update({[f.key]:e.target.value})})));
  });
  FILTERS.forEach(f=>{
    $('#f-'+f.key).parentNode.hidden=!!f.layers&&!data.hasLayers;
    const sel=$('#f-'+f.key), pool=filterRisks(data,state,f.key);
    let values=uniq([].concat(...data.risks.map(f.get))).sort();
    if(f.order) values=f.order.filter(v=>values.includes(v));
    if(f.fixed) values=f.fixed.concat(values.filter(v=>!f.fixed.includes(v)));
    if(state[f.key]&&!values.includes(state[f.key])) values.push(state[f.key]);
    sel.replaceChildren(el('option',{value:''},'All ('+pool.length+')'),
      ...values.map(v=>el('option',{value:v},(f.name?f.name(v):v)+' ('+pool.filter(r=>f.get(r).includes(v)).length+')')));
    sel.value=state[f.key]||'';
    sel.classList.toggle('on',!!state[f.key]);
  });
}

function renderTiles(){
  const count=(k,b)=>data.risks.filter(r=>r[k]&&r[k].band===b).length;
  const bandBtn=(key,b,n)=>el('button',{type:'button','data-band':key+':'+b,'aria-label':(key==='ri'?'Inherent ':'Residual ')+b+': '+n+' risks. Filter',
    onclick:()=>update({[key]:state[key]===b?'':b,cell:''}),'aria-pressed':String(state[key]===b)},n);
  const bands=el('div',{class:'tile',id:'t-bands'},el('h3',null,'Rating bands, before and after'),
    el('table',null,el('tr',null,el('th',null,'Band'),el('th',null,'Inherent'),el('th',null,'Residual')),
      BANDS.slice().reverse().map(b=>el('tr',null,el('th',null,b),el('td',null,bandBtn('ri',b,count('inherent',b))),el('td',null,bandBtn('rr',b,count('residual',b)))))));
  const top=el('div',{class:'tile',id:'t-top'},el('h3',null,'Top five'),el('ol',null,data.risks.slice(0,5).map(r=>
    el('li',null,el('button',{type:'button',onclick:()=>select(r.id)},r.rank+'. '+r.id+' ',r.inherent?r.inherent.score+' → '+(r.residual?r.residual.score:'?'):'',' · '+r.title,el('span',{class:'meta'},where(r)))))));
  const acts=data.cas, over=acts.filter(c=>c.dates.concat(c.interim).some(dueTest.overdue)), soon=acts.filter(c=>c.dates.concat(c.interim).some(dueTest.soon));
  const next=uniq([].concat(...data.risks.map(r=>r.dates))).filter(d=>d>=AS_OF).sort()[0];
  const due=el('div',{class:'tile',id:'t-due'},el('h3',null,'Due dates at '+AS_OF),
    el('button',{type:'button',id:'t-overdue',onclick:()=>update({due:'overdue'})},el('span',{class:'big'},over.length),' overdue actions'),
    el('button',{type:'button',id:'t-soon',onclick:()=>update({due:'soon'})},el('span',{class:'big'},soon.length),' actions due within '+SOON_DAYS+' days'),
    next?el('button',{type:'button',onclick:()=>update({due:next})},'Next date: '+next):null);
  const none=data.risks.filter(r=>!r.cas.length);
  const gap=el('div',{class:'tile',id:'t-noca'},el('h3',null,'Without a corrective action'),
    el('button',{type:'button',onclick:()=>update({ca:state.ca==='none'?'':'none'}),'aria-pressed':String(state.ca==='none')},el('span',{class:'big'},none.length),' of '+data.risks.length+' risks'),
    el('ul',null,none.map(r=>el('li',null,el('button',{type:'button',onclick:()=>select(r.id)},r.id+' · '+r.title,el('span',{class:'meta'},where(r)))))));
  $('#tiles').replaceChildren(bands,top,due,gap);
}

function showTip(target,text){
  const t=$('#tip'); t.textContent=text; t.hidden=false;
  const b=target.getBoundingClientRect(), w=window.innerWidth||1200;
  t.style.left=Math.max(8,Math.min(b.left,w-350))+'px';
  t.style.top=(b.bottom+8)+'px';
}
const hideTip=()=>{ $('#tip').hidden=true; };

function chip(r,basis,ids,extra,suffix){
  const p=r[basis];
  const text=r.id+': '+r.title+'. '+(basis==='residual'?'Residual':'Inherent')+' '+p.band+' '+p.score+' (L'+p.l+' x I'+p.i+'). '+where(r);
  const moved=state.view==='movement'&&r.inherent&&r.residual?'. Moves from '+r.inherent.score+' to '+r.residual.score:'';
  return el('button',{type:'button',class:'chip'+(ids.has(r.id)?'':' dim')+(state.risk===r.id?' sel':'')+(state.q&&ids.has(r.id)?' hit':'')+(extra||''),
    'data-risk':r.id,'aria-label':text+moved+(ids.has(r.id)?'':'. Outside current filters'),'aria-pressed':String(state.risk===r.id),
    onclick:()=>select(r.id),onmouseenter:e=>showTip(e.currentTarget,text+moved),onmouseleave:hideTip,
    onfocus:e=>showTip(e.currentTarget,text+moved),onblur:hideTip},r.id+(suffix||''));
}

/* rows are primary layers, columns the tier of the dependency affected, as in the report */
function renderLayers(){
  const box=$('#layermap'), ids=new Set(shown.map(r=>r.id));
  if(!data.hasLayers){ box.replaceChildren(el('p',{class:'empty'},'Layer and tier data (assessment/risk-layers.json) could not be read, so this map is not available.')); return; }
  const rows=Array.from({length:14},(_,k)=>k+1).concat('x');
  const mapChip=r=>{
    const text=r.id+': '+r.title+'. '+where(r)+'. Inherent '+(r.inherent?r.inherent.band+' '+r.inherent.score:'not read');
    return el('button',{type:'button',class:'chip '+(r.inherent?bandClass(r.inherent.band):'')+(ids.has(r.id)?'':' dim')+(state.risk===r.id?' sel':''),
      'data-risk':r.id,'aria-label':text+(ids.has(r.id)?'':'. Outside current filters'),'aria-pressed':String(state.risk===r.id),
      onclick:()=>select(r.id),onmouseenter:e=>showTip(e.currentTarget,text),onmouseleave:hideTip,onfocus:e=>showTip(e.currentTarget,text),onblur:hideTip},
      r.id+(r.loc.external?'†':'')+' · '+(r.inherent?r.inherent.score:'?'));
  };
  box.replaceChildren(el('table',null,
    el('tr',null,el('th',{scope:'col'},'Primary layer'),TIERS.map(t=>el('th',{scope:'col'},'Hits Tier '+t)),el('th',{scope:'col'},'Also touches')),
    rows.map(n=>{
      const key=String(n);
      return el('tr',{'data-row':key},
        el('th',{scope:'row'},el('button',{type:'button','data-layer':key,'aria-pressed':String(state.layer===key),
          title:'Filter to risks touching this layer',onclick:()=>{ pane='list'; update({layer:state.layer===key?'':key,lt:''}); }},layerFilterName(key))),
        TIERS.map(t=>{
          const here=data.risks.filter(r=>r.loc&&String(r.loc.primary)===key&&r.loc.hit===t), lt=key+'_'+t;
          return el('td',{class:state.lt===lt?'active':'','data-ltcell':lt},
            here.length?[el('button',{type:'button',class:'cellbtn','data-lt':lt,'aria-pressed':String(state.lt===lt),
              'aria-label':layerFilterName(key)+', Tier '+t+', '+here.length+' risks. Filter to this cell',
              onclick:()=>{ pane='list'; update({lt:state.lt===lt?'':lt,layer:''}); }},here.length+(here.length===1?' risk':' risks')),
              el('div',{class:'chips'},here.map(mapChip))]:el('span',{class:'meta'},'none'));
        }),
        el('td',null,data.risks.filter(r=>r.loc&&r.loc.primary!==n&&r.loc.layers.includes(n)).map(r=>r.id).join(', ')||el('span',{class:'meta'},'none')));
    })));
}

function renderMatrix(){
  const box=$('#matrix');
  const before=new Map();
  box.querySelectorAll('.chip[data-risk]:not(.ghost):not(.what)').forEach(c=>before.set(c.dataset.risk,c.getBoundingClientRect()));
  const layersView=state.view==='layers';
  $('.mxscroll.risk').hidden=layersView; $('#layerwrap').hidden=!layersView;
  if(layersView) renderLayers();
  const view=layersView?'inherent':state.view, basis=view==='inherent'?'inherent':'residual', code=basis==='residual'?'r':'i';
  const ids=new Set(shown.map(r=>r.id));
  const wr=what&&data.byId[what.id];
  const label=(list,n)=>{ const m=(list[n-1]||'').match(/^\d\s*([^:]+):/); return m?clean(m[1]):''; };
  const nodes=[el('div',{class:'colh axis-name'},'Likelihood ↓ / Impact →')];
  for(let i=1;i<=5;i++) nodes.push(el('div',{class:'colh',title:data.axes.impactScale[i-1]||''},'Impact '+i,el('br'),label(data.axes.impactScale,i)));
  for(let l=5;l>=1;l--){
    nodes.push(el('div',{class:'rowh',title:data.axes.likelihoodScale[l-1]||''},el('span',null,'Likelihood '+l),el('span',null,label(data.axes.likelihoodScale,l))));
    for(let i=1;i<=5;i++){
      const score=l*i, band=bandOf(score), key=code+'-'+l+'-'+i;
      const here=data.risks.filter(r=>r[basis]&&r[basis].l===l&&r[basis].i===i);
      const chips=here.map(r=>chip(r,basis,ids));
      if(view==='movement') data.risks.filter(r=>r.inherent&&r.residual&&r.inherent.l===l&&r.inherent.i===i&&(r.residual.l!==l||r.residual.i!==i)&&r.id===state.risk)
        .forEach(r=>chips.push(chip(r,'inherent',ids,' ghost',' was')));
      if(wr&&what.l===l&&what.i===i) chips.push(el('button',{type:'button',class:'chip what','data-what':what.id,'aria-label':'What-if position of '+what.id+', not saved: '+band+' '+score},what.id+' what if'));
      nodes.push(el('div',{class:'cell '+bandClass(band)+(state.cell===key?' active':''),'data-cell':l+'-'+i},
        el('button',{type:'button',class:'cellbtn','data-key':key,'data-l':l,'data-i':i,'aria-pressed':String(state.cell===key),
          'aria-label':'Likelihood '+l+', impact '+i+', score '+score+' '+band+', '+here.length+' '+basis+' risks. Filter to this cell',
          onclick:()=>{ pane='list'; update({cell:state.cell===key?'':key}); },onkeydown:cellKeys},score+' '+band),
        el('div',{class:'chips'},chips)));
    }
  }
  box.replaceChildren(...nodes);
  $('#views').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===state.view)));
  $('#mxh').textContent=layersView?'Supply-chain layer × tier map':'Likelihood × impact matrix';
  $('#mxnote').textContent=layersView?'Rows are primary layers; columns are the tier of the dependency affected (the report’s grid). † marks an external actor as the source. The number is the inherent score. Select a layer name or a cell to filter. An empty cell means no risk is placed there, not that it is safe.'
    :view==='inherent'?'Inherent: before treatment. Score = likelihood × impact. Select a cell to filter, or a risk to open it.'
    :view==='residual'?'Residual: after the planned 2027 treatment. These are targets, not measurements.'
    :'Movement: each risk sits at its residual position. Arrows run from inherent to residual; the list below states every move.';
  /* slide chips from where they were */
  box.querySelectorAll('.chip[data-risk]:not(.ghost):not(.what)').forEach(c=>{
    const a=before.get(c.dataset.risk); if(!a) return;
    const b=c.getBoundingClientRect(), dx=a.left-b.left, dy=a.top-b.top;
    if(!dx&&!dy) return;
    c.style.transition='none'; c.style.transform='translate('+dx+'px,'+dy+'px)';
    void c.offsetWidth;
    requestAnimationFrame(()=>{ c.style.transition=''; c.style.transform=''; });
  });
  drawArrows();
  const moves=$('#moves');
  if(view!=='movement'){ moves.replaceChildren(); return; }
  moves.replaceChildren(el('h3',null,'Inherent to residual'),el('ul',null,shown.filter(r=>r.inherent&&r.residual).map(r=>
    el('li',null,el('button',{type:'button',onclick:()=>select(r.id)},el('b',null,r.id),' '+li(r.inherent)+' ('+r.inherent.score+' '+r.inherent.band+') → '+li(r.residual)+' ('+r.residual.score+' '+r.residual.band+')')))));
}

function drawArrows(){
  const box=$('#matrix'), old=box.querySelector('.arrows'); if(old) old.remove();
  if(state.view!=='movement') return;

  const NS='http://www.w3.org/2000/svg';
  const s=(tag,a)=>{ const n=document.createElementNS(NS,tag); for(const k in a) n.setAttribute(k,a[k]); return n; };
  const svg=s('svg',{class:'arrows',width:box.scrollWidth,height:box.scrollHeight,'aria-hidden':'true'});
  const marker=s('marker',{id:'head',viewBox:'0 0 10 10',refX:'9',refY:'5',markerWidth:'6',markerHeight:'6',orient:'auto'});
  marker.append(s('path',{d:'M0 0L10 5L0 10z'}));
  const defs=s('defs',{}); defs.append(marker); svg.append(defs);
  const centre=(l,i)=>{ const c=box.querySelector('[data-cell="'+l+'-'+i+'"]'); return {x:c.offsetLeft+c.offsetWidth/2,y:c.offsetTop+c.offsetHeight/2}; };
  const paths=new Map();
  shown.forEach(r=>{
    const a=r.inherent, b=r.residual; if(!a||!b||(a.l===b.l&&a.i===b.i)) return;
    const k=[a.l,a.i,b.l,b.i].join('-'); const e=paths.get(k)||{a,b,sel:false}; e.sel=e.sel||r.id===state.risk; paths.set(k,e);
  });
  [...paths.values()].sort((x,y)=>x.sel-y.sel).forEach(({a,b,sel})=>{
    const p=centre(a.l,a.i), q=centre(b.l,b.i), mx=(p.x+q.x)/2+(q.y-p.y)*0.18, my=(p.y+q.y)/2-(q.x-p.x)*0.18;
    svg.append(s('path',{d:'M'+p.x+' '+p.y+' Q'+mx+' '+my+' '+q.x+' '+q.y,'marker-end':'url(#head)',class:sel?'sel':''}));
  });
  box.append(svg);
}

function cellKeys(e){
  const d={ArrowUp:[1,0],ArrowDown:[-1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[e.key]; if(!d) return;
  e.preventDefault();
  const l=+e.currentTarget.dataset.l+d[0], i=+e.currentTarget.dataset.i+d[1];
  const next=$('#matrix .cellbtn[data-l="'+l+'"][data-i="'+i+'"]'); if(next) next.focus();
}

function snippet(r,ts){
  if(!ts.length) return null;
  const re=new RegExp(termRe(ts[0]));
  const x=r.index.find(e=>e.label!=='ID'&&e.label!=='Title'&&re.test(e.low))||r.index.find(e=>re.test(e.low));
  if(!x) return null;
  const at=x.low.search(re), from=Math.max(0,at-50), to=Math.min(x.text.length,at+ts[0].length+90);
  return el('span',{class:'snip'},el('b',null,x.label+': '),(from?'…':'')+x.text.slice(from,to)+(to<x.text.length?'…':''));
}

function renderList(){
  const ts=terms(state.q), list=$('#list');
  if(!shown.length){ list.replaceChildren(el('li',{class:'empty'},'No risk matches. ',el('button',{type:'button',onclick:clearAll},'Clear all'))); return; }
  list.replaceChildren(...shown.map(r=>el('li',null,highlight(
    el('button',{type:'button','data-risk':r.id,'aria-current':String(state.risk===r.id),onclick:()=>select(r.id)},
      el('span',{class:'rid'},r.rank+'. '+r.id),' ',pill(r.inherent),' → ',pill(r.residual),el('br'),r.title,
      el('span',{class:'meta loc'},where(r)),
      el('span',{class:'meta'},r.category+' · '+(r.ownerShort||r.roles.join(', '))+' · '+(r.target||'no target date')+(r.cas.length?'':' · no corrective action')),
      snippet(r,ts)),ts))));
}

const defs=pairs=>el('dl',null,pairs.filter(p=>p[1]).map(p=>[el('dt',null,p[0]),el('dd',null,p[1])]));
const dueButtons=dates=>dates.map(d=>el('button',{type:'button',class:'due',title:'Filter by this date',onclick:()=>update({due:d})},d+(d<AS_OF?' overdue':'')));

function openFinding(id){
  update({page:'audit'});
  const n=$('#finding-'+id); if(n){ n.focus(); if(n.scrollIntoView) n.scrollIntoView(); }
}
function openRisk(id){
  state.page=''; select(id);
  const n=$('#detail'); n.focus(); if(n.scrollIntoView) n.scrollIntoView();
}

function findingCard(f,prefix){
  return el('article',{class:'ca finding',id:prefix?prefix+f.id:null,tabindex:prefix?'-1':null,'data-finding':f.id},
    el('h3',null,f.id+' ',el('span',{class:'sim'},f.label)),
    el('p',null,'Linked risks: ',f.risks.map(id=>data.byId[id]
      ?el('button',{type:'button',class:'due','data-torisk':id,onclick:()=>openRisk(id)},id):el('span',null,id+' '))),
    el('dl',null,FINDING_FIELDS.map(([label,re])=>{
      const text=findingPart(f,re);
      return [el('dt',null,label),el('dd',null,/hypothesis/i.test(text)?[el('span',{class:'sim'},'HYPOTHESIS, not verified. '),text]:text||'Not recorded in the report')];
    })));
}

function renderAudit(){
  const ts=terms(state.q), ids=new Set(shown.map(r=>r.id));
  const found=data.findings.filter(f=>f.risks.some(id=>ids.has(id)));
  const cas=data.cas.filter(c=>c.risks.some(id=>ids.has(id)));
  const open=shown.filter(r=>!r.findings.length&&r.inherent&&r.inherent.score>=15);
  const heads=['No.','Risk ID','Linked finding','Corrective action','Risk owner and delivery','Due date','Validation evidence'];
  $('#audit').replaceChildren(highlight(el('div',null,
    el('h2',null,'Audit findings and corrective actions'),
    el('p',{class:'note'},'Read from the report. The findings are SIMULATED / ILLUSTRATIVE: no audit was performed. Search and filters apply. '+found.length+' of '+data.findings.length+' findings shown.'),
    found.length?found.map(f=>findingCard(f,'finding-')):el('p',{class:'empty'},'No finding matches the current search and filters.'),
    el('h3',null,'High-rated risks without a finding'),
    open.length?el('ul',{id:'nofinding'},open.map(r=>el('li',null,
      el('button',{type:'button',class:'due',onclick:()=>openRisk(r.id)},r.id),' '+r.title+' ('+r.inherent.band+' '+r.inherent.score+'): '+NO_FINDING.toLowerCase()+'.')))
      :el('p',{class:'empty'},'None among the risks shown.'),
    el('h3',null,'Consolidated corrective actions ('+cas.length+')'),
    el('div',{class:'mxscroll layermap'},el('table',{id:'catable'},el('tr',null,heads.map(h=>el('th',null,h))),
      cas.map(c=>el('tr',null,el('td',null,c.id),
        el('td',null,c.risks.map(id=>el('button',{type:'button',class:'due',onclick:()=>openRisk(id)},id))),
        el('td',null,c.finding||'None'),el('td',null,c.action),el('td',null,c.owner),el('td',null,c.due),el('td',null,c.evidence)))))),ts));
}

const depCritical=()=>data.deps.filter(d=>d.band==='Critical');
function renderDeps(){
  const heads=['Dependency','Concentration (1-5)','Substitution difficulty (1-5)','Structural dependency','Linked risks','Layer and tier'];
  $('#deps').replaceChildren(el('div',null,
    el('h2',null,'Critical dependencies: structural dependency'),
    el('p',{class:'note'},'Concentration (1-5) × substitution difficulty (1-5). A proposed measure of this assessment, not a NIST or ISO measure, and not likelihood × impact: it says how hard a source would be to replace, not how probable its loss is. Scores are assessment judgements. Read from the report; the search and filters above do not apply here.'),
    data.deps.length?[el('p',null,depCritical().length+' of '+data.deps.length+' dependencies are Critical.'),
    el('div',{class:'mxscroll layermap'},el('table',{id:'deptable'},el('tr',null,heads.map(h=>el('th',null,h))),
      data.deps.slice().sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id)).map(d=>el('tr',{'data-dep':d.id},
        el('td',null,el('b',null,d.name),el('details',null,el('summary',null,'Figure, reason and sources'),el('p',null,d.figure),el('p',null,d.why),
          el('p',null,d.links.map(l=>[el('a',{href:l.url,target:'_blank',rel:'noopener'},l.title),' '])))),
        el('td',null,d.concentration),el('td',null,d.substitution),
        el('td',null,el('span',{class:'chip '+bandClass(d.band)},d.c+' × '+d.s+' = '+d.score+' '+d.band)),
        el('td',null,d.risks.length?d.risks.map(id=>el('button',{type:'button',class:'due',onclick:()=>openRisk(id)},id)):d.risksText),
        el('td',null,d.layer+'; '+d.tier))))),
    el('p',null,el('a',{href:SRC+'#dependencies',target:'_blank',rel:'noopener'},'Definitions and the register in the report'))]
    :el('p',{class:'empty'},'The dependency register could not be read from the report.')));
}

function responseBlock(r){
  const t=r.treatment||{};
  return el('section',{class:'response','aria-label':'Response action'},
    el('h3',null,'Response action'),
    defs([['Treatment decision',r.decision||'Not stated'],['Treatment',r.plan],['Owners',r.ownerText||'Not stated'],['Target date',r.target||'Not stated'],
      ['Why this is proportionate',t.text],['Risk owner and delivery',t.role],
      ['Residual after treatment',r.residual?el('span',null,pill(r.residual),' ('+li(r.residual)+')'):'Not read'],
      ['Selected controls (ISO/IEC 27001:2022)',t.iso],['NIST CSF 2.0 (treatment plan)',t.nist]]),
    el('h4',null,'Corrective actions'),
    r.cas.length?r.cas.map(c=>el('div',{class:'ca','data-ca':c.id},el('b',null,c.id),' '+c.action,
      defs([['Owner',c.owner],['Due',el('span',null,c.due,el('br'),dueButtons(c.dates))],['Validation evidence',c.evidence],
        ['Linked finding (simulated)',c.finding]])))
      :el('p',{class:'empty'},'The report records no corrective action for '+r.id+'.'),
    el('h4',null,'Audit finding'),
    r.findings.length?r.findings.map(f=>el('p',null,el('button',{type:'button','data-tofinding':f.id,onclick:()=>openFinding(f.id)},'Open '+f.id+' ('+f.label+')')))
      :el('p',{class:'empty'},NO_FINDING+' for '+r.id+'.'),
    el('h4',null,'Dates for this risk'),el('div',null,r.dates.length?dueButtons(r.dates):'None stated'));
}

function whatIf(r){
  const basis=state.view==='residual'||state.view==='movement'?'residual':'inherent', p=r[basis];
  if(!p) return null;
  const cur=what&&what.id===r.id?what:{l:p.l,i:p.i};
  const pick=(name,key)=>{
    const s=el('select',{id:'w-'+key,onchange:e=>{ what={id:r.id,l:cur.l,i:cur.i,[key]:+e.target.value}; render(); const n=$('#w-'+key); if(n) n.focus(); }},
      [1,2,3,4,5].map(v=>el('option',{value:v},v)));
    s.value=cur[key];
    return el('label',null,name,s);
  };
  const score=cur.l*cur.i;
  return el('section',{class:'whatif','aria-label':'What if'},el('h4',null,'What if? Exploration only, not saved'),
    el('p',{class:'note'},'Changes nothing in the assessment, the export or the shared link. Compared with the recorded '+basis+' position.'),
    pick('Likelihood','l'),pick('Impact','i'),
    el('button',{type:'button',id:'w-reset',onclick:()=>{ what=null; render(); }},'Reset'),
    el('p',{id:'w-out',role:'status'},what&&what.id===r.id
      ?el('span',{class:'sim'},'Hypothetical: L'+cur.l+' × I'+cur.i+' = '+score+' '+bandOf(score)+' (recorded '+basis+': '+p.score+' '+p.band+')')
      :'Recorded '+basis+': L'+p.l+' × I'+p.i+' = '+p.score+' '+p.band));
}

function riskBody(r){
  const field=x=>[el('dt',null,x.name),safeCopy(x.node,el('dd'))];
  const why=(label,text)=>[el('dt',null,label),el('dd',null,text||'Not in the rationale table')];
  const assessment=r.fields.filter(x=>x.name!=='Treatment').map(x=>[field(x),
    x.name==='Inherent rating'?[why('Likelihood rationale',r.likelihoodWhy),why('Impact rationale',r.impactWhy)]:null,
    x.name==='Residual rating'?[why('Residual rationale (matrix)',r.residualWhy),el('dt',null,'Evidence confidence'),el('dd',null,r.confidence||'Not stated')]:null]);
  return [
    responseBlock(r),
    el('h4',null,'Assessment'),
    el('dl',null,assessment,
      r.alignment?[el('dt',null,'Framework alignment table: ISO/IEC 27001:2022'),el('dd',null,r.alignment.iso),el('dt',null,'Framework alignment table: NIST CSF 2.0'),el('dd',null,r.alignment.nist)]:null),
    r.threats.length?el('details',{open:!!state.q},el('summary',null,'Threat ledger entries ('+r.threats.length+')'),
      r.threats.map(t=>el('div',{class:'ca'},defs(Object.entries(t))))):el('p',{class:'note'},'No threat ledger entry links to this risk.'),
    r.findings.map(f=>el('details',{open:!!state.q},el('summary',null,f.id+' audit finding ('+f.label+')'),findingCard(f)))
  ];
}

function renderDetail(){
  const box=$('#detail'), r=data.byId[state.risk];
  if(!r){ box.replaceChildren(el('h2',null,'Risk detail'),el('p',null,'Select a risk in the matrix or the ranked list to see its assessment and response action.')); return; }
  const head=el('div',null,
    el('p',{class:'meta'},r.id+' · rank '+r.rank+' · '+r.category+' · '+r.kind),
    el('h2',null,r.title),
    el('p',null,'Inherent ',pill(r.inherent),' → residual ',pill(r.residual)),
    el('div',{class:'ca where'},el('b',null,where(r)),r.loc?defs([['Layers touched',r.loc.touched.join('; ')],['Supply path',r.loc.path],['Named dependency',r.loc.dependency],['Layer and tier basis',r.loc.basis]]):null),
    shown.includes(r)?null:el('p',{class:'empty'},'This risk is outside the current search and filters.'),
    el('p',null,el('a',{href:SRC+'#'+r.anchor,target:'_blank',rel:'noopener'},'Open this risk card in the report')));
  const body=el('div',null,riskBody(r));
  const ts=terms(state.q);
  box.replaceChildren(highlight(head,ts),whatIf(r)||'',highlight(body,ts));
}

function renderTimeline(){
  const by={};
  const add=(d,text,id)=>{ (by[d]=by[d]||{items:new Set(),risks:new Set()}); if(text) by[d].items.add(text); if(id) by[d].risks.add(id); };
  data.risks.forEach(r=>{
    r.dates.forEach(d=>add(d,null,r.id));
    datesIn(r.target).concat(datesIn(r.treatment&&r.treatment.target)).forEach(d=>add(d,r.id+' target'));
    r.cas.forEach(c=>{ c.dates.forEach(d=>add(d,c.id+' '+r.id)); c.interim.forEach(d=>add(d,c.id+' interim')); });
  });
  const ids=new Set(shown.map(r=>r.id));
  $('#timeline').replaceChildren(...Object.keys(by).sort().map(d=>{
    const e=by[d], n=[...e.risks].filter(id=>ids.has(id)).length;
    return el('li',{'data-date':d},el('button',{type:'button','aria-pressed':String(state.due===d),onclick:()=>update({due:state.due===d?'':d})},
      el('b',null,d),el('br'),d<AS_OF?'Overdue · ':'',n+' of '+e.risks.size+' risks shown'),
      el('ul',null,[...e.items].sort().map(t=>el('li',null,t))));
  }));
}

function renderStatus(){
  const s=$('#status');
  const bits=[el('span',null,'Showing '+shown.length+' of '+data.risks.length+' risks.')];
  if(state.cell){
    const [b,l,i]=state.cell.split('-');
    bits.push(el('button',{type:'button',class:'chipx',id:'cellclear',onclick:()=>update({cell:''})},(b==='r'?'Residual':'Inherent')+' cell L'+l+' × I'+i+' ✕'));
  }
  if(state.lt&&data.hasLayers){
    const [p,t]=state.lt.split('_');
    bits.push(el('button',{type:'button',class:'chipx',id:'ltclear',onclick:()=>update({lt:''})},layerFilterName(p)+', Tier '+t+' ✕'));
  }
  if(!data.hasLayers) bits.push(el('span',{class:'sim'},' Layer and tier data not available.'));
  if(data.warnings.length) bits.push(el('span',{class:'sim'},' Report consistency: '+data.warnings.join(' ')));
  s.replaceChildren(...bits);
}

function render(){
  shown=filterRisks(data,state);
  hideTip();
  /* rebuilt controls lose focus; put it back on the same one */
  const a=document.activeElement;
  const find=a&&a!==document.body&&(a.id?'#'+a.id:a.dataset&&a.dataset.key?'#matrix .cellbtn[data-key="'+a.dataset.key+'"]'
    :a.dataset&&a.dataset.risk?(a.closest('#matrix')?'#matrix':a.closest('#layermap')?'#layermap':'#list')+' [data-risk="'+a.dataset.risk+'"]':'');
  if($('#q').value!==(state.q||'')) $('#q').value=state.q||'';
  $('.work').dataset.pane=pane;
  document.querySelectorAll('.panetabs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pane===pane)));
  const audit=state.page==='audit', deps=state.page==='deps';
  ['.work','#tiles','.timelinepane'].forEach(s=>{ $(s).hidden=audit||deps; });
  $('#audit').hidden=!audit;
  $('#deps').hidden=!deps;
  $('#depnote').replaceChildren(...(data.deps.length?['This matrix is likelihood × impact only. On the separate structural dependency measure, '+depCritical().length+' supplier dependencies are Critical. ',
    el('button',{type:'button',class:'due',onclick:()=>update({page:'deps'})},'See critical dependencies')]:[]));
  document.querySelectorAll('#pages button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.page===state.page)));
  renderStatus(); renderFilters(); renderTiles(); renderMatrix(); renderList(); renderDetail(); renderTimeline(); renderAudit(); renderDeps();
  if(find&&!document.contains(a)){ const n=$(find); if(n) n.focus({preventScroll:true}); }
}

function renderStatic(){
  $('#legend').replaceChildren(...BANDS.map((b,k)=>el('span',{class:bandClass(b)},b+' '+['1-4','5-9','10-14','15-19','20-25'][k])));
  const ax=data.axes;
  $('#axesbody').replaceChildren(
    el('h4',null,'Likelihood'),el('ul',null,ax.likelihood.map(x=>el('li',null,x.Score+' '+x.Label+': '+x.Definition))),
    el('h4',null,'Impact (the highest of the impact types)'),el('ul',null,ax.impactScale.map(x=>el('li',null,x))),
    el('h4',null,'Impact type anchors'),defs(ax.anchors.map(x=>[x.Type,x.Anchors])),
    el('h4',null,'Rating bands and required response'),defs(ax.bands.map(x=>[x.Rating+' ('+x.Score+')',x['Required response']])));
}

/* ---------- export and print ---------- */
function exportCSV(){
  const csv=toCSV(shown);
  const url=URL.createObjectURL(new Blob(['﻿'+csv],{type:'text/csv;charset=utf-8'}));
  const a=el('a',{href:url,download:'risk-register-'+AS_OF+'.csv'});
  document.body.append(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function buildPrint(){
  if(!data) return;
  const filters=FILTERS.filter(f=>state[f.key]).map(f=>f.label+': '+(f.name?f.name(state[f.key]):state[f.key]));
  if(state.q) filters.unshift('Search: '+state.q);
  if(state.cell) filters.push('Matrix cell: '+state.cell);
  if(state.lt) filters.push('Layer and tier cell: '+state.lt);
  $('#printarea').replaceChildren(
    el('h1',null,'Cyber risk assessment and response'),
    el('p',null,shown.length+' of '+data.risks.length+' risks. As of '+AS_OF+'. '+(filters.join('; ')||'No filters.')),
    el('table',null,el('tr',null,['Rank','Risk','Layer and tier','Inherent','Residual','Owner','Target'].map(h=>el('th',null,h))),
      shown.map(r=>el('tr',null,[r.rank,r.id+' '+r.title,where(r),r.inherent?r.inherent.score+' '+r.inherent.band:'',r.residual?r.residual.score+' '+r.residual.band:'',r.ownerShort||r.roles.join(', '),r.target].map(v=>el('td',null,v))))),
    el('h2',null,'Audit findings (simulated)'),
    ...data.findings.filter(f=>f.risks.some(id=>shown.some(r=>r.id===id))).map(f=>findingCard(f)),
    ...shown.map(r=>el('article',{class:'prisk'},el('h2',null,r.id+' '+r.title),el('p',null,where(r)),el('p',null,r.statement),responseBlock(r))));
}

/* ---------- start ---------- */
function fail(err){
  $('#status').textContent='The dashboard could not be built.';
  const box=$('#error'); box.hidden=false;
  box.replaceChildren(el('h2',null,'The assessment report could not be read'),
    el('p',null,String(err&&err.message||err)),
    el('p',null,el('a',{href:SRC,target:'_blank',rel:'noopener'},'Open the assessment report'),'. This page must be served over http(s), not opened from a file.'));
}
function start(){
  if(window.self!==window.top) $('#back').hidden=true;
  $('#asof').textContent=AS_OF;
  $('#q').addEventListener('input',e=>{ if(data){ pane='list'; update({q:e.target.value}); } });
  $('#clear').addEventListener('click',()=>{ if(data) clearAll(); });
  $('#csv').addEventListener('click',()=>{ if(data) exportCSV(); });
  $('#print').addEventListener('click',()=>{ if(data){ buildPrint(); window.print(); } });
  window.addEventListener('beforeprint',buildPrint);
  $('#views').addEventListener('click',e=>{
    const v=e.target.dataset.view; if(!v||!data) return;
    what=null;
    /* a cell filter follows the basis on screen */
    update({view:v,cell:state.cell&&v!=='layers'?(v==='inherent'?'i':'r')+state.cell.slice(1):state.cell});
  });
  $('#pages').addEventListener('click',e=>{ if(data&&e.target.dataset.page!=null) update({page:e.target.dataset.page}); });
  document.querySelector('.panetabs').addEventListener('click',e=>{ if(e.target.dataset.pane&&data){ pane=e.target.dataset.pane; render(); } });
  window.addEventListener('hashchange',()=>{ if(data){ what=null; readHash(); pane=state.risk?'detail':'list'; render(); } });
  window.addEventListener('resize',()=>{ if(data) drawArrows(); });
  $('#axes').addEventListener('toggle',()=>{ if(data) drawArrows(); });
  /* the layer files are optional: without them the dashboard still works */
  const optional=u=>Promise.resolve().then(()=>fetch(u)).then(res=>res.ok?res.json():null).catch(()=>null);
  const report=Promise.resolve().then(()=>fetch(SRC)).then(res=>{
    if(!res.ok) throw new Error('Request for '+SRC+' returned HTTP '+res.status+'.');
    return res.text();
  });
  return Promise.all([report,optional('assessment/risk-layers.json'),optional('data.json')]).then(([html,layers,site])=>{
    const parsed=parse(html);
    if(!parsed.risks.length) throw new Error('No risk cards were found in '+SRC+'.');
    data=attachLayers(parsed,layers,site&&site.chain14); readHash(); pane=state.risk?'detail':'list';
    $('#app').hidden=false;
    renderStatic(); render();
    if(document.fonts&&document.fonts.ready) document.fonts.ready.then(drawArrows);
    return data;
  }).catch(fail);
}
const ready=start();
window.RiskDashboard={ready,parse,toCSV,csvCell,bandOf,filterRisks,state,get shown(){ return shown; }};
})();
