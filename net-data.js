/* The network model. Everything that draws or reads the network uses one object:

     { nodes:[Node], links:[Link], meta:{...} }
     Node = { id, name, layer (1-14, or null if it spans layers), iso, illustrative,
              stage?, hub?, at?:[layer], focal?, materials?:[string], sources?, flags?:[string], pos?:[x,y,z] }
     Link = { source, target, illustrative, sources?, rel? }
     source = a data.json source id, or { title, url }

   illustrative:true means invented. Invented records never carry sources, flags or other facts (normalize() removes them),
   and a link touching an invented node is invented. Also here: the seeded generator of the synthetic network.

   Layout idea, spine control points and bell-curve sizing adapted from Felementum
   (github.com/Ethical-Tech-CoLab/felementum), MIT License, Copyright (c) 2026 Ethical Tech CoLab.
   Full notice: felementum-LICENSE.txt. */
(function(){
'use strict';
const POOL={ZAF:['Kimberley Ridge Minerals (Pty) Ltd','Limpopo Verity Mining (Pty) Ltd','Durban Aurora Chemicals (Pty) Ltd'],
 CAN:['Thunder Bay Arvon Metals Ltd','Sudbury Keel Refining Inc.','Quebec Lumen Resources Inc.'],
 CHN:['Shenzhen Lattice Components Co., Ltd','Hefei Crescent Materials Co., Ltd','Wuxi Harbor Precision Co., Ltd'],
 JPN:['Kansai Meridian Chemical K.K.','Osaka Tessera Works K.K.','Niigata Solace Glass K.K.'],
 DEU:['Bavaria Quartzwerk GmbH','Saxony Kiesel Technik GmbH','Hessen Vantage Optik GmbH'],
 NLD:['Eindhoven Lumos Systems B.V.','Delft Arcadia Litho B.V.','Utrecht Kestrel Tools B.V.'],
 TWN:['Hsinchu Lumen Materials Co.','Tainan Meridian Wafer Co.','Taichung Verge Packaging Co.'],
 KOR:['Daejeon Halo Semicon Co.','Icheon Polaris Memory Co.','Suwon Keystone Chemical Co.'],
 MYS:['Penang Harbor Assembly Sdn Bhd','Johor Cascade Data Sdn Bhd','Klang Meridian Logistics Sdn Bhd'],
 VNM:['Hai Duong Crescent Electronics Co.','Bac Ninh Summit Components JSC','Da Nang Lotus Assembly Co.'],
 SGP:['Jurong Atlas Pte Ltd','Changi Quantum Systems Pte Ltd','Tuas Meridian Trade Pte Ltd'],
 USA:['Austin Corvane Devices Inc.','Boise Ridgeline Systems LLC','Phoenix Halcyon Cloud Inc.'],
 IND:['Pune Vantara Electronics Pvt Ltd','Chennai Kaveri Assembly Pvt Ltd','Hyderabad Surya Metals Pvt Ltd'],
 IRL:['Cork Lattice Hosting Ltd','Dublin Harbour Compute Ltd','Galway Meridian Data Ltd'],
 ARE:['Abu Dhabi Falcon Data LLC','Dubai Sirius Cloud LLC','Mussafah Vantage Systems LLC'],
 GBR:['Manchester Halden Compute Ltd','Leeds Kestrel Cloud Ltd','Bristol Orion Systems Ltd'],
 BUY:['Lakeshore Health Analytics Inc.','Rhine Mobility AG','Pacific Bank Holdings Ltd']};
const LAYER_ISO={1:['ZAF','CAN','CHN'],2:['JPN','DEU','KOR'],3:['JPN','TWN','DEU'],4:['NLD','JPN','USA'],5:['USA','GBR','IND'],6:['USA','TWN','IND'],7:['TWN','KOR','JPN'],8:['KOR','KOR','USA'],9:['TWN','MYS','VNM'],10:['TWN','MYS','VNM'],11:['USA','IRL','ARE'],12:['USA','GBR','IRL'],13:['USA','DEU','SGP'],14:['BUY','BUY','BUY']};
const PFX=['Arvon','Keel','Lumen','Meridian','Verge','Halo','Polaris','Cascade','Summit','Lotus','Atlas','Sirius','Vantage','Orion','Kestrel','Halden','Solace','Tessera','Harbor','Crescent'];
const SFX=['Works','Materials','Systems','Technik','Components','Industries','Group','Labs','Logistics','Devices'];
const HUBS=[['Cross-layer power utility',[2,7,11]],['Cross-layer freight forwarder',[3,9,10]],['Cross-layer industrial software vendor',[5,6,7]],['Cross-layer identity provider',[12,13,14]]];

const DEFAULTS=Object.freeze({seed:42,peak:18,centre:6,width:3.5,min:3,providers:4,hubs:true});
const PRESETS=[['default','Default',{}],['stress1k','Stress: about 1,000 points',{peak:115,min:20}],['stress3k','Stress: about 3,000 points',{peak:340,min:60}]];
const LIMITS={seed:[1,2147483646],peak:[3,400],centre:[1,14],width:[0.5,10],min:[3,80],providers:[3,8]};
function params(p){
  const out=Object.assign({},DEFAULTS);
  Object.keys(LIMITS).forEach(k=>{ const v=p&&p[k]!==''&&p[k]!=null?Number(p[k]):NaN; if(!Number.isFinite(v)) return;
    const c=Math.max(LIMITS[k][0],Math.min(LIMITS[k][1],v)); out[k]=(k==='width')?c:Math.round(c); });
  if(p&&p.hubs===false) out.hubs=false;
  return out;
}
const curve=(n,p=DEFAULTS)=>p.peak*Math.exp(-((n-p.centre)**2)/(2*p.width**2));
const size=(n,p=DEFAULTS)=>Math.max(p.min,Math.round(curve(n,p)));

/* [position along chain 0..1, x, y, z, scatter] */
const SPINE=[[0,-71,-166,15],[.071,-116,-202,25],[.143,-150,-182,40],[.214,-148,-120,55],[.286,-155,-52,70],[.357,-155,15,75],[.429,-110,68,80],[.5,-38,87,75],[.571,32,92,65],[.643,106,78,55],[.714,163,38,45],[.786,197,-25,40],[.857,233,-83,40],[.929,265,-152,35],[1,284,-184,20]];
function spine(t){
  const P=SPINE, N=P.length; let i=0; while(i<N-2&&t>P[i+1][0]) i++;
  const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(N-1,i+2)], u=(t-p1[0])/(p2[0]-p1[0]);
  const cr=c=>0.5*(2*p1[c]+(p2[c]-p0[c])*u+(2*p0[c]-5*p1[c]+4*p2[c]-p3[c])*u*u+(3*p1[c]-p0[c]-3*p2[c]+p3[c])*u*u*u);
  return {x:(cr(1)-57)/22, y:(cr(2)+55)/22, scatter:cr(3)/22};
}
const seeded=seed=>{ let s=seed; return ()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; }; };
const layersOf=n=>n.hub?(n.at||[]):(n.layer?[n.layer]:[]);

/* positions, link counts and dot sizes; positions already given are kept */
function layout(net,rand){
  const deg=new Map(); net.links.forEach(l=>{ deg.set(l.source,(deg.get(l.source)||0)+1); deg.set(l.target,(deg.get(l.target)||0)+1); });
  const spread=Math.max(1,Math.cbrt(net.nodes.length/250)), shrink=1/Math.sqrt(spread);
  net.nodes.forEach(q=>{
    q.deg=deg.get(q.id)||0;
    q.r=(q.focal?0.85:Math.min(0.75,0.06+0.027*q.deg)*shrink);
    if(q.pos) return;
    const ls=layersOf(q), mid=ls.length?ls.reduce((a,b)=>a+b,0)/ls.length:7.5;
    const sp=spine((mid-1)/13), a=rand()*Math.PI*2, d=rand()*sp.scatter*spread*(0.5+rand()*0.5);
    q.pos=q.focal?[sp.x,sp.y,0]:[sp.x+Math.cos(a)*d, sp.y+(rand()-0.5)*sp.scatter*spread*0.6+(q.hub?2.6:0), Math.sin(a)*d];
  });
  return net;
}

/* Seeded synthetic network. stages[i] is the name of layer i+1. Every record is illustrative. */
function generate(opts,stages){
  const p=params(opts), rand=seeded(p.seed);
  const nodes=[],links=[],used=new Set(),have=new Set(),byL={},out=new Map();
  const pick=iso=>{ const free=POOL[iso].find(x=>!used.has(x)); if(free){used.add(free);return free;}
    let nm,tries=0; do{ nm=PFX[Math.floor(rand()*PFX.length)]+' '+SFX[Math.floor(rand()*SFX.length)]+' '+iso; }while(used.has(nm)&&++tries<20);
    if(used.has(nm)){ let i=2; while(used.has(nm+' '+i)) i++; nm=nm+' '+i; }
    used.add(nm); return nm; };
  const link=(a,b)=>{ const key=a+'>'+b; if(have.has(key)) return false; have.add(key); links.push({source:a,target:b,illustrative:true}); out.set(a,(out.get(a)||0)+1); return true; };
  const outDeg=id=>out.get(id)||0;
  for(let n=1;n<=14;n++){ byL[n]=[];
    for(let k=0;k<size(n,p);k++){
      const iso=LAYER_ISO[n][k%LAYER_ISO[n].length], focal=n===13&&k===0;
      const q={id:`n${n}_${k}`,layer:n,iso:focal?'USA':iso,name:focal?'Anthropic':pick(iso),stage:(stages&&stages[n-1])||('Layer '+n),illustrative:true};
      if(focal) q.focal=true;
      nodes.push(q); byL[n].push(q);
    } }
  /* each point draws its number of providers from a bell curve centred on p.providers */
  const vals=[-1,0,1,2,3].map(d=>p.providers+d), w=vals.map(v=>Math.exp(-((v-p.providers)**2)/2)), W=w.reduce((a,b)=>a+b,0);
  const count=()=>{ let r=rand()*W; for(let i=0;i<5;i++){ r-=w[i]; if(r<=0) return vals[i]; } return p.providers; };
  for(let n=2;n<=14;n++) byL[n].forEach(b=>{ const prev=byL[n-1], want=Math.min(prev.length,b.focal?prev.length:count()); let got=0, tries=0;
    while(got<want&&tries++<10000){ if(link(prev[Math.floor(rand()*rand()*prev.length)].id,b.id)) got++; } });
  for(let n=1;n<14;n++) byL[n].forEach((a,k)=>{ const next=byL[n+1]; let got=outDeg(a.id);
    for(let i=0;i<next.length&&got<3;i++) if(link(a.id,next[(k+i)%next.length].id)) got++; });
  /* cross-layer suppliers: serve several layers at once, like Felementum's systemic suppliers */
  if(p.hubs) HUBS.forEach(([role,ls],h)=>{
    const q={id:'s'+h,layer:null,iso:'multi',hub:true,at:ls.slice(),name:PFX[(h*3+2)%PFX.length]+' '+['Utilities','Freight','Software','Identity'][h],stage:role,illustrative:true};
    nodes.push(q);
    byL[Math.max(1,ls[0]-1)].slice(0,3).forEach(a=>link(a.id,q.id));
    ls.forEach(n=>byL[n].forEach(b=>{ if(rand()<0.45) link(q.id,b.id); }));
    ls.forEach(n=>byL[n].forEach(b=>{ if(outDeg(q.id)<3) link(q.id,b.id); }));
  });
  return layout({nodes,links,meta:{generator:p,kind:'synthetic',note:'Invented for illustration. No record here describes a real firm.'}},rand);
}

/* Cleans a network from outside the generator. A missing flag means illustrative: nothing is called real by default. */
const str=(v,n=300)=>typeof v==='string'?v.slice(0,n):'';
function cleanSources(a){
  return (Array.isArray(a)?a:[]).map(s=>{
    if(typeof s==='string') return str(s);
    if(s&&typeof s==='object'){ const url=/^https?:\/\//i.test(s.url||'')?str(s.url,2000):''; return {title:str(s.title)||url,url}; }
    return null;
  }).filter(Boolean);
}
function normalize(raw){
  const nodes=[], byId=new Map(), links=[];
  (raw&&Array.isArray(raw.nodes)?raw.nodes:[]).forEach(n=>{
    if(!n||n.id==null||byId.has(String(n.id))) return;
    const real=n.illustrative===false;
    const layer=Number.isInteger(n.layer)&&n.layer>=1&&n.layer<=14?n.layer:null;
    const q={id:String(n.id),name:str(n.name)||String(n.id),layer,iso:str(n.iso,10)||'',illustrative:!real,stage:str(n.stage)};
    if(n.hub||layer===null){ q.hub=true; q.at=(Array.isArray(n.at)?n.at:[]).filter(x=>Number.isInteger(x)&&x>=1&&x<=14); }
    if(n.focal) q.focal=true;
    if(Array.isArray(n.pos)&&n.pos.length===3&&n.pos.every(Number.isFinite)) q.pos=n.pos.slice();
    if(real){ /* facts are only ever kept on real records */
      const src=cleanSources(n.sources); if(src.length) q.sources=src;
      const flags=(Array.isArray(n.flags)?n.flags:[]).map(f=>str(f)).filter(Boolean); if(flags.length) q.flags=flags;
      const mats=(Array.isArray(n.materials)?n.materials:[]).map(f=>str(f,100)).filter(Boolean); if(mats.length) q.materials=mats;
    }
    nodes.push(q); byId.set(q.id,q);
  });
  const have=new Set();
  (raw&&Array.isArray(raw.links)?raw.links:[]).forEach(l=>{
    if(!l) return;
    const a=byId.get(String(l.source)), b=byId.get(String(l.target)), key=a&&b?a.id+'>'+b.id:'';
    if(!a||!b||a===b||have.has(key)) return;
    have.add(key);
    const real=l.illustrative===false&&!a.illustrative&&!b.illustrative;
    const q={source:a.id,target:b.id,illustrative:!real};
    if(real){ const src=cleanSources(l.sources); if(src.length) q.sources=src; if(l.rel) q.rel=str(l.rel,100); }
    links.push(q);
  });
  return layout({nodes,links,meta:Object.assign({kind:'loaded'},raw&&raw.meta)},seeded(7));
}

/* ---- reading the network ---- */
const realOnly=net=>{ const nodes=net.nodes.filter(n=>!n.illustrative), ids=new Set(nodes.map(n=>n.id));
  return {nodes,links:net.links.filter(l=>!l.illustrative&&ids.has(l.source)&&ids.has(l.target)),meta:net.meta}; };
function adjacency(links){
  const up=new Map(), down=new Map();
  const add=(m,k,v)=>{ const a=m.get(k); if(a) a.push(v); else m.set(k,[v]); };
  links.forEach(l=>{ add(down,l.source,l.target); add(up,l.target,l.source); });
  return {up,down};
}
/* follow links one way ('up' = providers, 'down' = buyers) until nothing new is found */
function trace(links,id,dir,adj){
  const m=(adj||adjacency(links))[dir==='up'?'up':'down'], out=new Set(), queue=[id];
  for(let i=0;i<queue.length;i++) (m.get(queue[i])||[]).forEach(to=>{ if(to!==id&&!out.has(to)){ out.add(to); queue.push(to); } });
  return out;
}
/* shortest supply path from one point to another, following supply direction; null if there is none */
function path(links,from,to){
  const m=adjacency(links).down, prev=new Map([[from,null]]), queue=[from];
  for(let i=0;i<queue.length&&!prev.has(to);i++) (m.get(queue[i])||[]).forEach(x=>{ if(!prev.has(x)){ prev.set(x,queue[i]); queue.push(x); } });
  if(!prev.has(to)) return null;
  const out=[]; for(let x=to;x!==null;x=prev.get(x)) out.unshift(x);
  return out;
}
function counts(net){
  const real=net.nodes.filter(n=>!n.illustrative).length, realL=net.links.filter(l=>!l.illustrative).length;
  return {nodes:net.nodes.length,links:net.links.length,real,illustrative:net.nodes.length-real,realLinks:realL,illustrativeLinks:net.links.length-realL,
    hubs:net.nodes.filter(n=>n.hub).length,flagged:net.nodes.filter(n=>!n.illustrative&&n.flags&&n.flags.length).length};
}

const api={DEFAULTS,PRESETS,LIMITS,params,curve,size,spine,generate,normalize,realOnly,adjacency,trace,path,counts,layersOf,seeded};
if(typeof window!=='undefined') window.SCNet=api;
if(typeof module!=='undefined'&&module.exports) module.exports=api;
})();
