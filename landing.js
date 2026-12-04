/* The landing page: the whole work in writing, shown before the globe. Figures come from data.json, the network
   records and, for the risk register, assessment/report.html read at run time. Nothing is scored here. */
(function(){
'use strict';
const REPORT='assessment/report.html', DECK='presentation.html';
const FABLE='https://www.anthropic.com/news/redeploying-fable-5';
const IPO='https://www.anthropic.com/news/ipo-close';
const INVESTORS=`AMD, Broadcom, Google, Micron, Microsoft, NVIDIA and TSMC (through TSMC Partners) bought Class N non-voting stock (<a class="src" href="${IPO}" target="_blank" rel="noopener">Anthropic IPO close</a>; prospectus 424B4 as recorded). Amazon holds convertible notes and non-voting stock. Anthropic's filing says Amazon, Google and Microsoft develop competing AI models.`;
const QUESTION='How do technological concentration, cross-border supply chain dependencies and multi-tier cybersecurity risks constrain the strategic autonomy, cyber resilience and geopolitical power of frontier artificial intelligence companies? A case study of Anthropic.';
const clean=s=>String(s==null?'':s).replace(/\s+/g,' ').trim();

/* the prioritised register, as the report prints it: rank, ID, category, risk, L, I, score, band, confidence, residual */
function parseRegister(html){
  const doc=new DOMParser().parseFromString(html,'text/html');
  return [...doc.querySelectorAll('#prio-register tr')].map(tr=>[...tr.querySelectorAll('td')].map(td=>clean(td.textContent)))
    .filter(c=>c.length>9).map(c=>({rank:+c[0],id:c[1],cat:c[2],name:c[3],L:+c[4],I:+c[5],score:+c[6],band:c[7],confidence:c[8],residual:c[9]}));
}

/* the structural dependency register: name, score and band */
function parseDeps(html){
  const doc=new DOMParser().parseFromString(html,'text/html');
  return [...doc.querySelectorAll('#dependency-register tr')].map(tr=>[...tr.querySelectorAll('td')].map(td=>clean(td.textContent)))
    .filter(c=>c.length>9).map(c=>{ const m=c[6].match(/=\s*(.*?)\s+(\d+)$/)||[]; return {id:c[0],name:c[1],band:m[1]||'',score:+m[2]||0}; });
}

const css=`
#v-home{overflow:visible;padding-block:16px 48px}
#v-home[hidden]{display:none!important}
.home{max-width:1100px;margin:0 auto;display:grid;gap:18px;min-width:0}
.home>*{min-width:0}
#v-home .hby{margin:0;max-width:none}
#v-home,#v-home *{font-size:16px!important;line-height:1.55}
#v-home h2{font-family:var(--display);font-weight:700;font-size:26px!important;line-height:1.2;letter-spacing:.05em;text-transform:uppercase;margin:0 0 10px;text-wrap:balance}
#v-home h2 .hn{font-family:var(--mono);color:var(--ice);font-size:18px!important;margin-right:12px}
#v-home h3{font-family:var(--display);font-weight:700;font-size:20px!important;letter-spacing:.04em;margin:18px 0 6px;color:var(--ice)}
#v-home p{margin:8px 0;max-width:80ch}
#v-home ul,#v-home ol{margin:8px 0;padding-left:22px;max-width:84ch}
#v-home li{margin:6px 0}
.home .hpanel{background:linear-gradient(180deg,rgba(17,31,53,.72),rgba(13,23,40,.72));border:1px solid var(--line);border-radius:4px;padding:18px 20px}
.home .hlead{border-left:3px solid var(--ice)}
.home .hq{border-left:3px solid var(--t4);padding:4px 14px;margin:10px 0;color:var(--fg)}
.home .hfind{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));list-style:none;padding:0!important;max-width:none!important;counter-reset:f}
.home .hfind>li{background:var(--panel);border:1px solid var(--line);border-radius:4px;padding:14px 16px;margin:0}
.home .hfind b{display:block;font-family:var(--display);font-size:20px!important;letter-spacing:.03em;margin-bottom:4px}
.home .hev{color:var(--mute);border-top:1px solid var(--line);margin-top:10px;padding-top:8px}
.home .g,.home .src{margin-right:4px}
.home .g{padding:0 5px}
.home .tw{margin-top:10px}
.home table{min-width:560px}
.home td,.home th{padding:8px 10px}
.home .hidx{display:flex;flex-wrap:wrap;gap:6px}
.home .hidx button,.home .hgo{border:1px solid var(--line2);border-radius:3px;padding:6px 12px;color:var(--fg);background:var(--panel)}
.home .hidx button:hover{border-color:var(--ice)}
.home .hgo{display:inline-block;background:var(--ice);border-color:var(--ice);color:var(--bg);font-family:var(--display);font-weight:700;font-size:20px!important;letter-spacing:.1em;text-transform:uppercase;padding:12px 24px}
.home .hgo:hover{text-decoration:none;filter:brightness(1.1)}
.home .hdeck iframe{display:block;width:100%;aspect-ratio:16/9;height:auto;border:1px solid var(--line);border-radius:4px;background:var(--bg)}
.home .chokerow td{color:var(--fg)} .home .chokemark{color:var(--risk);font-weight:600}
.home .keys span{display:inline-block}
@media (max-width:600px){.home .hpanel{padding:14px}}
`;

function render(host,env){
  const {D,net,esc,meta,GRADE}=env;
  if(!document.getElementById('homecss')){ const s=document.createElement('style'); s.id='homecss'; s.textContent=css; document.head.appendChild(s); }
  const g=(grade,src)=>meta({g:grade,s:src||[]});
  const row=cells=>`<tr>${cells.map(c=>`<td>${c}</td>`).join('')}</tr>`;
  const table=(heads,rows)=>`<div class="tw"><table><thead><tr>${heads.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;

  /* direct suppliers, resellers and investors of Anthropic whose own record carries a flag that names a sanction */
  const byId=new Map(((net&&net.nodes)||[]).map(n=>[n.id,n]));
  const direct=[...new Set(((net&&net.links)||[]).filter(l=>!l.illustrative&&l.target==='anthropic'&&['supplies','distributes','invests'].includes(l.rel)).map(l=>l.source))].map(id=>byId.get(id)).filter(Boolean);
  const flagged=direct.filter(n=>(n.flags||[]).some(f=>/sanction/i.test(f)));

  const chain=D.chain14.layers, choke=chain.filter(l=>l.choke);
  const SECTIONS=[
   ['intro','Introduction to the project',`
     <p>This project maps the supply chain behind <b>Anthropic</b>, the company that makes the Claude AI models, from the company itself down to the mines. It then rates the cyber, third-party and geopolitical risks that the map exposes. It uses public records only. It is an outside view, not an audit, and Anthropic has not reviewed it.</p>
     <h3>Research question</h3>
     <blockquote class="hq">${esc(QUESTION)}</blockquote>
     <h3>Method</h3>
     <ul>
       <li>Fix the subject on one registry record (Anthropic, PBC) and map ownership and control in Sayari, a database of corporate and trade records.</li>
       <li>Build tier 1 (whom Anthropic pays) from company announcements, filings by landlords and press, because trade data shows no hardware trail.</li>
       <li>Build tiers 2 to 4 (chips, factories, tools, materials) from market data, then look up the main firms for ownership links and risk flags.</li>
       <li>Rate each risk as likelihood (L, 1 to 5) times impact (I, 1 to 5), before and after a proposed treatment.</li>
     </ul>
     <h3>Limits</h3>
     <ul>
       <li>Anthropic's internal systems, controls and contracts were not examined.</li>
       <li>Anthropic publishes certifications, among them ISO/IEC 27001:2022, ISO/IEC 42001:2023 and SOC 2 Type II, for stated products (<a class="src" href="https://trust.anthropic.com/" target="_blank" rel="noopener">Trust Center</a>, read 3 December 2026). The documents were not reviewed, and a certificate is not evidence that a particular risk is controlled.</li>
       <li>Many trade matches are by name and can be wrong. Ownership is incomplete.</li>
       <li>Sayari flags are database inferences, not findings of wrongdoing.</li>
       <li>Market shares are worldwide shares. No source says what share of Anthropic's own chips comes from each country.</li>
       <li>Parts of the 3D views are schematic or synthetic and are labelled so. The assessment has not had an independent review.</li>
     </ul>
     <h3>How firm each statement is</h3>
     <p class="keys">${Object.entries(GRADE).map(([k,v])=>`<span><span class="g ${k}">${k}</span> ${esc(v)}</span>`).join(' ')}</p>`],
   ['findings','Major findings',`
     <ol class="hfind">
       <li><b>1. Anthropic obtains its computing capacity mainly by contracting with cloud and data-centre providers.</b>
         <p class="hev">Evidence: Anthropic describes Amazon Web Services as its primary cloud and training provider, with over $100 billion committed across ten years ${g('D',['a_aws'])}. Some recorded amounts with other firms are larger, of different kinds. Register risks <span data-live="compute">read from the assessment report</span>.</p></li>
       <li><b>2. Anthropic's supply chain depends critically on a few suppliers and countries for chips, equipment and materials.</b>
         <p class="hev">Evidence: <span data-live="deps">the dependency ratings are read from the assessment report.</span> <a href="${REPORT}#dependencies" target="_blank" rel="noopener">Dependency register</a>.</p></li>
       <li><b>3. The strategic investors that bought into the private placement alongside the IPO are Anthropic's suppliers, and some of them are also its competitors.</b>
         <p class="hev">Evidence: ${INVESTORS} <a class="src" href="#providers">see the records</a>.</p></li>
       <li><b>4. Government action can suspend access to Anthropic's models and services.</b>
         <p class="hev">Evidence: June 2026: after a US export directive, two models were suspended for about 18 days (register risk <span data-live="gov">GOV-01</span>) ${g('D')} <a class="src" href="${FABLE}" target="_blank" rel="noopener">Anthropic, 30 June 2026</a>.</p></li>
       <li><b>5. Anthropic reports that Claude is misused to harm others, and that other developers collect its outputs to train their own models.</b>
         <p class="hev">Evidence: <span data-live="critical">the ratings are read from the assessment report.</span> Attributions to particular actors are Anthropic's allegations, not adjudicated. <a href="${REPORT}#risk-ai-07" target="_blank" rel="noopener">AI-07</a> and <a href="${REPORT}#risk-ai-01" target="_blank" rel="noopener">AI-01</a> in the report.</p></li>
     </ol>`],
   ['assess','Risk assessment summary',`
     <div data-live="risks" aria-live="polite"><p class="note">Reading the register from the assessment report…</p></div>
     <p><b>Framing.</b> The aim is risk that is visible, bounded and accepted by an accountable person, not zero risk: &ldquo;A CISO’s responsibility in the age of agentic AI is not to achieve zero risk.&rdquo; (<a href="https://claude.com/resources/articles/ciso-guide-to-agentic-ai" target="_blank" rel="noopener">Clinton, Anthropic Deputy CISO, 17 July 2026</a>). Anthropic’s advice to other organisations: not evidence of its own controls, and no score relies on it.</p>
     <p><a class="hgo" href="#risk-dashboard">Open the risk dashboard</a></p>`],
   ['exec','Executive summary',`
     <ul>
       <li><span data-live="counts">The register's counts are read from the assessment report.</span></li>
       <li>Compute is rented, mostly from a few US providers that are also competitors, so an outage, a suspension or a change of terms at one of them is a business risk, not only a technical one.</li>
       <li>The hardware under that compute depends on Taiwan, South Korea, Japan and the Netherlands. A disruption there cannot be worked around quickly.</li>
       <li>Treatment is proposed for every risk. No internal control was verified, so residual ratings are targets, not measurements.</li>
       <li>The earlier claim on this site that no sanctioned party sits within two steps of Anthropic has been withdrawn.</li>
     </ul>`],
   ['layers','The 14 layers: what we found',`
     <h3>Five layers deep</h3>
     <p>Anthropic imports almost nothing itself. It rents compute, so customs records show no hardware trail at tier 1. The chain only becomes physical two layers down, in Taiwan, South Korea, Japan and the Netherlands.</p>
     <p>The chain is described in ${chain.length} layers, from raw material (1) to distribution (14). ${choke.length} are marked as chokepoints: ${choke.map(l=>esc(l.name.toLowerCase())).join(', ')}.</p>
     ${table(['Layer','Name','What is in it','Dependency rating','Linked risks'],chain.map(l=>`<tr${l.choke?' class="chokerow"':''}><td>${l.n}</td><td>${esc(l.name)}${l.choke?' <span class="chokemark">chokepoint</span>':''}</td><td>${esc(l.desc)}</td><td data-layrate="${l.n}">…</td><td data-layrisk="${l.n}">…</td></tr>`).join(''))}
     <p class="note">Dependency rating: the highest structural dependency (concentration × substitution difficulty, a proposed measure) the report records for the layer. Linked risks: the register risks placed on or touching the layer.</p>
     <p><a href="#netlayers">Explore the layers and the network →</a></p>`],
   ['choke','Major chokepoints',`
     ${table(['Input','Share','Evidence'],D.concentration.map(c=>row([esc(c.item),esc(c.label),meta({g:c.grade,s:c.src})])).join(''))}
     <p class="note">Shares are as each source states them and are not added together. For gallium, sources differ: about 80% of refining here, up to 98% of production in the USGS-based table.</p>
     <p><a href="#concentration">Where the chain is concentrated →</a></p>`],
   ['msp','Dependence on managed service providers',`
     <p>Outside firms remotely host, secure and support parts of Anthropic's systems. Anthropic publishes a list of 22 of them ${g('D',['trust_sub'])}.</p>
     <ul>
       <li>Four of six publicly reported incidents at Anthropic since 2024 ran through a third party, and none of those vendors is on the published list ${g('R')}.</li>
       <li>Three clouds (Amazon, Google, Microsoft) host all products ${g('D',['trust_sub'])}.</li>
       <li>Business sign-on runs through WorkOS, which disclosed an intrusion on 30 October 2026 ${g('D',['workos_b'])}. No source says Anthropic's data was involved.</li>
     </ul>
     <p class="note">This site rates the overall provider exposure High. That is the author's judgement from public documents, not an audit.</p>
     <p><a href="#msp">Managed service providers →</a></p>`],
   ['own','Who owns the company',`
     ${table(['Holder','What is reported','Vote'],[
       row(['Amazon','14.7% after the offering','Non-voting']),
       row(['Google','13.7% after the offering','Non-voting']),
       row(['Microsoft, Nvidia, AMD, Broadcom, Micron, TSMC Partners','Bought shares in the private placement at the offering','Non-voting']),
       row(["Co-founders' LLC",'One Class F share','50.1% on general matters']),
       row(['Long-Term Benefit Trust','One Class T share','Appoints a majority of the board'])].join(''))}
     <p class="note">Stake percentages come from press reports of the amended filing, not the filing itself ${g('R')}.</p>
     <p>Strategic investors in the private placement are also suppliers: ${INVESTORS} Who bought the public IPO shares is not in the records.</p>
     <p><a href="#holds">Who holds what →</a> · <a href="#network">Who owns whom →</a></p>`],
   ['sanc','Sanctions',`
     <p>Anthropic's own record carries no sanctions or politically-exposed-person flag ${g('S')}. <b>That is not a finding of zero exposure.</b> Connected suppliers do carry flags.</p>
     ${flagged.length?`<p>${flagged.length} of the ${direct.length} direct suppliers, resellers and investors in the network records carry at least one Sayari label that names a sanction: ${flagged.map(n=>esc(n.name)).join(', ')} ${g('S')}.</p>`:'<p class="note">The network records did not load, so the flagged suppliers are not listed here.</p>'}
     <p>The assessment also records that Amazon.com, Inc. (the parent, not the AWS record) has a name-matched trade record with a firm on a US sanctions list (OFAC SDN). The match is not verified, and the firm is not shown to supply AWS or Anthropic.</p>
     <p class="note">Several labels describe a link some steps away, or a country. None is a finding of wrongdoing by any company named.</p>
     <p><a href="#diversion">Name check: diversion and risk →</a></p>`],
   ['risks','Where the risks lie',`
     <div data-live="cats"><p class="note">The risks by type are read from the assessment report.</p></div>
     <p><a href="#risk-dashboard">Risk dashboard →</a> · <a href="#methodology">Methodology and sources →</a></p>`],
   ['design','Investigation design',`
     <p>The research design behind the project: the cyber risk assessment, the technology stack, how to look beyond tier 1, which frameworks apply, risk beyond probability and impact, and the research questions.</p>
     <p><a href="#investigation">Read the investigation design →</a></p>`]
  ];

  host.innerHTML=`<div class="home">
    <p class="hby"><b>Carolina de Almeida Pernambuco Moron.</b> Prepared with AI assistance (Claude, made by Anthropic, the subject of this assessment). The author reviewed and is responsible for the content.</p>
    <section class="hdeck hpanel" id="home-deck" hidden aria-label="Presentation of the full work"></section>
    <section class="hpanel hlead"><h2>Anthropic compute supply chain: the work in brief</h2>
      <p>What Anthropic depends on, who controls it, where it can break, and how serious that is. Data as of ${esc(D.asOf)}. Read this first, then explore the globe.</p>
      <div class="hidx" role="group" aria-label="Sections of this page">${SECTIONS.map(([id,t],i)=>`<button type="button" data-hs="${id}">${String(i+1).padStart(2,'0')} ${esc(t)}</button>`).join('')}</div>
      <p><a class="hgo" href="#globe">Explore the globe</a></p></section>
    ${SECTIONS.map(([id,t,html],i)=>`<section class="hpanel" id="home-${id}"><h2><span class="hn">${String(i+1).padStart(2,'0')}</span>${esc(t)}</h2>${html}</section>`).join('')}
    <p><a class="hgo" href="#globe">Explore the globe</a></p></div>`;
  host.addEventListener('click',e=>{ const b=e.target.closest('[data-hs]'); if(b) host.querySelector('#home-'+b.dataset.hs).scrollIntoView({block:'start'}); });

  const live=k=>[...host.querySelectorAll(`[data-live="${k}"]`)];
  const set=(k,html)=>live(k).forEach(el=>{ el.innerHTML=html; });
  const failed=()=>{ const link=`<a href="${REPORT}" target="_blank" rel="noopener">the assessment report</a>`;
    set('risks',`<p class="note">The register could not be read. Open ${link}.</p>`); set('critical',`see ${link} for the ratings.`); set('deps',`see ${link} for the dependency ratings.`); set('counts',`See ${link} for the register's counts.`);
    set('compute',`in ${link}`); set('cats',`<p class="note">Open ${link} for the risks by type.</p>`); host.querySelectorAll('[data-layrate],[data-layrisk]').forEach(x=>{ x.textContent='see report'; }); };
  Promise.resolve().then(()=>fetch(REPORT)).then(r=>r.text()).then(html=>{
    const list=parseRegister(html); if(!list.length) return failed();
    const byRisk=Object.fromEntries(list.map(r=>[r.id,r]));
    const rating=r=>`${esc(r.band)} (L ${r.L} × I ${r.I} = ${r.score})`;
    const riskLink=id=>`<a href="${REPORT}#risk-${esc(id.toLowerCase())}" target="_blank" rel="noopener">${esc(id)}</a>`;
    const rated=ids=>ids.map(id=>byRisk[id]).filter(Boolean).map(r=>`${riskLink(r.id)} ${esc(r.name)}, ${rating(r)}`).join('; ');
    const inB=b=>list.filter(r=>r.band===b);
    const crit=inB('Critical'), vh=inB('Very high'), high=inB('High'), mod=inB('Moderate'), low=inB('Low');
    const stay=list.filter(r=>/^critical/i.test(r.residual));
    const counts=[[crit,'Critical'],[vh,'Very high'],[high,'High'],[mod,'Moderate'],[low,'Low']].filter(([a])=>a.length).map(([a,n])=>`${a.length} ${n}`).join(', ');
    const top=list.slice(0,Math.max(8,crit.length));
    set('risks',`<p>${list.length} risks are in the register: ${counts}. The top ${top.length}, in the report's own order:</p>
      ${table(['Risk','Likelihood × impact','Rating','After treatment'],top.map(r=>row([`${riskLink(r.id)} ${esc(r.name)}`,`${r.L} × ${r.I}`,`${esc(r.band)} ${r.score}`,esc(r.residual)])).join(''))}
      <p class="note">Scores are the assessment's judgements from public evidence. Residual ratings assume the proposed treatment works.${stay.length?` Still Critical after treatment: ${stay.map(r=>esc(r.id)).join(', ')}.`:''}</p>`);
    const deps=parseDeps(html), inBand=b=>deps.filter(d=>d.band===b), named=a=>a.map(d=>`${esc(d.name)} ${d.score}`).join('; ');
    const bands=['Critical','Very high','High','Moderate','Low'].filter(b=>inBand(b).length);
    set('compute',rated(['TPS-06','TPS-09','TPS-10'])||'in the assessment report');
    set('critical',rated(['AI-07','AI-01'])||'see the assessment report.');
    if(deps.length) set('deps',`on structural dependency (concentration × substitution difficulty, a proposed measure), ${bands.map(b=>`${b}: ${named(inBand(b))}`).join('. ')}.`);
    else set('deps',`the dependency ratings could not be read.`);
    if(byRisk['GOV-01']) set('gov',`GOV-01, ${rating(byRisk['GOV-01'])}`);
    set('counts',`${list.length} risks assessed. On likelihood × impact: ${crit.length} Critical (${crit.map(r=>esc(r.name)).join('; ')||'none'}) and ${vh.length} Very high.${deps.length?` On structural dependency, a separate proposed measure, ${inBand('Critical').length} supplier dependencies are Critical: ${esc(inBand('Critical').map(d=>d.name).join('; '))}.`:''}`);
    const cats={}; list.forEach(r=>{ const k=r.cat.replace(/\s*\(.*\)/,''); (cats[k]=cats[k]||[]).push(r); });
    set('cats',`<ul>${Object.entries(cats).map(([k,a])=>`<li><b>${esc(k)} (${a.length}):</b> ${a.map(r=>`${riskLink(r.id)} ${esc(r.name)}`).join('; ')}.</li>`).join('')}</ul>`);
    if(window.CritDeps) window.CritDeps.load().then(m=>chain.forEach(l=>{
      const x=m.layer(l.n), a=host.querySelector(`[data-layrate="${l.n}"]`), b=host.querySelector(`[data-layrisk="${l.n}"]`);
      if(a) a.innerHTML=!m.deps.length?'not read':x.top?`${esc(x.top.band)} ${x.top.score} (${x.deps.map(d=>esc(d.id)).join(', ')})`:'none rated';
      if(b) b.innerHTML=x.risks.length?x.risks.map(riskLink).join(', '):'none placed';
    }));
  }).catch(failed);

  /* the presentation, only when the file is there; it is loaded as the reader approaches it */
  Promise.resolve().then(()=>fetch(DECK,{method:'HEAD'})).then(r=>{
    if(!r||!r.ok) return;
    const box=host.querySelector('#home-deck');
    box.innerHTML=`<h2>The presentation</h2><iframe src="${DECK}?embed=1" title="Presentation: the full work in brief" loading="lazy" allow="fullscreen" allowfullscreen></iframe>
      <p><a href="${DECK}" target="_blank" rel="noopener">Open the presentation ↗</a></p>`;
    box.hidden=false;
  }).catch(()=>{});
}
window.Landing={render,parseRegister};
})();
