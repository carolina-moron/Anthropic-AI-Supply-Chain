/* Your own tags on network points. Kept in this browser only (localStorage), with JSON export and import.
   A tag is matched by point id and name, so a regenerated network does not inherit tags meant for other points. */
(function(){
'use strict';
const KEY='sc-tags-v1', SCHEMA='sc-tags/1', MAX=2000;
const clip=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
const clean=a=>(Array.isArray(a)?a:[]).slice(0,MAX).map(t=>t&&typeof t==='object'?{id:clip(t.id,200),name:clip(t.name,300),tag:clip(t.tag,60),note:clip(t.note,500)}:null).filter(t=>t&&t.id&&t.name&&t.tag);
const keyOf=t=>t.id+'\u0000'+t.name;
const map=new Map();
let saved=true;

function load(){
  try{ const raw=window.localStorage.getItem(KEY); if(raw) clean(JSON.parse(raw).tags).forEach(t=>map.set(keyOf(t),t)); }
  catch(e){ saved=false; }
}
function store(){
  try{ window.localStorage.setItem(KEY,JSON.stringify({schema:SCHEMA,tags:[...map.values()]})); saved=true; }
  catch(e){ saved=false; }
}
function importText(text){
  let o; try{ o=JSON.parse(text); }catch(e){ return {ok:false,message:'That is not valid JSON. Nothing was changed.'}; }
  if(!o||o.schema!==SCHEMA||!Array.isArray(o.tags)) return {ok:false,message:`That is not a tag file (expected "schema": "${SCHEMA}"). Nothing was changed.`};
  const good=clean(o.tags); good.forEach(t=>map.set(keyOf(t),t)); store();
  return {ok:true,message:`Imported ${good.length} tag${good.length===1?'':'s'}${o.tags.length>good.length?`; skipped ${o.tags.length-good.length} incomplete`:''}.`};
}
const exportObj=()=>({schema:SCHEMA,tags:[...map.values()]});
window.SCTags={all:()=>[...map.values()],importText,exportObj};

SCTools.register({id:'tags',title:'Tags',order:3,
  init(env){
    load();
    const node=id=>env.net().nodes.find(n=>n.id===id);
    let byId=null, forNet=null;
    env.setTags(id=>{
      if(!map.size) return null;
      if(forNet!==env.net()){ forNet=env.net(); byId=new Map(forNet.nodes.map(n=>[n.id,n])); }
      const n=byId.get(id); return n?map.get(keyOf(n))||null:null;
    });
    /* "Tag this point" under the 3D view */
    document.addEventListener('click',e=>{
      const b=e.target.closest&&e.target.closest('[data-tagnode]'); if(!b) return;
      const n=node(b.dataset.tagnode); if(!n) return;
      const page=env.openTool('tags'); page.edit(n);
      const el=document.getElementById('page-tags'); if(el&&el.scrollIntoView) el.scrollIntoView({block:'nearest'});
    });
  },
  mount(page,env){
    const {esc}=env;
    let editing=null;
    page.innerHTML=`<p class="note">Your own labels on network points. They stay in this browser and are never sent anywhere, including to the Data Assistant. They are not risk or sanction findings.</p>
      <p class="note" id="tagStore"></p>
      <div class="tools-grid">
        <label>Point <input id="tagPoint" list="tagNames" autocomplete="off" placeholder="Type a point name"><datalist id="tagNames"></datalist></label>
        <label>Tag <input id="tagText" maxlength="60" autocomplete="off"></label>
        <label>Note <input id="tagNote" maxlength="500" autocomplete="off"></label>
      </div>
      <div class="pbtns"><button type="button" class="pbtn" id="tagSave">Save tag</button><button type="button" class="pbtn" id="tagUseSel">Use the selected point</button><button type="button" class="pbtn" id="tagExport">Export JSON</button><label class="pbtn">Import JSON <input type="file" id="tagImport" accept="application/json,.json" hidden></label></div>
      <p class="note" id="tagMsg" role="status"></p>
      <div id="tagList" class="toolwrap"></div>`;
    const $=s=>page.querySelector(s);
    const msg=t=>{ $('#tagMsg').textContent=t; };
    const names=()=>{ $('#tagNames').innerHTML=env.net().nodes.slice(0,4000).map(n=>`<option value="${esc(n.name)}"></option>`).join(''); };
    const find=name=>env.net().nodes.find(n=>n.name.toLowerCase()===String(name).trim().toLowerCase());
    const list=()=>{
      const rows=[...map.values()], here=new Set(env.net().nodes.map(keyOf));
      $('#tagStore').textContent=saved?'':'This browser blocks storage, so tags last for this visit only. Export them to keep them.';
      $('#tagList').innerHTML=rows.length?`<table><tr><th>Point</th><th>Tag</th><th>Note</th><th></th></tr>${rows.map((t,i)=>`<tr><td>${esc(t.name)}${here.has(keyOf(t))?'':' <small>(not in the current network)</small>'}</td><td>${esc(t.tag)}</td><td>${esc(t.note)}</td><td>${here.has(keyOf(t))?`<button type="button" class="pbtn" data-taggo="${i}">Show</button> `:''}<button type="button" class="pbtn" data-tagdel="${i}">Remove</button></td></tr>`).join('')}</table>`:'<p class="note">No tags yet.</p>';
    };
    const changed=()=>{ list(); const v=env.view(); if(v) v.refresh(); };
    const edit=n=>{ editing=n; const t=map.get(keyOf(n)); $('#tagPoint').value=n.name; $('#tagText').value=t?t.tag:''; $('#tagNote').value=t?t.note:''; if($('#tagText').focus) $('#tagText').focus(); };
    $('#tagPoint').addEventListener('input',()=>{ editing=null; });
    page.addEventListener('click',e=>{
      const b=e.target.closest('button'); if(!b) return;
      if(b.id==='tagSave'){
        const n=editing&&editing.name===$('#tagPoint').value?editing:find($('#tagPoint').value), tag=$('#tagText').value.trim();
        if(!n) return msg('No point has that name.');
        if(!tag) return msg('Write a tag first.');
        const t=clean([{id:n.id,name:n.name,tag,note:$('#tagNote').value}])[0]; map.set(keyOf(t),t); store(); msg('Saved.'); changed();
      } else if(b.id==='tagUseSel'){
        const n=env.net().nodes.find(x=>x.id===env.selected()); if(n) edit(n); else msg('Select a point in the 3D view or search for one first.');
      } else if(b.id==='tagExport'){ SCTools.download('network-tags.json',exportObj()); msg(`Exported ${map.size} tags.`); }
      else if(b.dataset.tagdel){ const t=[...map.values()][+b.dataset.tagdel]; if(t){ map.delete(keyOf(t)); store(); msg('Removed.'); changed(); } }
      else if(b.dataset.taggo){ const t=[...map.values()][+b.dataset.taggo], v=env.view(), n=t&&env.net().nodes.find(x=>keyOf(x)===keyOf(t));
        if(!n) return; if(!v) return msg('The 3D view is not available.'); if(env.realOnly()&&n.illustrative) return msg('That point is illustrative and "Real data only" is on.'); v.show(n); }
    });
    $('#tagImport').addEventListener('change',e=>{
      const f=e.target.files&&e.target.files[0]; if(!f) return;
      if(f.size>2e6) return msg('That file is too large for a tag file.');
      const r=new FileReader(); r.onload=()=>{ msg(importText(String(r.result)).message); changed(); }; r.readAsText(f); e.target.value='';
    });
    names(); list();
    return {edit,show:list,event:type=>{ if(type==='network'){ editing=null; names(); list(); } }};
  }
});
})();
