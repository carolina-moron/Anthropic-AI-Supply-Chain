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
    mini.innerHTML=miniSvg(st.view,st.model,{sel:st.sel,flagged:st.flagged,labels:st.keys});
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

  return {
    render(){ run('render'); },
    sync(){ run('sync'); },
    apply(){ run('apply'); },
    drop(){ run('drop'); },
    click(b){ run('click',b); }
  };
};
})();
