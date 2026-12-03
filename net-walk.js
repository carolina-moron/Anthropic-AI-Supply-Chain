/* Walk tour of the 3D network: slow orbit, zoom visits and supply-path walks, each configurable.
   Setting names follow Felementum's supply-chain-config.json (github.com/Ethical-Tech-CoLab/felementum,
   MIT License, Copyright (c) 2026 Ethical Tech CoLab; see felementum-LICENSE.txt). Code written for this site. */
(function(){
'use strict';
const NUM=[
 ['orbitSpeed','Orbit speed',1,10,1,3],
 ['zoomDepth','Zoom distance (smaller is closer)',0.4,2,0.1,0.8],
 ['hold','Seconds per stop',1,10,0.5,2.5],
 ['steps','Steps per walk',3,25,1,10],
 ['trail','Trail length',1,10,1,4],
 ['resume','Resume after idle (seconds)',3,60,1,10]
];

window.SCWalk=function(env){
  const {host,esc,reduce}=env;
  const cfg={orbit:!reduce,zoom:true,walk:true,pause:true,direction:'down',targets:'systemic'};
  NUM.forEach(([k,, , , ,v])=>{ cfg[k]=v; });
  let state='idle', timer=0, idle=0, queue=[], cycle=0, zoomAt=0;

  const graph=()=>env.shown(); /* only what the link filters leave in view; walks follow supply links */
  const pick=a=>a[Math.floor(Math.random()*a.length)];

  /* one walk: follow supply links (or against them), never visiting a point twice */
  function walkFrames(g){
    const adj=SCNet.adjacency(g.links), byId=new Map(g.nodes.map(n=>[n.id,n]));
    const next=id=>cfg.direction==='down'?(adj.down.get(id)||[]):cfg.direction==='up'?(adj.up.get(id)||[]):(adj.down.get(id)||[]).concat(adj.up.get(id)||[]);
    const can=g.nodes.filter(n=>next(n.id).length);
    if(!can.length) return [];
    const sel=env.selected();
    const ends=can.filter(n=>cfg.direction==='down'?!(adj.up.get(n.id)||[]).length:cfg.direction==='up'?!(adj.down.get(n.id)||[]).length:true);
    let at=(sel&&byId.has(sel)&&next(sel).length&&cycle===0)?sel:pick(ends.length?ends:can).id;
    const path=[at], seen=new Set(path);
    while(path.length<cfg.steps){ const free=next(at).filter(x=>!seen.has(x)); if(!free.length) break; at=pick(free); seen.add(at); path.push(at); }
    return path.map((id,i)=>{
      const n=byId.get(id), from=i?byId.get(path[i-1]):null;
      const rel=!from?'start':(adj.down.get(from.id)||[]).includes(id)?`bought from ${from.name}`:`supplies ${from.name}`;
      return {kind:'walk',id,trail:path.slice(Math.max(0,i-cfg.trail+1),i+1),
        text:`Walk step ${i+1} of ${path.length}: ${n.name} (${n.illustrative?'illustrative':'real record'}, ${n.hub?'cross-layer':'layer '+n.layer}); ${rel}.`};
    });
  }
  function zoomFrames(g){
    if(!g.nodes.length) return [];
    const deg=new Map(); g.links.filter(SCNet.isSupply).forEach(l=>[l.source,l.target].forEach(x=>deg.set(x,(deg.get(x)||0)+1)));
    const top=[...g.nodes].sort((a,b)=>(deg.get(b.id)||0)-(deg.get(a.id)||0));
    return [0,1,2].map(()=>{
      const n=cfg.targets==='systemic'?top[zoomAt++%Math.min(top.length,12)]:pick(g.nodes);
      return {kind:'zoom',id:n.id,trail:[n.id],text:`Zoom visit: ${n.name} (${n.illustrative?'illustrative':'real record'}), ${deg.get(n.id)||0} links.`};
    });
  }
  function refill(){
    const g=graph();
    const kinds=[cfg.walk&&walkFrames,cfg.zoom&&zoomFrames].filter(Boolean);
    queue=kinds.length?kinds[cycle++%kinds.length](g):[];
    if(!queue.length&&kinds.length>1) queue=kinds[cycle++%kinds.length](g);
  }

  const say=t=>{ const el=host.querySelector('#walkText'); if(el) el.textContent=t; };
  const status=t=>{ const el=host.querySelector('#walkStatus'); if(el) el.textContent=t; };
  const orbit=()=>{ const v=env.view(); if(v) v.drive({orbit:cfg.orbit&&!reduce?cfg.orbitSpeed*0.0006:0}); };
  function buttons(){
    const b=s=>host.querySelector(s);
    b('#walkStart').textContent=state==='paused'?'Resume':state==='running'?'Pause':'Start walk tour';
    b('#walkStop').disabled=state==='idle';
  }
  function step(){
    if(!queue.length) refill();
    const f=queue.shift();
    if(!f){
      if(graph().nodes.length&&cfg.orbit&&!cfg.walk&&!cfg.zoom){ say('Orbit only.'); const v=env.view(); if(v) v.walk(null,null,1); return false; }
      say(graph().nodes.length?'Nothing to visit: switch on the supply-path walk, zoom visits or orbit.':'Nothing to walk: there are no points in view. Check "Real data only" and the link filters.'); return false;
    }
    const v=env.view();
    if(v){ orbit(); v.walk(f.trail,f.id,cfg.zoomDepth); v.detail(f.id); }
    say(f.text);
    return true;
  }
  function tick(){ if(state!=='running') return; step(); timer=setTimeout(tick,cfg.hold*1000); }
  function clear(){ clearTimeout(timer); clearTimeout(idle); timer=idle=0; }
  function start(){
    env.stopDemo(); clear();
    if(state==='idle'){ queue=[]; cycle=0; zoomAt=0; }
    state='running'; buttons(); status(env.view()?'Walk tour running.':'Walk tour running in text only: the 3D view is not available.'); orbit(); tick();
  }
  function pause(why){
    if(state!=='running') return;
    clear(); state='paused'; const v=env.view(); if(v) v.drive({orbit:0}); buttons(); status(why||'Paused.');
  }
  function stop(){
    const was=state; clear(); state='idle'; queue=[];
    if(was!=='idle'){ const v=env.view(); if(v) v.end(); }
    buttons(); status('Walk tour stopped.'); say('');
  }
  /* any input on the network pauses the tour, which resumes after a quiet spell */
  function userInput(){
    if(!cfg.pause) return;
    const was=state;
    pause(`Paused while you use the network. It resumes after ${cfg.resume} s without input.`);
    if(was==='idle'||(was==='paused'&&!idle)) return; /* a tour you paused yourself stays paused */
    clearTimeout(idle); idle=setTimeout(()=>{ idle=0; start(); },cfg.resume*1000);
  }

  host.innerHTML=`<details class="walkbox"><summary>Walk tour: orbit, zoom and supply-path walks</summary>
    <div class="pbtns"><button type="button" class="pbtn" id="walkStart">Start walk tour</button><button type="button" class="pbtn" id="walkStep">One step</button><button type="button" class="pbtn" id="walkStop" disabled>Stop</button></div>
    <div class="tools-grid">
      <label><input type="checkbox" data-walk="orbit"${cfg.orbit?' checked':''}${reduce?' disabled':''}> Orbit${reduce?' (off: your system asks for reduced motion)':''}</label>
      <label><input type="checkbox" data-walk="zoom" checked> Zoom visits</label>
      <label><input type="checkbox" data-walk="walk" checked> Supply-path walks</label>
      <label><input type="checkbox" data-walk="pause" checked> Pause when I use the network</label>
      <label>Walk direction <select data-walk="direction"><option value="down">Downstream (towards buyers)</option><option value="up">Upstream (towards providers)</option><option value="both">Either way</option></select></label>
      <label>Zoom targets <select data-walk="targets"><option value="systemic">Most linked points</option><option value="random">Random points</option></select></label>
      ${NUM.map(([k,n,lo,hi,st,v])=>`<label>${esc(n)} <input type="range" data-walk="${k}" min="${lo}" max="${hi}" step="${st}" value="${v}"><output data-out="${k}">${v}</output></label>`).join('')}
    </div>
    <p class="note" id="walkStatus" aria-live="polite">A walk starts from the selected point when it has a link to follow.</p>
    <p id="walkText" aria-live="polite"></p></details>`;
  host.addEventListener('click',e=>{
    const b=e.target.closest('button'); if(!b) return;
    if(b.id==='walkStart'){ if(state==='running') pause(); else start(); }
    else if(b.id==='walkStop') stop();
    else if(b.id==='walkStep'){ env.stopDemo(); clear(); if(state==='idle'){ queue=[]; cycle=0; zoomAt=0; } state='paused'; step(); const v=env.view(); if(v) v.drive({orbit:0}); buttons(); status('Stepping. Resume plays on its own.'); }
  });
  const change=e=>{
    const k=e.target.dataset&&e.target.dataset.walk; if(!k) return;
    if(e.target.type==='checkbox') cfg[k]=e.target.checked;
    else if(e.target.type==='range'){ cfg[k]=Number(e.target.value); const o=host.querySelector(`[data-out="${k}"]`); if(o) o.textContent=e.target.value; }
    else cfg[k]=e.target.value;
    if(['walk','zoom','direction','targets','steps','trail'].includes(k)) queue=[];
    if(state==='running') orbit();
  };
  host.addEventListener('input',change); host.addEventListener('change',change);
  buttons();
  return {start,stop,pause,step,userInput,state:()=>state,config:()=>Object.assign({},cfg)};
};
})();
