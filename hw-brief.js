/* What is recorded about one hardware product's risks, for the film and the part drawer: maker shares of 50% or more,
   the assessment register entries that relate to it (the match is this site's, labelled derived), the rules the product
   record lists, and the diversion cases whose own text names the product or one of its makers. Nothing else. */
(function(){
'use strict';
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cell=v=>v==null?'':typeof v==='string'?v:v.t!=null?String(v.t):String(v.h||'').replace(/<[^>]+>/g,' ');

/* [register id, product ids, why this site connects them] */
const MATCH=[
  ['TPS-05',['package','wafer'],'this product is the advanced packaging or foundry step the register risk is about'],
  ['TPS-05',['rack','gpuserver'],'it holds accelerators that need that packaging and foundry'],
  ['PHY-02',['rack','gpuserver'],'the register risk is about GPU servers in transit'],
  ['PHY-01',['rack','datacenter'],'it is, or sits in, the data centre the register risk is about'],
  ['TPS-06',['datacenter'],'cloud capacity is housed in data centres'],
  ['TPS-09',['datacenter'],'contracted compute capacity is delivered from data centres'],
  ['PHY-03',['datacenter'],'the register risk is about physical attack or intrusion at a data-centre site'],
  ['PHY-04',['datacenter'],'the register risk is about water supply for cooling a data-centre site'],
  ['TPS-07',['rack','gpuserver','package'],'the register risk is about NVIDIA chips obtained through cloud providers, and this product is or holds accelerators'],
  ['TPS-08',['mineral','quartz','substrate','wafer'],'this product is, or is made from, a material the register risk is about'],
  ['TPS-11',['euv','wafer'],'the register risk is about lithography and optics disruption']];
/* words in a case row that name the product itself */
const CASE_WORDS={gpuserver:/\bGPU\b|\bservers?\b|\bH100\b|\bH200\b|\bA100\b/i,rack:/\bservers?\b/i,package:/\bGPUs?\b|\bH100\b|\bH200\b|\bA100\b/i};

function exportRules(rules){ return rules.filter(r=>/export/i.test(r.jur||'')); }

function brief(pid,{D,shares,register}){
  const p=(D.products||[]).find(x=>x.id===pid); if(!p) return null;
  const rules=(p.rules||[]).map(id=>(D.regs||[]).find(r=>r.id===id)).filter(Boolean);
  const matches=MATCH.filter(m=>m[1].includes(pid)).map(([id,,why])=>({id,why}));
  if(exportRules(rules).length) matches.push({id:'GOV-01',why:'the product record lists export-control rules, and the register risk is a government or export action'});
  const reg=matches.map(m=>{ const r=register&&register.byId[m.id]; return r?Object.assign({why:m.why},r):null; }).filter(Boolean);
  const table=((D.pages||[]).find(x=>x.id==='diversion')||{blocks:[]}).blocks.find(b=>b.type==='table'&&/case/i.test(b.title||''));
  const words=CASE_WORDS[pid];
  const cases=words&&table?table.rows.map(r=>r.map(cell)).filter(r=>words.test(r.join(' '))).map(r=>({name:r[0],who:r[1],alleged:r[2],status:r[3]||'status not recorded'})):[];
  const flagged=(shares||[]).filter(r=>r.pid===pid&&r.flags);
  return {pid,name:p.name,shares:flagged,register:reg,registerRead:!!(register&&register.list.length),rules,cases};
}

/* the compact summary the part drawer shows; records are the derived flags of this part */
function summaryHtml(b,records,ratingText){
  const none=!records.length&&!b.shares.length&&!b.register.length&&!b.rules.length&&!b.cases.length;
  const part=records.length?`<ul>${records.map(w=>`<li class="red"><b>${esc(w.figure)}</b> · ${esc(w.holder)}${w.grade?' · grade '+esc(w.grade):''} <small>(derived)</small></li>`).join('')}</ul>`
    :'<p>No risk recorded for this part name. That is not a finding that it is safe.</p>';
  if(none) return part+`<p>No risk recorded for ${esc(b.name)} either.</p>`;
  return `${part}
    ${b.shares.length?`<p><b>Maker shares of 50% or more, ${esc(b.name)}</b></p><ul>${b.shares.map(s=>`<li>${esc(s.maker)}: ${esc(s.share)}${s.grade?' · grade '+esc(s.grade):''}</li>`).join('')}</ul>`:''}
    ${b.register.length?`<p><b>Register</b> <small>(product match derived)</small></p><ul>${b.register.map(r=>`<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.id)}</a> ${esc(r.title)} · ${esc(ratingText(r.inherent))}<br><small>Planned: ${esc(r.treatment)}</small></li>`).join('')}</ul>`:b.registerRead?'<p>No register risk matched to this product.</p>':'<p>The register could not be read.</p>'}
    ${b.rules.length?`<p><b>Rules on the product record</b></p><ul>${b.rules.map(r=>`<li>${esc(r.name)} · ${esc(r.status)}</li>`).join('')}</ul>`:''}
    ${b.cases.length?`<p><b>Diversion cases that name it</b> <small>(allegations unless the status says otherwise)</small></p><ul>${b.cases.map(c=>`<li>${esc(c.name)}<br><small>${esc(c.status)}</small></li>`).join('')}</ul>`:''}`;
}
window.HwBrief={brief,summaryHtml,MATCH};
})();
