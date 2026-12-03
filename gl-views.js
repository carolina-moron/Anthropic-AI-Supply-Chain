/* Keeps the number of live WebGL contexts small. Each 3D view registers here.
   A lazy view gets a context only while it is on screen (at most MAX_LAZY at once) and gives it back when it
   scrolls away; a view that has to wait shows a button. An eager view (the hardware stage and the film, which
   need their renderer at once) keeps its context but stops drawing when off screen. Every loop stops while the
   tab is hidden, and while the film covers the page. */
(function(){
'use strict';
const MAX_LAZY=2, MAX_TOTAL=3, WAIT_MS=150, GRACE_MS=2000;
const items=new Set(), byEl=new Map();
let timer=0, suspended=false;
const pixelRatio=()=>Math.min(window.devicePixelRatio||1,1.5);

const io=window.IntersectionObserver?new IntersectionObserver(list=>{
  list.forEach(e=>{ const set=byEl.get(e.target); if(!set) return;
    set.forEach(it=>{ it.seen=e.isIntersecting; it.area=e.intersectionRect.width*e.intersectionRect.height; }); });
  schedule();
},{threshold:[0,.1,.25,.5,.75,1]}):null;

function schedule(){ if(!timer) timer=setTimeout(update,WAIT_MS); }
const covered=it=>suspended&&!it.el.closest('#filmx');

function placeholder(it,show){
  if(!show){ if(it.ph){ it.ph.remove(); it.ph=null; } return; }
  if(it.ph&&it.ph.parentNode===it.el) return;
  const b=document.createElement('button'); b.type='button'; b.className='glph';
  b.textContent='Show this 3D view';
  b.addEventListener('click',e=>{ e.stopPropagation(); handle(it).force(); });
  it.el.appendChild(b); it.ph=b;
}
function setLive(it,on){
  if(it.live===on) return;
  it.live=on;
  try{ if(on){ placeholder(it,false); it.o.attach(); it.paused=false; } else it.o.detach(); }
  catch(err){ console.warn('3D view failed',err); }
}
function setPaused(it,on){
  if(it.paused===on) return;
  it.paused=on;
  const f=on?it.o.pause:it.o.resume; if(f) f();
}
function update(){
  clearTimeout(timer); timer=0;
  const now=Date.now(), all=[...items];
  all.forEach(it=>{ if(!it.el.isConnected) remove(it); });
  const lazy=[...items].filter(it=>!it.o.eager), eager=[...items].filter(it=>it.o.eager);
  const wants=it=>!covered(it)&&(!it.o.wanted||it.o.wanted())&&(it.seen||now-it.forced<GRACE_MS||!io);
  const room=Math.max(0,Math.min(MAX_LAZY,MAX_TOTAL-eager.length));
  /* the reader's choice first, then the larger share of the screen; a live view is not swapped out for a near tie */
  const keep=new Set(lazy.filter(wants).sort((a,b)=>(b.forced-a.forced)||(b.area*(b.live?1.25:1)-a.area*(a.live?1.25:1))).slice(0,room));
  lazy.forEach(it=>{ if(!keep.has(it)) setLive(it,false); });
  keep.forEach(it=>setLive(it,true));
  lazy.forEach(it=>{ if(it.live) setPaused(it,document.hidden); placeholder(it,!it.live&&it.seen&&wants(it)); });
  eager.forEach(it=>setPaused(it,document.hidden||covered(it)||(!!io&&!it.seen)));
}
function remove(it){
  if(!items.delete(it)) return;
  const set=byEl.get(it.el);
  if(set){ set.delete(it); if(!set.size){ byEl.delete(it.el); if(io) io.unobserve(it.el); } }
  placeholder(it,false);
  if(it.live){ it.live=false; if(!it.o.eager) try{ it.o.detach(); }catch(err){ console.warn('3D view failed',err); } }
}
const handle=it=>({
  remove(){ remove(it); schedule(); },
  /* give this view a context now, ahead of the others */
  force(){ it.forced=Date.now(); it.area=it.area||1; update(); setTimeout(schedule,GRACE_MS); },
  live:()=>it.live,
  check:schedule
});
/* o: {attach, detach} for a lazy view, or {eager:true} for one that already has its context; pause, resume, wanted are optional */
function add(el,o){
  const it={el,o,seen:false,area:0,forced:0,live:!!o.eager,paused:false,ph:null};
  /* an observer reports an element once when first observed; a second view on the same element copies that state */
  let set=byEl.get(el);
  if(set){ const other=set.values().next().value; if(other){ it.seen=other.seen; it.area=other.area; } }
  else { byEl.set(el,set=new Set()); }
  set.add(it); items.add(it);
  if(io){ io.unobserve(el); io.observe(el); }
  schedule();
  return handle(it);
}
function suspend(on){ suspended=!!on; update(); }
document.addEventListener('visibilitychange',update);
const s=document.createElement('style'); s.id='glcss';
s.textContent='.glph{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:3;padding:10px 18px;border:1px solid var(--ice);border-radius:4px;background:var(--panel);color:var(--fg);font-family:var(--body);font-size:16px!important;cursor:pointer;white-space:nowrap}';
document.head.appendChild(s);
window.GLViews={add,suspend,update:schedule,pixelRatio,
  stats:()=>({views:items.size,live:[...items].filter(x=>x.live).length,eager:[...items].filter(x=>x.o.eager).length})};
})();
