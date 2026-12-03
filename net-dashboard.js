/* Tools tabs: telemetry of this page (measured here, never sent), the loaded datasets, and the synthetic data generator.
   The dashboard layout and stress option follow Felementum (MIT; see felementum-LICENSE.txt). */
(function(){
'use strict';
const num=v=>v==null||!Number.isFinite(v)?'not available':Math.round(v).toLocaleString('en-US');
const tile=(label,value)=>`<div class="stat"><b>${value}</b><small>${label}</small></div>`;
/* the network as a file: the schema fields only, without the drawing values */
function exportNet(net){
  const strip=n=>{ const o=Object.assign({},n); delete o.deg; delete o.r; return o; };
  return {schema:'sc-network/1',meta:net.meta,nodes:net.nodes.map(strip),links:net.links.map(l=>Object.assign({},l))};
}

const seen={select:0,filter:0,network:0};
SCTools.register({id:'telemetry',title:'Telemetry',order:5,
  init(env){ env.on(type=>{ if(type in seen) seen[type]++; }); },
  mount(page,env){
    let timer=0, raf=0, frames=0, last=0, fps=null;
    page.innerHTML=`<p class="note">Measured in your browser while this tab is open. Nothing here is stored or sent.</p><div class="stats" id="telStats"></div><p class="note" id="telNote"></p>`;
    const count=()=>{ frames++; raf=requestAnimationFrame(count); };
    const render=()=>{
      const p=window.performance||{}, nav=p.getEntriesByType?p.getEntriesByType('navigation')[0]:null;
      const res=p.getEntriesByType?p.getEntriesByType('resource').find(r=>/data\.json/.test(r.name)):null;
      const now=p.now?p.now():Date.now(); if(last&&now>last) fps=frames*1000/(now-last); frames=0; last=now;
      const v=env.view(), s=v?v.stats():null, c=SCNet.counts(env.net());
      page.querySelector('#telStats').innerHTML=
        tile('Frames per second',num(fps))+
        tile('3D draw calls per frame',s?num(s.calls):'no 3D view')+
        tile('3D frames drawn',s?num(s.frames):'no 3D view')+
        tile('Network points',num(c.nodes))+tile('Network links',num(c.links))+
        tile('Page ready (ms)',num(nav&&nav.domContentLoadedEventEnd||null))+
        tile('data.json load (ms)',num(res?res.duration:null))+
        tile('Memory used (MB)',num(p.memory?p.memory.usedJSHeapSize/1048576:null))+
        tile('Page elements',num(document.getElementsByTagName('*').length))+
        tile('Point selections',num(seen.select))+tile('Filter changes',num(seen.filter))+tile('Networks loaded',num(seen.network));
      page.querySelector('#telNote').textContent='Frames per second is the browser\'s refresh rate under the page\'s current load. Some values are only given by some browsers.';
    };
    const stop=()=>{ clearInterval(timer); timer=0; cancelAnimationFrame(raf); raf=0; last=0; fps=null; frames=0; };
    return {show(){ stop(); render(); count(); timer=setInterval(render,1000); },hide:stop};
  }
});

SCTools.register({id:'datasets',title:'Datasets',order:6,mount(page,env){
  const {esc,D,facts}=env;
  const render=()=>{
    const c=SCNet.counts(env.net()), meta=env.net().meta||{};
    const sections=Object.entries(D).map(([k,v])=>[k,Array.isArray(v)?v.length+' records':v&&typeof v==='object'?Object.keys(v).length+' fields':String(v)]);
    page.innerHTML=`<h3>Network in the 3D view</h3>
      <p>${esc(meta.kind==='synthetic'?'Generated here (synthetic).':'Real records with illustrative gap fillers, or loaded from outside the generator.')} ${c.nodes} points: ${c.real} real, ${c.illustrative} illustrative. ${c.links} links: ${c.realLinks} real, ${c.illustrativeLinks} illustrative. ${c.flagged} real points carry Sayari labels; ${c.sanctioned} are marked sanctioned (screening-path parties, not suppliers). Links by type: ${Object.entries(c.byRel).map(([k,v])=>esc(k)+' '+v).join(', ')}.</p>
      <div class="pbtns"><button type="button" class="pbtn" id="dsNet">Download the network (JSON)</button><button type="button" class="pbtn" id="dsFacts">Download materials and mines (JSON)</button></div>
      <h3>Site records (data.json, as of ${esc(D.asOf)})</h3>
      <p class="note">${facts.materials.length} materials or process steps and ${facts.mines.length} extraction records are read from these.</p>
      <div class="toolwrap"><table><tr><th>Section</th><th>Size</th></tr>${sections.map(([k,v])=>`<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}</table></div>`;
  };
  page.addEventListener('click',e=>{
    if(e.target.id==='dsNet') SCTools.download('network.json',exportNet(env.net()));
    else if(e.target.id==='dsFacts') SCTools.download('materials-and-mines.json',{asOf:D.asOf,materials:facts.materials,mines:facts.mines});
  });
  render();
  return {show:render,event:type=>{ if(type==='network') render(); }};
}});

const FIELDS=[['seed','Seed'],['peak','Points in the widest layer'],['centre','Widest layer (1 to 14)'],['width','Width of the bell'],['min','Fewest points in a layer'],['providers','Typical providers per point']];
SCTools.register({id:'generator',title:'Generator',order:7,mount(page,env){
  const {esc,D}=env, start=env.net();
  const stages=D.chain14.layers.map(l=>l.name);
  page.innerHTML=`<p class="note">Makes an invented network from a seed: the same settings always give the same network. Every record it makes is illustrative, with no flags or sources.</p>
    <div class="tools-grid"><label>Size <select id="genPreset">${SCNet.PRESETS.map(([id,n])=>`<option value="${id}">${esc(n)}</option>`).join('')}</select></label>
      ${FIELDS.map(([k,n])=>`<label>${esc(n)} <input type="number" id="gen-${k}" min="${SCNet.LIMITS[k][0]}" max="${SCNet.LIMITS[k][1]}" step="${k==='width'?0.5:1}" value="${SCNet.DEFAULTS[k]}"></label>`).join('')}
      <label><input type="checkbox" id="genHubs" checked> Include cross-layer suppliers</label></div>
    <div class="pbtns"><button type="button" class="pbtn" id="genApply">Show in the 3D view</button><button type="button" class="pbtn" id="genDown">Download JSON</button><button type="button" class="pbtn" id="genRestore">Restore the starting network</button></div>
    <p class="note" id="genMsg" role="status"></p>`;
  const $=s=>page.querySelector(s);
  const settings=()=>Object.assign({hubs:$('#genHubs').checked},Object.fromEntries(FIELDS.map(([k])=>[k,$('#gen-'+k).value])));
  const make=()=>{
    const net=SCNet.generate(settings(),stages);
    FIELDS.forEach(([k])=>{ $('#gen-'+k).value=net.meta.generator[k]; }); /* show the values actually used */
    return net;
  };
  const describe=(net,did)=>`${did} ${net.nodes.length.toLocaleString('en-US')} points and ${net.links.length.toLocaleString('en-US')} links.${net.nodes.length>600?' This is a stress size: the 3D view may be slow.':''}`;
  $('#genPreset').addEventListener('change',e=>{
    const p=SCNet.PRESETS.find(x=>x[0]===e.target.value); if(!p) return;
    const v=Object.assign({},SCNet.DEFAULTS,p[2]); FIELDS.forEach(([k])=>{ $('#gen-'+k).value=v[k]; });
  });
  page.addEventListener('click',e=>{
    const msg=t=>{ $('#genMsg').textContent=t; };
    if(e.target.id==='genApply'){ const net=make(); env.setNetwork(net); msg(describe(net,env.view()?'Now showing':'Loaded (the 3D view is not available):')); }
    else if(e.target.id==='genDown'){ const net=make(); SCTools.download(`synthetic-network-seed${net.meta.generator.seed}.json`,exportNet(net)); msg(describe(net,'Downloaded')); }
    else if(e.target.id==='genRestore'){ env.setNetwork(start); $('#genPreset').value='default'; $('#genHubs').checked=true; FIELDS.forEach(([k])=>{ $('#gen-'+k).value=SCNet.DEFAULTS[k]; }); msg(describe(start,'Restored:')); }
  });
  return {};
}});
window.SCDash={exportNet};
})();
