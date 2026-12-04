/* "Who provides what to Anthropic": every recorded supply, distribution and investment link into Anthropic in
   sayari-network.json, grouped by role. Trade records and screening paths are not providers and are never read here.
   The friend-and-foe box paraphrases a commentary the reader supplied and says how far each point was checked. */
(function(){
'use strict';
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const link=(url,text)=>`<a class="src" href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;

/* pages opened on 2026-12-03 */
const FWP={url:'https://www.sec.gov/Archives/edgar/data/2130357/000162828026072953/anthropicpbc-fwpauswrapcap.htm',title:'Anthropic filing with the SEC (free writing prospectus, Australian wrap)'};
const TOMS={url:'https://www.tomshardware.com/tech-industry/artificial-intelligence/musks-colossus-1-ai-supercomputers-inefficient-mixed-architecture-design-couldnt-be-used-to-train-grok-so-anthropics-using-it-for-inference-instead-musk-readies-unified-blackwell-only-colossus-2-for-frontier-training-and-potential-ipo',title:'Tom’s Hardware'};
const SECOND={url:'https://thomasjankowski.com/writing/anthropic-paid-to-teach-its-rivals/',title:'a secondary write-up quoting the S-1'};
const CSP_BASIS='The SEC filing says Amazon, Google and Microsoft “develop and deploy competing AI models”.';
const RIVALS={
  aws:{why:CSP_BASIS,src:FWP},amazon:{why:CSP_BASIS,src:FWP},google:{why:CSP_BASIS,src:FWP},microsoft:{why:CSP_BASIS,src:FWP},
  spacexai:{why:'Formerly X.AI; press coverage refers to the Colossus cluster in connection with training its Grok models (secondary source).',src:TOMS}
};
const ROLES=[
  ['cloud','Cloud compute'],['dc','Data-centre capacity and leases'],['chips','Chips and equipment'],['resale','Model resellers'],
  ['sub','Software and service subprocessors'],['invest','Investors that are also suppliers']];
const SHORT={cloud:'compute',dc:'data centres',chips:'chips',resale:'reseller',sub:'subprocessor',invest:'investor'};
const roleOf=(l,node)=>{
  if(l.rel==='distributes') return 'resale';
  if(l.rel==='invests') return 'invest';
  const what=String(l.what||'');
  if(/subprocessor/i.test(what)) return 'sub';
  if(/data-cent(re|er)/i.test(what)) return 'dc';
  return node&&node.layer<=7?'chips':'cloud';
};
/* the amount exactly as the record words it, or nothing */
const amountOf=what=>(String(what||'').match(/(?:(?:at least|up to about|up to|about)\s+)?(?:\$\d+(?:\.\d+)?\s?bn|\d+(?:\.\d+)?\s?MW)/gi)||[]).join('; ');

/* rows per role, from the raw network records */
function build(net,target='anthropic'){
  const nodes=new Map(((net&&net.nodes)||[]).map(n=>[n.id,n])), links=(net&&net.links)||[];
  /* a parent that invests counts as the same group as its subsidiary that supplies */
  const parentOf=new Map(links.filter(l=>l.rel==='owns').map(l=>[l.target,l.source]));
  const into=links.filter(l=>!l.illustrative&&l.target===target&&['supplies','distributes','invests'].includes(l.rel)&&nodes.has(l.source));
  const groupOf=id=>parentOf.get(id)||id;
  const roles=new Map(), supplying=new Set();
  into.forEach(l=>{ const g=groupOf(l.source); if(!roles.has(g)) roles.set(g,new Set()); roles.get(g).add(roleOf(l,nodes.get(l.source))); if(l.rel!=='invests') supplying.add(g); });
  const rows={}; ROLES.forEach(([k])=>{ rows[k]=[]; });
  const others=[];
  into.forEach(l=>{
    const node=nodes.get(l.source), role=roleOf(l,node), group=groupOf(l.source);
    const row={id:l.source,name:node.name,what:l.what||'not stated',amount:amountOf(l.what),confidence:l.confidence||'not stated',note:l.note||'',
      evidence:(l.evidence||[]).filter(e=>e.url),also:[...roles.get(group)].filter(r=>r!==role),rival:RIVALS[l.source]||null};
    if(role==='invest'&&!supplying.has(group)){ others.push(row); return; }
    const subsidiary=links.find(x=>x.rel==='owns'&&x.source===l.source&&into.some(y=>y.source===x.target));
    if(subsidiary) row.name+=` (parent of ${nodes.get(subsidiary.target).name})`;
    rows[role].push(row);
  });
  return {rows,others};
}

function card(r){
  return `<li class="prv-card"><h4>${esc(r.name)}</h4>
    ${r.rival?`<p><span class="prv-tag rival" title="${esc(r.rival.why)}">also builds rival models</span> <small>${link(r.rival.src.url,'source')}</small></p>`:''}
    ${r.also.length?`<p><span class="prv-tag">also: ${esc(r.also.map(k=>SHORT[k]).join(', '))}</span></p>`:''}
    <p>${esc(r.what)}</p>
    <dl><dt>Amount</dt><dd>${r.amount?esc(r.amount):'not stated in the record'}</dd><dt>Confidence</dt><dd>${esc(r.confidence)}</dd></dl>
    ${r.note?`<p><small>${esc(r.note)}</small></p>`:''}
    ${r.id==='nvidia'?'<p><small>This link records a design and engineering collaboration, not a disclosed hardware sale. For hardware supply the assessment places NVIDIA at Tier 2, through cloud providers.</small></p>':''}
    ${r.id==='aws'?'<p><small>Anthropic describes AWS as its primary cloud and training provider. That is not a statement that it is the largest recorded amount.</small></p>':''}
    <div class="prv-risks" data-prvrisk="${esc(r.name)}"></div>
    <p><small>${r.evidence.length?'Source: '+r.evidence.map(e=>link(e.url,(e.title||e.url)+(e.date?' · '+e.date:''))).join('; '):'No source link on this record.'}</small></p></li>`;
}

const point=(head,text,check)=>`<li><b>${head}</b> ${text}<br><small>${check}</small></li>`;
function friendFoe(){
  return `<div class="prv-foe"><h3>Friend and foe: Anthropic rents compute from rival model builders</h3>
    <p><small>Paraphrased from a Morningstar commentary (data as of 10 November 2026, citing Morningstar estimates and Anthropic’s S-1), per the user’s excerpt. The Morningstar page was not opened.</small></p>
    <ol>
     ${point('Dependence.','Per Morningstar, over three-fifths of Anthropic’s compute commitments are with companies that also build rival models. Its chart is not reproduced here, so no split by partner is shown and no share is calculated by this site.',
       `<b>Share: Morningstar, per the user’s excerpt, not independently checked.</b> That some suppliers also compete is supported: ${CSP_BASIS.replace('The SEC filing','the filing')} ${link(FWP.url,FWP.title)}`)}
     ${point('Who gets the chips.','These partners decide how to split scarce chips between their own AI work, their other customers and Anthropic.',
       `Partly supported: the filing says these cloud providers “may prioritise their own compute needs or those of their other customers”. ${link(FWP.url,'Filing')}. <b>That Anthropic has sought more compute than partners were willing to provide is reported from the S-1 in the excerpt and was not independently checked.</b>`)}
     ${point('Distillation.','Rival labs, mostly based in China according to the excerpt, use Claude’s answers to train their own models, against Anthropic’s terms. The S-1 reportedly puts revenue from users who violated its usage policy or commercial terms at about 5 to 7%. That group is all policy and terms violators, not only distillers.',
       `<b>Not independently checked in the S-1 itself (the file was too large to open).</b> The period conflicts: the excerpt says the first half of 2026; ${link(SECOND.url,SECOND.title)} says the nine months to 30 September 2026. China basis: per the excerpt, not independently checked. The assessment register treats distillation as <a href="assessment/report.html#risk-ai-01" target="_blank" rel="noopener">AI-01</a>.`)}
     ${point('The trade-off.','Stricter enforcement against those users also takes away the revenue they pay.',
       `<b>Per the user’s excerpt; not checked in the S-1.</b> ${link(SECOND.url,'The same secondary write-up')} covers the same revenue.`)}
    </ol>
    <div id="prv-register"><p><small>Related risks in this site’s assessment register: <a href="assessment/report.html#risk-tps-06" target="_blank" rel="noopener">TPS-06</a>, <a href="assessment/report.html#risk-tps-03" target="_blank" rel="noopener">TPS-03</a>, <a href="assessment/report.html#risk-ai-01" target="_blank" rel="noopener">AI-01</a> (distillation).</small></p></div></div>`;
}
/* the register entries this box relates to, with the titles and ratings read from the report */
const RELATED=['TPS-06','TPS-09','TPS-10','TPS-07','TPS-03','AI-01'];
function registerHtml(reg){
  const found=RELATED.map(id=>reg.byId[id]).filter(Boolean);
  if(!found.length) return '';
  const noDistill=!reg.list.some(r=>/distil/i.test(r.title+' '+r.statement+' '+r.treatment));
  return `<p><b>Related risks in the assessment register</b> <small>(the match is derived by this site)</small></p><ul>${found.map(r=>
    `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.id)}</a> ${esc(r.title)} · ${esc(window.RiskRegister.ratingText(r.inherent))} · treatment: ${esc(r.treatment)}</li>`).join('')}</ul>
    ${noDistill?'<p><b>Distillation has no entry in the register.</b></p>':''}`;
}

function html(net){
  if(!net) return '<p class="note">The network records did not load, so providers cannot be listed.</p>';
  const {rows,others}=build(net);
  return `${friendFoe()}
    <p class="note">Built from the recorded supply, distribution and investment links into Anthropic${net.meta&&net.meta.verified?`, verified ${esc(net.meta.verified)}`:''}. “Also” marks a company that appears in more than one role. Name-matched trade records are not providers and are left out. An amount appears only where the record states one; commitments of different kinds are not added together.</p>
    <p class="prv-jump">${ROLES.map(([k,n])=>`<a class="pbtn" href="#providers" data-prvgo="prv-${k}">${esc(n)} (${rows[k].length})</a>`).join(' ')}</p>
    ${ROLES.map(([k,n])=>`<h3 id="prv-${k}">${esc(n)}</h3>${rows[k].length?`<ul class="prv-grid">${rows[k].map(card).join('')}</ul>`:'<p class="note">None recorded.</p>'}`).join('')}
    ${others.length?`<details><summary>Other recorded investors, with no recorded supply link to Anthropic (${others.length})</summary><ul class="prv-grid">${others.map(card).join('')}</ul></details>`:''}`;
}

/* Anthropic's published subprocessor list, with location and product coverage */
function subprocessors(el){
  if(!el||typeof fetch!=='function') return;
  Promise.resolve().then(()=>fetch('assessment/subprocessors.json')).then(r=>r.json()).then(d=>{
    el.innerHTML=`<h3>Published subprocessors (${d.rows.length})</h3><p class="note">${esc(d.note)} ${link(d.url,'Source')}, accessed ${esc(d.accessed)}.</p>
      <div style="overflow-x:auto"><table><thead><tr><th>Subprocessor</th><th>Function</th><th>Location</th><th>Products covered</th></tr></thead><tbody>${d.rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }).catch(()=>{ el.innerHTML='<p class="note">The subprocessor list did not load; it is in the assessment report, tab 1.</p>'; });
}

function init(host,net){
  if(!host) return;
  if(!document.getElementById('prvcss')){
    const s=document.createElement('style'); s.id='prvcss';
    s.textContent='#layer-providers{padding:14px 0;border-top:1px solid var(--line);min-width:0;scroll-margin-top:8px}#layer-providers h3{margin:18px 0 8px}'+
      '.prv-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:10px}'+
      '.prv-card{background:var(--panel);border:1px solid var(--line);border-radius:4px;padding:10px 12px;min-width:0;overflow-wrap:anywhere}.prv-card h4{margin:0 0 4px;font-size:16px}.prv-card p{margin:4px 0}'+
      '.prv-card dl{display:grid;grid-template-columns:auto 1fr;gap:0 8px;margin:4px 0}.prv-card dt{color:var(--mute)}.prv-card dd{margin:0}'+
      '.prv-tag{display:inline-block;border:1px solid var(--line2);border-radius:10px;padding:0 8px;font-size:12px !important}.prv-tag.rival{border-color:#f2c35b;color:#f2c35b}'+
      '.prv-foe{border:2px solid #f2c35b;border-radius:6px;padding:12px 16px;background:var(--panel2)}.prv-foe h3{margin:0 0 6px !important;color:#f2c35b}.prv-foe li{margin:8px 0}';
    document.head.appendChild(s);
  }
  host.innerHTML=`<h2>Who provides what to Anthropic</h2>${html(net)}<div id="prv-subs"></div>`;
  subprocessors(host.querySelector('#prv-subs'));
  host.addEventListener('click',e=>{ const a=e.target.closest('[data-prvgo]'); if(!a) return; e.preventDefault(); const t=document.getElementById(a.dataset.prvgo); if(t&&t.scrollIntoView) t.scrollIntoView({block:'start'}); });
  if(window.RiskRegister) window.RiskRegister.load().then(reg=>{ const el=host.querySelector('#prv-register'), h=registerHtml(reg); if(el&&h) el.innerHTML=h; });
  if(window.CritDeps) window.CritDeps.load().then(m=>host.querySelectorAll('[data-prvrisk]').forEach(el=>{ el.innerHTML=m.namedHtml(el.dataset.prvrisk); }));
}
window.Providers={init,build,html,registerHtml};
})();
