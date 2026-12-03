/* Risk rules for the hardware view: recorded maker shares, and the user's own risk feed. Pure functions, no DOM.
   The match between a record and a part name is made by this site, so every flag is labelled derived.
   The feed idea follows teardown-3D (https://github.com/yorkerhodes3/teardown-3D, MIT licence); notice in teardown-film.js. */
(function(root){
'use strict';
const THRESHOLD=50; /* a recorded share at or above this flags the matched part */

/* The usable figure in a share string: the first percentage that is the holder's own share; for a range, the low end.
   "Up to N%" is a ceiling with no recorded low end. "X takes about N%" is a customer's allocation, not the holder's share. */
function parseShare(s){
  const text=String(s==null?'':s);
  const re=/(\d+(?:\.\d+)?)\s*%?\s*(?:[–—-]|\bto\b)\s*(\d+(?:\.\d+)?)\s*%|(\d+(?:\.\d+)?)\s*%/g;
  let m, why='no percentage recorded';
  while((m=re.exec(text))){
    const before=text.slice(0,m.index);
    if(/\btakes?\s+(?:about\s+|around\s+|~\s*)?$/i.test(before)){ why='the percentage is a customer’s allocation, not this maker’s share'; continue; }
    if(/\b(?:up to|under|below|less than|at most)\s+~?$/i.test(before)) return {pct:null,why:'a ceiling only; no low end is recorded'};
    return {pct:+(m[1]!=null?m[1]:m[3]),why:''};
  }
  return {pct:null,why};
}

/* [product id, maker name, part names the share speaks about]. Written by hand from what each share string measures. */
const MAKER_PARTS=[
  ['substrate',/^Ajinomoto/,/\bABF\b/],
  ['substrate',/^Nittobo/,/glass-cloth/i],
  ['quartz',/^Sibelco/,/high-purity quartz/i],
  ['quartz',/^Shin-Etsu, SUMCO/,/silicon wafer$|^Wafer$|^Wafer being printed$/i],
  ['wafer',/^TSMC$/,/made by TSMC|compute die|logic die|GPU die|printed on it/i],
  ['hbm',/^SK hynix/,/\bHBM|stacked DRAM/i],
  ['resist',/^TOK/,/photoresist|resist film/i],
  ['mineral',/^Chinese producers/,/gallium/i]
];

/* every maker share in data.json, with its parsed figure and the part pattern (null when no rule covers it) */
function shareRecords(D){
  const out=[];
  ((D&&D.products)||[]).forEach(p=>(p.makers||[]).forEach(mk=>{
    if(!mk.share) return;
    const r=parseShare(mk.share), rule=MAKER_PARTS.find(x=>x[0]===p.id&&x[1].test(mk.n));
    out.push({pid:p.id,product:p.name,maker:mk.n,country:mk.c||'',share:mk.share,grade:mk.g||'',pct:r.pct,why:r.why,parts:rule?rule[2]:null,flags:r.pct!=null&&r.pct>=THRESHOLD});
  }));
  return out;
}
const matchShares=(records,label)=>records.filter(r=>r.flags&&r.parts&&r.parts.test(label));
/* a concentration record's figure: the low end of its label when that holds a percentage, else its numeric share */
function concPct(c){ const r=parseShare(c&&c.label); if(r.pct!=null) return r.pct; return typeof (c&&c.share)==='number'?c.share:null; }

/* ---- the user's own feed: [{id, level, reason, source}] or {"parts":[...]} ---- */
const LEVELS=['high','medium','low'];
const MAX_CHARS=200000, MAX_ENTRIES=500;
const clip=(v,n)=>String(v==null?'':v).slice(0,n);
function parseFeed(text){
  const bad=msg=>({entries:[],skipped:0,error:msg});
  if(typeof text!=='string'||!text.trim()) return bad('Nothing to load.');
  if(text.length>MAX_CHARS) return bad('The feed is too large (limit '+MAX_CHARS+' characters).');
  let j; try{ j=JSON.parse(text); }catch(e){ return bad('That is not valid JSON.'); }
  const list=Array.isArray(j)?j:(j&&(Array.isArray(j.parts)?j.parts:Array.isArray(j.risks)?j.risks:null));
  if(!list) return bad('Expected a list, or an object with a "parts" list.');
  const entries=[]; let skipped=0;
  list.slice(0,MAX_ENTRIES).forEach(x=>{
    const id=x&&typeof x==='object'?clip(x.id!=null?x.id:x.match,200).trim():'';
    const level=x&&typeof x==='object'?String(x.level||'').toLowerCase():'';
    if(!id||!LEVELS.includes(level)){ skipped++; return; }
    entries.push({id,level,reason:clip(x.reason,300),source:clip(x.source,200)});
  });
  skipped+=Math.max(0,list.length-MAX_ENTRIES);
  return entries.length?{entries,skipped,error:''}:bad('No entry has both an id and a level of high, medium or low.');
}
/* ids a model part answers to: "<product id>:<number>" (1-based) or the exact part name */
function feedFor(entries,pid,label,i){
  const keys=[(pid+':'+(i+1)).toLowerCase(),String(label).toLowerCase()];
  return entries.filter(e=>keys.includes(e.id.toLowerCase())).sort((a,b)=>LEVELS.indexOf(a.level)-LEVELS.indexOf(b.level));
}

const api={THRESHOLD,LEVELS,parseShare,shareRecords,matchShares,concPct,parseFeed,feedFor,MAKER_PARTS};
if(typeof module!=='undefined'&&module.exports) module.exports=api; else root.HwRisk=api;
})(typeof window!=='undefined'?window:this);
