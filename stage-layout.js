/* The full-page stage: fits the stage under the header, lets the wheel scroll the page until a 3D view is clicked,
   and points to the readout below when a click changes it. */
(function(){
'use strict';
window.StageLayout=function(){
  const $=s=>document.querySelector(s);
  const ZONES='#globe,#hwv,#syn3d';
  const root=document.documentElement;
  let engaged=null;

  /* the header stays on screen, so the stage and every scroll target start below it */
  const headh=()=>{ const top=$('.top'); return top?top.offsetHeight:0; };
  function fit(){ root.style.setProperty('--headh',headh()+'px'); }
  if(window.ResizeObserver&&$('.top')) new ResizeObserver(fit).observe($('.top'));

  /* wheel: the page scrolls, unless the view under the pointer was clicked or Ctrl / Cmd is held */
  const IDLE='Scroll moves the page. Click the 3D view, or hold Ctrl or ⌘, to zoom with the wheel.';
  const ON='Wheel zooms this view. Press Esc or move the pointer away to scroll the page.';
  const hints=()=>{ const text=engaged?ON:IDLE; document.querySelectorAll('.zoomhint').forEach(x=>{ if(x.textContent!==text) x.textContent=text; }); };
  function release(){
    if(!engaged) return;
    engaged.classList.remove('zoomon'); engaged.removeEventListener('pointerleave',leave); engaged=null; hints();
  }
  const leave=e=>{ if(e.pointerType!=='touch') release(); };
  function engage(zone){
    if(engaged===zone) return;
    release(); engaged=zone; zone.classList.add('zoomon'); zone.addEventListener('pointerleave',leave); hints();
  }
  const zoneOf=t=>t&&t.closest?t.closest(ZONES):null;
  document.addEventListener('wheel',e=>{
    const z=zoneOf(e.target);
    if(z&&z!==engaged&&!e.ctrlKey&&!e.metaKey) e.stopPropagation(); /* the view never sees it, so the browser scrolls */
  },{capture:true,passive:true});
  document.addEventListener('click',e=>{ const z=zoneOf(e.target); if(z) engage(z); },true);
  document.addEventListener('pointerdown',e=>{ if(engaged&&!engaged.contains(e.target)) release(); },true);
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') release(); });

  /* the readout is below the stage */
  const cue=document.createElement('button');
  cue.type='button'; cue.id='readCue'; cue.hidden=true; document.body.appendChild(cue);
  const inView=()=>{ const r=$('#read').getBoundingClientRect(); return r.top>=headh()-1&&r.top<window.innerHeight*.85; };
  const go=el=>{ if(el&&el.scrollIntoView) el.scrollIntoView({block:'start'}); };
  cue.addEventListener('click',()=>{ cue.hidden=true; go($('#read')); });
  function readChanged(what){
    const el=$('#read'); if(!el) return;
    const r=el.getBoundingClientRect();
    if(r.top<headh()-1){ cue.hidden=true; go(el); return; } /* already past its top: start the new readout from there */
    if(inView()){ cue.hidden=true; return; }
    cue.textContent=`${what}: see details below ↓`; cue.hidden=false;
  }
  window.addEventListener('scroll',()=>{ if(!cue.hidden&&inView()) cue.hidden=true; },{passive:true});

  const more=$('#toDetails'); if(more) more.addEventListener('click',()=>go($('#detailsTop')));
  window.addEventListener('resize',fit);
  fit(); hints();
  return {fit,readChanged,release};
};
})();
