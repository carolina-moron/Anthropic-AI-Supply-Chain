/* Detailed schematic models for the hardware view: the server rack, the GPU server, the accelerator package and the EUV scanner.
   Schematic, not to scale (the rack and server use the file's millimetre sizes, which that file calls illustrative).

   The rack and server (layout, explode moves, the parts of every builder, the dimensions) are ported to three r128 from
   teardown-3D (https://github.com/yorkerhodes3/teardown-3D: sims/lenovo-shared/{bom,model,rack}.js). Its notice:

   MIT License
   Copyright (c) 2026 elvarofficial
   Copyright (c) 2026 whaleyxbt
   Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation
   files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy,
   modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the
   Software is furnished to do so, subject to the following conditions:
   The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
   THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
   WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
   COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE,
   ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

   Every top-level child of the group is one part: userData.k is its entry in the returned key list, userData.part its own name.
   group.userData.pose(f, open) poses the teardown (f 0..1; open = a part shown apart on its own) and returns the box to frame. */
(function(){
'use strict';
const PI=Math.PI, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const smooth=x=>{ const u=clamp(x,0,1); return u*u*u*(u*(u*6-15)+10); };

/* ---- materials and textures drawn in code ---- */
const DEF={
  rack:[0x33363c,.55,.35],steel:[0xc3c7cc,.42,.5],steelDark:[0x8d9298,.45,.45],bezel:[0x26282c,.55,.2],black:[0x1b1c20,.6,.1],
  pcb:[0x24553f,.55,.1],pcbDark:[0x1d3027,.55,.1],gold:[0xd2ac52,.35,.7],copper:[0xc07a45,.38,.65],alu:[0xd4d7db,.4,.5],shroud:[0xc4bcab,.42,.5],
  substrate:[0x46573a,.5,.1],die:[0x9aa0a8,.22,.65],terra:[0xc4532d,.55,.05],blue:[0x3a6fb5,.55,.05],plastic:[0x2d3035,.75,0],psu:[0xb4b8bd,.45,.5],
  sticker:[0xe9eaec,.8,0],white:[0xeceef0,.45,.15],dram:[0x4f5f86,.35,.45],dram2:[0x6d7fa8,.35,.45],hbmbase:[0x2b3550,.4,.4],si:[0x8d97a6,.25,.6],
  abf:[0x2f7d5a,.55,.1],core:[0x1f5c43,.7,.05],tim:[0xb9bec6,.9,.1],nickel:[0xc9b99a,.28,.75],granite:[0x4b4e55,.85,.05],mirror:[0xdfe9f5,.06,.8],
  violet:[0x8a5be8,.4,.4],red:[0xc9473d,.45,.35],amber:[0xe0a93a,.45,.4],ice:[0x4bb8e8,.2,.5]
};
function mat(key,o){
  if(key&&key.isMaterial) return key.clone();
  const [color,roughness,metalness]=DEF[key];
  return new THREE.MeshStandardMaterial(Object.assign({color,roughness,metalness},o||{}));
}
const glow=(color,e)=>new THREE.MeshStandardMaterial({color,emissive:e,roughness:.4});
function canvasTex(w,h,draw,repeat){
  if(typeof document==='undefined') return null;
  const c=document.createElement('canvas'); c.width=w; c.height=h;
  let g=null; try{ g=c.getContext('2d'); }catch(e){ g=null; }
  if(!g) return null;
  draw(g,w,h);
  const t=new THREE.CanvasTexture(c); t.anisotropy=8;
  if(repeat){ t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(repeat[0],repeat[1]); }
  return t;
}
const textured=(tex,fallback,o)=>new THREE.MeshStandardMaterial(Object.assign({color:tex?0xffffff:fallback,map:tex,roughness:.55,metalness:.2},o||{}));
const hexPerf=(base,hole,repeat)=>canvasTex(64,56,(g,w,h)=>{
  g.fillStyle=base; g.fillRect(0,0,w,h); g.fillStyle=hole;
  [[16,14],[48,14],[0,42],[32,42],[64,42]].forEach(([x,y])=>{ g.beginPath(); for(let k=0;k<6;k++) g.lineTo(x+11*Math.cos(k*PI/3),y+11*Math.sin(k*PI/3)); g.fill(); });
},repeat);
const words=(w,h,bg,color,lines)=>canvasTex(w,h,g=>{
  if(bg){ g.fillStyle=bg; g.fillRect(0,0,w,h); }
  g.fillStyle=color; g.textAlign='center'; g.textBaseline='middle';
  lines.forEach(([text,size,y])=>{ g.font=`700 ${size}px Arial, sans-serif`; g.fillText(text,w/2,y,w-12); });
});

/* ---- boxes and cylinders, merged per material ---- */
function merge(list){
  const out=new THREE.BufferGeometry();
  ['position','normal','uv'].forEach(name=>{
    const size=name==='uv'?2:3, total=list.reduce((a,g)=>a+g.attributes.position.count,0), data=new Float32Array(total*size);
    let at=0; list.forEach(g=>{ const a=g.attributes[name]; if(a) data.set(a.array,at); at+=g.attributes.position.count*size; });
    out.setAttribute(name,new THREE.BufferAttribute(data,size));
  });
  list.forEach(g=>g.dispose());
  return out;
}
class Geo{
  constructor(){ this.by=new Map(); }
  add(m,g,x=0,y=0,z=0,rx=0,ry=0,rz=0){
    if(rx||ry||rz) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx,ry,rz)));
    g.translate(x,y,z);
    if(!this.by.has(m)) this.by.set(m,[]);
    if(g.index){ const flat=g.toNonIndexed(); g.dispose(); g=flat; }
    this.by.get(m).push(g); return this;
  }
  box(m,w,h,d,x=0,y=0,z=0,rx=0,ry=0,rz=0){ return this.add(m,new THREE.BoxGeometry(Math.max(w,.0005),Math.max(h,.0005),Math.max(d,.0005)),x,y,z,rx,ry,rz); }
  boxB(m,w,h,d,x,y0,z){ return this.box(m,w,h,d,x,y0+h/2,z); }
  cyl(m,r,len,x,y,z,axis='y',seg=16){ return this.add(m,new THREE.CylinderGeometry(r,r,len,seg),x,y,z,axis==='z'?PI/2:0,0,axis==='x'?PI/2:0); }
  ball(m,r,x,y,z){ return this.add(m,new THREE.SphereGeometry(r,10,8),x,y,z); }
  plane(m,w,h,x,y,z,rx=0,ry=0){ return this.add(m,new THREE.PlaneGeometry(w,h),x,y,z,rx,ry,0); }
  /* meshes in the group, scaled (millimetre builders pass .001) */
  into(obj,scale=1){
    this.by.forEach((list,m)=>{
      const g=merge(list); if(scale!==1) g.scale(scale,scale,scale);
      const mesh=new THREE.Mesh(g,mat(m)); mesh.castShadow=mesh.receiveShadow=true; obj.add(mesh);
    });
    this.by.clear(); return obj;
  }
}

/* ---- parts of a model ---- */
function kit(g,keys){
  const items=[];
  /* one part. o: name, pos, moves [{s,d,ry,fade,lag}], sep (level from which it can be seen), until, dir (plain explode) */
  const part=(k,o,build,scale)=>{
    const q=new THREE.Group(), b=new Geo();
    if(build) build(b,q);
    b.into(q,scale||1);
    if(o.pos) q.position.set(o.pos[0],o.pos[1],o.pos[2]);
    q.userData=Object.assign({k,part:o.name||(k!=null?keys[k][1]:''),base:q.position.clone(),moves:o.moves||[],sep:o.sep||0,until:o.until==null?99:o.until,dir:o.dir||null,fade:1,subs:[]},q.userData);
    (o.parent||g).add(q);
    if(o.parent) o.parent.userData.subs.push(q); else items.push(q);
    return q;
  };
  /* mark every mesh with its part's key, and remember each part's own box */
  const seal=()=>items.forEach(q=>{
    q.traverse(o=>{ if(o.material&&q.userData.k!=null) o.userData.k=q.userData.k; });
  });
  return {items,part,seal};
}
/* box of one part where it stands now, in the model's frame (rotation of the viewer does not matter) */
function boxOf(q,out){
  const walk=(o,parent)=>{
    o.updateMatrix(); const m=parent.clone().multiply(o.matrix);
    if(o.geometry){ if(!o.geometry.boundingBox) o.geometry.computeBoundingBox(); out.union(o.geometry.boundingBox.clone().applyMatrix4(m)); }
    o.children.forEach(c=>walk(c,m));
  };
  walk(q,new THREE.Matrix4());
  return out;
}
const boxAll=list=>{ const out=new THREE.Box3(); list.forEach(q=>{ if(q.userData.fade>.3) boxOf(q,out); }); return out; };

/* pose one part at level X: its moves, each eased over its stage */
function poseAt(q,X){
  const u=q.userData; let x=u.base.x,y=u.base.y,z=u.base.z,ry=0,fade=1;
  u.moves.forEach(m=>{
    const k=smooth((X-(m.s-1)-(m.lag||0))/.6); if(!k) return;
    if(m.d){ x+=m.d[0]*k; y+=m.d[1]*k; z+=m.d[2]*k; }
    if(m.ry) ry+=m.ry*k;
    if(m.fade) fade*=1-m.fade*k;
  });
  q.position.set(x,y,z); if(u.hinge) q.rotation.y=ry;
  u.fade=fade; q.visible=fade>.02;
}

/* ================= the rack and the server (sizes in mm, moves in metres) ================= */
const U=44.45, RW=600, RH=2011, RD=1200, PLINTH=100, FRONT=RD/2-80, uY=u=>PLINTH+(u-1)*U;
const SW=448, SH=130, SD=874, IW=SW-8, ZF=SD/2-14, TARGET_U=22, TY=uY(TARGET_U);
/* [swatch, label, bill of materials id in data.json] */
const RACK_KEYS=[
  [0x33363c,'Rack cabinet and doors (42U)','rack.42u-1200'],[0x8d9298,'Switched PDUs (power distribution)','pdu.3ph-63a'],
  [0xc3c7cc,'Slide rail kit','rail.slide'],[0x1b1c20,'Filler panels (1U)','blank.1u'],
  [0x4b5568,'Leaf switches (400 GbE, x2)','sw.leaf-400g'],[0x6a7488,'Management switch (1 GbE)','sw.mgmt-1g'],
  [0x77808f,'Storage and head nodes (SR650 V3)','sr650v3'],[0x5a6679,'Other GPU server nodes (SR675 V3)','sr675v3-8dw']];
const SERVER_KEYS=[
  [0xb7bcc3,'GPU server chassis (SR675 V3)','chassis.sr675v3'],[0xd4d7db,'Top cover','cover.sr675v3'],
  [0xc4bcab,'GPUs (H100 NVL, x8)','gpu.h100-nvl'],[0x1b1c20,'NVLink bridges','nvl.bridge-h100'],
  [0x9aa0a8,'CPUs (EPYC 9554, x2)','cpu.epyc-9554'],[0xc07a45,'CPU heat sinks','hs.cpu-sp5'],[0xd2ac52,'SP5 sockets','sock.sp5'],
  [0x24553f,'DDR5 memory modules (x24)','mem.ddr5-64g'],[0xc4532d,'NVMe SSDs (E1.S, x6)','ssd.e1s-7t68'],
  [0x2d3035,'Fans (80 mm dual rotor, x5)','fan.80-dual'],[0x6f7a88,'Fan cage','cage.fan'],[0x45484f,'CPU air baffle','duct.cpu'],
  [0xb4b8bd,'Power supplies (2600 W, x4)','psu.2600-ti'],[0x3a6fb5,'Network cards (ConnectX-7, x4)','nic.cx7-400'],
  [0x7d8a5a,'PCIe riser cage','riser.x16'],[0x5aa0a0,'OCP network adapter','nic.ocp-2x25'],[0xaab4c0,'M.2 boot adapter','m2.boot-2x960'],
  [0x1d3027,'System board','mb.sr675v3'],[0x2f6b4f,'GPU switch board (PCIe)','pcie.sw-board']];
const SI={chassis:0,cover:1,gpu:2,nvl:3,cpu:4,hs:5,sock:6,dimm:7,drive:8,fan:9,cage:10,duct:11,psu:12,nic:13,riser:14,ocp:15,boot:16,board:17,pcie:18};

/* the server that comes apart; parent is the model group, offset the number of rack keys before the server keys */
function buildServer(K,off,at,extraMoves){
  const k=name=>off+SI[name];
  const root=at.map(v=>v/1000), list=[];
  /* a server part: position in mm in the server's frame, moves as in teardown-3D */
  const P=(name,label,pos,moves,sep,build)=>{
    const q=K.part(k(name),{name:label,pos:[root[0]+pos[0]/1000,root[1]+pos[1]/1000,root[2]+pos[2]/1000],moves:(extraMoves||[]).concat(moves),sep},build,.001);
    q.userData.server=true; list.push(q); return q;
  };
  const sub=(parent,label,moves,build)=>K.part(parent.userData.k,{parent,name:label,moves},build,.001);

  P('chassis','Chassis',[0,0,0],[],0,b=>{
    b.boxB('steel',SW,2,SD,0,0,0);
    [-1,1].forEach(sx=>{ b.boxB('steel',1.2,SH-3.5,SD,sx*(SW/2-.6),2,0); b.boxB('bezel',17.3,SH,4,sx*(SW/2+8.65),0,SD/2+2); b.boxB('bezel',8,SH*.55,10,sx*(SW/2+8.65),SH*.22,SD/2+9); });
    b.boxB('steel',SW,8,2,0,SH-10,-SD/2+1);
    const perf=textured(hexPerf('#2a2c30','#060607',[8,6]),0x1a1c20,{metalness:.35});
    [-1,1].forEach(sx=>{ b.box('bezel',178,SH-8,1,sx*135,SH/2,SD/2-.2); b.plane(perf,178,SH-8,sx*135,SH/2,SD/2+.6); });
    b.boxB('bezel',92,12,3,0,0,SD/2); b.boxB('bezel',92,22,3,0,SH-24,SD/2);
    b.box(glow(0x1c3a22,0x37e05a),3,3,1.5,-(SW/2+8.65),SH*.78,SD/2+4.5);
    b.plane(textured(words(80,256,'#e0201b','#fff',[['',40,128]]),0xe0201b),12,38,SW/2+8.65,SH*.8,SD/2+4.2);
  });
  P('cover','Top cover',[0,SH-1.5,0],[{s:3,d:[0,.42,0],lag:.25},{s:4,d:[0,.3,-.25],fade:1}],2,b=>{
    b.boxB('alu',SW,1.5,SD,0,0,0);
    [-1,1].forEach(sx=>b.boxB('alu',1,8,SD,sx*(SW/2+.5),-6.5,0));
    b.boxB('sticker',170,.3,120,90,1.5,-SD/2+110); b.boxB('blue',46,5,26,0,1.5,-SD/2+60);
  });

  /* front: eight GPUs in two banks either side of the drive block */
  const GT=40, GH=111.15, GL=267.7, pitch=42, gap=62, x0=-(8*pitch+gap)/2, gz=ZF-GL/2, zA=ZF-GL-10, gx=[];
  P('pcie','GPU switch board',[0,2,(zA+ZF)/2],[],3,b=>{
    const L=ZF-zA; b.boxB('pcb',IW,2,L,0,0,0);
    for(let i=0;i<2;i++){ const z=-L/2+60+i*80; b.boxB('black',30,1.5,30,0,2,z); for(let f=0;f<9;f++) b.boxB('alu',.8,5,30,-14+f*3.5,3.5,z); }
  });
  for(let i=0;i<8;i++){
    const x=i<4?x0+pitch*(i+.5):x0+4*pitch+gap+pitch*(i-3.5); gx.push(x);
    const q=P('gpu',`GPU ${i+1} (H100 NVL)`,[x,8,gz],[{s:4,d:[0,.3,0],lag:i*.03},{s:5,d:[(i-3.5)*.05,.02,.08]}],3,null);
    sub(q,`GPU ${i+1}: board, die and memory`,[],b=>{
      const px=-GT/2+4.8;
      b.boxB('pcbDark',1.6,GH-6,GL-10,px,0,0); b.boxB('gold',1.7,7,89,px,-6,GL/2-140); b.box('black',1,GH-12,GL-24,-GT/2+1,GH/2,0);
      b.box('substrate',2,56,56,px+1.8,GH/2,10); b.box('die',1.2,30,27,px+3.4,GH/2,10);
      for(let j=0;j<6;j++) b.box('die',1.4,9,11,px+3.4,GH/2+(j%3-1)*12,10+(j<3?-21:21));
      b.boxB('black',7,8,20,px+4,GH-14,-GL/2+26);
      for(let j=0;j<10;j++) b.box('steelDark',2.4,4,3,px+2,10+(j%5)*18,-80+Math.floor(j/5)*160);
    });
    sub(q,`GPU ${i+1}: heat sink`,[{s:6,d:[0,.085,0],lag:i*.02}],b=>{
      const xa=-GT/2+7.5, w=GT/2-3-(xa+3);
      b.box('copper',3,70,190,xa+1.5,GH/2,10);
      for(let j=0;j<12;j++) b.box('alu',.6,GH-18,GL-40,xa+3.5+j*w/11,GH/2,0);
      [GH*.3,GH*.7].forEach(y=>b.cyl('copper',3,w,xa+3+w/2,y,-GL/2+40,'x',10));
    });
    sub(q,`GPU ${i+1}: shroud`,[{s:6,d:[0,.17,0],lag:i*.02}],b=>{
      b.box('shroud',1.2,GH,GL,GT/2-.6,GH/2,0); b.box('shroud',GT,1.2,GL,0,GH-.6,0); b.box('shroud',GT,1.2,GL,0,4,0);
      [-1,1].forEach(sz=>{ const z=sz*(GL/2-1); b.box('bezel',GT,8,2,0,GH-4,z); b.box('bezel',GT,8,2,0,8,z); b.box('bezel',4,GH,2,GT/2-2,GH/2,z); });
      b.plane(textured(words(512,128,'#c4bcab','#1b1c1e',[['NVIDIA',56,40],['H100 NVL',42,96]]),0xc4bcab),120,30,GT/2+.05,GH*.62,-GL*.18,0,PI/2);
    });
  }
  [0,2,4,6].forEach(i=>{
    const sp=((i-3.5)*.05+(i-2.5)*.05)/2;
    P('nvl',`NVLink bridges, GPUs ${i+1} and ${i+2}`,[(gx[i]+gx[i+1])/2,8+GH,gz],[{s:4,d:[0,.3,0],lag:i*.03},{s:5,d:[sp,.09,.08]},{s:6,d:[0,.2,0]}],3,b=>{
      const span=gx[i+1]-gx[i]+GT-6;
      for(let j=0;j<3;j++){ const z=-70+j*36; b.boxB('black',span,7,22,0,0,z); b.boxB('steelDark',span-8,.8,16,0,7,z); }
    });
  });
  for(let i=0;i<6;i++){
    const c=Math.floor(i/3), r=i%3;
    P('drive',`NVMe SSD ${i+1}`,[(c-.5)*18,10+r*35.5,ZF-118.75/2+8],[{s:4,d:[0,0,.24],lag:i*.04},{s:5,d:[(c-.5)*.03,r*.02,.05]}],3,b=>{
      b.boxB('alu',13,31.5,108.75,0,0,-5); for(let j=0;j<4;j++) b.boxB('steelDark',15,1.2,88.75,0,4+j*7.8,-10);
      b.boxB('terra',15,31.5,9,0,0,118.75/2-4.5); b.box(glow(0x1c3a22,0x37e05a),3,3,.8,0,26.5,118.75/2+.4);
    });
  }

  /* fan wall: five dual-rotor fans in their cage */
  const FW=80, FD=56, fz=zA-6-FD/2, zB=zA-12-FD-8, fp=IW/5;
  P('cage','Fan cage',[0,2,fz],[{s:5,d:[0,.1,0]}],3,b=>{
    b.boxB('steel',IW,2,FD+8,0,0,0); b.boxB('steel',IW,3,10,0,FW+18,FD/2);
    for(let i=0;i<=5;i++) b.boxB('steelDark',1.5,FW+18,FD+8,-IW/2+i*fp,0,0);
  });
  for(let i=0;i<5;i++){
    const q=P('fan',`Fan ${i+1}`,[-IW/2+fp*(i+.5),Math.max(10+FW/2,SH/2-3),fz],[{s:4,d:[0,.2,0],lag:i*.04},{s:5,d:[(i-2)*.035,0,0]}],3,b=>{
      const sh=new THREE.Shape(); sh.moveTo(-40,-40); sh.lineTo(40,-40); sh.lineTo(40,40); sh.lineTo(-40,40);
      const hole=new THREE.Path(); hole.absarc(0,0,37,0,PI*2,true); sh.holes.push(hole);
      b.add('plastic',new THREE.ExtrudeGeometry(sh,{depth:FD,bevelEnabled:false,curveSegments:24}),0,0,-FD/2);
      [PI/4,-PI/4].forEach(a=>b.box('plastic',3,FW-8,3,0,0,-FD/2+2,0,0,a));
      b.boxB('terra',34,6,14,0,FW/2,0);
    });
    /* rotors: their axle is the local y of a turned holder, so they spin about y */
    [[-FD/4,'front rotor',[]],[FD/4,'rear rotor',[{s:6,d:[0,0,.075]}]]].forEach(([z,n,moves])=>{
      const holder=sub(q,`Fan ${i+1}: ${n}`,moves,null), turn=new THREE.Group(), b=new Geo(), r=FW/2-5;
      b.cyl('plastic',15,14,0,0,z,'z',20);
      for(let j=0;j<7;j++){ const bl=new THREE.BoxGeometry(16,r-14,1.2); bl.translate(0,14+(r-14)/2,0); bl.rotateY(.55); bl.rotateZ(j/7*PI*2); b.add('steelDark',bl,0,0,z); }
      b.by.forEach(l=>l.forEach(geo=>geo.rotateX(-PI/2)));
      b.into(turn,.001); turn.userData.rotor=true; holder.rotation.x=PI/2; holder.add(turn);
    });
  }

  /* CPUs, sockets, heat sinks and memory on the system board */
  const len=133.35, zc=zB-len/2-4, slot=IW/2, zC=zc-len/2-8, slots=[];
  for(let c=0;c<2;c++){
    const cx=-IW/2+slot*(c+.5);
    P('sock',`SP5 socket ${c+1}`,[cx,5,zc],[],3,b=>{
      [[86,7,0,44.5],[86,7,0,-44.5],[7,96,39.5,0],[7,96,-39.5,0]].forEach(([a,d,x,z])=>b.boxB('black',a,7,d,x,0,z));
      b.boxB('gold',72,1,82,0,0,0);
    });
    P('cpu',`CPU ${c+1} (EPYC 9554)`,[cx,11,zc],[{s:6,d:[0,.12,0]}],4,b=>{
      b.boxB('substrate',72,1.6,75.4,0,0,0); b.boxB('die',64,4.4,63.4,0,1.6,0);
      b.plane(textured(words(256,256,'#a7adb4','#2a2c30',[['AMD EPYC',34,110],['9554',30,156]]),0xa7adb4,{metalness:.55,roughness:.3}),62,61,0,6.05,0,-PI/2);
    });
    P('hs',`CPU heat sink ${c+1}`,[cx,17,zc],[{s:5,d:[0,.2,0],lag:c*.08},{s:6,d:[0,.08,0]}],3,b=>{
      b.boxB('copper',90,8,95,0,0,0);
      for(let i=0;i<36;i++) b.boxB('alu',.5,72,115,-49+i*98/35,10,0);
      for(let i=0;i<4;i++) b.cyl('copper',3,80,-32+i*64/3,43,i%2?18:-18,'y',10);
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sz])=>b.cyl('blue',4,14,sx*44,8,sz*51.5,'y',12));
    });
    let j=0;
    [-1,1].forEach(s=>{ for(let n=0;n<6;n++,j++){
      const x=cx+s*(54+9*(n+.5)); slots.push(x);
      P('dimm',`Memory module ${c*12+j+1} (64 GB DDR5)`,[x,9,zc],[{s:5,d:[0,.12,0],lag:j/11*.3}],3,b=>{
        b.boxB('pcb',1.2,31.25,len,0,0,0); [-1,1].forEach(sx=>b.boxB('black',2.4,25,len-6,sx*2.55,4,0));
        b.boxB('gold',1.4,3.2,len-8,0,-.2,0); b.boxB('sticker',.2,12,40,3.85,10,20);
      });
    } });
  }
  P('duct','CPU air baffle',[0,5+7-1+6+86+2,(zB+zC)/2],[{s:4,d:[0,.32,0]},{s:5,d:[0,.12,0]}],3,b=>{
    const L=zB-zC, drop=100;
    b.boxB('plastic',IW,2,L,0,0,0); [-1,1].forEach(sx=>b.boxB('plastic',2,drop,L,sx*(IW/2-1),-drop,0));
    b.boxB('plastic',IW,2,12,0,-10,L/2-6); [-1,1].forEach(sx=>b.boxB('blue',22,6,14,sx*IW*.3,2,0));
  });

  /* rear: power supplies in the corners, network cards on the riser between them */
  for(let i=0;i<4;i++){
    const s=i%2?1:-1, lv=Math.floor(i/2), w=73.5, h=40, l=185;
    P('psu',`Power supply ${i+1} (2600 W)`,[s*(IW/2-w/2),4+lv*(h+2),-SD/2+l/2-4],[{s:4,d:[0,0,-.26],lag:i*.05},{s:5,d:[s*.06,lv*.03,0]}],3,b=>{
      const z=-l/2;
      b.boxB('psu',w,h,l,0,0,0); b.boxB('black',w,h,3,0,0,z-1.5); b.cyl('plastic',15,3.4,-w/2+22,h/2,z-2.2,'z',22);
      b.boxB('black',16,12,12,w/2-16,h/2-6,z-6); b.boxB('terra',8,h-8,14,w/2-6,4,z-7); b.boxB('sticker',w-12,.3,l*.5,0,h,10);
    });
  }
  const npitch=36, rl=175;
  P('riser','PCIe riser cage',[0,20,-SD/2+rl/2],[{s:4,d:[0,.24,0]},{s:5,d:[0,.14,0]}],3,b=>{
    const w=4*npitch+12, H=84;
    b.boxB('pcb',w-6,2,36,0,0,-rl/2+60); b.boxB('steel',w,1.5,rl,0,H-1.5,0);
    [-1,1].forEach(sx=>b.boxB('steel',1.5,H,rl,sx*(w/2-.75),0,0)); b.boxB('blue',26,6,14,0,H,rl/2-20);
  });
  for(let i=0;i<4;i++)
    P('nic',`Network card ${i+1} (ConnectX-7)`,[(i-1.5)*npitch,26,-SD/2+167.65/2+2],[{s:4,d:[0,.24,0]},{s:5,d:[(i-1.5)*.035,.01,-.06]}],3,b=>{
      const t=18,h=68.9,l=167.65,px=-t/2+3;
      b.boxB('pcb',1.6,h,l,px,0,0); b.boxB('gold',1.7,6,82,px,-6,10); b.box('black',9,42,50,px+5.5,h*.55,15);
      for(let j=0;j<6;j++) b.box('steelDark',9.4,1,50,px+5.5,h*.55-18+j*7.2,15);
      b.box('steel',14,18,52,px+7.5,h-14,-l/2+26); b.box('steel',t,h+10,1,0,h/2,-l/2-.5);
    });
  P('ocp','OCP network adapter',[0,5,-SD/2+115/2-2],[{s:4,d:[0,0,-.24]}],3,b=>{
    b.boxB('pcb',76,1.6,115,0,0,0); [-1,1].forEach(sx=>b.boxB('steel',15,10,46,sx*16,1.6,-34.5));
    b.boxB('black',24,6,24,0,1.6,20); b.boxB('steelDark',76,12,1,0,0,-58);
  });
  P('boot','M.2 boot adapter',[0,5,zC-10-55],[{s:5,d:[0,.16,0]}],3,b=>{
    b.boxB('pcb',42,1.6,110,0,0,0); [-1,1].forEach(sx=>b.boxB('pcbDark',18,1.2,80,sx*10,1.6,0)); b.boxB('alu',40,4,90,0,3,0);
  });
  P('board','System board',[0,3,(zB-SD/2)/2],[],3,b=>{
    const L=zB+SD/2, z0=zc-(zB-SD/2)/2;
    b.boxB('pcbDark',IW,2,L,0,0,0);
    slots.forEach(x=>{ b.boxB('black',6,7,len+6,x,2,z0); [-1,1].forEach(sz=>b.boxB('sticker',6,9,4,x,2,z0+sz*(len/2+4))); });
    for(let c=0;c<2;c++){ const cx=-IW/2+slot*(c+.5); for(let i=0;i<8;i++){ b.boxB('black',8,5,8,cx-42+i*12,2,z0-len/2-22); b.cyl('steelDark',3.5,8,cx-40+i*12,6,z0-len/2-34); } }
    b.boxB('black',14,1.5,14,-60,2,-L/2+70); b.boxB('steelDark',16,14,18,-112,2,-L/2+8);
  });
  return list;
}

/* run a pose over every part at level X; the opened part shows its own layers apart */
function poseParts(items,X,open){
  items.forEach(q=>{ poseAt(q,X); const sx=open===q?6:X; q.userData.subs.forEach(s=>poseAt(s,sx)); });
}

function rack(g){
  const keys=RACK_KEYS.concat(SERVER_KEYS), K=kit(g,keys), off=RACK_KEYS.length;
  const fade={s:3,fade:.86};
  const R=(k,name,o,build)=>K.part(k,Object.assign({name},o,{pos:o.pos&&o.pos.map(v=>v/1000),moves:(o.moves||[]).concat(fade)}),build,.001);
  R(0,'Rack frame',{until:3},b=>{
    [-1,1].forEach(sx=>[-1,1].forEach(sz=>{ b.boxB('rack',45,RH-PLINTH-40,45,sx*(RW/2-22.5),PLINTH,sz*(RD/2-22.5)); b.cyl('steelDark',14,24,sx*(RW/2-50),12,sz*(RD/2-60)); }));
    [PLINTH+20,RH-20].forEach(y=>{ [-1,1].forEach(sz=>b.box('rack',RW,40,45,0,y,sz*(RD/2-22.5))); [-1,1].forEach(sx=>b.box('rack',45,40,RD-90,sx*(RW/2-22.5),y,0)); });
    b.boxB('rack',RW,6,RD,0,RH-6,0); b.boxB('bezel',RW-12,PLINTH-24,RD-12,0,22,0);
    const eia=textured(canvasTex(32,96,c=>{ c.fillStyle='#9aa0a7'; c.fillRect(0,0,32,96); c.fillStyle='#0d0e10'; [10,42,74].forEach(y=>c.fillRect(10,y,12,12)); },[1,42]),0x9aa0a7,{metalness:.45,roughness:.45});
    [FRONT-15,FRONT-775].forEach(z=>[-1,1].forEach(sx=>{ b.boxB(eia,16,42*U,2,sx*233.3,PLINTH,z+15); b.boxB('steelDark',2,42*U,30,sx*241.3,PLINTH,z); }));
  });
  const perf=textured(hexPerf('#3a3d43','#0a0b0d',[22,70]),0x2b2d31,{metalness:.35});
  const badge=textured(words(256,80,'#e0201b','#fff',[['Lenovo',50,42]]),0xe0201b,{roughness:.5});
  [1,-1].forEach(s=>{
    const q=R(0,s>0?'Front door':'Rear door',{pos:[-s*RW/2,0,s*RD/2],until:3,moves:[{s:1,ry:-1.95,lag:s>0?0:.15}]},b=>{
      const x0=s>0?0:-RW, cx=x0+RW/2, z=s*12, hh=RH-PLINTH-20;
      b.box(perf,RW-60,hh-60,4,cx,PLINTH+hh/2,z);
      [[RW,30,cx,PLINTH+15],[RW,30,cx,PLINTH+hh-15],[30,hh,x0+15,PLINTH+hh/2],[30,hh,x0+RW-15,PLINTH+hh/2]].forEach(([w,h,x,y])=>b.box('rack',w,h,22,x,y,z));
      b.box('steel',14,220,14,s>0?x0+RW-15:x0+15,PLINTH+hh*.55,z+s*16);
      if(s>0) b.plane(badge,150,47,cx,PLINTH+hh-70,z+2.6);
    });
    q.userData.hinge=true;
  });
  [-1,1].forEach(s=>R(0,'Side panel',{pos:[s*RW/2,0,0],until:2,moves:[{s:1,d:[s*.55,0,0],fade:1,lag:.2}]},b=>b.boxB('rack',4,RH-PLINTH-30,RD-50,s*3,PLINTH,0)));
  [-1,1].forEach((s,i)=>R(1,`PDU, feed ${'AB'[i]}`,{pos:[s*(RW/2-45),PLINTH+60,-RD/2+120],sep:1,until:3},b=>{
    b.boxB('black',56,1760,100,0,0,0);
    for(let j=0;j<48;j++){ const big=j%4===3; b.box('plastic',3,big?22:15,big?26:20,-s*29,120+j*32,0); }
    b.box(glow(0x1c2a3a,0x4aa3ff),2,40,34,-s*29,1700,0);
  }));
  ['outer','middle','inner'].forEach((n,st)=>R(2,`Slide rail, ${n} stage`,{pos:[0,TY,FRONT-360],sep:2,until:3,moves:st?[{s:2,d:[0,0,st===1?.31:.62]}]:[]},b=>{
    const o=[7.5,4.5,1.5][st], hh=36-st*6;
    [-1,1].forEach(sx=>b.boxB(st===1?'steelDark':'steel',3,hh,720-st*20,sx*(SW/2+o),48-hh/2,-st*10));
  }));
  const used=[[42,1],[41,1],[40,1],[34,3],[30,3],[26,3],[22,3],[16,2],[13,2]];
  const free=[]; for(let u=1;u<=42;u++) if(!used.some(([a,n])=>u>=a&&u<a+n)) free.push(u);
  R(3,'Filler panels',{pos:[0,0,FRONT],sep:1,until:3},b=>free.forEach(u=>{ b.box('bezel',482.6,U-.8,2,0,uY(u)+U/2,1); [-1,1].forEach(sx=>b.cyl('steelDark',3,3,sx*233.3,uY(u)+U/2,3,'z',10)); }));
  const face=(label,ports,wide)=>textured(canvasTex(1024,100,(c,W,H)=>{
    c.fillStyle='#1b1d20'; c.fillRect(0,0,W,H);
    const per=Math.ceil(ports/2), pw=wide?30:15;
    for(let i=0;i<ports;i++){ const x=140+(i%per)*((W-260)/per), y=i<per?14:54; c.fillStyle=wide?'#9aa0a7':'#3a3d42'; c.fillRect(x,y,pw,30); c.fillStyle='#060607'; c.fillRect(x+3,y+5,pw-6,20); c.fillStyle='#38d158'; c.fillRect(x+pw-6,y-4,4,3); }
    c.fillStyle='#8b8f95'; c.font='600 18px Arial'; c.fillText(label,20,56);
  }),0x2a2d33,{roughness:.5});
  [[4,'Leaf switch A',42,700*.8,32,true],[4,'Leaf switch B',41,700*.8,32,true],[5,'Management switch',40,300,48,false]].forEach(([k,n,u,d,ports,wide])=>R(k,n,{pos:[0,uY(u),FRONT-d/2],sep:1,until:3},b=>{
    b.boxB('rack',440,43.6,d,0,0,0); b.boxB('bezel',482.6,43.6,3,0,0,d/2+1.5);
    b.plane(face(n.toUpperCase(),ports,wide),440,41.6,0,21.8,d/2+3.2);
  }));
  const drives=n=>textured(canvasTex(1024,200,(c,W,H)=>{
    c.fillStyle='#1b1d20'; c.fillRect(0,0,W,H);
    const bw=(W-120)/n;
    for(let i=0;i<n;i++){ const x=60+i*bw; c.fillStyle='#3a3d43'; c.fillRect(x+2,14,bw-4,H-28); c.fillStyle='#c4532d'; c.fillRect(x+4,H-40,bw-8,20); c.fillStyle='#38d158'; c.fillRect(x+bw/2-2,22,4,6); }
  }),0x2a2d33,{roughness:.5});
  [[6,'Storage node 1',16,86.5,764,24],[6,'Storage node 2',13,86.5,764,24],[7,'GPU node 1',34,SH,SD,6],[7,'GPU node 2',30,SH,SD,6],[7,'GPU node 3',26,SH,SD,6]].forEach(([k,n,u,h,d,count])=>
    R(k,n,{pos:[0,uY(u),FRONT-d/2],sep:1,until:3},b=>{
      b.boxB('steelDark',445,h,d,0,0,0); b.plane(drives(count),445,h-4,0,h/2,d/2+.6);
      [-1,1].forEach(sx=>b.boxB('bezel',17.3,h,3,sx*231,0,d/2+1.5));
    }));
  /* GPU node 4 is the one that comes apart: it slides out on the rails, then is carried clear */
  const server=buildServer(K,off,[0,TY,FRONT-SD/2],[{s:2,d:[0,0,.62]},{s:3,d:[0,0,.95]}]);
  K.seal();
  const cabinet=K.items.filter(q=>!q.userData.server);
  /* the closed cabinet, measured once: later the cabinet fades and must not collapse the frame */
  const whole=new THREE.Box3(); cabinet.filter(q=>!/Side panel|door/.test(q.userData.part)).forEach(q=>boxOf(q,whole));
  g.userData.items=K.items;
  g.userData.stages=['Rack','Doors open','Slide out','Lid off','Modules','Parts','Components'];
  g.userData.level=f=>f*6;
  g.userData.pose=(f,open)=>{
    const X=f*6; poseParts(K.items,X,open);
    const t=smooth((X-1.4)/1.6); if(!t) return whole.clone();
    const near=boxAll(server);
    return new THREE.Box3(whole.min.clone().lerp(near.min,t),whole.max.clone().lerp(near.max,t));
  };
  g.userData.angle=f=>{ const t=smooth((f*6-1.4)/1.6); return [.14+.48*t,-.58-.06*t]; };
  g.userData.fill=true;
  g.userData.pose(0);
  return keys.map(k=>k.slice());
}

function server(g){
  const K=kit(g,SERVER_KEYS), parts=buildServer(K,0,[0,0,0],[]);
  K.seal();
  g.userData.items=K.items;
  g.userData.level=f=>2+4*f;
  g.userData.pose=(f,open)=>{ poseParts(K.items,2+4*f,open); return boxAll(parts); };
  g.userData.angle=f=>[.52+.14*f,-.6];
  g.userData.pose(0);
  return SERVER_KEYS.map(k=>k.slice());
}

/* ================= the accelerator package: a stack that lifts apart ================= */
function accelerator(g){
  const keys=[[0x1b2433,'Logic die: the accelerator itself, made by TSMC'],[0x4f7cff,'HBM memory stacks, eight around the die'],[0x6b7c93,'Silicon interposer joining them (CoWoS)'],
    [0x2f9e6e,'Organic substrate with ABF film'],[0x9fb4c9,'Solder balls to the board'],[0x3a4256,'Stiffener ring: keeps the package from warping'],[0xc9a27a,'Heat spreader (lid) over a thermal interface layer']];
  const K=kit(g,keys);
  /* stage 1 lifts the lid, stage 2 the ring, stage 3 parts the layers, stage 4 spreads the memory */
  const up=(s,y,lag=0)=>({s,d:[0,y,0],lag});
  K.part(4,{name:'Solder balls',moves:[up(3,-.75)]},b=>{ for(let x=-1.82;x<=1.83;x+=.26) for(let z=-1.82;z<=1.83;z+=.26) b.ball('si',.075,x,-.17,z); });
  K.part(3,{name:'Organic substrate'},b=>{
    b.box('core',4,.1,4,0,-.02,0); b.box('abf',4,.05,4,0,.055,0); b.box('abf',4,.05,4,0,-.095,0);
    for(let i=0;i<22;i++){ const t=-1.6+i*.152; [[t,1.74],[t,-1.74],[1.74,t],[-1.74,t]].forEach(([x,z])=>{ b.box('amber',.06,.05,.09,x,.1,z); b.box('steel',.06,.052,.02,x,.1,z+.05); }); }
    [[-1.9,-1.9],[1.9,-1.9],[-1.9,1.9],[1.9,1.9]].forEach(([x,z])=>b.cyl('gold',.05,.01,x,.085,z,'y',20));
  });
  K.part(2,{name:'Silicon interposer',moves:[up(3,.55)]},b=>{
    b.box('si',3.0,.07,2.95,0,.145,0);
    for(let i=0;i<18;i++) b.box('gold',2.8,.004,.012,0,.182,-1.32+i*.155);
    for(let x=-.65;x<=.66;x+=.13) for(let z=-.65;z<=.66;z+=.13) b.ball('si',.022,x,.19,z);
  });
  const die=K.part(0,{name:'Logic die',moves:[up(3,1.25)],sep:1},b=>{
    b.box(mat('die',{color:0x2a3448}),1.5,.11,1.5,0,.265,0);
    const face=textured(canvasTex(256,256,c=>{ c.fillStyle='#1b2433'; c.fillRect(0,0,256,256); const col=['#33456b','#2b5566','#47386b','#2f4a5a']; for(let x=0;x<8;x++) for(let y=0;y<8;y++){ c.fillStyle=col[(x*3+y*5)%4]; c.fillRect(8+x*30,8+y*30,26,26); } }),0x1b2433,{metalness:.55,roughness:.2});
    b.plane(face,1.46,1.46,0,.321,0,-PI/2);
  });
  let n=0;
  [-1,1].forEach(side=>[-1.05,-.35,.35,1.05].forEach(x=>{
    n++;
    const q=K.part(1,{name:`HBM stack ${n}`,pos:[x,0,side*1.12],moves:[up(3,1.25),{s:4,d:[x*.22,0,side*.42]}],sep:1},null);
    K.part(1,{parent:q,name:`HBM ${n}: base die`,moves:[]},b=>b.box('hbmbase',.58,.05,.52,0,.205,0));
    for(let i=0;i<4;i++) K.part(1,{parent:q,name:`HBM ${n}: DRAM layer ${i+1}`,moves:[up(5,.14*(i+1))]},b=>{
      b.box(i%2?'dram2':'dram',.56,.036,.5,0,.253+i*.044,0);
      [-.16,0,.16].forEach(px=>b.cyl('copper',.012,.044,px,.253+i*.044,0,'y',8));
    });
  }));
  K.part(5,{name:'Stiffener ring',moves:[up(2,1.1),up(3,1.4)]},b=>{
    [1.84,-1.84].forEach(z=>b.box('rack',3.9,.17,.22,0,.165,z)); [1.84,-1.84].forEach(x=>b.box('rack',.22,.17,3.46,x,.165,0));
  });
  K.part(6,{name:'Heat spreader (lid)',moves:[up(1,1.7),up(3,1.5)]},b=>{
    b.box('tim',2.9,.04,2.85,0,.37,0);
    b.box('nickel',3.66,.13,3.66,0,.455,0);
    [1.76,-1.76].forEach(z=>b.box('nickel',3.66,.2,.14,0,.3,z)); [1.76,-1.76].forEach(x=>b.box('nickel',.14,.2,3.38,x,.3,0));
    b.plane(textured(words(512,512,'#c9b99a','#6b604c',[['ACCELERATOR PACKAGE',40,230],['SCHEMATIC',34,290]]),0xc9b99a,{metalness:.65,roughness:.3}),3.2,3.2,0,.522,0,-PI/2);
  });
  K.seal();
  g.userData.items=K.items;
  g.userData.level=f=>4*f;
  g.userData.pose=(f,open)=>{ K.items.forEach(q=>{ poseAt(q,4*f); q.userData.subs.forEach(s=>poseAt(s,open===q?5:4*f)); }); return boxAll(K.items); };
  g.userData.angle=f=>[.62-.28*f,-.62];
  g.userData.pose(0);
  return keys;
}

/* ================= the EUV scanner: panels open, then the modules part ================= */
function euv(g){
  const keys=[[0xff6b62,'Drive laser (sub-floor): CO2 laser that hits the tin droplets'],[0xf2c35b,'Source vessel: tin-plasma source making 13.5 nm light'],[0xe8eef6,'Illuminator: EUV mirror chain shaping light onto the mask'],
    [0x8a5be8,'Reticle stage: holds the mask face down'],[0x6fd3ff,'Projection optics: EUV mirrors imaging the mask onto the wafer'],[0x101826,'Dual wafer stage: one chuck measures while one exposes'],[0x4f7cff,'Light path'],[0x9fb4c9,'Wafer being printed']];
  const K=kit(g,keys), go=(d,lag=0)=>({s:2,d,lag}), open=(d,fade=1)=>({s:1,d,fade});
  const shell=(name,moves,build)=>K.part(null,{name,moves},build);
  /* enclosure: white panels on a frame; the front is glazed so the modules show */
  shell('Machine frame',[go([0,-.55,0])],b=>{
    b.box('granite',5.5,.14,2.0,.35,-1.2,0);
    [-2.35,-.2,1.95,3.05].forEach(x=>[-.96,.96].forEach(z=>b.box('steelDark',.09,2.62,.09,x,.18,z)));
    [-.96,.96].forEach(z=>b.box('steelDark',5.5,.09,.09,.35,1.5,z));
    for(let x=-2.2;x<3;x+=.6) b.cyl('steelDark',.07,.16,x,-1.34,.8,'y',12), b.cyl('steelDark',.07,.16,x,-1.34,-.8,'y',12);
  });
  shell('Rear panels',[open([0,0,-1.4],.9)],b=>{ [-1.28,.87,2.5].forEach((x,i)=>{ const w=i===2?1.05:2.1; b.box('white',w,2.55,.06,x,.18,-1.0); b.box('steel',w-.3,.05,.02,x,.9,-1.04); }); });
  shell('Top hood',[open([0,1.5,0])],b=>{ b.box('white',5.55,.2,2.05,.35,1.62,0); for(let x=-1.9;x<3;x+=1.2){ b.box('steelDark',.7,.14,1.2,x,1.79,0); b.cyl('steel',.12,.5,x,1.98,-.4,'y',16); } });
  shell('Front panels',[open([0,-.2,1.9])],b=>{
    const glass=mat('ice',{color:0xbfd8ea,transparent:true,opacity:.13,roughness:.05,metalness:.2,depthWrite:false});
    b.box(glass,5.4,2.3,.02,.35,.25,1.0);
    b.box('white',5.5,.42,.06,.35,-.93,1.0); b.box('white',5.5,.18,.06,.35,1.42,1.0);
    [-.2,1.95].forEach(x=>b.box('steel',.04,2.1,.03,x,.28,1.02));
    b.box('black',.42,.28,.05,2.75,.75,1.04); b.box(glow(0x1c3a22,0x37e05a),.05,.05,.05,2.62,.52,1.04);
  });
  K.part(0,{name:'Drive laser',moves:[go([-.3,-.9,0])]},b=>{
    for(let i=0;i<4;i++){ const x=-2.1+i*.72; b.box('red',.6,.34,.62,x,-1.66,0); for(let j=0;j<5;j++) b.box('steel',.05,.36,.64,x-.22+j*.11,-1.66,0); b.cyl('steelDark',.05,.5,x,-1.66,.42,'z',10); }
    b.cyl('copper',.05,2.5,-.99,-1.45,.18,'x',12); b.cyl('red',.07,1.1,-2.15,-.95,0,'y',14); b.box('granite',3.0,.08,.9,-1.02,-1.88,0);
  });
  K.part(1,{name:'Source vessel',moves:[go([-1.15,.05,0])]},b=>{
    b.add('amber',new THREE.SphereGeometry(.42,32,20,0,PI*2,0,PI*.72),-1.9,-.3,0);
    [[.43,-.3],[.3,.02]].forEach(([r,y])=>b.add('steel',new THREE.TorusGeometry(r,.035,10,40),-1.9,y,0,PI/2));
    b.cyl('steelDark',.09,.42,-1.9,.27,0); b.cyl('steel',.14,.1,-1.9,.5,0);
    b.add('mirror',new THREE.CylinderGeometry(.55,.24,.24,32,1,true),-2.35,-.3,0,0,0,PI/2);
    [0,1,2].forEach(i=>b.cyl('steelDark',.05,.5,-1.62,-.62,-.4+i*.4,'x',10));
    b.ball(glow(0x8fb8ff,0x6f8fff),.07,-1.9,-.3,.3);
  });
  K.part(2,{name:'Illuminator',moves:[go([-.55,.75,0],.1)]},b=>{
    [[-1.1,.5,-.9],[-.55,-.2,.9]].forEach(([x,y,r])=>{ b.add('mirror',new THREE.CylinderGeometry(.3,.3,.06,36),x,y,0,0,0,r); b.add('steelDark',new THREE.CylinderGeometry(.34,.34,.05,36),x-Math.sin(r)*-.06,y-Math.cos(r)*.06,0,0,0,r); b.box('steel',.07,.5,.07,x,y-.35,-.35); b.cyl('steel',.035,.36,x,y-.1,-.18,'z',10); });
    for(let i=0;i<9;i++) b.box('mirror',.07,.015,.07,-1.18+(i%3)*.08,.55+Math.floor(i/3)*.02,-.08+Math.floor(i/3)*.08,0,0,-.9);
  });
  K.part(3,{name:'Reticle stage',moves:[go([0,1.05,0],.2)]},b=>{
    b.box('granite',1.25,.12,1.15,.25,1.18,0); b.box('violet',.85,.1,.85,.25,1.06,0); b.box('black',.55,.05,.55,.25,.985,0); b.box('mirror',.42,.012,.42,.25,.955,0);
    [-.5,.5].forEach(z=>b.box('steel',1.45,.05,.07,.25,1.12,z)); [-.38,.38].forEach(x=>b.box('amber',.16,.09,.16,.25+x,1.27,.3));
  });
  K.part(4,{name:'Projection optics',moves:[go([.65,.45,0],.3)]},b=>{
    [[.85,.35],[.45,.05],[1.15,-.1],[.7,-.4]].forEach(([x,y],i)=>{ const r=(i%2?-1:1)*.7; b.add('mirror',new THREE.CylinderGeometry(.28,.28,.05,36),x,y,0,0,0,r); b.add('ice',new THREE.TorusGeometry(.29,.025,8,36),x,y,0,PI/2,r,0); });
    const casing=mat('ice',{transparent:true,opacity:.16,side:THREE.DoubleSide,depthWrite:false});
    b.add(casing,new THREE.CylinderGeometry(.66,.66,1.15,40,1,true),.8,-.02,0);
    [.57,-.6].forEach(y=>b.add('steel',new THREE.TorusGeometry(.66,.045,10,48),.8,y,0,PI/2));
    [0,1,2,3].forEach(i=>{ const a=i/4*PI*2+PI/4; b.cyl('steelDark',.03,1.17,.8+Math.cos(a)*.66,-.02,Math.sin(a)*.66,'y',8); });
  });
  K.part(5,{name:'Dual wafer stage',moves:[go([.7,-.5,0],.15)]},b=>{
    b.box('granite',2.4,.16,1.45,1.9,-1.05,0);
    [1.3,2.45].forEach(x=>{ b.box('black',.98,.1,1.05,x,-.92,0); b.cyl('steelDark',.48,.04,x,-.855,0,'y',40); b.box('amber',.12,.08,1.1,x-.52,-.94,0); });
    [-.66,.66].forEach(z=>b.box('copper',2.35,.04,.06,1.9,-.95,z));
  });
  K.part(7,{name:'Wafer being printed',moves:[go([.7,.05,.35],.15)]},b=>{
    b.cyl('si',.45,.025,1.3,-.825,0,'y',64);
    const dm=['dram','dram2','violet'].map(k=>mat(k)); let i=0;
    for(let x=-.4;x<=.41;x+=.095) for(let z=-.4;z<=.41;z+=.095) if(Math.hypot(x,z)<.41) b.box(dm[i++%3],.08,.008,.08,1.3+x,-.808,z);
  });
  K.part(6,{name:'Light path',moves:[{s:1,fade:1}]},b=>{
    const pts=[[-1.9,-.3],[-1.1,.5],[-.55,-.2],[.25,.96],[.85,.35],[.45,.05],[1.15,-.1],[.7,-.4],[1.3,-.82]], beam=glow(0x8fb8ff,0x6f8fff);
    for(let i=0;i<pts.length-1;i++){ const dx=pts[i+1][0]-pts[i][0], dy=pts[i+1][1]-pts[i][1]; b.add(beam,new THREE.CylinderGeometry(.014,.014,Math.hypot(dx,dy),8),pts[i][0]+dx/2,pts[i][1]+dy/2,0,0,0,-Math.atan2(dx,dy)); }
  });
  K.seal();
  g.userData.items=K.items;
  g.userData.level=f=>3*f;
  g.userData.pose=f=>{ K.items.forEach(q=>poseAt(q,3*f)); return boxAll(K.items); };
  g.userData.angle=f=>[.24+.08*f,-.45];
  g.userData.fill=true;
  g.userData.pose(0);
  return keys;
}

const api={rack,server,package:accelerator,euv,RACK_KEYS,SERVER_KEYS};
if(typeof module!=='undefined'&&module.exports) module.exports=api;
if(typeof window!=='undefined') window.HwModels=api;
})();
