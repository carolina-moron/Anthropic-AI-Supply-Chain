/* "Critical dependencies": the structural dependency register of assessment/report.html, placed on countries and on the
   14 layers, with the register risks linked to each. Ratings, figures, grades and risk IDs are read at run time (report
   and assessment/risk-layers.json); nothing is scored here. The one thing this file adds is which country each
   dependency is drawn on, which is this site's reading of the supplier or source each entry names. */
(function(){
'use strict';
const REPORT='assessment/report.html', LAYERS='assessment/risk-layers.json';
const PLACES={
  'DEP-01':[['TWN','TSMC']],
  'DEP-02':[['NLD','ASML'],['DEU','Carl Zeiss SMT']],
  'DEP-03':[['KOR','SK hynix and Samsung'],['USA','Micron']],
  'DEP-04':[['JPN','Ajinomoto']],
  'DEP-05':[['CHN','gallium production']],
  'DEP-06':[['USA','the Spruce Pine quartz district']],
  'DEP-07':[['CHN','germanium']],
  'DEP-08':[['CHN','rare earths']],
  'DEP-09':[['USA','Cadence, Synopsys and Siemens EDA']],
  'DEP-10':[['USA','NVIDIA']],
  'DEP-11':[['USA','Amazon Web Services and other cloud providers']]
};
const BANDS={'Critical':{col:'#ff6b62',code:'CRITICAL'},'Very high':{col:'#ff9f43',code:'VERY HIGH'},'High':{col:'#f2d35b',code:'HIGH'},'Moderate':{col:'#6fd3ff',code:'MODERATE'},'Low':{col:'#7fd99a',code:'LOW'}};
const GRADES={S:'Sayari record',D:'Disclosed by the company or a government',R:'Press reporting',E:'Analyst estimate',A:'Allegation or open case'};
/* how a data-centre site is marked: confirmed is a different shape from reported or estimated, not only a colour */
const EV={C:{word:'confirmed',col:'#ffffff',mark:'●'},R:{word:'reported',col:'#f2c35b',mark:'▲'},E:{word:'estimate or candidate',col:'#b9a7ff',mark:'◆'}};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const gradesIn=text=>[...new Set([...String(text||'').matchAll(/\(([SDREA])[;)]/g)].map(m=>m[1]))];

/* the model, from the parsed register and the layer file */
function build(reg,layers){
  const deps=(reg&&reg.deps)||[], byId=(reg&&reg.byId)||{}, L=layers||{};
  const order=(a,b)=>(b.score||0)-(a.score||0)||a.id.localeCompare(b.id);
  const countries={};
  deps.forEach(d=>(PLACES[d.id]||[]).forEach(([iso,who])=>{ const c=countries[iso]=countries[iso]||{iso,items:[]}; c.items.push({dep:d,who}); }));
  Object.values(countries).forEach(c=>{ c.items.sort((a,b)=>order(a.dep,b.dep)); c.top=c.items[0].dep; });
  const sortIds=ids=>ids.sort((a,b)=>((byId[a]&&byId[a].rank)||999)-((byId[b]&&byId[b].rank)||999));

  const riskLink=id=>`<a href="${REPORT}#risk-${esc(id.toLowerCase())}" target="_blank" rel="noopener">${esc(id)}</a>`;
  const riskLine=id=>{ const r=byId[id]; return r?`${riskLink(id)} ${esc(r.title)} · ${esc(window.RiskRegister.ratingText(r.inherent))}`:riskLink(id); };
  const chip=d=>`<span class="cd-chip" style="--k:${(BANDS[d.band]||{}).col||'#8aa0bb'}">${esc(d.band||'not rated')} ${esc(d.score==null?'':d.score)}</span>`;
  const depHtml=(d,who)=>`<div class="rule cd-dep"><b>${esc(d.id)} ${esc(d.name)}</b><br>${chip(d)} <small>concentration ${esc(parseInt(d.concentration,10))} × substitution difficulty ${esc(d.substitution)}, of 25</small>
    ${who?`<p class="note">Drawn here for ${esc(who)}.</p>`:''}
    <p><b>Source and grade${gradesIn(d.figure).length?' ('+gradesIn(d.figure).map(g=>`${g}: ${esc(GRADES[g])}`).join('; ')+')':''}:</b> ${esc(d.figure)}</p>
    <p><b>Linked risks:</b> ${d.links&&d.links.length?'':esc(d.linkText||'none recorded')}</p>${d.links&&d.links.length?`<ul>${d.links.map(id=>`<li>${riskLine(id)}</li>`).join('')}</ul>`:''}</div>`;

  function layer(n){
    const ds=deps.filter(d=>(d.layers||[]).includes(n)).sort(order);
    const primary=sortIds(Object.keys(L).filter(id=>L[id].primaryLayer===n));
    const also=sortIds(Object.keys(L).filter(id=>L[id].primaryLayer!==n&&(L[id].layers||[]).includes(n)));
    const fromDeps=ds.flatMap(d=>d.links||[]);
    return {n,deps:ds,top:ds[0]||null,primary,also,risks:sortIds([...new Set([...primary,...also,...fromDeps])])};
  }
  function layerHtml(n){
    if(!deps.length) return '<p class="note">The assessment report could not be read, so no dependency rating is shown.</p>';
    const x=layer(n);
    const list=ids=>ids.length?`<ul>${ids.map(id=>`<li>${riskLine(id)}</li>`).join('')}</ul>`:'<p class="note">None.</p>';
    return `<h2 class="lbl">Structural dependency of this layer</h2>
      ${x.top?`<p>${chip(x.top)} <small>highest of ${x.deps.length} dependenc${x.deps.length===1?'y':'ies'} recorded for the layer (proposed measure)</small></p>${x.deps.map(d=>depHtml(d)).join('')}`:'<p class="note">The dependency register records no rated dependency for this layer. That is not a finding of no dependency.</p>'}
      <h2 class="lbl">Register risks placed on this layer (${x.primary.length})</h2>${list(x.primary)}
      <h2 class="lbl">Risks that also touch it (${x.also.length})</h2>${list(x.also)}`;
  }
  function countryHtml(iso){
    const c=countries[iso];
    if(!c) return '<h2 class="lbl">Critical dependencies</h2><p class="note">No entry in the dependency register is drawn on this country. That is not a finding of no exposure.</p>';
    return `<h2 class="lbl">Critical dependencies (${c.items.length})</h2>${c.items.map(x=>depHtml(x.dep,x.who)).join('')}
      <p class="note">The country placement is this site’s reading of each entry. <a href="${REPORT}#dependencies" target="_blank" rel="noopener">Dependency register</a>.</p>`;
  }
  /* register risks whose recorded named dependency mentions this company */
  const short=name=>{
    let s=String(name||'').replace(/\s*\(.*$/,'').replace(/,.*$/,'').replace(/\s+(Inc\.?|Corporation|LLC|Limited|Ltd\.?|Co\.?|plc|AG|N\.V\.|Holdings?|Technologies|Global|Platforms?)$/gi,'').trim();
    return s.replace(/\s+(Inc\.?|Corporation|Global|Holdings?|Electronics|Computer)$/i,'').trim();
  };
  const ALIAS={'Amazon.com':['Amazon.com','Amazon (site'],'Taiwan Semiconductor Manufacturing Company':['TSMC'],'Super Micro':['Super Micro'],'Siliconware Precision Industries':['SPIL'],'Carl Zeiss SMT':['Zeiss']};
  function risksNamed(name){
    const s=short(name); if(s.length<3) return [];
    const words=ALIAS[s]||[s];
    const res=words.map(w=>new RegExp('(^|[^A-Za-z])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![A-Za-z]|\\.com)'));
    return sortIds(Object.keys(L).filter(id=>res.some(re=>re.test(L[id].dependency||''))));
  }
  const namedHtml=name=>{ const ids=risksNamed(name); return ids.length?`<p><b>Register risks naming it:</b></p><ul>${ids.map(id=>`<li>${riskLine(id)}</li>`).join('')}</ul>`:''; };
  return {deps,byId,countries,layer,layerHtml,countryHtml,depHtml,risksNamed,namedHtml,riskLink,riskLine,chip};
}

let pending=null, model=null;
function load(){
  if(!pending) pending=Promise.all([window.RiskRegister.load(),
      Promise.resolve().then(()=>fetch(LAYERS)).then(r=>r.json()).catch(()=>({}))])
    .then(([reg,layers])=>{ model=build(reg,layers); if(!model.deps.length) pending=null; return model; });
  return pending;
}

/* data-centre sites from data-centres-data.js, numbered; at = whole-degree schematic position, never a site coordinate */
function sites(){
  const list=(window.DataCentres&&window.DataCentres.SITES)||[];
  return list.map((s,i)=>({site:s.id,n:i+1,ev:s.ev,name:s.name,place:s.place,operator:s.operator,link:s.link,capacity:s.capacity,status:s.status,
    lng:s.at[0],lat:s.at[1],col:(EV[s.ev]||EV.E).col,word:(EV[s.ev]||EV.E).word,mark:(EV[s.ev]||EV.E).mark,weight:s.ev==='C'?4:2,iso:'USA',
    text:`${i+1} ${s.ev==='C'?'CONF':s.ev==='R'?'REP':'EST'}`,
    sources:(s.src||[]).map(k=>window.DataCentres.SRC[k]).filter(Boolean)}));
}
const siteTip=s=>`<b>${s.n}. ${esc(s.name)}</b><br>${esc(s.word)}<br>${esc(s.place)}`;
function siteHtml(s){
  return `<h2 class="lbl">Data-centre site ${s.n} of ${sites().length}</h2><h3>${esc(s.name)}</h3>
    <p><span class="cd-chip" style="--k:${s.col}">${s.mark} ${esc(s.word)}</span></p>
    <p>${esc(s.place)} <small>(town or county level)</small></p><p><b>Operator:</b> ${esc(s.operator)}</p>
    <p><b>Link to Anthropic:</b> ${esc(s.link)}</p><p><b>Capacity:</b> ${esc(s.capacity)}</p><p><b>Status:</b> ${esc(s.status)}</p>
    <p class="note">Sources: ${s.sources.map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title)}</a>${x.opened?'':' (not opened)'}`).join('; ')}. <a href="#data-centres">All sites and limits →</a></p>`;
}
const siteListHtml=()=>{ const list=sites(); return `<h2 class="lbl">Data-centre sites (${list.length})</h2>
  <ul class="cd-list">${list.map(s=>`<li><button type="button" class="stop" data-site="${esc(s.site)}"><strong>${s.mark} ${s.n}. ${esc(s.name)}</strong> <em>${esc(s.word)}</em><br>${esc(s.place)}</button></li>`).join('')}</ul>
  <p class="note">Public information, town or county level. Markers sit at whole-degree positions, not at the sites. The list is not complete.</p>`; };

/* the colour key for whichever of the two layers is on */
function legendHtml(on){
  let h='';
  if(on.crit){
    const used=model?Object.values(model.countries).map(c=>c.top.band):[];
    h+=`<h3>Critical dependencies</h3><p>A country is filled by the highest structural dependency rating drawn on it (concentration × substitution difficulty, a proposed measure, not likelihood × impact). The label repeats the rating in words.</p><ul>`+
      Object.entries(BANDS).filter(([b])=>used.includes(b)).map(([b,x])=>`<li><i class="ksw" style="--k:${x.col}" aria-hidden="true"></i><span><b>${esc(b)}</b> (label ${x.code}).</span></li>`).join('')+
      `<li><i class="ksw kdim" style="--k:rgb(22,38,62)" aria-hidden="true"></i><span><b>Dark.</b> Nothing from the dependency register is drawn there.</span></li></ul><p><small>Click a country for the dependency, score, source and linked risks.</small></p>`;
  }
  if(on.sites){
    h+=`<h3>Data-centre sites</h3><ul>`+Object.values(EV).map((e,i)=>`<li><i class="ksw ktext" style="color:${e.col}" aria-hidden="true">${e.mark}</i><span><b>${esc(e.word)}</b> (label ${['CONF','REP','EST'][i]}).</span></li>`).join('')+
      `</ul><p><small>The shapes are drawn on the flat map; on the globe, read the label. The number matches the site list. Town or county level only; markers are whole-degree positions.</small></p>`;
  }
  return h;
}

window.CritDeps={load,build,get model(){ return model; },BANDS,PLACES,EV,sites,siteTip,siteHtml,siteListHtml,legendHtml};
})();
