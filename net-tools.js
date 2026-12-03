/* The tabbed tools panel under the network. Each net-*.js file registers its tabs; a tab is built the first time it opens.
   env gives tabs what they may use: the data, the network and its filters, and page actions. */
(function(){
'use strict';
const tabs=[];
const api={
  register(tab){ tabs.push(tab); },
  download(name,obj){
    const url=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}));
    const a=document.createElement('a'); a.href=url; a.download=name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  },
  mount(host,env){
    const esc=env.esc, built={};
    const list=[...tabs].sort((a,b)=>a.order-b.order);
    let current=null;
    host.className='tools';
    host.innerHTML=`<h2>Walk tour, data and tools</h2>
      <div class="tooltabs" role="tablist" aria-label="Tools">${list.map(t=>`<button type="button" class="pbtn" role="tab" id="tab-${t.id}" data-tool="${t.id}" aria-selected="false" aria-pressed="false" aria-controls="page-${t.id}">${esc(t.title)}</button>`).join('')}</div>
      ${list.map(t=>`<section class="toolpage" role="tabpanel" id="page-${t.id}" aria-labelledby="tab-${t.id}" hidden></section>`).join('')}`;
    const open=id=>{
      const t=list.find(x=>x.id===id); if(!t) return null;
      if(current&&current!==id&&built[current]&&built[current].hide) built[current].hide();
      current=id;
      list.forEach(x=>{ const on=x.id===id, b=host.querySelector('#tab-'+x.id); b.setAttribute('aria-selected',String(on)); b.setAttribute('aria-pressed',String(on)); host.querySelector('#page-'+x.id).hidden=!on; });
      if(!built[id]) built[id]=t.mount(host.querySelector('#page-'+id),env)||{};
      if(built[id].show) built[id].show();
      return built[id];
    };
    host.querySelector('.tooltabs').addEventListener('click',e=>{ const b=e.target.closest('[data-tool]'); if(b) open(b.dataset.tool); });
    env.on((type,arg)=>{ Object.entries(built).forEach(([id,p])=>{ if(p.event) p.event(type,arg,id===current); }); });
    env.openTool=open;
    list.forEach(t=>{ if(t.init) t.init(env); });
    return {open,current:()=>current};
  }
};
window.SCTools=api;
})();
