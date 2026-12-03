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

  return {
    render(){ run('render'); },
    sync(){ run('sync'); },
    apply(){ run('apply'); },
    drop(){ run('drop'); },
    click(b){ run('click',b); }
  };
};
})();
