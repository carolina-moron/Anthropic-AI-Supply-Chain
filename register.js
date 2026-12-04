/* The assessment's risk register, read from assessment/report.html at run time so no rating or treatment is retyped here.
   load() resolves to {list, byId}; it resolves to an empty register when the file cannot be read. */
(function(){
'use strict';
const URL_='assessment/report.html';
const clean=s=>String(s==null?'':s).replace(/\s+/g,' ').trim();

/* one entry per risk card of the report */
function parse(html){
  const doc=new DOMParser().parseFromString(html,'text/html'), list=[];
  doc.querySelectorAll('.card[id^="risk-"]').forEach(card=>{
    const field={};
    card.querySelectorAll('dt').forEach(dt=>{ const dd=dt.nextElementSibling; if(dd) field[clean(dt.textContent)]=dd; });
    const rating=name=>{
      const dd=field[name], pill=dd&&dd.querySelector('.pill');
      const m=clean(pill&&pill.textContent).match(/^(.*?)\s+(\d+)$/);
      return m?{band:m[1],score:+m[2]}:{band:clean(pill&&pill.textContent),score:null};
    };
    let treatment='', plan='';
    const t=field.Treatment;
    if(t){ const note=t.querySelector('.note'); plan=clean(note&&note.textContent); treatment=clean([...t.childNodes].filter(n=>n!==note).map(n=>n.textContent).join(' ')); }
    const text=name=>clean(field[name]&&field[name].textContent);
    const driver=(text('Inherent rating').match(/Impact driver:\s*([^.]+)/)||[])[1]||'';
    list.push({driver,anchor:card.id,id:clean((card.querySelector('.id')||{}).textContent),title:clean((card.querySelector('h3')||{}).textContent),
      statement:text('Risk statement'),inherent:rating('Inherent rating'),residual:rating('Residual rating'),treatment,plan,url:URL_+'#'+card.id});
  });
  const byId={}; list.forEach(r=>{ byId[r.id]=r; });
  /* the register's own priority order */
  doc.querySelectorAll('#prio-register tr').forEach(tr=>{ const cells=tr.querySelectorAll('td'); if(cells.length>1){ const r=byId[clean(cells[1].textContent)]; if(r) r.rank=+clean(cells[0].textContent); } });
  /* structural dependency register: concentration x substitution difficulty, not likelihood x impact */
  const deps=[...doc.querySelectorAll('#dependency-register tr')].map(tr=>[...tr.querySelectorAll('td')].map(td=>clean(td.textContent)))
    .filter(c=>c.length>9).map(c=>{ const m=c[6].match(/=\s*(.*?)\s+(\d+)$/)||[];
      return {id:c[0],name:c[1],band:m[1]||'',score:+m[2]||null,concentration:c[2],figure:c[3],substitution:c[4],why:c[5],rating:c[6],
        linkText:c[7],links:c[7].match(/[A-Z]{3}-\d\d/g)||[],layerText:c[8],layers:(c[8].match(/(?:^|;)\s*\d+/g)||[]).map(x=>+x.replace(/\D/g,'')),tier:c[9]}; });
  return {list,byId,deps};
}
/* "Very high (15 of 25)" */
const ratingText=r=>r&&r.band?r.band+(r.score!=null?` (${r.score} of 25)`:''):'rating not read';
let pending=null;
function load(){
  if(!pending) pending=Promise.resolve().then(()=>fetch(URL_)).then(r=>r.text()).then(parse).catch(()=>{ pending=null; return {list:[],byId:{}}; });
  return pending;
}
window.RiskRegister={load,parse,ratingText,URL:URL_};
})();
