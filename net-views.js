/* Tools tabs: material concentration, and extraction sites with an Earth view. Figures come from net-facts.js (data.json). */
(function(){
'use strict';
const realPointsWith=(env,m)=>env.net().nodes.filter(n=>!n.illustrative&&n.materials&&n.materials.some(x=>x.toLowerCase()===m.name.toLowerCase()||x.toLowerCase()===m.id));

SCTools.register({id:'materials',title:'Materials',order:1,mount(page,env){
  const {esc,meta,facts}=env;
  const figure=f=>`${esc(f.holder)} <small>(${esc(f.country)})</small>: ${esc(f.shareText||'no share stated')}${f.ceiling?' <small>[a ceiling, not used in the index]</small>':''}${f.dated?' <small>[historical figure]</small>':''} ${meta({g:f.grade,s:f.sources})}`;
  const card=m=>{
    const single=m.hhi.top?`<b>${esc(m.hhi.top.country)}</b>, ${esc(m.hhi.top.share)}% of the recorded market${m.figures.some(f=>f.dated)?' <small>(historical figure)</small>':''}`
      :m.hhi.kind==='none'?'Cannot be judged: no usable share is recorded.':'No country holds 50% in the recorded shares.';
    const pts=realPointsWith(env,m);
    return `<div class="rule" data-material="${esc(m.id)}"><h3>${esc(m.name)}</h3>
      <p><b>Single-country dependency:</b> ${single}</p>
      <p><b>Concentration:</b> ${esc(m.hhi.text)}</p>
      ${m.figures.length?`<p>${m.figures.map(figure).join('<br>')}</p>`:'<p class="note">No share figure is recorded for this material.</p>'}
      ${m.other.length?`<details><summary>Other figures recorded (not added into the index, to avoid counting twice)</summary><p>${m.other.map(figure).join('<br>')}</p></details>`:''}
      ${m.stops.length?`<details><summary>Recorded path (${m.stops.length} stops)</summary><p>${m.stops.map(x=>`${esc(x.stage)}: ${esc(x.country)}. ${esc(x.text)}${x.share?' ('+esc(x.share)+')':''} ${meta({g:x.grade,s:x.sources})}`).join('<br>')}</p>${m.note?`<p class="note">${esc(m.note)}</p>`:''}</details>`:''}
      ${pts.length?`<p><b>Real points in the network recorded with this material:</b> ${pts.map(n=>esc(n.name)).join(', ')}</p>`:''}</div>`;
  };
  const render=()=>{
    const one=facts.materials.filter(m=>m.hhi.top);
    page.innerHTML=`<p class="note">Real figures from the site's records, with their source grade. They are not attached to any point in the network. HHI (Herfindahl-Hirschman index) here is the sum of the squared country shares: 10,000 means one country holds everything. "At least" means a lower bound, because part of the market is not recorded. A single-country dependency means one country holds 50% or more.</p>
      <p><b>${one.length} of ${facts.materials.length}</b> materials or process steps show a single-country dependency in the recorded figures.</p>
      <div class="toolwrap"><table><tr><th>Material or step</th><th>Leading country</th><th>HHI</th></tr>
      ${facts.materials.map(m=>`<tr><td>${esc(m.name)}</td><td>${m.hhi.byCountry[0]?`${esc(m.hhi.byCountry[0].country)} ${esc(m.hhi.byCountry[0].share)}%`:'not recorded'}</td><td>${m.hhi.value==null?'not computed':(m.hhi.kind==='lower'?'≥ ':'')+m.hhi.value}</td></tr>`).join('')}</table></div>
      ${facts.materials.map(card).join('')}
      <p class="note">Grades: ${Object.entries(env.GRADE).map(([k,v])=>`<span class="g ${k}">${k}</span> ${esc(v)}`).join(' · ')}</p>`;
  };
  render();
  return {event:type=>{ if(type==='network') render(); }};
}});

/* real points of the network, by country; invented points are never placed on the Earth */
function places(env){
  const out=env.facts.places.map(p=>Object.assign({},p,{why:[...p.why]}));
  env.net().nodes.filter(n=>!n.illustrative).forEach(n=>{
    let p=out.find(x=>x.iso===n.iso);
    if(!p){ const c=env.D.countries.find(x=>x.iso===n.iso); if(!c) return; p={iso:c.iso,country:c.name,lat:c.lat,lng:c.lng,extraction:false,why:[]}; out.push(p); }
    p.why.push('Real point in the network: '+n.name);
  });
  return out;
}

SCTools.register({id:'mines',title:'Mines and Earth',order:2,mount(page,env){
  const {esc,meta,facts}=env;
  const render=()=>{
    page.innerHTML=`<p class="note">Only extraction the records name. The records give no mine capacity and no coordinates, so none is shown or estimated.</p>
      <div class="toolwrap"><table><tr><th>Where</th><th>What</th><th>Operators</th><th>Recorded share</th><th>Capacity</th></tr>
      ${facts.mines.map(m=>`<tr data-mine="${esc(m.id)}"><td>${esc(m.name)}<br><small>${m.kind==='site'?'named site, '+esc(m.country):'country-level record only'}</small></td><td>${esc(m.material)}</td><td>${esc(m.operators||'not recorded')}</td><td>${esc(m.share||'not recorded')} ${meta({g:m.grade,s:m.sources})}</td><td>not recorded</td></tr>`).join('')}</table></div>
      <p class="note">Gallium and germanium are recorded as by-products recovered during refining. Neon is recorded as purified, not mined, so it is not listed here.</p>
      <h3>Earth view</h3>
      <div class="pbtns"><button type="button" class="pbtn" id="earthShow">Show these on the globe</button><button type="button" class="pbtn" id="earthBack">Back to the chain view</button></div>
      <p class="note" id="earthMsg" aria-live="polite">Each dot sits at the country's centre point, not at a site. Network points that are invented are never placed on the Earth.</p>
      <div class="toolwrap"><table><tr><th>Country</th><th>Kind</th><th>Why it is shown</th></tr>
      ${places(env).map(p=>`<tr><td>${esc(p.country)}</td><td>${p.extraction?'Extraction recorded':'Share or record, no extraction'}</td><td>${p.why.slice(0,10).map(esc).join('<br>')}${p.why.length>10?`<br><small>and ${p.why.length-10} more</small>`:''}</td></tr>`).join('')}</table></div>`;
  };
  page.addEventListener('click',e=>{
    const msg=page.querySelector('#earthMsg');
    if(e.target.id==='earthShow') msg.textContent=env.showOnEarth(places(env))?'Shown on the globe at the top of the page. Singapore-sized places without an outline appear as dots only. Each dot is at the country centre point, not at a site.':'The 3D globe is not available in this browser. The table below lists the same countries.';
    else if(e.target.id==='earthBack'){ env.hideEarth(); msg.textContent='The globe shows the chain again.'; }
  });
  render();
  return {event:type=>{ if(type==='network') render(); }};
}});
})();
