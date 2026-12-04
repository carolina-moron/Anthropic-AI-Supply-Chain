/* The colour key on the stage, and the plain-words text for hovering a country. It describes what index.html draws
   (colorOf, pointsFor, polygonCapColor, drawMap, paint), and takes the tiers and countries from data.json. */
(function(){
'use strict';
const CODE={org:'ORG',t1:'T1',t2:'T2',t3:'T3',t4:'T4',risk:'DIV',msp:'MSP',sanc:'SAN'};

window.StageKey=function(env){
  const {D,esc,host,reduce}=env;
  const tierOf=Object.fromEntries(D.tiers.map(t=>[t.id,t]));
  const code=id=>CODE[id]||String(id).toUpperCase();
  const names=ids=>ids.map(id=>tierOf[id]?tierOf[id].name:id).join('; ');
  const narrow=!!(window.matchMedia&&window.matchMedia('(max-width:900px)').matches);
  let open=!narrow;

  /* whether the red ring is drawn for this country in the current state: the same rule as paint() and drawMap() */
  const ringed=(c,s)=>!!c.ring&&(s.trace?s.trace.kind==='route':s.active.has('risk'));

  /* plain words for one country; lines of text, not HTML */
  function countryTip(c){
    const s=env.state(), out=[c.name], on=c.tiers.some(t=>s.active.has(t));
    if(s.trace){
      const n=env.stopNos(c.iso);
      out.push(n.length?`Coloured for the path "${s.trace.name}": step ${n.join(' and ')}.`:`Not shaded: not a step on the path "${s.trace.name}".`);
      out.push('Its layers: '+names(c.tiers)+'.');
    } else if(!on){
      out.push('Not shaded: none of its layers is switched on.');
      out.push('Its layers: '+names(c.tiers)+'.');
    } else {
      const main=env.mainTier(c), also=c.tiers.filter(t=>t!==main);
      out.push(`Coloured by main tier: ${names([main])} (${code(main)}).`);
      if(c.main&&c.main!==main) out.push(`Its recorded main tier, ${names([c.main])}, is switched off.`);
      if(also.length) out.push('Also in: '+also.map(t=>names([t])+(s.active.has(t)?'':' (off)')).join('; ')+'.');
    }
    if(ringed(c,s)) out.push('Red ring (!): on the diversion-watch list. Not a finding of wrongdoing.');
    if(c.iso===s.sel) out.push('Selected.');
    return out;
  }
  /* the short text beside a country, so colour is not the only cue */
  function label(c){
    const s=env.state(), mark=ringed(c,s)?' !':'';
    if(s.trace){ const n=env.stopNos(c.iso); return (n.length?n.join('·')+'  ':'')+c.iso+mark; }
    return c.iso+' '+code(env.mainTier(c))+mark;
  }

  const row=(swatch,title,text,extra='')=>`<li>${swatch}<span><b>${title}</b> ${text}${extra}</span></li>`;
  const sw=(colour,text='',cls='')=>`<i class="ksw ${cls}" style="--k:${colour}" aria-hidden="true">${esc(text)}</i>`;

  function body(){
    const s=env.state(), map=s.vmode==='map', t=s.trace, vis=env.visible();
    if(s.overlay&&(s.overlay.crit||s.overlay.sites)&&window.CritDeps) return window.CritDeps.legendHtml(s.overlay)+
      (s.overlay.crit?'':'<p><small>Country fill is each country’s main tier, as without this layer. Tier dots, arcs and rings are hidden.</small></p>');
    if(s.earth) return `<p>Earth view from the tools panel. Press the Globe button to return to the chain.</p><ul>`+
      row(sw(s.earthColours.extraction,'EXT'),'Extraction recorded.','The label also reads EXTRACTION.')+
      row(sw(s.earthColours.other,''),'A material share or record, no extraction.','The label is the country code only.')+
      row(sw('rgb(22,38,62)','','kdim'),'Dark, unshaded.','Not in these records. Unshaded does not mean no exposure.')+
      `</ul><p><small>Dots sit at the country's centre point, not at a site. No arcs or rings are drawn.</small></p>`;
    const drawn=vis.filter(c=>c.id), list=a=>a.map(c=>c.iso).join(', ');
    let h=`<h3>Country fill</h3>`;
    if(t){
      h+=`<ul>${row(sw(t.color),'Path colour.',`The country is a step on "${esc(t.name)}". While a path is followed, fill does not show tiers. Numbers beside a country give the step order.`)}</ul>`;
    } else {
      h+=`<p>A country is filled with <b>one</b> colour: its main tier. If that tier is switched off, the first of its other tiers that is on. The code after each country name is the same thing in text. Hover a country to see its other tiers.</p><ul>`+
        D.tiers.map(x=>{
          const filled=drawn.filter(c=>env.mainTier(c)===x.id);
          return row(sw(x.color,code(x.id)),esc(x.name)+(s.active.has(x.id)?'':' <em>(switched off)</em>')+'.',esc(x.desc)+'.',
            `<small>${filled.length?'Fill now: '+esc(list(filled)):'No country is filled with this colour now.'}</small>`);
        }).join('')+'</ul>';
    }
    h+=`<ul>`+
      row(sw('rgba(255,255,255,.65)'),'White fill: selected country.','Its dots turn white too.'+(map?'':' It is also raised slightly.'))+
      row(sw('rgb(22,38,62)','','kdim'),'Dark, unshaded.',`Not in the site's records, or ${t?'not a step on this path':'none of its tiers is switched on'}. Unshaded does not mean no exposure.`)+
      `</ul><p><small>Singapore and Hong Kong have no outline at this map scale, so they are never filled; they appear as dots.</small></p>`;

    h+=`<h3>Dots and labels</h3><ul>`;
    if(t) h+=row(sw(t.color,'1',' kdot'),'Dot or numbered circle: a step on the path.','The number is the step order.');
    else h+=row(sw(D.tiers[1]?D.tiers[1].color:'#fff','',' kdot'),'Dot: one tier the country takes part in.',
      `A country has one dot for each of its switched-on tiers, in that tier's colour. A dot sits on a recorded city where the data has one; otherwise it is spread around the country's centre and marks no real place.`);
    h+=row(`<i class="ksw ktext" aria-hidden="true">${t?'1·3':'T3'}</i>`,t?'Text beside a country: step numbers and country code.':'Text beside a country: its fill tier in short form.',
      t?'':'ORG, T1 to T4, DIV (diversion watch), MSP, SAN (sanctions).');
    h+=row(`<i class="ksw ktext" aria-hidden="true">${map?'=':'1-5'}</i>`,map?'Size: no meaning on the flat map for tier dots.':'Size: bigger dots mean higher criticality (1 to 5) for the country.',
      map&&t?'Plain path circles grow with criticality.':'')+`</ul>`;

    const flagged=D.countries.filter(c=>c.ring), shown=flagged.filter(c=>ringed(c,s)&&vis.includes(c));
    const inLayer=D.countries.filter(c=>c.tiers.includes('risk')&&!c.ring), ringOnly=flagged.filter(c=>!c.tiers.includes('risk'));
    h+=`<h3>Rings</h3><ul>`+row(sw('#ff6b62','!',' kring'),map?'Red dashed circle, and "!" in the label.':`Red ring${reduce?'':' spreading outwards'}, and "!" in the label.`,
      `On the diversion-watch list (routes of AI chips to China, documented or alleged). Not a finding of wrongdoing. ${t?(t.kind==='route'?'':'Hidden while this path is followed.'):s.active.has('risk')?'':'Hidden because Diversion watch is switched off.'}`,
      `<small>${shown.length?'Shown now: '+esc(list(shown))+'. ':''}${inLayer.length?'In the Diversion watch layer but not ringed: '+esc(list(inLayer))+'. ':''}${ringOnly.length?'Ringed but not in that layer: '+esc(list(ringOnly))+'.':''}</small>`);
    if(map&&!t) h+=row(sw('#ffffff','',' kring'),'White dotted circle (flat map only): Taiwan.','Marks where the recorded fabrication and packaging shares concentrate. It is not a diversion ring.');
    h+=`</ul>`;

    const flows=env.flows(), used=D.tiers.filter(x=>flows.some(f=>f.tier===x.id));
    h+=`<h3>Arcs (lines between countries)</h3><ul>`+
      row(sw(t?t.color:'#dbe7f5','',' kline'),'A recorded flow from one country to another.',
        `${map?'The arrowhead points to the destination.':reduce?'Hover an arc to read its direction.':'The moving dashes travel from source to destination.'} Hover for what flows.${map?'':' Thicker arcs carry more weight in the data.'} An arc is not a shipment route.`,
        t?`<small>All arcs take the path colour.</small>`:`<small>Arc colour is the tier of the flow: ${used.map(x=>`<span class="kchip">${sw(x.color,'',' kline')}${esc(code(x.id))}</span>`).join(' ')||'none shown now'}</small>`)+
      row(sw('#ff6b62','',' kline kdash'),map?'Dashed line: a diversion flow.':reduce?'Diversion flows are named in the hover text.':'Faster dashes: a diversion flow.',map?'Other flows are solid.':'On the globe every arc is dashed.')+`</ul>`;
    return h;
  }

  function render(){
    if(!host) return;
    const s=env.state(), hw=s.vmode==='hardware';
    host.hidden=hw; host.parentNode.classList.toggle('haskey',!hw&&open);
    if(hw) return;
    const old=host.querySelector('.keybody'), top=old?old.scrollTop:0;
    host.innerHTML=`<button type="button" class="keytoggle" aria-expanded="${open}" aria-controls="keybody">${open?'▾':'▸'} Colour key · ${s.vmode==='map'?'flat map':'globe'}</button>
      <div class="keybody" id="keybody"${open?'':' hidden'}>${body()}</div>`;
    host.querySelector('.keytoggle').addEventListener('click',()=>{ open=!open; render(); const b=host.querySelector('.keytoggle'); if(b) b.focus(); });
    const now=host.querySelector('.keybody'); if(now) now.scrollTop=top;
  }
  return {render,countryTip,label,code};
};
})();
