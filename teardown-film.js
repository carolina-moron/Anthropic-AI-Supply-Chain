/* Teardown film: a full-screen, self-playing teardown of every product that has a 3D model.
   Captions use the product records in data.json, the part names of the site's own 3D model keys, and the derived risk records.

   Adapted from teardown-3D (https://github.com/yorkerhodes3/teardown-3D): the film as a function of time, the staged teardown
   with camera moves, the HUD, log and side panels. Code written for this site. The notice of that project:

   MIT License
   Copyright (c) 2026 elvarofficial
   Copyright (c) 2026 whaleyxbt
   Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation
   files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy,
   modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the
   Software is furnished to do so, subject to the following conditions:
   The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
   THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
   WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
   COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE,
   ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE. */
(function(){
'use strict';
const DUR={title:3.5,stage:1.4,part:2.8,makers:4.5,risk:6,close:2};
const RISK_KINDS=['risk','register','rules','cases'];
/* time to read a caption: about 2.6 words a second, between 6 and 26 s */
const readSeconds=text=>Math.max(6,Math.min(26,String(text).replace(/<[^>]+>/g,' ').split(/\s+/).filter(Boolean).length/2.6+2));
const AZ=-0.6, EL=0.5;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const smooth=x=>{ const u=clamp(x,0,1); return u*u*u*(u*(u*6-15)+10); };
const clock=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(Math.floor(s%60)).padStart(2,'0')}`;

/* ---- the script of the film, as data ---- */
function buildTimeline(chapters,stages){
  const segs=[]; let t=0;
  chapters.forEach((c,ci)=>{
    c.start=t; c.first=segs.length;
    const add=(kind,i,dur)=>{ const d=dur||DUR[kind]; segs.push({ci,kind,i,t,dur:d}); t+=d; };
    add('title');
    for(let i=1;i<stages;i++) add('stage',i);
    c.labels.forEach((_,i)=>add('part',i,c.partDur&&c.partDur[i]));
    if(c.p.makers&&c.p.makers.length) add('makers');
    /* the risk beats, slower: what is flagged, then each register risk, the rules, the cases */
    if(c.beats) c.beats.forEach(b=>add(b.kind,b.i,b.dur)); else add('risk');
    add('close');
    c.dur=t-c.start;
  });
  return {segs,total:t};
}
/* what is on screen at time t; with still=true (reduced motion) nothing moves inside a shot */
function stateAt(tl,chapters,t,stages,still){
  let k=0; while(k<tl.segs.length-1&&t>=tl.segs[k+1].t) k++;
  const s=tl.segs[k], c=chapters[s.ci], u=clamp((t-s.t)/s.dur,0,1), e=still?1:smooth(u/0.7);
  const f=s.kind==='title'?0:s.kind==='stage'?(s.i-1+e)/(stages-1):s.kind==='close'?(still?0:1-e):1;
  const local=still?0:t-c.start;
  return {k,seg:s,chapter:c,f,az:AZ+local*0.16,el:EL+(still?0:0.07*Math.sin(local*0.35)),sel:s.kind==='part'?s.i:null,focus:s.kind==='part'?e:0,risk:RISK_KINDS.includes(s.kind),
    stage:Math.round(f*(stages-1))};
}

window.TeardownFilm=function(ctx){
  const {esc,reduce,STAGES}=ctx;
  let F=null; /* everything the open film holds; null when closed */

  (function css(){
    const s=document.createElement('style'); s.id='filmcss';
    s.textContent=`#filmx{position:fixed;inset:0;z-index:20000;display:flex;flex-direction:column;background:radial-gradient(ellipse at 50% 40%,#132440 0%,#060a13 70%);color:#e8eef6;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}
#filmx .fhead{display:flex;flex-wrap:wrap;gap:4px 18px;align-items:center;padding:10px 16px 6px;font-family:var(--mono)}
#filmx .fhead b{font-family:var(--display);letter-spacing:.14em;text-transform:uppercase;color:var(--ice)}
#filmx .fclose{margin-left:auto}
#filmx .fprog{position:relative;height:5px;background:#1c2c47;margin:0 16px}#filmx .fprog i{display:block;height:100%;width:0;background:var(--ice)}#filmx .fprog s{position:absolute;top:0;width:1px;height:100%;background:#060a13}
#filmx .fmain{position:relative;flex:1;min-height:160px}
#filmstage{position:absolute;inset:0}#filmstage canvas{display:block;width:100%;height:100%}#filmstage .fallback{position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:16px}
#filmx .fstats,#filmx .fmini,#filmx .flog{position:absolute;background:rgba(6,10,19,.78);border:1px solid #2a4a72;border-radius:4px;pointer-events:none}
#filmx .fstats{left:16px;top:12px;width:230px;max-height:calc(100% - 150px);overflow:hidden;padding:8px 10px}#filmx .fstats div{font-size:13px!important;margin:2px 0}#filmx .fstats em{font-style:normal;color:#8aa0bb;font-size:13px!important}
#filmx .fmini{right:16px;top:12px;line-height:0;padding:4px}
#filmx .flog{left:16px;bottom:8px;width:min(420px,calc(100% - 32px));padding:6px 8px;font-family:var(--mono);color:var(--ok)}#filmx .flog div{font-size:11px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#filmx .fcap{padding:6px 16px;text-align:center;min-height:132px;max-height:42vh;overflow:auto}
#filmx .fcap h2{font-family:var(--display);font-size:clamp(22px,4vw,44px)!important;text-transform:uppercase;letter-spacing:.04em;margin:0;line-height:1.1;text-wrap:balance}
#filmx .fcap p{font-size:clamp(14px,1.6vw,19px)!important;margin:6px auto 0;max-width:90ch}
#filmx .fcap .tag{font-family:var(--mono);font-size:12px!important;color:var(--ice)}#filmx .fcap .red{color:var(--risk)}
#filmx .fctl{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;padding:6px 16px}
#filmx .fctl .pbtn,#filmx .fclose{min-height:32px;color:#e8eef6}#filmx .pbtn[aria-pressed="true"]{color:var(--bg)}
#filmx select{background:var(--bg);color:var(--fg);border:1px solid var(--line2);border-radius:3px;padding:4px;max-width:60vw}
#filmx .fcredit{text-align:center;font-size:11px!important;color:#8aa0bb;padding:0 16px 6px}#filmx .fcredit a{font-size:11px!important;color:var(--ice)}
@media (max-width:700px){#filmx .fstats,#filmx .flog{display:none}#filmx .fmini{transform:scale(.72);transform-origin:100% 0;right:8px}#filmx .fcap{min-height:150px}}`;
    document.head.appendChild(s);
  })();

  /* part names of a model, without needing WebGL */
  function labelsOf(model){
    if(!window.THREE||!ctx.MODELS[model]) return [];
    const g=new THREE.Group(); const key=ctx.MODELS[model](g)||[];
    g.traverse(o=>{ if(o.geometry) o.geometry.dispose(); if(o.material) o.material.dispose(); });
    return key.map(k=>k[1]);
  }
  const chaptersOf=()=>ctx.PRODUCTS.filter(p=>p.model&&ctx.MODELS[p.model]).map(p=>{
    const labels=labelsOf(p.model);
    const records=labels.map(ctx.records);
    const c={p,labels,records,brief:ctx.brief?ctx.brief(p.id):null,partDur:records.map((r,i)=>r.length||ctx.feedFor(labels[i],i,p.id).length?8:0)};
    c.beats=beatsOf(c);
    return c;
  });

  const flaggedAt=(c,i)=>c.records[i].length>0;
  const rating=r=>window.RiskRegister?window.RiskRegister.ratingText(r):'';
  const flaggedParts=c=>c.labels.map((k,i)=>({k,why:c.records[i]})).filter(x=>x.why.length);
  const hasRisk=c=>{ const b=c.brief; return flaggedParts(c).length>0||!!(b&&(b.shares.length||b.register.length||b.rules.length||b.cases.length)); };
  const NOT_SAFE='That is not a finding that it is safe.';
  /* the caption of one risk beat: [tag, headline, body html] */
  function riskCaption(c,kind,i){
    const p=c.p, b=c.brief;
    if(kind==='risk'){
      const hit=flaggedParts(c), shares=b?b.shares:[];
      if(!hasRisk(c)) return [`Risk view · derived · ${p.name}`,'No risk recorded',`<p>No maker share of ${ctx.threshold}% or more, concentration record, register risk, rule or case is recorded for this product here. ${NOT_SAFE}</p>`];
      return [`Risk view · derived · threshold ${ctx.threshold}%`,hit.length?`${hit.length} of ${c.labels.length} parts flagged`:'No part flagged',
        (hit.length?hit.slice(0,4).map(x=>`<p><span class="red">${esc(x.k)}</span>: ${esc(x.why[0].figure)} · ${esc(x.why[0].holder)} · ${x.why[0].grade?'grade '+esc(x.why[0].grade):'no grade'}</p>`).join('')+(hit.length>4?`<p>and ${hit.length-4} more parts, shown red</p>`:''):'<p>No risk recorded for any part name of this model.</p>')+
        (shares.length?`<p><b>Maker shares on this product:</b> ${shares.map(s=>`${esc(s.maker)} ${esc(s.share)}${s.grade?' (grade '+esc(s.grade)+')':''}`).join('; ')}</p>`:'')+
        (b&&!b.register.length&&b.registerRead?'<p>No register risk is matched to this product.</p>':'')];
    }
    if(kind==='register'){
      const r=b.register[i];
      return [`Risk register ${r.id} · match to this product is derived`,r.title,
        `<p class="red">${esc(rating(r.inherent))} inherent · ${esc(rating(r.residual))} residual after treatment</p><p><b>Planned treatment:</b> ${esc(r.treatment)}</p>${r.plan?`<p>${esc(r.plan)}</p>`:''}<p class="tag">Why it is shown here: ${esc(r.why)}.</p>`];
    }
    if(kind==='rules') return [`Rules on the product record · ${p.name}`,`${b.rules.length} rule${b.rules.length>1?'s':''}`,
      b.rules.slice(0,4).map(r=>`<p>${esc(r.name)} · ${esc(r.jur||'')} · ${esc(r.status)}</p>`).join('')+(b.rules.length>4?`<p>and ${b.rules.length-4} more on the hardware page</p>`:'')];
    return ['Diversion cases that name it · allegations unless the status says otherwise',`${b.cases.length} case${b.cases.length>1?'s':''}`,
      b.cases.slice(0,3).map(x=>`<p><b>${esc(x.name)}</b><br>${esc(x.status)}</p>`).join('')+(b.cases.length>3?`<p>and ${b.cases.length-3} more in the name-check section</p>`:'')];
  }
  function beatsOf(c){
    const b=c.brief, list=[['risk',0]];
    if(b){ b.register.forEach((_,i)=>list.push(['register',i])); if(b.rules.length) list.push(['rules',0]); if(b.cases.length) list.push(['cases',0]); }
    return list.map(([kind,i])=>({kind,i,dur:readSeconds(riskCaption(c,kind,i).join(' '))}));
  }
  const fedAt=(c,i)=>ctx.feedFor(c.labels[i],i,c.p.id);
  const makerLine=m=>`${m.n}${m.c?' ('+m.c+')':''}${m.share?': '+m.share:''}${m.g?' · grade '+m.g:''}`;

  /* caption of a shot: [tag, headline, body html] */
  function caption(st){
    const c=st.chapter, p=c.p, s=st.seg;
    if(s.kind==='title') return [`Product ${s.ci+1} of ${F.chapters.length}`,p.name,`<p>${esc(p.what)}</p>`];
    if(s.kind==='stage') return [`Stage ${s.i+1} of ${STAGES.length}`,STAGES[s.i],s.i===1&&p.used?`<p>Used for: ${esc(p.used)}</p>`:`<p>${esc(p.name)}</p>`];
    if(s.kind==='part'){
      const why=c.records[s.i], fed=fedAt(c,s.i);
      return [`Part ${s.i+1} of ${c.labels.length} · ${p.name}`,c.labels[s.i],
        (why.length?`<p class="red">Flagged (derived): ${why.slice(0,2).map(w=>`${esc(w.figure)} · ${esc(w.holder)}${w.grade?' · grade '+esc(w.grade):''}`).join('<br>')}</p>`
          :`<p>No risk recorded for this part name (no chokepoint, concentration or share record of ${ctx.threshold}% or more matches). ${NOT_SAFE}</p>`)+
        (fed.length?`<p class="red">${esc(fed[0].level)}${fed[0].reason?': '+esc(fed[0].reason):''} · from your feed, not verified</p>`:'')];
    }
    if(s.kind==='makers') return [`Makers on record · ${p.name}`,'Who makes it',p.makers.slice(0,6).map(m=>`<p>${esc(makerLine(m))}</p>`).join('')+(p.makers.length>6?`<p>and ${p.makers.length-6} more on the hardware page</p>`:'')];
    if(RISK_KINDS.includes(s.kind)) return riskCaption(c,s.kind,s.i);
    return [`${p.name}`,'Back together',`<p>${s.ci<F.chapters.length-1?'Next: '+esc(F.chapters[s.ci+1].p.name):'Last product'}</p>`];
  }

  function stats(c){
    const p=c.p, shares=ctx.shares.filter(r=>r.pid===p.id&&r.pct!=null).sort((a,b)=>b.pct-a.pct);
    const rows=[['Parts in model',c.labels.length],['Makers on record',(p.makers||[]).length],
      ['Flagged parts (derived)',c.labels.filter((_,i)=>flaggedAt(c,i)).length],
      ['Register risks (derived match)',c.brief&&c.brief.register.length?c.brief.register.map(r=>r.id+' '+r.inherent.band).join(', '):'none matched'],
      ['Largest counted maker share',shares.length?`${shares[0].share} · ${shares[0].maker}`:'none recorded'],
      ['Countries on record',(p.countries||[]).map(ctx.cName).join(', ')||'none recorded']];
    const fed=c.labels.filter((_,i)=>fedAt(c,i).length).length;
    if(fed) rows.push(['From your feed, not verified',`${fed} part${fed>1?'s':''}`]);
    return rows.map(([k,v])=>`<div><em>${esc(k)}</em><br>${esc(v)}</div>`).join('');
  }

  const q=s=>F.root.querySelector(s);
  function dropViewer(){
    if(F.model){ F.model.dispose(); F.model=null; }
    if(F.view){ F.view.dispose(); F.view=null; }
    const el=q('#filmstage'); if(el) el.innerHTML='';
    F.fans=[];
  }
  function mount(c){
    dropViewer();
    const el=q('#filmstage');
    const v=ctx.mountViewer(el,null,c.p.model);
    if(!v.stage3d){ if(!el.querySelector('.fallback')) el.innerHTML='<div class="fallback">3D view needs WebGL. The captions still play.</div>'; return; }
    F.view=v; v.view('FRONT'); /* stops the viewer's own spin; the film turns the model */
    F.model=ctx.modelTools(c.p.model,v);
    F.fans=ctx.addFanBlades(F.model,c.labels);
  }
  /* centre of one part in world space */
  function centre(i){
    const box=new THREE.Box3();
    F.model.meshes.forEach(m=>{ if(m.idx===i&&!m.o.userData.fanBlade) box.expandByObject(m.o); });
    return box.isEmpty()?null:box.getCenter(new THREE.Vector3());
  }
  function pose(st){
    if(!F.model) return;
    const {pivot,cam}=F.view.stage3d;
    pivot.rotation.set(st.el,st.az,0);
    cam.position.x=0; cam.position.y=0;
    F.model.explode(st.f); /* also sets the camera distance */
    if(st.sel!=null){
      pivot.updateMatrixWorld(true);
      const c=centre(st.sel);
      if(c){ const k=st.focus; cam.position.x=c.x*k*.85; cam.position.y=c.y*k*.85; cam.position.z*=1-.22*k; }
    }
  }
  function paint(st){
    if(!F.model) return;
    const c=st.chapter;
    F.model.paint(st.sel,null,st.sel!=null,st.risk||(st.sel!=null&&flaggedAt(c,st.sel))?c.records:null,c.labels.map((_,i)=>fedAt(c,i).length>0));
  }
  function minimap(st){
    q('.fmini').innerHTML=F.model?ctx.miniSvg(F.view,F.model,{sel:st.sel,labels:st.chapter.labels,flagged:st.chapter.labels.map((_,i)=>((st.risk||st.sel===i)&&flaggedAt(st.chapter,i))||fedAt(st.chapter,i).length>0)}):'';
    q('.fmini').hidden=!F.model;
  }
  function log(line){
    F.lines.push(`> [${clock(F.t)}] ${line}`); if(F.lines.length>5) F.lines.shift();
    q('.flog').innerHTML=F.lines.map(l=>`<div>${esc(l)}</div>`).join('');
  }

  /* draw the film at F.t */
  function draw(){
    const st=stateAt(F.tl,F.chapters,F.t,STAGES.length,reduce), c=st.chapter, s=st.seg;
    if(c!==F.chapter){ F.chapter=c; mount(c); q('.fstats').innerHTML=stats(c); q('#filmsel').value=c.p.id; F.k=-1; log(`load ${c.p.id}: ${c.labels.length} parts`); }
    pose(st);
    if(st.k!==F.k){
      F.k=st.k; paint(st);
      const [tag,head,body]=caption(st);
      q('.fcap').innerHTML=`<p class="tag">${esc(tag)}</p><h2>${esc(head)}</h2>${body}`;
      q('.fcap').scrollTop=0;
      log(s.kind==='part'?`${c.p.id}: select part ${s.i+1}/${c.labels.length}${flaggedAt(c,s.i)?' (flagged)':''}`:s.kind==='stage'?`${c.p.id}: stage ${s.i+1}/${STAGES.length} ${STAGES[s.i].toLowerCase()}`:`${c.p.id}: ${s.kind}`);
      F.frame=0;
    }
    if(F.frame++%6===0) minimap(st);
    q('.fproduct').textContent=`${c.p.name} · ${s.ci+1}/${F.chapters.length}`;
    q('.fstage').textContent=`${STAGES[st.stage]} · stage ${st.stage+1}/${STAGES.length}`;
    q('.fclock').textContent=`${clock(F.t)} / ${clock(F.tl.total)}`;
    q('.fprog i').style.width=(100*F.t/F.tl.total).toFixed(2)+'%';
    q('.fprog').setAttribute('aria-valuenow',String(Math.round(100*F.t/F.tl.total)));
    const b=q('[data-film="play"]'), text=F.ended?'↻ Replay':F.playing?'❚❚ Pause':'▶ Play'; if(b.textContent!==text) b.textContent=text;
  }
  function tick(now){
    if(!F) return;
    const dt=F.last==null?0:Math.min(100,now-F.last)/1000; F.last=now;
    if(F.playing){
      F.t+=dt*F.speed;
      if(F.t>=F.tl.total){ F.t=F.tl.total; F.playing=false; F.ended=true; }
      if(F.fans.length&&!reduce) F.fans.forEach(o=>{ o.rotation.y+=dt*8*F.speed; });
      draw();
    }
    F.raf=requestAnimationFrame(tick);
  }

  function seek(t){ F.t=clamp(t,0,F.tl.total); F.ended=F.t>=F.tl.total; if(F.ended) F.playing=false; draw(); }
  /* one shot back or forward: land at its end so the picture is complete when paused */
  function shot(d){
    const k=clamp(stateAt(F.tl,F.chapters,F.t,STAGES.length,reduce).k+d,0,F.tl.segs.length-1), s=F.tl.segs[k];
    F.k=-1; seek(F.playing?s.t:s.t+s.dur*.9);
  }
  function product(d){
    const ci=stateAt(F.tl,F.chapters,F.t,STAGES.length,reduce).seg.ci+d;
    if(ci>=F.chapters.length){ F.playing=false; seek(F.tl.total); return; }
    seek(F.chapters[Math.max(0,ci)].start);
  }
  function play(){ if(F.ended){ F.ended=false; F.t=0; F.playing=true; } else F.playing=!F.playing; F.last=null; draw(); }

  function onClick(e){
    const b=e.target.closest('[data-film]'); if(!b) return;
    const a=b.dataset.film;
    if(a==='close') close(); else if(a==='play') play(); else if(a==='skip') product(1); else if(a==='back') product(-1);
    else if(a==='prevshot') shot(-1); else if(a==='nextshot') shot(1);
  }
  function onChange(e){
    if(e.target.id==='filmspeed'){ F.speed=+e.target.value||1; }
    else if(e.target.id==='filmsel'){ const c=F.chapters.find(x=>x.p.id===e.target.value); if(c) seek(c.start); }
  }
  function onKey(e){
    if(!F||e.altKey||e.ctrlKey||e.metaKey) return;
    if(e.key==='Escape'){ e.preventDefault(); close(); return; }
    if(e.key==='Tab'){ /* keep focus inside the film */
      const list=[...F.root.querySelectorAll('button,select,a[href]')], first=list[0], last=list[list.length-1];
      if(!F.root.contains(document.activeElement)){ e.preventDefault(); first.focus(); }
      else if(e.shiftKey&&document.activeElement===first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey&&document.activeElement===last){ e.preventDefault(); first.focus(); }
      return;
    }
    const t=e.target, has=s=>!!(t&&t.matches&&t.matches(s));
    if(has('input,select,textarea,[contenteditable]:not([contenteditable="false"])')) return;
    const k=e.key.toLowerCase();
    if(k===' '){ if(has('button,a')) return; if(!e.repeat) play(); }
    else if(k==='arrowright') shot(1);
    else if(k==='arrowleft') shot(-1);
    else if(k==='s') product(1);
    else return;
    e.preventDefault();
  }

  function open(pid){
    if(F) return;
    const chapters=chaptersOf(); if(!chapters.length) return;
    if(ctx.onOpen) ctx.onOpen();
    const root=document.createElement('div'); root.id='filmx'; root.setAttribute('role','dialog'); root.setAttribute('aria-modal','true'); root.setAttribute('aria-label','Teardown film');
    const btn=(a,text,label)=>`<button type="button" class="pbtn" data-film="${a}"${label?` aria-label="${label}"`:''}>${text}</button>`;
    const tl=buildTimeline(chapters,STAGES.length);
    root.innerHTML=`<div class="fhead"><b>Teardown film</b><span class="fproduct"></span><span class="fstage"></span><span class="fclock"></span><button type="button" class="pbtn fclose" data-film="close">✕ Close</button></div>
      <div class="fprog" role="progressbar" aria-label="Film progress" aria-valuemin="0" aria-valuemax="100"><i></i>${chapters.slice(1).map(c=>`<s style="left:${(100*c.start/tl.total).toFixed(2)}%"></s>`).join('')}</div>
      <div class="fmain"><div id="filmstage"></div><div class="fstats"></div><div class="fmini"></div><div class="flog" aria-hidden="true"></div></div>
      <div class="fcap" aria-live="polite"></div>
      <div class="fctl">${btn('back','⏮ Product','Previous product')}${btn('prevshot','← Shot','Previous shot')}${btn('play','❚❚ Pause')}${btn('nextshot','Shot →','Next shot')}${btn('skip','Skip ⏭','Skip to the next product')}
        <select id="filmspeed" aria-label="Playback speed">${ctx.speeds.map(v=>`<option value="${v}"${v===ctx.speed()?' selected':''}>${v}×</option>`).join('')}</select>
        <select id="filmsel" aria-label="Jump to product">${chapters.map(c=>`<option value="${esc(c.p.id)}">${esc(c.p.name)}</option>`).join('')}</select></div>
      <div class="fcredit">Schematic models, not to scale. Risk flags are derived by this site. Film form adapted from <a href="https://github.com/yorkerhodes3/teardown-3D" target="_blank" rel="noopener">teardown-3D</a> by yorkerhodes3 (MIT licence). Keys: space play or pause, ← → shots, S skip, Esc close.</div>`;
    F={root,chapters,tl,t:0,k:-1,frame:0,chapter:null,view:null,model:null,fans:[],lines:[],playing:!reduce,ended:false,speed:ctx.speed(),last:null,raf:0,
      focus:document.activeElement,overflow:document.documentElement.style.overflow};
    document.documentElement.style.overflow='hidden';
    document.body.appendChild(root);
    root.addEventListener('click',onClick); root.addEventListener('change',onChange);
    document.addEventListener('keydown',onKey,true); window.addEventListener('hashchange',close);
    const start=chapters.find(c=>c.p.id===pid);
    if(start) F.t=start.start;
    draw();
    q('[data-film="play"]').focus();
    F.raf=requestAnimationFrame(tick);
  }
  function close(){
    if(!F) return;
    cancelAnimationFrame(F.raf);
    document.removeEventListener('keydown',onKey,true); window.removeEventListener('hashchange',close);
    F.root.removeEventListener('click',onClick); F.root.removeEventListener('change',onChange);
    dropViewer();
    F.root.remove();
    document.documentElement.style.overflow=F.overflow;
    const back=F.focus; F=null;
    if(ctx.onClose) ctx.onClose();
    if(back&&back.isConnected&&back.focus) back.focus();
  }
  return {open,close,isOpen:()=>!!F,
    /* for tests: the film's clock and script */
    info:()=>F&&{t:F.t,total:F.tl.total,playing:F.playing,segs:F.tl.segs,chapters:F.chapters,speed:F.speed},
    seek:t=>{ if(F) seek(t); }};
};
window.TeardownFilm.buildTimeline=buildTimeline;
window.TeardownFilm.stateAt=stateAt;
})();
