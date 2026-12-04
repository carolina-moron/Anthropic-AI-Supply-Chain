/* "Show me the views": a guided story of the recorded chokepoints and the highest-rated register risks.
   A visible cursor clicks to the right view and a caption over the stage says what it is, why it matters, the figure and
   its source, what the record says would happen, and the register's treatment. Every figure comes from data.json
   (concentration, maker shares) or is read from assessment/report.html. Links from a risk to a place are marked derived. */
(function(){
'use strict';
const GLIDE=700, HOVER=350, MAX_RISKS=7;

/* where each chokepoint is shown, and which register entry (if any) treats it. match runs on the concentration item. */
const CHOKE_VIEWS=[
  {match:/EUV/i,view:'hardware',pid:'euv',part:/Source vessel/i,register:'TPS-11'},
  {match:/packaging/i,view:'hardware',pid:'package',part:/CoWoS|interposer/i,register:'TPS-05'},
  {match:/server integration/i,view:'globe',register:null},
  {match:/foundry/i,view:'network',node:'tsmc',register:'TPS-05'},
  {match:/HBM/i,view:'hardware',pid:'hbm',part:/DRAM/i,register:null},
  {match:/gallium/i,view:'map',register:'TPS-08'}];
/* where each register risk is shown (this site's choice: derived). Anything else is shown on Anthropic in the network. */
const RISK_VIEWS={
  'PHY-02':{view:'network',node:'supermicro',why:'the entry is about diverted GPU servers'},
  'TPS-10':{view:'network',node:'cloudflare',why:'the entry is about the traffic-routing provider'},
  'TPS-11':{view:'map',iso:'NLD',why:'the entry is about lithography and optics supply'},
  'GOV-01':{view:'globe',iso:'USA',why:'the export rules the entry cites are United States rules'},
  'TPS-05':{view:'map',iso:'TWN',why:'the entry is about Taiwan'},
  'TPS-06':{view:'network',node:'aws',why:'the entry names AWS, which Anthropic describes as its primary cloud and training provider'},
  'TPS-08':{view:'map',iso:'CHN',why:'the entry cites Chinese export measures'}};
/* which dependency-register row rates which concentration record */
const DEP_FOR=[[/EUV/i,'DEP-02'],[/packaging|foundry/i,'DEP-01'],[/HBM/i,'DEP-03'],[/gallium/i,'DEP-05']];

const wait=ms=>new Promise(r=>setTimeout(r,ms));
const words=h=>String(h).replace(/<[^>]+>/g,' ').split(/\s+/).filter(Boolean).length;
/* at least 12 s, and longer when there is more to read (about 2.4 words a second) */
const seconds=html=>Math.max(12,Math.round(words(html)/2.4+3));

function stops(env,reg){
  const {D,esc,cName,GRADE}=env;
  const rating=r=>window.RiskRegister.ratingText(r);
  const src=ids=>(ids||[]).map(id=>(D.sources||[]).find(s=>s.id===id)).filter(Boolean).map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a>`).join('; ');
  const grade=g=>g?`grade ${esc(g)} (${esc(GRADE[g]||'not described')})`:'no grade recorded';
  const block=(rows)=>`<dl>${rows.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
  const treat=id=>{ const r=id&&reg.byId[id]; return r?`<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.id)}</a> (${esc(rating(r.inherent))}): ${esc(r.treatment)}`:'No register entry treats this chokepoint on its own.'; };

  const deps=reg.deps||[];
  const dep=item=>{ const m=DEP_FOR.find(x=>x[0].test(item)), d=m&&deps.find(x=>x.id===m[1]); return d?`<b>${esc(d.band)} ${d.score} of 25</b> (${esc(d.name)}; concentration × substitution difficulty, not likelihood × impact)`:'Not rated on its own in the dependency register.'; };
  const critDeps=deps.filter(d=>d.band==='Critical');

  /* every concentration record, plus the largest maker share those records do not cover */
  const chokes=(D.concentration||[]).map(c=>{
    const v=CHOKE_VIEWS.find(x=>x.match.test(c.item))||{view:'globe',register:null};
    const pct=env.concPct(c), tied=v.register&&reg.byId[v.register];
    const product=v.pid&&(D.products||[]).find(p=>p.id===v.pid);
    return {pct:pct==null?c.share:pct,short:`${c.item}: ${c.label}`,title:c.item,view:v.view,iso:c.iso,pid:v.pid,part:v.part,node:v.node,
      body:block([['What it is',esc(c.item)],['Where it sits',`${esc(cName(c.iso))}`],
        ['Figure and source',`<b>${esc(c.label)}</b> · ${grade(c.grade)} · ${src(c.src)||'no source link'}`],
        ['Why it matters',esc(c.note||'No note is recorded.')],
        ['If it stopped',tied?`The register says: ${esc(tied.statement)}`:`No source here estimates the effect.${product&&product.used?' What the product is used for: '+esc(product.used):''}`],
        ['Structural dependency',dep(c.item)],
        ['Treatment in the register',treat(v.register)]])};
  });
  const covered=/EUV|HBM|gallium|foundry|CoWoS|server integration/i;
  const extra=env.shares.filter(r=>r.flags&&r.parts&&!covered.test(r.parts.source+' '+r.product)&&!/TSMC|SK hynix|Chinese/i.test(r.maker)).sort((a,b)=>b.pct-a.pct)[0];
  if(extra){
    const product=(D.products||[]).find(p=>p.id===extra.pid), maker=product&&product.makers.find(m=>m.n===extra.maker);
    chokes.push({pct:extra.pct,short:`${extra.maker}: ${extra.share}`,title:`${extra.maker}, ${extra.product}`,view:'hardware',pid:extra.pid,part:extra.parts,
      body:block([['What it is',`A maker’s share on the product “${esc(extra.product)}”`],['Who holds it',`${esc(extra.maker)}${extra.country?', '+esc(cName(extra.country)):''}`],
        ['Figure and source',`<b>${esc(extra.share)}</b> · ${grade(extra.grade)} · ${src((maker&&maker.s)||(product&&product.s))||'source recorded on the product entry'}`],
        ['Why it matters',product&&product.used?esc(product.used):esc(product?product.what:'')],
        ['If it stopped','No source here estimates the effect.'],['Treatment in the register',treat(null)]])});
  }
  chokes.sort((a,b)=>b.pct-a.pct);

  /* the highest-rated entries: Critical and Very high, in the register's own priority order; the story tells the first MAX_RISKS */
  const high=reg.list.filter(r=>r.inherent.score>=15).sort((a,b)=>(a.rank||99)-(b.rank||99)||b.inherent.score-a.inherent.score);
  const worst=high.slice(0,MAX_RISKS), rest=high.slice(MAX_RISKS);
  const bands=[...new Set(high.map(r=>r.inherent.band))].join(' or ');
  const risks=worst.map(r=>{
    const v=RISK_VIEWS[r.id]||{view:'network',node:'anthropic',why:''};
    return {short:`${r.id} ${r.title} (${rating(r.inherent)})`,title:`${r.id} · ${r.title}`,view:v.view,iso:v.iso,node:v.node,
      body:block([['What it is',esc(r.title)],['If it happened',esc(r.statement)],
        ['Rating and source',`<b>${esc(rating(r.inherent))}</b> inherent, ${esc(rating(r.residual))} residual · <a href="${esc(r.url)}" target="_blank" rel="noopener">assessment risk register</a>`],
        ['Why it matters',esc(r.driver?'Impact driver: '+r.driver:'No impact driver is recorded.')],
        ['Treatment in the register',`${esc(r.treatment)}${r.plan?' <small>'+esc(r.plan)+'</small>':''}`],
        ['Shown on',v.why?`${esc(v.view==='network'?'the network':cName(v.iso))} <i>(derived: ${esc(v.why)})</i>`:'Anthropic in the network <i>(derived: no single place is tied to this risk)</i>']])};
  });

  const list=(a)=>`<ol>${a.map(x=>`<li>${esc(x.short)}</li>`).join('')}</ol>`;
  const all=[{title:'Where the chain is most exposed',view:'globe',
      body:`<p>${chokes.length} recorded chokepoints, largest figure first, then ${risks.length?`${risks.length} of the ${high.length} register risks rated ${esc(bands)}, the highest likelihood × impact ratings in the register`:'the register risks (the register could not be read, so they are left out)'}.</p>${critDeps.length?`<p>On a separate measure, structural dependency, ${critDeps.length} supplier dependencies are Critical: ${critDeps.map(d=>esc(d.name)+' '+d.score).join('; ')}.</p>`:''}`},
    ...chokes.map((c,i)=>Object.assign(c,{kind:`Chokepoint ${i+1} of ${chokes.length}`})),
    ...risks.map((r,i)=>Object.assign(r,{kind:`${worst[i].inherent.band} risk ${i+1} of ${risks.length}`})),
    {title:'The top three',view:'globe',body:`<p><b>Chokepoints, by recorded figure</b></p>${list(chokes.slice(0,3))}${risks.length?`<p><b>Risks, in the register’s own order</b></p>${list(risks.slice(0,3))}`:''}
      ${rest.length?`<p>Also rated ${esc(bands)}, not toured: ${rest.map(r=>`<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.id)}</a> ${esc(r.title)} (${esc(rating(r.inherent))})`).join('; ')}.</p>`:''}
      <p><small>The figures come from different sources and measure different things, so ranking them side by side is a reading aid, not a measurement.</small></p>`}];
  all[0].kind='Overview'; all[all.length-1].kind='Summary';
  return all;
}

window.ViewsTour=function(env){
  let S=null, i=0, run=0, state='idle', timer=null, meter=null, left=0, full=0, t0=0;
  const $=s=>document.querySelector(s);
  const cursor=()=>$('#demoCursor'), panel=()=>$('#demoCaption');

  (function ui(){
    const css=document.createElement('style'); css.id='vtcss';
    css.textContent=`#demoCaption{position:fixed;left:12px;bottom:12px;z-index:10000;width:min(430px,calc(100vw - 24px));max-height:min(72vh,640px);display:flex;flex-direction:column;gap:6px;padding:10px 14px;background:rgba(6,10,19,.95);color:var(--fg);border:2px solid var(--ice);border-radius:6px;box-shadow:0 8px 28px rgba(0,0,0,.5)}
#demoCaption[hidden]{display:none}
#demoCaption h3{margin:0;font-size:19px !important;line-height:1.2}
#demoCaption .vtbody{overflow:auto;min-height:0;flex:1}
#demoCaption dt{color:var(--ice);font-size:11px;text-transform:uppercase;letter-spacing:.08em;margin-top:7px}
#demoCaption dd{margin:0;font-size:14px;line-height:1.4}
#demoCaption p,#demoCaption li{font-size:14px !important;margin:4px 0}
#demoCaption .vtbar{height:5px;background:#1c2c47;border-radius:3px;overflow:hidden;flex:none}
#demoCaption .vtbar i{display:block;height:100%;width:0;background:var(--ice)}
#demoCaption .pbtns{margin:0}
@media (max-width:900px){#demoCaption{width:calc(100vw - 24px);max-height:48vh}}`;
    document.head.appendChild(css);
    document.body.insertAdjacentHTML('beforeend',
      '<div id="demoCursor" hidden aria-hidden="true"><svg width="16" height="22" viewBox="0 0 16 22"><path d="M1 1L1 17L5.2 13L8 19.4L10.6 18.3L7.9 12L13.6 12Z" fill="#ffffff" stroke="#060a13" stroke-width="1.4" stroke-linejoin="round"/></svg></div>'+
      `<section id="demoCaption" hidden role="dialog" aria-label="Guided story of chokepoints and risks">
        <div class="vtbar" role="progressbar" aria-label="Story progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>
        <small id="vtkind"></small><h3 id="vttitle"></h3><div class="vtbody" id="vtbody" aria-live="polite"></div>
        <div class="pbtns"><button type="button" class="pbtn" data-vt="prev">Previous</button><button type="button" class="pbtn" data-vt="pause">Pause</button><button type="button" class="pbtn" data-vt="next">Next</button><button type="button" class="pbtn" data-vt="stop">Stop</button></div></section>`);
    panel().addEventListener('click',e=>{ const b=e.target.closest('[data-vt]'); if(!b) return;
      const a=b.dataset.vt; if(a==='prev') go(i-1); else if(a==='next') go(i+1); else if(a==='stop') stop(); else if(state==='playing') pause(); else resume(); });
  })();

  const progress=()=>{
    const bar=panel().querySelector('.vtbar'); if(!S||!bar) return;
    const now=left-(timer?Date.now()-t0:0), part=full?1-Math.max(0,now)/full:0, pct=state==='done'?100:100*(i+part)/S.length;
    bar.firstElementChild.style.width=pct.toFixed(1)+'%'; bar.setAttribute('aria-valuenow',String(Math.round(pct)));
  };
  const hold=()=>{ if(timer){ clearTimeout(timer); timer=null; left=Math.max(0,left-(Date.now()-t0)); } if(meter){ clearInterval(meter); meter=null; } };
  const arm=()=>{ if(state!=='playing') return; t0=Date.now(); timer=setTimeout(()=>{ timer=null; if(i+1<S.length) go(i+1); else{ state='done'; hold(); buttons(); progress(); } },left); meter=setInterval(progress,250); };
  const buttons=()=>{ const b=panel().querySelector('[data-vt="pause"]'); b.textContent=state==='paused'?'Resume':'Pause'; b.disabled=state==='done'; };
  function pause(){ if(state!=='playing') return; state='paused'; hold(); buttons(); progress(); }
  function resume(){ if(state!=='paused') return; state='playing'; buttons(); arm(); }
  /* any press outside the caption pauses: the reader is looking at something */
  const outside=e=>{ if(!panel().contains(e.target)) pause(); };

  /* the cursor glides to a real control and clicks it */
  async function click(target,mine){
    if(!target||!target.getClientRects().length) { if(target) target.click(); return mine===run; }
    const c=cursor(), r=target.getBoundingClientRect();
    c.hidden=false; c.classList.remove('click'); c.style.transform=`translate(${r.left+r.width/2}px,${r.top+r.height/2}px)`;
    if(!env.reduce){ await wait(GLIDE); if(mine!==run) return false; await wait(HOVER); if(mine!==run) return false; }
    c.classList.add('click'); target.click();
    return mine===run;
  }
  async function show(s,mine){
    env.leave();
    if(s.view==='network'){
      env.toStage('network'); c_hide();
      if(!env.reduce){ await wait(300); if(mine!==run) return; }
      env.network(s.node);
      return;
    }
    env.toStage('main');
    if(!await click($(`.vt button[data-v="${s.view}"]`),mine)) return;
    if(s.view==='hardware'&&s.pid){
      if(!await click($(`#hwstage [data-hwp="${s.pid}"]`),mine)) return;
      env.part(s.part);
    } else if(s.iso) env.country(s.iso);
    c_hide();
  }
  function c_hide(){ cursor().hidden=true; }
  function go(k){
    if(!S) return;
    hold(); i=Math.max(0,Math.min(k,S.length-1));
    const s=S[i], mine=++run;
    $('#vtkind').textContent=`${s.kind} · stop ${i+1} of ${S.length}`; $('#vttitle').textContent=s.title;
    const body=$('#vtbody'); body.innerHTML=s.body; body.scrollTop=0;
    full=left=seconds(s.title+' '+s.body)*1000;
    if(state==='done'||state==='idle') state='playing';
    buttons(); progress();
    show(s,mine);
    arm();
  }
  async function start(){
    if(state!=='idle') stop();
    const mine=++run;
    state='loading';
    const reg=await window.RiskRegister.load(); if(mine!==run) return;
    S=stops(env,reg); state='playing';
    panel().hidden=false;
    document.addEventListener('pointerdown',outside,true);
    go(0);
  }
  function stop(){
    run++; hold(); state='idle'; S=null;
    document.removeEventListener('pointerdown',outside,true);
    cursor().hidden=true; panel().hidden=true;
    env.leave();
  }
  return {start,stop,pause,busy:()=>state!=='idle',
    /* for tests */
    info:()=>S&&{i,n:S.length,state,ms:full,stops:S.map(s=>({kind:s.kind,title:s.title,view:s.view,ms:seconds(s.title+' '+s.body)*1000,body:s.body}))},go};
};
})();
