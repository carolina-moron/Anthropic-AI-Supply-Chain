/* Real, sourced facts about materials, extraction and flags, read from data.json at run time.
   No figure is written here: this file only says which records belong to which material. These facts are kept apart
   from the network, so nothing recorded about a real company is ever attached to an invented point. */
(function(){
'use strict';
/* makers: [product id, maker name] in data.json; conc: start of a data.json concentration item;
   useConc: take the share from that item and not from the maker rows; trace: data.json trace id */
const MATERIALS=[
 {id:'gallium',name:'Gallium (refining)',conc:'Gallium refining',useConc:true,makers:[['mineral','Chinese producers']],trace:'gallium'},
 {id:'germanium',name:'Germanium',trace:'germanium'},
 {id:'quartz',name:'High-purity quartz',makers:[['quartz','Sibelco, The Quartz Corp (Spruce Pine, NC)']],trace:'quartz'},
 {id:'siwafer',name:'Silicon wafers',makers:[['quartz','Shin-Etsu, SUMCO'],['quartz','Siltronic']]},
 {id:'resist',name:'Photoresist',makers:[['resist','TOK, JSR, Shin-Etsu']]},
 {id:'neon',name:'Neon (chip grade)',makers:[['gas','Ingas, Cryoin']],trace:'neon'},
 {id:'euv',name:'EUV lithography scanners',conc:'EUV lithography',useConc:true,makers:[['euv','ASML']]},
 {id:'foundry',name:'Foundry (share of revenue)',conc:'Leading-edge foundry',makers:[['wafer','TSMC'],['wafer','Samsung Foundry']]},
 {id:'cowos',name:'Advanced packaging (CoWoS class)',conc:'AI-scale advanced packaging',useConc:true},
 {id:'hbm',name:'HBM memory (share of revenue)',conc:'HBM memory revenue',makers:[['hbm','SK hynix'],['hbm','Samsung'],['hbm','Micron']]},
 {id:'fcbga',name:'High-end FC-BGA substrates',makers:[['substrate','Ibiden'],['substrate','Shinko'],['substrate','Unimicron'],['substrate','AT&S']]},
 {id:'abf',name:'ABF build-up film',makers:[['substrate','Ajinomoto (ABF film)']]},
 {id:'tglass',name:'T-glass cloth',makers:[['substrate','Nittobo (T-glass cloth)']]},
 {id:'eda',name:'Chip design software (EDA)',makers:[['layout','Synopsys'],['layout','Cadence'],['layout','Siemens EDA']]},
 {id:'odm',name:'AI server integration (ODM and EMS)',conc:'AI server integration',useConc:true}
];
const ALIAS={USA:'United States',UK:'United Kingdom'};

/* the figure a share string supports: the low end of a range; "up to" is a ceiling and cannot support a lower bound */
function parseShare(text){
  const t=String(text||'');
  const range=t.match(/(\d+(?:\.\d+)?)\s*%?\s*(?:–|-|to)\s*(\d+(?:\.\d+)?)\s*%/);
  const one=t.match(/(\d+(?:\.\d+)?)\s*%/);
  const value=range?parseFloat(range[1]):one?parseFloat(one[1]):null;
  return {value,ceiling:/\bup to\b/i.test(t),range:!!range,dated:/\bbefore\b|\b2018\b|current share unknown/i.test(t)};
}
/* Herfindahl-Hirschman index by country, from the recorded shares only */
function hhi(figures){
  const by=new Map();
  figures.forEach(f=>{ if(f.value==null||f.ceiling||!f.country) return; by.set(f.country,(by.get(f.country)||0)+f.value); });
  const byCountry=[...by].map(([country,share])=>({country,share:Math.round(share*10)/10})).sort((a,b)=>b.share-a.share);
  const coverage=Math.round(byCountry.reduce((s,c)=>s+c.share,0)*10)/10;
  const value=Math.round(byCountry.reduce((s,c)=>s+Math.min(c.share,100)**2,0));
  const kind=!byCountry.length||coverage<50?'none':coverage>=99&&!figures.some(f=>f.range)?'recorded':'lower';
  const text=kind==='none'?(byCountry.length?`Not computed: the recorded shares cover only ${coverage}% of the market.`:'Not computed: no usable share is recorded.')
    :kind==='recorded'?`HHI ${value} of 10,000, by country (recorded shares cover ${coverage}%${coverage>100?', over 100 because of rounding':''}).`
    :`HHI at least ${value} of 10,000, by country. This is a lower bound: the figures used cover ${coverage}% of the market.`;
  return {byCountry,coverage,value:kind==='none'?null:value,kind,text,top:byCountry[0]&&byCountry[0].share>=50?byCountry[0]:null};
}

function build(D){
  const cName=Object.fromEntries(D.countries.map(c=>[c.iso,c.name]));
  const isoOf=Object.fromEntries(D.countries.map(c=>[c.name,c.iso]));
  const country=s=>ALIAS[s]||s;
  const prod=id=>(D.products||[]).find(p=>p.id===id);
  const used=new Set();
  const concFigure=c=>{ const p=parseShare(c.label); return {holder:c.item,country:cName[c.iso]||c.iso,shareText:c.label,value:p.value!=null?p.value:c.share,
    ceiling:p.ceiling,range:p.range,dated:p.dated,grade:c.grade,sources:c.src||[],note:c.note||'',from:'concentration'}; };
  const materials=MATERIALS.map(m=>{
    const conc=m.conc&&(D.concentration||[]).find(c=>c.item.startsWith(m.conc)); if(conc) used.add(conc);
    const makers=(m.makers||[]).map(([pid,name])=>{
      const x=((prod(pid)||{}).makers||[]).find(k=>k.n===name); if(!x) return null;
      const p=parseShare(x.share);
      return {holder:x.n,country:country(x.c),shareText:x.share||'',value:p.value,ceiling:p.ceiling,range:p.range,dated:p.dated,grade:x.g,sources:x.s||[],from:'maker'};
    }).filter(Boolean);
    const basis=m.useConc&&conc?[concFigure(conc)]:makers;
    const other=m.useConc?makers:(conc?[concFigure(conc)]:[]);
    const tr=m.trace&&(D.traces||[]).find(t=>t.id===m.trace);
    const stops=tr?tr.stages.flatMap(st=>st.stops.map(x=>({stage:st.title,iso:x.iso,country:cName[x.iso]||x.iso,text:x.text,share:x.share||'',grade:x.g||'',sources:x.s||[]}))):[];
    if(!basis.length&&!stops.length) return null;
    return Object.assign({id:m.id,name:m.name,figures:basis,other,stops,note:tr?tr.note:''},{hhi:hhi(basis)});
  }).filter(Boolean);
  /* a concentration item added to data.json later still shows up */
  (D.concentration||[]).filter(c=>!used.has(c)).forEach((c,i)=>{ const f=[concFigure(c)]; materials.push({id:'conc'+i,name:c.item,figures:f,other:[],stops:[],note:'',hhi:hhi(f)}); });

  /* extraction: only what data.json records. Named sites first, then countries recorded as mining with no site. */
  const mines=[];
  const quartz=((prod('quartz')||{}).makers||[]).find(k=>/Spruce Pine/.test(k.n));
  if(quartz) mines.push({id:'spruce-pine',kind:'site',name:'Spruce Pine, North Carolina',material:'High-purity quartz',iso:'USA',country:cName.USA||'United States',
    operators:quartz.n.replace(/\s*\(.*\)\s*$/,''),share:quartz.share,grade:quartz.g,sources:quartz.s||[]});
  (D.traces||[]).forEach(t=>t.stages.forEach(st=>st.stops.forEach(x=>{
    if(!/\bmines\b/i.test(x.text||'')||mines.some(m=>m.kind==='country'&&m.iso===x.iso)) return;
    mines.push({id:'country-'+x.iso,kind:'country',name:(cName[x.iso]||x.iso)+' (no site recorded)',material:x.text.replace(/^mines( and refines)?\s*/i,''),iso:x.iso,country:cName[x.iso]||x.iso,
      operators:'',share:x.share||'',grade:x.g||'',sources:x.s||[]});
  })));

  const sanctioned=D.countries.flatMap(c=>(c.entities||[]).filter(e=>e.tier==='sanc').map(e=>({name:e.n,iso:c.iso,country:c.name,role:e.role||'',grade:e.g||'',sources:e.s||[],sayari:e.y||''})));
  const watched=D.countries.filter(c=>c.ring).map(c=>({iso:c.iso,country:c.name}));

  /* countries to place on the globe: those with extraction records, then those holding a recorded share */
  const places=new Map();
  const place=(iso,why,extraction)=>{ const c=D.countries.find(x=>x.iso===iso); if(!c) return;
    const p=places.get(iso)||{iso,country:c.name,lat:c.lat,lng:c.lng,extraction:false,why:[]};
    p.extraction=p.extraction||extraction; if(!p.why.includes(why)) p.why.push(why); places.set(iso,p); };
  mines.forEach(m=>place(m.iso,m.kind==='site'?`Extraction site: ${m.name} (${m.material})`:`Recorded as mining: ${m.material}`,true));
  materials.forEach(m=>m.figures.forEach(f=>{ const iso=isoOf[f.country]; if(iso) place(iso,'Share recorded: '+m.name,false); }));

  return {materials,mines,sanctioned,watched,places:[...places.values()],countryName:iso=>cName[iso]||iso};
}
const api={build,parseShare,hhi,MATERIALS};
if(typeof window!=='undefined') window.SCFacts=api;
if(typeof module!=='undefined'&&module.exports) module.exports=api;
})();
