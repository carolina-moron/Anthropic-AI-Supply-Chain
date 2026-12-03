/* The immersive hardware stage: studio light and floor, framing, leader-line part labels, and the stage's styles.
   The look and the interaction follow teardown-3D by yorkerhodes3 (https://github.com/yorkerhodes3/teardown-3D, MIT licence;
   notice in hw-models.js). Code written for this site. */
(function(){
'use strict';
const FOV=32, DIST=9.5;
const VIEW=2*DIST*Math.tan(FOV/2*Math.PI/180); /* height seen at the model's distance */

/* studio: soft light boxes for the metal, one shadowing sun, a floor that only shows shadow */
function studio(renderer,scene,pivot){
  scene.add(new THREE.HemisphereLight(0xffffff,0xb9bcc2,.55));
  const sun=new THREE.DirectionalLight(0xffffff,.85); sun.position.set(-4,8,6); scene.add(sun);
  const fill=new THREE.DirectionalLight(0xffffff,.3); fill.position.set(6,2,3); scene.add(fill);
  let env=null;
  try{
    const room=new THREE.Scene(); room.background=new THREE.Color(0xa9abb0);
    [[12,12,0,14,2,1.5],[3,14,-12,4,6,2],[3,14,12,4,-4,1.3],[18,2,0,2,14,1]].forEach(([w,h,x,y,z,k])=>{
      const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(k,k,k),side:THREE.DoubleSide}));
      m.position.set(x,y,z); m.lookAt(0,0,0); room.add(m);
    });
    const pm=new THREE.PMREMGenerator(renderer); env=pm.fromScene(room,.03); scene.environment=env.texture; pm.dispose();
    room.traverse(o=>{ if(o.geometry) o.geometry.dispose(); if(o.material) o.material.dispose(); });
  }catch(e){ env=null; } /* without an environment map the lamps alone light the model */
  if(renderer.shadowMap){ renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; }
  sun.castShadow=true;
  if(sun.shadow&&sun.shadow.camera){ Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:24}); sun.shadow.mapSize.set(2048,2048); sun.shadow.bias=-.0006; sun.shadow.radius=6; }
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShadowMaterial({color:0x4a505a,opacity:.2}));
  floor.rotation.x=-Math.PI/2; floor.receiveShadow=true; floor.userData.floor=true; pivot.add(floor);
  return {floor,dispose(){ if(env) env.dispose(); if(sun.shadow&&sun.shadow.map) sun.shadow.map.dispose(); }};
}
/* the scale at which a box of this size fills the stage at the camera's home distance */
function fitScale(size,aspect,pitch,posed){
  const across=Math.hypot(size.x,size.z)*.9||1;
  const tall=(size.y*Math.cos(pitch)+across*Math.sin(Math.abs(pitch))*.75)||1;
  const narrow=aspect<1;
  return Math.min(VIEW*(narrow?.5:.62)/tall, VIEW*aspect*(narrow?.84:.56)/across);
}

/* ---- leader-line labels ----
   items: [{id, text, x, y, cls}] where x, y is the point on the part in stage pixels. Labels sit in two columns beside the object. */
function labels(host,onPick){
  const box=document.createElement('div'); box.className='hws-labels';
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'); box.appendChild(svg); host.appendChild(box);
  const nodes=new Map();
  const make=id=>{
    const b=document.createElement('button'); b.type='button'; b.className='hws-lab'; b.addEventListener('click',()=>onPick(id));
    const line=document.createElementNS('http://www.w3.org/2000/svg','polyline'), dot=document.createElementNS('http://www.w3.org/2000/svg','circle');
    dot.setAttribute('r','2.5'); svg.appendChild(line); svg.appendChild(dot); box.appendChild(b);
    const n={b,line,dot}; nodes.set(id,n); return n;
  };
  const drop=(n,id)=>{ n.b.remove(); n.line.remove(); n.dot.remove(); nodes.delete(id); };
  function update(items){
    const W=host.clientWidth||900, H=host.clientHeight||600, narrow=W<700;
    const keep=new Set(items.map(i=>i.id));
    nodes.forEach((n,id)=>{ if(!keep.has(id)) drop(n,id); });
    if(!items.length) return;
    const xs=items.map(i=>i.x).sort((a,b)=>a-b), mid=xs[Math.floor(xs.length/2)];
    const sides=[[],[]];
    items.slice().sort((a,b)=>a.x-b.x||a.y-b.y).forEach((it,k)=>sides[items.length===1?(it.x<W/2?0:1):(k<Math.ceil(items.length/2)?0:1)].push(it));
    const lo=narrow?150:120, hi=H-(narrow?150:110), gap=narrow?30:28;
    const minX=Math.min.apply(null,xs), maxX=Math.max.apply(null,xs);
    sides.forEach((list,side)=>{
      list.sort((a,b)=>a.y-b.y);
      const ys=list.map(i=>Math.max(lo,Math.min(hi,i.y)));
      for(let i=1;i<ys.length;i++) ys[i]=Math.max(ys[i],ys[i-1]+gap);
      const over=ys.length?ys[ys.length-1]-hi:0; if(over>0) for(let i=ys.length-1;i>=0;i--) ys[i]=Math.max(lo,Math.min(ys[i],hi-(ys.length-1-i)*gap));
      const colW=narrow?W*.34:Math.min(230,W*.22);
      const edge=side===0?Math.max(colW+8,Math.min(minX-40,mid-90)):Math.min(W-colW-8,Math.max(maxX+40,mid+90));
      list.forEach((it,k)=>{
        const n=nodes.get(it.id)||make(it.id);
        if(n.b.textContent!==it.text) n.b.textContent=it.text;
        const cls='hws-lab'+(side===0?' l':'')+(it.cls?' '+it.cls:''); if(n.b.className!==cls) n.b.className=cls;
        n.b.style.maxWidth=colW+'px';
        n.b.style.transform=`translate(${edge}px,${ys[k]}px) translate(${side===0?'-100%':'0'},-50%)`;
        const elbow=edge+(side===0?14:-14);
        n.line.setAttribute('points',`${edge},${ys[k]} ${elbow},${ys[k]} ${it.x},${it.y}`);
        n.dot.setAttribute('cx',it.x); n.dot.setAttribute('cy',it.y);
        n.line.setAttribute('class',it.cls||''); n.dot.setAttribute('class',it.cls||'');
      });
    });
  }
  return {update,clear:()=>update([]),dispose(){ nodes.clear(); box.remove(); }};
}

(function css(){
  if(typeof document==='undefined'||document.getElementById('hwscss')) return;
  const s=document.createElement('style'); s.id='hwscss';
  s.textContent=`
#v-globe #hwstage{padding:0 !important;overflow:hidden !important}
.mid.hwmode #stagekey{display:none !important}
.stage.hwmode{background:linear-gradient(#f4f4f5,#e9eaec 55%,#dfe0e3)}
.stage.hwmode .hud.sub,.stage.hwmode .stagehint,.stage.hwmode #hudmsg,.stage.hwmode .hud.b{display:none}
.stage.hwmode .hud.t{justify-content:flex-end}
.stage.hwmode .hud.t button{color:#16181b;background:rgba(255,255,255,.85)}
.stage.hwmode .hud.t button[aria-pressed="true"]{background:#16181b;color:#fff}
.hws{position:absolute;inset:0;color:#16181b;--fg:#16181b;--mute:#5d636c;--dim:#7b818a}
.hws button,.hws summary,.hws label,.hws span,.hws div,.hws p,.hws b,.hws small,.hws select,.hws input,.hws a,.hws li{font-size:13px !important}
.hws small{font-size:11px !important}
.hws .viewer{position:absolute;inset:0;height:100% !important;min-height:0 !important;border:0;border-radius:0;background:none;margin:0;cursor:grab}
.hws .viewer canvas{display:block;width:100% !important;height:100% !important}
.hws .viewer .fallback{position:absolute;inset:35% 16px auto;text-align:center;color:#16181b}
.hws button:focus-visible,.hws summary:focus-visible{outline:2px solid #1863c9}
.hws-top{position:absolute;left:0;right:0;top:48px;display:flex;justify-content:center;pointer-events:none;z-index:5;padding:0 8px}
.hws-switch{display:flex;gap:4px;max-width:100%;overflow-x:auto;pointer-events:auto;padding:3px;background:rgba(255,255,255,.82);border:1px solid #d5d7db;border-radius:22px;scrollbar-width:none}
.hws-switch::-webkit-scrollbar{display:none}
.hws-switch button{white-space:nowrap;padding:5px 11px;border-radius:18px;color:#3d424a}
.hws-switch button[aria-pressed="true"]{background:#16181b;color:#fff}
.hws-title{position:absolute;left:14px;top:96px;pointer-events:none;z-index:4;max-width:min(360px,60%)}
.hws-title b{display:block;font:700 24px/1.15 var(--display);letter-spacing:.02em;font-size:24px !important}
.hws-title small{display:block;color:#5d636c;text-transform:uppercase;letter-spacing:.07em}
.hws-title .hws-flag{color:#b3261e}
.hws-act{position:absolute;right:12px;top:96px;z-index:7;display:flex;flex-direction:column;align-items:flex-end;gap:6px}
.hws .hwfilm{background:#c8102e;color:#fff;border-radius:24px;padding:10px 18px;font-weight:600;box-shadow:0 4px 14px rgba(0,0,0,.22)}
.hws details.hws-menu>summary,.hws details.hws-parts>summary{list-style:none;white-space:nowrap;cursor:pointer;background:#fff;border:1px solid #c9ccd1;border-radius:18px;padding:5px 13px;font-weight:600}
.hws summary::-webkit-details-marker{display:none}
.hws-menu>div{position:absolute;right:0;top:100%;margin-top:6px;width:min(300px,calc(100vw - 24px));max-height:min(60vh,430px);overflow:auto;background:#fff;border:1px solid #c9ccd1;border-radius:8px;padding:10px;box-shadow:0 8px 28px rgba(0,0,0,.18)}
.hws .pbtns{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 8px;align-items:center}
.hws .pbtn{background:#fff;color:#16181b;border:1px solid #c9ccd1;border-radius:4px;padding:4px 9px}
.hws .pbtn[aria-pressed="true"]{background:#16181b;color:#fff}
.hws .pbtn:disabled{opacity:.45}
.hws select{background:#fff;color:#16181b;border:1px solid #c9ccd1;border-radius:3px}
.hws-parts{position:absolute;left:12px;bottom:12px;z-index:6;max-width:min(300px,calc(100% - 24px))}
.hws-parts>summary{display:inline-block}
.hws-parts[open]>div{margin-top:6px;max-height:min(44vh,340px);overflow:auto;background:rgba(255,255,255,.96);border:1px solid #c9ccd1;border-radius:8px;padding:6px}
.hws .pkeys{display:block;margin:0}
.hws .pkeys span{display:flex;gap:7px;align-items:center;width:100%;padding:3px 5px;border-radius:3px;cursor:pointer;color:#16181b}
.hws .pkeys span:hover{background:#eef0f3}
.hws .pkeys i{width:10px;height:10px;border-radius:2px;flex:none}
.hws .pkeys [aria-pressed="true"]{background:#16181b;color:#fff;outline:0}
.hws .pkeys .hwflag{color:#b3261e;font-weight:700}
.hws .pkeys [aria-pressed="true"].hwflag{color:#ff9d93}
.hws-step{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);z-index:5;display:flex;flex-direction:column;align-items:center;gap:2px;width:min(620px,calc(100% - 320px))}
.hws-dots{display:flex;align-items:flex-start;justify-content:center;width:100%;gap:2px}
.hws-dots button{display:flex;flex-direction:column;align-items:center;gap:3px;flex:1;min-width:0;color:#5d636c;padding:2px}
.hws-dots button i{width:11px;height:11px;border-radius:50%;border:2px solid #7b818a;background:#fff}
.hws-dots button[aria-pressed="true"]{color:#16181b;font-weight:700}
.hws-dots button[aria-pressed="true"] i{background:#16181b;border-color:#16181b;box-shadow:0 0 0 3px rgba(22,24,27,.18)}
.hws-dots button small{text-transform:uppercase;letter-spacing:.05em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.hws-dots .arrow{flex:0 0 auto;font-size:16px !important;padding:0 6px}
.hws-step input{width:70%;accent-color:#16181b}
.hws-down{position:absolute;right:12px;bottom:12px;z-index:5;background:#fff;border:1px solid #c9ccd1;border-radius:18px;padding:5px 13px}
.hws-labels{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:3}
.hws-labels svg{position:absolute;inset:0;width:100%;height:100%}
.hws-labels polyline{fill:none;stroke:#7b818a;stroke-width:1}
.hws-labels circle{fill:#16181b}
.hws-labels polyline.risk{stroke:#c8102e} .hws-labels circle.risk{fill:#c8102e}
.hws .hws-lab{position:absolute;left:0;top:0;pointer-events:auto;background:rgba(255,255,255,.93);border:1px solid #d5d7db;border-radius:3px;padding:2px 7px;font-size:12px !important;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#16181b}
.hws .hws-lab.on{background:#16181b;color:#fff;border-color:#16181b}
.hws .hws-lab.risk{border-color:#c8102e;color:#b3261e;font-weight:700}
.hws-drawer{position:absolute;right:12px;top:182px;bottom:56px;z-index:6;width:min(320px,calc(100% - 24px));overflow:auto;background:rgba(255,255,255,.97);border:1px solid #c9ccd1;border-radius:8px;padding:12px 14px;box-shadow:0 8px 28px rgba(0,0,0,.18)}
.hws-drawer h3{margin:0 26px 4px 0;font-size:17px !important;line-height:1.2;text-transform:none;color:#16181b}
.hws-drawer .x{position:absolute;right:8px;top:8px;font-size:18px !important;padding:0 6px}
.hws-drawer dt{font-size:11px;text-transform:uppercase;letter-spacing:.07em;color:#7b818a;margin-top:9px}
.hws-drawer dd{margin:1px 0 0;font-size:13px;line-height:1.4}
.hws .hwfilm small{display:block;color:#fff;font-weight:400}
.hws-risk ul{margin:2px 0;padding-left:16px}.hws-risk li,.hws-risk p{font-size:12px !important;margin:3px 0;line-height:1.4}.hws-risk li.red{color:#b3261e}.hws-risk a{color:#1257b0}
.hws-risk dt{font-size:11px;text-transform:uppercase;letter-spacing:.07em;color:#7b818a;margin-top:9px}
.hws-chip{display:inline-block;border:1px solid currentColor;border-radius:10px;padding:0 7px;font-size:11px !important;color:#5d636c;margin:2px 4px 0 0}
.hws-chip.risk{color:#b3261e}
.hws .hwlog{font-family:var(--mono);font-size:10px !important;color:#5d636c;background:#f2f3f5;border:0;padding:5px 7px;overflow-wrap:anywhere}
.hws .hwmini{display:none}
.hws.showmini .hwmini{display:block;right:12px;bottom:52px}
#hwbelow{min-width:0}
#hwbelow details.hwfold{border-top:1px solid var(--line);padding:6px 0}
#hwbelow details.hwfold>summary{cursor:pointer;font-weight:600;padding:4px 0}
#hwbelow .rule{margin-top:8px}
@media (max-width:760px){
  .stage.hwmode .hud.t{left:6px;right:6px;gap:6px}
  .stage.hwmode .hud.t button{padding:3px 6px;letter-spacing:.04em;white-space:nowrap;font-size:12px !important}
  .hws-top{top:50px}
  .hws-title{top:94px;max-width:calc(100% - 24px)}
  .hws-title b{font-size:18px !important}
  .hws-act{top:164px;flex-direction:row;align-items:center;right:8px}
  .hws .hwfilm{padding:8px 13px}
  .hws-menu>div{max-height:46vh}
  .hws-step{width:calc(100% - 16px);bottom:52px}
  .hws-dots button small{display:none}
  .hws-dots button[aria-pressed="true"] small{display:block;position:absolute;bottom:24px;left:50%;transform:translateX(-50%);max-width:none}
  .hws-drawer{left:8px;right:8px;width:auto;top:auto;bottom:96px;max-height:36%}
  .hws .hws-lab{font-size:10px !important;padding:1px 4px;white-space:normal}
  .hws.showmini .hwmini{display:none}
}`;
  document.head.appendChild(s);
})();

window.HwStudio={studio,fitScale,labels,FOV,DIST};
})();
