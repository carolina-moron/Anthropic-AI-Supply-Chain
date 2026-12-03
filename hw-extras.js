/* Add-on tools for the hardware view. Each tool is an object with optional hooks that index.html calls:
   render (view rebuilt), sync (state pushed), apply (teardown moved), drop (view released), click (toolbar button).
   Interaction design after teardown-3D by yorkerhodes3 (https://github.com/yorkerhodes3/teardown-3D, MIT licence;
   notice in teardown-film.js). Code written for this site. */
(function(){
'use strict';

/* ---- minimap: front elevation of the model as it stands, one box per named part ---- */
function miniSvg(view,model,{sel=null,flagged=null,labels=[]}={}){
  if(!view||!view.stage3d||!model) return '';
  const g=view.stage3d.g; g.updateMatrixWorld(true);
  const inv=new THREE.Matrix4().copy(g.matrixWorld).invert(), rel=new THREE.Matrix4(), boxes=new Map(), all=new THREE.Box3();
  model.meshes.forEach(m=>{
    if(m.idx==null||!m.o.geometry||m.o.userData.fanBlade) return;
    const geo=m.o.geometry; if(!geo.boundingBox) geo.computeBoundingBox();
    const b=geo.boundingBox.clone().applyMatrix4(rel.multiplyMatrices(inv,m.o.matrixWorld));
    if(!boxes.has(m.idx)) boxes.set(m.idx,new THREE.Box3());
    boxes.get(m.idx).union(b); all.union(b);
  });
  if(!boxes.size) return '';
  const W=132,H=96,PAD=4, w=Math.max(.01,all.max.x-all.min.x), h=Math.max(.01,all.max.y-all.min.y), k=Math.min((W-2*PAD)/w,(H-2*PAD)/h);
  const ox=(W-w*k)/2, oy=(H-h*k)/2;
  const list=[...boxes].map(([i,b])=>({i,x:ox+(b.min.x-all.min.x)*k,y:oy+(all.max.y-b.max.y)*k,w:Math.max(3,(b.max.x-b.min.x)*k),h:Math.max(3,(b.max.y-b.min.y)*k)}))
    .sort((a,b)=>b.w*b.h-a.w*a.h); /* small boxes on top, so each can be clicked */
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Minimap: front view of the parts">${list.map(r=>{
    const red=!!(flagged&&flagged[r.i]), on=sel===r.i;
    return `<rect data-mm="${r.i}" x="${r.x.toFixed(1)}" y="${r.y.toFixed(1)}" width="${r.w.toFixed(1)}" height="${r.h.toFixed(1)}" fill="${red?'#ff2d20':'#6fd3ff'}" fill-opacity="${on?.85:.14}" stroke="${on?'#ffffff':red?'#ff6b62':'#6fd3ff'}" stroke-width="${on?1.5:.75}"><title>${esc(labels[r.i]||'')}</title></rect>`; }).join('')}</svg>`;
}

/* ---- fans: give each fan cylinder visible blades, so that turning it shows ---- */
function addFanBlades(model,labels){
  const fans=[];
  model.meshes.slice().forEach(m=>{
    const geo=m.o.geometry;
    if(m.idx==null||!/\bfans?\b/i.test(labels[m.idx]||'')||!geo||geo.type!=='CylinderGeometry') return;
    const {radiusTop:r,height}=geo.parameters; if(height>r) return; /* flat discs only */
    for(let i=0;i<4;i++){
      const mat=new THREE.MeshStandardMaterial({color:0x9fb4c9,metalness:.5,roughness:.4});
      const hub=new THREE.BoxGeometry(r*.92,.03,r*.2); hub.translate(r*.46,0,0);
      const blade=new THREE.Mesh(hub,mat); blade.position.y=height/2+.02; blade.rotation.y=i*Math.PI/2; blade.userData.fanBlade=true;
      m.o.add(blade);
      model.meshes.push({o:blade,idx:m.idx,color:0x9fb4c9,emissive:0,opacity:1,transparent:false});
    }
    fans.push(m.o);
  });
  return fans;
}
window.HwKit={miniSvg,addFanBlades};

window.HwExtras=function(ctx){
  const {$,esc,reduce}=ctx;
  const tools=[];
  const run=(hook,arg)=>tools.forEach(t=>{ if(t[hook]) t[hook](arg); });

  (function css(){
    const s=document.createElement('style'); s.id='hwxcss';
    s.textContent='.hwmini{position:absolute;right:8px;bottom:8px;z-index:3;background:rgba(6,10,19,.82);border:1px solid var(--line2);border-radius:3px;line-height:0;cursor:default}.hwmini:empty{display:none}.hwmini svg{display:block;width:132px!important;height:96px!important}.hwmini rect{cursor:pointer}@media (max-width:700px){.hwmini{transform:scale(.72);transform-origin:100% 100%}}';
    document.head.appendChild(s);
  })();

  /* fans */
  let fanOn=!reduce, fans=[], fanRaf=0;
  const fanStop=()=>{ if(fanRaf){ cancelAnimationFrame(fanRaf); fanRaf=0; } };
  const fanSpin=()=>{ fanStop(); if(!fanOn||!fans.length) return; let last=null;
    const tick=now=>{ const dt=last==null?0:Math.min(100,now-last); last=now; fans.forEach(o=>{ o.rotation.y+=dt*.008; }); fanRaf=requestAnimationFrame(tick); };
    fanRaf=requestAnimationFrame(tick); };
  const fanButton=()=>{ const b=$('#hwfans'); if(!b) return; b.disabled=!fans.length; b.setAttribute('aria-pressed',String(!!fans.length&&fanOn)); b.textContent=fans.length?(fanOn?'Fans on':'Fans off'):'No fans in this model'; };
  tools.push({
    render(){ const st=ctx.state(); fans=st.model?addFanBlades(st.model,st.keys):[]; fanSpin(); fanButton(); },
    click(b){ if(b.id!=='hwfans') return; fanOn=!fanOn; fanSpin(); fanButton(); },
    drop(){ fanStop(); fans=[]; }
  });

  /* minimap in the corner of the viewer */
  let mini=null;
  const miniDraw=()=>{
    if(!mini) return;
    const st=ctx.state();
    mini.innerHTML=miniSvg(st.view,st.model,{sel:st.sel,flagged:st.keys.map((k,i)=>st.flagged[i]||feedFor(k,i).length>0),labels:st.keys});
  };
  tools.push({
    render(){
      const el=$('#hwv'); if(!el) return;
      mini=document.createElement('div'); mini.className='hwmini';
      /* the minimap is not part of the 3D drag surface */
      ['pointerdown','pointerup','pointermove','wheel'].forEach(t=>mini.addEventListener(t,e=>e.stopPropagation()));
      mini.addEventListener('click',e=>{ const r=e.target.closest('[data-mm]'); if(r) ctx.pick(+r.getAttribute('data-mm')); });
      el.appendChild(mini); miniDraw();
    },
    sync:miniDraw, apply:miniDraw,
    drop(){ if(mini){ mini.remove(); mini=null; } }
  });

  /* ---- rack row: the site's four rack layouts side by side; click one to read it ---- */
  let rowOn=false, rowSel='lenovo', row=null;
  const U=.11, PITCH=2.5, COL={net:0x8f9bff,gpu:0xff6b62,srv:0x6fd3ff};
  const nodesOf=id=>id==='lenovo'?ctx.RACK_NODES:(ctx.SCHEMA_NODES[id]||[]);
  function rowDetail(){
    const m=ctx.RACK_MODELS.find(x=>x.id===rowSel); if(!m) return '';
    const byId=Object.fromEntries(((ctx.D.bom&&ctx.D.bom.parts)||[]).map(x=>[x.id,x]));
    const nodes=nodesOf(rowSel), watts=nodes.reduce((a,n)=>a+(n.watts||0),0);
    return `<b>${esc(m.name)}</b><p class="note">${esc(m.status)}. Server positions are illustrative.</p>
      <ul>${nodes.map(n=>`<li>${esc(n.label)} · U${n.u}${n.h>1?'–'+(n.u+n.h-1):''} · ${n.watts!=null?esc(n.watts)+' W rated':'power not in the sources'}${n.parts.length?`<br><small>${n.parts.map(k=>byId[k]?esc(byId[k].part)+(byId[k].maker?' ('+esc(byId[k].maker)+')':''):'').filter(Boolean).join('; ')}</small>`:''}</li>`).join('')}</ul>
      <p class="note">${watts?`Sum of rated draws in the BOM: ${(watts/1000).toFixed(2)} kW. Not a measurement.`:'Rated power is not in the sources for this layout.'}</p>`;
  }
  function rowScene(host){
    if(!window.THREE) return null;
    let renderer; try{ renderer=new THREE.WebGLRenderer({antialias:true,alpha:true}); }catch(e){ host.innerHTML='<div class="fallback">3D view needs WebGL. The racks can still be picked with the buttons above.</div>'; return null; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)); host.appendChild(renderer.domElement);
    const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(32,1,.1,100), root=new THREE.Group();
    scene.add(new THREE.HemisphereLight(0xcfe6ff,0x0a1120,1)); const dl=new THREE.DirectionalLight(0xffffff,.9); dl.position.set(4,6,8); scene.add(dl); scene.add(root);
    const std=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,metalness:.4,roughness:.5},o||{}));
    const box=(w,h,d,mat,x,y,z)=>{ const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat); m.position.set(x,y,z); return m; };
    const H=42*U, cabinets=ctx.RACK_MODELS.map((m,i)=>{
      const g=new THREE.Group(); g.position.x=(i-(ctx.RACK_MODELS.length-1)/2)*PITCH; g.userData.rack=m.id;
      const frame=std(0x39465c);
      [[-.9,-.8],[.9,-.8],[-.9,.8],[.9,.8]].forEach(([x,z])=>g.add(box(.08,H+.2,.08,frame,x,0,z)));
      g.add(box(1.9,.08,1.7,frame,0,H/2+.1,0)); const floor=box(1.9,.08,1.7,std(0x39465c),0,-H/2-.1,0); g.add(floor);
      nodesOf(m.id).forEach(n=>g.add(box(1.7,n.h*U-.02,1.5,std(COL[n.kind]||0x9fb4c9),0,-H/2+(n.u-1+n.h/2)*U,0)));
      g.userData.floor=floor; root.add(g); return g;
    });
    const draw=()=>{ cabinets.forEach(g=>{ const on=g.userData.rack===rowSel; g.userData.floor.material.color.setHex(on?0x6fd3ff:0x39465c); g.userData.floor.scale.y=on?2.5:1; g.position.z=on?.5:0; }); renderer.render(scene,cam); };
    const fit=()=>{ const w=host.clientWidth||600,h=host.clientHeight||260; renderer.setSize(w,h); cam.aspect=w/h;
      const need=PITCH*ctx.RACK_MODELS.length/2+.3, t=Math.tan(16*Math.PI/180); cam.position.set(0,1.2,Math.max((H/2+.8)/t,need/(t*cam.aspect))); cam.lookAt(0,0,0); cam.updateProjectionMatrix(); draw(); };
    root.rotation.y=-.28;
    let down=null; const ray=new THREE.Raycaster(), mouse=new THREE.Vector2(), cv=renderer.domElement;
    const dn=e=>{ down={x:e.clientX,moved:0}; };
    const mv=e=>{ if(!down) return; const d=e.clientX-down.x; down.moved+=Math.abs(d); down.x=e.clientX; root.rotation.y=Math.max(-1,Math.min(1,root.rotation.y+d*.006)); draw(); };
    const up=e=>{ if(down&&down.moved<5){ const r=cv.getBoundingClientRect();
        if(r.width&&r.height){ mouse.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1); scene.updateMatrixWorld(true); cam.updateMatrixWorld(); ray.setFromCamera(mouse,cam);
          const hit=ray.intersectObjects(cabinets,true)[0]; let o=hit&&hit.object; while(o&&!o.userData.rack) o=o.parent; if(o) rowPick(o.userData.rack); } }
      down=null; };
    const cancel=()=>{ down=null; };
    const list=[['pointerdown',dn],['pointermove',mv],['pointerup',up],['pointercancel',cancel],['pointerleave',cancel]];
    list.forEach(([t,f])=>cv.addEventListener(t,f));
    const ro=new ResizeObserver(fit); ro.observe(host); fit();
    return {draw,root,dispose(){ ro.disconnect(); list.forEach(([t,f])=>cv.removeEventListener(t,f)); scene.traverse(o=>{ if(o.geometry) o.geometry.dispose(); if(o.material) o.material.dispose(); }); renderer.dispose(); if(renderer.forceContextLoss) renderer.forceContextLoss(); cv.remove(); }};
  }
  function rowPick(id){
    rowSel=id; const el=$('#hwrow'); if(!el) return;
    el.querySelectorAll('[data-rowrack]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.rowrack===id)));
    $('#hwrowinfo').innerHTML=rowDetail(); if(row) row.draw();
  }
  function rowDrop(){ if(row){ row.dispose(); row=null; } const el=$('#hwrow'); if(el) el.innerHTML=''; }
  function rowBuild(){
    rowDrop();
    const el=$('#hwrow'), b=$('#hwrowbtn'); if(b) b.setAttribute('aria-pressed',String(rowOn));
    if(!el||!rowOn) return;
    el.innerHTML=`<div class="rule"><span class="lbl">Rack row</span><p class="note">The rack layouts this site draws, side by side. Only the Lenovo one comes from a teardown BOM; the others are schematic. Click a rack or its button; drag to turn.</p>
      <div class="pbtns" role="group" aria-label="Racks">${ctx.RACK_MODELS.map(m=>`<button type="button" class="pbtn" data-rowrack="${esc(m.id)}" data-hwkeep="1" aria-pressed="${m.id===rowSel}">${esc(m.name)}</button>`).join('')}</div>
      <div class="viewer" id="hwrowv" style="height:260px"></div><div id="hwrowinfo">${rowDetail()}</div></div>`;
    el.onclick=e=>{ const r=e.target.closest('[data-rowrack]'); if(r) rowPick(r.dataset.rowrack); };
    row=rowScene($('#hwrowv'));
  }
  tools.push({
    render:rowBuild,
    click(b){ if(b.id==='hwrowbtn'){ rowOn=!rowOn; rowBuild(); } },
    drop:rowDrop
  });

  /* ---- parts list edits: kept in this browser only. D.bom is never written to. ---- */
  const BOM_KEY='accsc.bomEdits.v1', FIELDS=['part','count','maker'];
  const SRC=((ctx.D.bom&&ctx.D.bom.parts)||[]), srcById=new Map(SRC.map(x=>[x.id,x]));
  const text=v=>v==null?'':String(v);
  let stored=true;
  const blank=()=>({edits:new Map(),removed:new Set(),added:[]});
  function loadBom(){
    const out=blank();
    try{
      const j=JSON.parse(window.localStorage.getItem(BOM_KEY)||'null'); if(!j) return out;
      const clean=o=>{ const r={}; FIELDS.forEach(f=>{ if(o&&typeof o[f]==='string') r[f]=o[f].slice(0,200); }); return r; };
      Object.keys(j.edits||{}).forEach(id=>{ if(srcById.has(id)) out.edits.set(id,clean(j.edits[id])); });
      (Array.isArray(j.removed)?j.removed:[]).forEach(id=>{ if(srcById.has(id)) out.removed.add(id); });
      (Array.isArray(j.added)?j.added:[]).slice(0,200).forEach((a,i)=>out.added.push(Object.assign({part:'',count:'',maker:''},clean(a),{id:'local-'+(i+1)})));
    }catch(e){ stored=false; }
    return out;
  }
  let bom=loadBom(), bomOpen=false;
  function saveBom(){
    try{
      if(!bom.edits.size&&!bom.removed.size&&!bom.added.length) window.localStorage.removeItem(BOM_KEY);
      else window.localStorage.setItem(BOM_KEY,JSON.stringify({edits:Object.fromEntries(bom.edits),removed:[...bom.removed],added:bom.added}));
      stored=true;
    }catch(e){ stored=false; }
  }
  /* the sourced list with local edits laid over a copy of it */
  function bomRows(){
    const rows=SRC.map(x=>{
      const e=bom.edits.get(x.id)||{}, r={id:x.id,part:text(x.part),count:text(x.count),maker:text(x.maker),orig:x};
      const changed=FIELDS.filter(f=>e[f]!=null&&e[f]!==r[f]); changed.forEach(f=>{ r[f]=e[f]; });
      r.changed=changed; r.status=bom.removed.has(x.id)?'removed':changed.length?'edited':'sourced';
      return r;
    });
    return rows.concat(bom.added.map(a=>({id:a.id,part:a.part,count:a.count,maker:a.maker,orig:null,changed:[],status:'added'})));
  }
  const bomCount=()=>bomRows().filter(r=>r.status!=='sourced').length;
  const bomTag=r=>r.status==='sourced'?'':`<span class="pill sus">${r.status==='added'?'added locally':r.status==='removed'?'removed locally':'edited locally'}</span>`;
  const bomWas=r=>r.status==='edited'?`<small class="bxwas">Sourced: ${r.changed.map(f=>esc(f+' '+(text(r.orig[f])||'not given'))).join('; ')}</small>`:'';
  function bomSummary(){ const n=bomCount(); return `Edit parts list (this browser only)${n?` · ${n} edited locally`:''}`; }
  function bomBuild(){
    const el=$('#hwbom'), st=ctx.state(); if(!el) return;
    if(!st.p||!(st.p.id==='rack'||st.p.id==='gpuserver')||!SRC.length){ el.innerHTML='<p class="note">Parts-list editing applies to the rack and the GPU server: the only bill of materials in data.json is theirs.</p>'; return; }
    el.innerHTML=`<details class="rule"${bomOpen?' open':''}><summary class="pbtn" data-bxsum="1">${esc(bomSummary())}</summary>
      <p class="note">Your changes stay in this browser and are labelled “edited locally”. They are not sourced, and the data file, the risk view and the 3D model do not change.${stored?'':' <b>This browser is blocking storage, so edits last only until you reload.</b>'}</p>
      <div class="bxwrap"><table class="bxt"><thead><tr><th>Part</th><th>Count</th><th>Maker</th><th></th></tr></thead><tbody>${bomRows().map(r=>`<tr data-bxrow="${esc(r.id)}">
        ${FIELDS.map(f=>`<td><input type="text" data-bx="${esc(r.id)}" data-bxf="${f}" value="${esc(r[f])}" maxlength="200" aria-label="${esc(f+' of '+(r.part||'new part'))}"${f==='count'?' inputmode="numeric" size="4"':''}${r.status==='removed'?' disabled':''}></td>`).join('')}
        <td><span class="bxtag">${bomTag(r)}${bomWas(r)}</span> <button type="button" class="pbtn" data-bxrm="${esc(r.id)}">${r.status==='removed'?'Restore':'Remove'}</button></td></tr>`).join('')}</tbody></table></div>
      <div class="pbtns"><button type="button" class="pbtn" id="bxadd">Add a part</button><button type="button" class="pbtn" id="bxreset">Reset to original</button></div></details>`;
    const d=el.querySelector('details'); d.addEventListener('toggle',()=>{ bomOpen=d.open; });
  }
  function bomAfter(){ saveBom(); const s=$('#hwbom summary'); if(s) s.textContent=bomSummary(); ctx.detail(); }
  function bomChange(e){
    const t=e.target, id=t.dataset&&t.dataset.bx; if(!id) return;
    const f=t.dataset.bxf; if(!FIELDS.includes(f)) return;
    const v=t.value.slice(0,200), a=bom.added.find(x=>x.id===id);
    if(a) a[f]=v;
    else if(srcById.has(id)){
      const e2=Object.assign({},bom.edits.get(id));
      if(v===text(srcById.get(id)[f])) delete e2[f]; else e2[f]=v;
      if(Object.keys(e2).length) bom.edits.set(id,e2); else bom.edits.delete(id);
    }
    const r=bomRows().find(x=>x.id===id), tr=t.closest('tr'); /* update the label in place, so focus is not lost */
    if(r&&tr) tr.querySelector('.bxtag').innerHTML=bomTag(r)+bomWas(r);
    bomAfter();
  }
  function bomClick(e){
    const b=e.target.closest('button'); if(!b) return;
    if(b.dataset.bxrm!=null){
      const id=b.dataset.bxrm;
      if(srcById.has(id)){ if(bom.removed.has(id)) bom.removed.delete(id); else bom.removed.add(id); }
      else bom.added=bom.added.filter(x=>x.id!==id);
    } else if(b.id==='bxadd'){
      let n=1; while(bom.added.some(x=>x.id==='local-'+n)) n++;
      bom.added.push({id:'local-'+n,part:'',count:'',maker:''});
    } else if(b.id==='bxreset'){ bom=blank(); }
    else return;
    bomOpen=true; saveBom(); bomBuild(); ctx.detail();
  }
  tools.push({
    render(){ const el=$('#hwbom'); if(!el) return; el.addEventListener('change',bomChange); el.addEventListener('click',bomClick); bomBuild(); },
    drop(){ const el=$('#hwbom'); if(el){ el.removeEventListener('change',bomChange); el.removeEventListener('click',bomClick); } }
  });
  (function(){ const s=document.createElement('style'); s.textContent='.bxwrap{overflow:auto;max-height:340px;margin-top:8px}table.bxt{min-width:520px}table.bxt td{padding:3px 5px}table.bxt input{width:100%;background:var(--bg);color:var(--fg);border:1px solid var(--line2);border-radius:3px;padding:3px 5px;font:inherit}.bxwas{display:block;color:var(--mute)}'; document.head.appendChild(s); })();

  /* ---- your own risk feed: a local file or pasted JSON. Held in memory, never sent anywhere, every string escaped. ---- */
  const R=window.HwRisk, FEED_TAG='from your feed, not verified';
  let feed=[], feedMsg='', feedText='', feedOpen=false;
  const feedFor=(label,i,pid)=>{ const st=ctx.state(); pid=pid||(st.p&&st.p.id); return pid?R.feedFor(feed,pid,label,i):[]; };
  const feedFlags=()=>{ const st=ctx.state(); return st.keys.map((k,i)=>feedFor(k,i).length>0); };
  const feedBom=id=>feed.filter(e=>e.id.toLowerCase()===String(id).toLowerCase());
  const entryHtml=e=>`<b>${esc(e.level)}</b>${e.reason?': '+esc(e.reason):''}${e.source?` <small>(source given: ${esc(e.source)})</small>`:''}`;
  const feedPartHtml=(label,i)=>{ const hit=feedFor(label,i); return hit.length?`<p><b style="color:var(--risk)">Flagged · ${FEED_TAG}</b></p><ul>${hit.map(e=>`<li>${entryHtml(e)}</li>`).join('')}</ul>`:''; };
  function feedResult(){
    if(!feed.length) return '<p class="note">No feed loaded.</p>';
    const st=ctx.state(), used=new Set();
    const mine=st.keys.map((k,i)=>({k,hit:feedFor(k,i)})).filter(x=>x.hit.length);
    mine.forEach(x=>x.hit.forEach(e=>used.add(e)));
    const bomHere=st.p&&(st.p.id==='rack'||st.p.id==='gpuserver')?bomRows().map(r=>({k:r.part,hit:feedBom(r.id)})).filter(x=>x.hit.length):[];
    bomHere.forEach(x=>x.hit.forEach(e=>used.add(e)));
    const rest=feed.filter(e=>!used.has(e));
    const list=a=>`<ul>${a.map(x=>`<li><b style="color:var(--risk)">${esc(x.k)}</b> <span class="pill">${FEED_TAG}</span><br><small>${x.hit.map(entryHtml).join('<br>')}</small></li>`).join('')}</ul>`;
    return `<p><b>${feed.length} entries loaded</b> · ${FEED_TAG}.</p>${mine.length?'<p>Red in this model:</p>'+list(mine):'<p class="note">No entry matches a part of this model.</p>'}${bomHere.length?'<p>In the parts list (no model part is coloured for these):</p>'+list(bomHere):''}${
      rest.length?`<p class="note">Not matched on this product: ${rest.slice(0,40).map(e=>esc(e.id)).join(', ')}${rest.length>40?' …':''}</p>`:''}`;
  }
  function feedBuild(){
    const el=$('#hwfeed'), st=ctx.state(); if(!el||!st.p) return;
    const ids=st.keys.map((k,i)=>`<li><code>${esc(st.p.id+':'+(i+1))}</code> ${esc(k)}</li>`).join('');
    el.innerHTML=`<details class="rule"${feedOpen?' open':''}><summary class="pbtn">Your risk feed (JSON)${feed.length?` · ${feed.length} loaded`:''}</summary>
      <p class="note">Load a file or paste JSON listing part ids and levels (high, medium or low). It stays in this page, is not sent anywhere and is not checked. Listed parts turn red and are labelled “${FEED_TAG}”.</p>
      <p class="note">Format: <code>[{"id":"${esc(st.p.id)}:1","level":"high","reason":"your note","source":"where it came from"}]</code></p>
      <details><summary class="pbtn">Part ids for ${esc(st.p.name)}</summary><ul>${ids||'<li>No model parts. Exact part names also work as ids.</li>'}</ul><p class="note">An exact part name also works as an id${st.p.id==='rack'||st.p.id==='gpuserver'?', and so do bill of materials ids such as <code>'+esc((SRC[0]&&SRC[0].id)||'')+'</code>':''}.</p></details>
      <label class="lbl" style="display:block;margin-top:6px">File <input type="file" id="fxfile" accept=".json,application/json"></label>
      <label class="lbl" style="display:block;margin-top:6px">Or paste JSON <textarea id="fxtext" rows="4" style="width:100%;background:var(--bg);color:var(--fg);border:1px solid var(--line2);border-radius:3px;font-family:var(--mono)">${esc(feedText)}</textarea></label>
      <div class="pbtns"><button type="button" class="pbtn" id="fxload">Load pasted JSON</button><button type="button" class="pbtn" id="fxclear">Clear feed</button></div>
      <p class="note" role="status" id="fxmsg">${esc(feedMsg)}</p><div id="fxout">${feedResult()}</div></details>`;
    el.querySelector('details').addEventListener('toggle',e=>{ feedOpen=e.target.open; });
  }
  function feedChanged(){ feedOpen=true; feedBuild(); ctx.detail(); ctx.sync(); }
  function feedLoad(raw){
    const r=R.parseFeed(raw);
    if(r.error){ feedMsg=r.error+' The feed was not changed.'; const m=$('#fxmsg'); if(m) m.textContent=feedMsg; return; }
    feed=r.entries; feedMsg=`Loaded ${r.entries.length} entries${r.skipped?`, skipped ${r.skipped} without an id and a valid level`:''}.`; feedChanged();
  }
  function feedClick(e){
    const b=e.target.closest('button'); if(!b) return;
    if(b.id==='fxload') feedLoad(($('#fxtext')||{}).value||'');
    else if(b.id==='fxclear'){ feed=[]; feedText=''; feedMsg='Feed cleared.'; feedChanged(); }
  }
  function feedInput(e){
    if(e.target.id==='fxtext') feedText=e.target.value;
  }
  function feedFile(e){
    const t=e.target; if(t.id!=='fxfile') return;
    const f=t.files&&t.files[0]; if(!f) return;
    if(f.size>1e6){ feedMsg='That file is too large. The feed was not changed.'; $('#fxmsg').textContent=feedMsg; return; }
    const rd=new FileReader(); rd.onload=()=>feedLoad(String(rd.result)); rd.onerror=()=>{ feedMsg='The file could not be read.'; feedBuild(); }; rd.readAsText(f);
  }
  const FEED_EVENTS=[['click',feedClick],['input',feedInput],['change',feedFile]];
  tools.push({
    render(){ const el=$('#hwfeed'); if(!el) return; FEED_EVENTS.forEach(([t,f])=>el.addEventListener(t,f)); feedBuild(); },
    drop(){ const el=$('#hwfeed'); if(el) FEED_EVENTS.forEach(([t,f])=>el.removeEventListener(t,f)); }
  });

  /* ---- control panel for narrow screens: stays at the foot of the hardware view ---- */
  let mob=null, mobOpen=true;
  const MOB=[['prev','← Stage'],['play','▶ Play'],['next','Stage →'],['iso','Isolate'],['risk','Risk'],['fans','Fans'],['row','Rack row']];
  (function(){ const s=document.createElement('style'); s.id='hwmobcss';
    s.textContent='.hwmob{display:none}@media (max-width:700px){.hwmob{display:block;position:sticky;bottom:0;z-index:20;margin-top:10px;background:var(--panel);border:1px solid var(--ice);border-radius:6px;padding:8px;padding-bottom:calc(8px + env(safe-area-inset-bottom,0px))}.hwmob .grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:6px}.hwmob .pbtn{min-height:40px}.hwmob input[type=range]{width:100%;margin-top:6px}.hwmob select{min-height:40px;width:100%}}';
    document.head.appendChild(s); })();
  function mobSync(){
    if(!mob) return;
    const st=ctx.state(), press=(k,v)=>{ const b=mob.querySelector(`[data-hwact="${k}"]`); if(b) b.setAttribute('aria-pressed',String(v)); };
    press('iso',st.iso); press('risk',st.risk); press('fans',!!fans.length&&fanOn); press('row',rowOn);
    const f=mob.querySelector('[data-hwact="fans"]'); if(f) f.disabled=!fans.length;
    const p=mob.querySelector('[data-hwact="play"]'); if(p) p.textContent=st.playing?'❚❚ Pause':'▶ Play';
    const r=mob.querySelector('#hwmexp'); if(r) r.value=String(Math.round(st.f*100));
  }
  function mobClick(e){
    const b=e.target.closest('[data-hwact]'); if(!b) return;
    const a=b.dataset.hwact;
    if(a==='hide'){ mobOpen=!mobOpen; mob.querySelector('.body').hidden=!mobOpen; b.setAttribute('aria-expanded',String(mobOpen)); b.textContent=mobOpen?'Controls ▾':'Controls ▴'; return; }
    if(a==='fans') api.click($('#hwfans'));
    else if(a==='row'){ api.click($('#hwrowbtn')); const el=$('#hwrow'); if(el&&rowOn&&el.scrollIntoView) el.scrollIntoView({block:'nearest'}); }
    else ctx.act(a);
    mobSync();
  }
  function mobInput(e){ if(e.target.id==='hwmexp') ctx.slide(e.target.value/100); else if(e.target.id==='hwmspeed') ctx.speed(e.target.value); }
  tools.push({
    render(){
      const host=$('#hwstage'); if(!host) return;
      mob=document.createElement('div'); mob.className='hwmob'; mob.setAttribute('role','group'); mob.setAttribute('aria-label','Teardown controls');
      mob.innerHTML=`<button type="button" class="pbtn" data-hwact="hide" data-hwkeep="1" aria-expanded="${mobOpen}">${mobOpen?'Controls ▾':'Controls ▴'}</button>
        <div class="body"${mobOpen?'':' hidden'}><input type="range" id="hwmexp" min="0" max="100" value="0" aria-label="Teardown"><div class="grid">${MOB.map(([a,n])=>`<button type="button" class="pbtn" data-hwact="${a}"${a==='fans'||a==='row'?' data-hwkeep="1"':''}>${n}</button>`).join('')}
        <label data-hwkeep="1"><select id="hwmspeed" aria-label="Playback speed">${ctx.speeds.map(v=>`<option value="${v}"${v===ctx.state().speed?' selected':''}>${v}×</option>`).join('')}</select></label></div></div>`;
      mob.addEventListener('click',mobClick); mob.addEventListener('input',mobInput); mob.addEventListener('change',mobInput);
      host.appendChild(mob); mobSync();
    },
    sync:mobSync, apply:mobSync, click:mobSync,
    drop(){ if(mob){ mob.remove(); mob=null; } }
  });

  const api={
    render(){ run('render'); },
    sync(){ run('sync'); },
    apply(){ run('apply'); },
    drop(){ run('drop'); },
    click(b){ run('click',b); },
    bomRows, bomEdited:()=>bomCount(),
    feedFor, feedFlags, feedPartHtml, feedBom, feedCount:()=>feed.length, FEED_TAG
  };
  return api;
};
})();
