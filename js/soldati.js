'use strict';
// SOLDATI: armi e corredo del Quattrocento, pose per tipo d'arma, fendenti, colpi ricevuti e cadute
const SPARO=new Set(['xbow','karch','pirgun']),MIRA_=new Set(['xbow','karch','pirgun','archer','pavis','bandarch']),PICCA=new Set(['spear','kspear']),LANCIA=new Set(['knight','kknight','strad']);
const armaDi=k=>MIRA_.has(k)?'m':PICCA.has(k)?'p':LANCIA.has(k)?'l':U[k].siege?'c':'t';
// ---- corredo: ogni pezzo si aggiunge al busto
const spallacci=(c='#c3ccd3')=>g=>{for(const q of[-1,1]){g.ball(q*.106,.366,0,.047,.036,.05,c,9,8,5);g.ell(q*.112,.335,0,.042,.045,.046,.049,.012,8,P.gd)}},
 gorgiera=g=>{g.ell(0,.372,0,.07,.056,.05,.05,.03,10,'#b4bec7');g.ell(0,.368,0,.074,.06,.07,.056,.01,10,P.gd)},
 scarselle=c=>g=>{for(const q of[-1,1])for(let i=0;i<2;i++)g.quad([q*.05-.034,.12-i*.0+(i?0:.035),.082+i*.006],[q*.05+.034,.12+(i?0:.035),.082+i*.006],[q*.046+.03,.16+(i?0:.035),.078],[q*.046-.03,.16+(i?0:.035),.078],i?'#8f9aa3':c||'#b4bec7',9)},
 daga=g=>{g.seg([-.1,.22,-.01],[-.125,.09,-.075],.012,.008,'#3a251a',9,5);g.seg([-.1,.22,-.01],[-.092,.262,.012],.008,.008,P.gd,9,5);g.box(-.1,.222,-.008,.03,.008,.01,P.gd,9)},
 bandoliera=g=>{let p=null;for(let i=0;i<=6;i++){const t=i/6,q=[.075-.15*t,.36-.13*t,.07+.022*Math.sin(t*Math.PI)];if(p)g.seg(p,q,.0085,.0085,'#5a3620',9,4);p=q;if(i>0&&i<6){g.cyl(q[0],q[1]-.05,q[2]+.012,.01,.012,.034,6,i%2?'#8a5a2c':'#a8713a',9);g.ball(q[0],q[1]-.014,q[2]+.012,.009,.007,.009,P.gd,9,5,3)}}g.seg([.105,.235,-.02],[.125,.17,.03],.02,.006,'#d9c79a',9,6)},
 faretra=g=>{g.push(.09,.13,-.03,0,1,.25,-.18);g.box(0,0,0,.055,.12,.036,'#6b4326',9);for(const x of[-.016,0,.016])for(const z of[-.007,.009]){g.cyl(x,.12,z,.0035,.0035,.045,4,'#d9c79a',9);g.box(x,.15,z,.01,.02,.003,'#b5301c',9)}g.pop()},
 zaino=g=>{g.ball(0,.27,-.095,.06,.065,.04,'#8a6a42',9,8,5);g.seg([-.06,.325,-.1],[.06,.325,-.1],.02,.02,'#b9a37a',9,6)},
 fascia=c=>g=>{g.ell(0,.215,0,.092,.072,.09,.07,.035,10,c);g.quad([-.105,.1,.02],[-.075,.1,.045],[-.075,.225,.055],[-.095,.225,.035],c,9);g.quad([-.075,.1,.045],[-.105,.1,.02],[-.095,.225,.035],[-.075,.225,.055],c,9)},
 piuma=c=>g=>{g.seg([.03,.55,-.03],[.05,.625,-.06],.014,.024,c,9,6);g.seg([.05,.625,-.06],[.04,.655,-.13],.024,.016,c,9,6);g.seg([.04,.655,-.13],[.02,.62,-.175],.016,.003,c,9,5)},
 barda=()=>g=>{const B=KU.b||BAN,m=FMET[B.m][1];for(const q of[-1,1]){g.push(q*.137,.3,-.03,q*Math.PI/2,1);charge(g,B.e,0,0,.004,.075,B.p?'#241a12':m,B.p?m:banCol(B));g.pop()}},
 pennone=()=>g=>{const B=KU.b||BAN,c=banCol(B),m=FMET[B.m][1],y=.52,z=.86;for(const s of[1,-1]){const q=(a,b)=>s>0?[a,b]:[b,a];const A=[.128,y+.012,z],D=[.128,y-.09,z-.02],C=[.128,y-.03,z-.24];s>0?g.tri(A,D,C,c,9):g.tri(D,A,C,c,9);const e=[.1285*1,y-.022,z-.008];}g.box(.128,y-.062,z-.09,.004,.024,.13,m,9)};
const pic=(g,X,Z)=>{g.cyl(X,-.12,Z,.0095,.008,1.5,6,'#8a6238',9);g.cyl(X,1.38,Z,.013,.013,.05,6,P.gd,9);g.cyl(X,1.42,Z,.02,0,.15,4,'#e3e9ee',9,0)};
// seconda tinta della livrea: il campo se è chiaro, altrimenti il colore del simbolo
const tinta2=b=>b.c>=8?banCol(b):FMET[b.m][1];
// i soldati regolari sono gli stessi per il giocatore, per i regni e per le città: cambiano colori e stemma
const esercito=(col,ban)=>{const st=f=>g=>{const B=ban||BAN,c=col||P.lap,a=KU.b;KU.b=B;try{f(g,c,tinta2(B))}finally{KU.b=a}};return{
 spear:st((g,c,d)=>man(g,{c,arm:c,hose:[c,d],petto:1,tab:c,hat:morion,h:'none',w:'thr',tool:pic,extra:cat2(spallacci(),scarselle(),daga,piuma(c))})),
 sword:st((g,c,d)=>man(g,{c,plate:1,tab:c,h:'pot',w:'sword',s:'kite',sc:c,cape:c,plume:c,extra:cat2(spallacci('#d3dbe1'),gorgiera,scarselle('#c3ccd3'))})),
 archer:st((g,c,d)=>man(g,{c:'#7a5a38',arm:c,hose:[d,c],tab:c,hat:plumeHat(c,[d]),w:'xbow',extra:cat2(faretra,daga)})),
 xbow:st((g,c,d)=>man(g,{c,arm:c,hose:[d,c],hat:morion,w:'gun',extra:cat2(slash(c,d),bandoliera,piuma(c))})),
 knight:st((g,c,d)=>{horseG(g,0,0,0,'#d8d0c2',1.15,c);barda()(g);man(g,{y:.24,ride:1,plate:1,c,tab:c,cape:c,h:'pot',plume:c,w:'lance',s:'kite',sc:c,extra:cat2(spallacci('#d3dbe1'),gorgiera)});pennone()(g)})}};
const cat2=(...F)=>g=>{for(const f of F)f(g)};
{const E=esercito();Object.assign(UM,E,{
 militia:g=>man(g,{c:'#8c7a52',arm:'#e2d6b8',h:'cap',hc:P.lap,tool:halb,w:'sp',belt:P.lap,extra:cat2(zaino,fascia(P.lap))}),
 halb:g=>man(g,{c:P.lap,arm:'#efe6d0',hose:[tinta2(BAN),P.lap],petto:1,tab:P.lap,hat:morion,h:'none',w:'tl',tool:alab,beard:'#4a3222',extra:cat2(slash(P.lap,'#efe6d0'),scarselle(),daga,piuma(P.lap))}),
 guard:g=>man(g,{c:P.lap,plate:1,tab:P.lap,hat:morion,h:'none',cape:'#a32a2a',w:'tl',tool:alab,beard:'#3a2a20',extra:cat2(spallacci('#d9b44a'),gorgiera,scarselle('#d9b44a'),piuma('#a32a2a'))}),
 pavis:g=>man(g,{c:P.lap,arm:'#efe6d0',petto:1,hose:['#efe6d0',P.lap],h:'hel',w:'xbow',extra:cat2(g=>{ // il pavese porta lo stemma e resta appoggiato davanti
   g.limb=0;g.push(-.02,.0,.2,0,1,-.08);g.box(0,.02,0,.27,.42,.018,'#7d6a4f',9);insegnaB(g,BAN,QU,([u,v],z)=>[u*.125,.23+v*.2,.0105+z],9);charge(g,BAN.e,0,.24,.014,.09,BAN.p?'#241a12':FMET[BAN.m][1],BAN.p?FMET[BAN.m][1]:banCol(BAN));g.pop();g.limb=7},faretra)}),
 strad:g=>{horseG(g,0,0,0,'#6b4a30',1.12);man(g,{y:.24,ride:1,c:P.lap,arm:'#efe6d0',petto:1,trim:P.gd,cape:P.lap,hat:g=>{g.ell(0,.49,0,.066,.07,.04,.042,.12,10,'#5a2a1a');g.ball(0,.615,0,.02,.03,.02,P.gd,9,6,4)},beard:'#2e211a',w:'lance',extra:cat2(fascia('#d9b44a'),daga)});pennone()(g)},
 bandit:g=>man(g,{c:'#5c4a35',arm:'#8a7a5c',hat:plumeHat('#3f3a30',['#7a5a3a']),w:'sp',tool:scim,beard:'#2e211a',cape:'#4a3a2c',extra:cat2(fascia('#8c1f16'),daga)}),
 bandarch:g=>man(g,{c:'#4d5637',h:'hood',hc:'#3a4428',w:'xbow',extra:cat2(faretra,daga)}),
 barb:g=>man(g,{c:'#d8a43a',arm:'#d8a43a',hose:['#b5301c','#d8a43a'],petto:1,trim:'#b5301c',hat:plumeHat('#b5301c',[P.wh,'#d8a43a']),w:'sp',tool:halb,beard:'#8a5a2c',extra:cat2(slash('#d8a43a','#b5301c'),daga)}),
 brute:g=>man(g,{c:'#2f6b5a',arm:'#2f6b5a',hose:['#d8a43a','#2f6b5a'],trim:P.gd,hat:plumeHat('#1f1b18',['#d8402b',P.wh]),w:'sp',tool:zwei,beard:'#8a3a1c',big:1.3,extra:cat2(slash('#2f6b5a','#efe6d0'),gorgiera,scarselle('#8f9aa3'))}),
 viking:g=>man(g,{c:'#2f6b7a',arm:'#efe6d0',leg:'#efe6d0',trim:P.gd,belt:'#b5301c',hat:turban(P.wh),w:'sp',tool:scim,s:'round',sc:'#2f6b4a',beard:'#1c1512',sk:'#c08a62',extra:cat2(fascia('#b5301c'),daga)}),
 pirgun:g=>man(g,{c:'#4a3a5a',arm:'#efe6d0',belt:'#d8a43a',hat:plumeHat('#1f1b1d',['#8c1f16']),w:'gun',beard:'#4a2c1a',cape:'#2a2427',extra:cat2(bandoliera,fascia('#b5301c'))})})}
const FKU={kspear:'spear',ksword:'sword',karch:'xbow',kknight:'knight'};
{const R0=regniUM;regniUM=function(){R0();for(let i=0;i<3;i++){const E=esercito(REALMS[i].c,RBAN[i]);for(const k in FKU)UM[k+'_'+i]=E[FKU[k]]}}}
const citUM0=citUM;
function citArmi(i){if(UM['kspear_c'+i]?.nv)return;citUM0(i);const E=esercito(CITD[i].c,citB(i));for(const k in FKU)UM[k+'_c'+i]=E[FKU[k]];UM['kspear_c'+i].nv=1}
{const E=esercito('#7a2f8f',{c:6,m:1,p:0,e:4});for(const k in FKU)UM[k]=E[FKU[k]]}
citUM=citArmi;regniUM();
// ---- scie dei fendenti: archi luminosi che svaniscono in un attimo
const FEN=[],fendM=(()=>{const g=new THREE.BufferGeometry(),p=[],c=[],n=12;const P0=(i,r)=>{const a=-1.25+i/n*2.5;return[Math.sin(a)*r,0,Math.cos(a)*r]};for(let i=0;i<n;i++){const f=i/n,F=(i+1)/n,a=P0(i,.42+.1*(1-f)),b=P0(i,.6),A=P0(i+1,.42+.1*(1-F)),B=P0(i+1,.6);for(const[q,k]of[[a,f*.15],[b,f],[B,F],[a,f*.15],[B,F],[A,F*.15]]){p.push(...q);c.push(k*k,k*k,k*k)}}g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(p),3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(c),3));const m=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}),48);m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(144),3);m.frustumCulled=false;m.renderOrder=5;m.count=0;sc.add(m);return m})();
const bulM=(()=>{const g=new Geo();g.ao=0;g.box(0,0,0,.016,.016,.42,'#ffd98a',10);const m=new THREE.InstancedMesh(g.build(),new THREE.MeshBasicMaterial({color:'#ffe9b0'}),60);m.frustumCulled=false;sc.add(m);return m})();
function fendente(u){if(FEN.length<48&&armaDi(u.k)==='t'&&vicino(u.x,u.z,34))FEN.push({u,v:u.gv||0,t:0})}
function drawFend(dt){let n=0;for(let i=FEN.length;i--;){const f=FEN[i];f.t+=dt*Math.max(.0,SPD)*5;if(f.t>=1||f.u.dead){FEN.splice(i,1);continue}const u=f.u,s=(U[u.k].big||1)*1.06*(.8+f.t*.3);dm.position.set(u.x+Math.sin(u.ry)*.1,uY(u)+.36*s,u.z+Math.cos(u.ry)*.1);dm.rotation.set(f.v===0?0:f.v===1?.35:-.2,u.ry+(f.v===2?-1:1)*(.9-f.t*1.5),f.v===0?1.35:f.v===1?.5:-.45,'YXZ');dm.scale.set(f.v===2?-s:s,s,s);dm.updateMatrix();fendM.setMatrixAt(n,dm.matrix);const k=(1-f.t)*(1-f.t)*.5;fendM.instanceColor.setXYZ(n,k,k*.96,k*.86);n++}fendM.count=n;fendM.instanceMatrix.needsUpdate=fendM.instanceColor.needsUpdate=true;dm.scale.setScalar(1)}
// ---- pose
const lis=t=>t*t*(3-2*t),POSA=new Float32Array(9);
const inMischia=u=>u.t&&!u.t.dead&&!u.mv||u.bt&&!u.bt.dead&&!u.mv;
drawSol=function(u,dt,T,cata){const k=U[u.k],q=POSA;q.fill(0);const sp=Math.max(0,SPD),vis=vicino(u.x,u.z,60);u.hi=Math.max(0,(u.hi||0)-dt*3.4*sp);let px=u.x,pz=u.z,y=uY(u)+.02,rx=0,amp=u.mv?.95:0,at=0;const s=1.08,a=u.at,A=armaDi(u.k),big=k.big||1,sn=Math.sin(u.ry),cs=Math.cos(u.ry),av=(l,d)=>{px+=sn*l;pz+=cs*l;if(d){px+=cs*d;pz-=sn*d}};
  if(cata){at=a*1.5;av(-a*a*.2);if(a>.55)y+=Math.sin(a*30)*.008;putU(u.rk||u.k,px,y,pz,u.ry,u.ph,amp,at,s,0);return}
  const eng=!!inMischia(u)||a>0,w=!u.mv&&eng&&u.cd<.34&&a<=.02?lis(1-Math.max(0,u.cd)/.34):0; // caricamento prima del colpo
  u.gu=lerp(u.gu||0,eng?1:0,Math.min(1,dt*7*Math.max(1,sp)));const g=u.gu,osc=Math.sin(T*3.1+u.id*1.7),v=u.gv||0;
  // a scende da 1 a 0: primo quinto l'affondo, poi il ritorno in guardia
  const hit=a>.78?lis((1-a)/.22):a>0?lis(a/.78):0,pre=a>.78?1-hit:w;
  if(A==='t'){q[6]=g*.55;q[3]=g*.07;q[4]=g*(.55+osc*.06);
    if(v===0){q[0]=-.25*g-1.75*pre+1.35*hit;q[5]=.18*pre-.1*hit;q[2]=.28*pre-.34*hit;q[3]+=-.1*pre+.26*hit}
    else if(v===1){q[0]=-.2*g-.5*pre+1.1*hit;q[5]=1.05*pre-1.15*hit;q[2]=.62*pre-.62*hit;q[3]+=.14*hit}
    else{q[0]=-.2*g-.35*pre+1.0*hit;q[5]=-.95*pre+.95*hit;q[2]=-.55*pre+.5*hit;q[3]+=.12*hit}
    q[4]*=1-.5*hit;av(-.05*pre+(k.cav?.26:.17)*hit)}
  else if(A==='p'){const ab=u.mv&&u.t?.8:g;q[0]=1.36*ab;q[1]=-.07*pre+.17*hit;q[6]=ab*.8;q[3]=.16*ab-.06*pre+.14*hit;q[2]=.34*ab+.12*pre-.3*hit;av(-.07*pre+.2*hit)}
  else if(A==='l'){q[1]=-.08*pre+.24*hit;q[3]=.1*g+.18*hit;q[4]=g*.6;av(-.1*pre+.34*hit);if(hit>0)rx=-.1*Math.sin(hit*3.14)}
  else{const ri=a>.8?1:a>0?a/.8:0;q[0]=-.62*(1-g)*(1-(u.mv?.15:0))-.3*ri*ri+(g*osc*.012);q[1]=-.07*ri;q[2]=.3*g;q[3]=.1*g-.14*ri;q[6]=.65*g;av(-.05*ri*ri);
    if(g>.5&&!SPARO.has(u.k)&&u.cd>k.cd*.3&&a<=0){const r=Math.sin((1-u.cd/k.cd)*9);q[0]+=.5;q[3]+=.22+r*.05}} // il balestriere si china a ricaricare
  if(eng&&!hit)av(osc*.018,Math.sin(T*1.9+u.id)*.03*g);
  // colpo ricevuto: torsione e arretramento, chi ha lo scudo lo alza
  if(u.hi>0){const h=Math.sin(Math.min(1,u.hi)*Math.PI*.5)*u.hi,d=u.hv||1;q[2]+=d*.55*h;q[3]-=.34*h;q[7]+=d*.16*h;q[4]+=1.1*h;q[0]-=.3*h;av(-.06*h);y+=.02*h}
  if(u.mv){const cor=u.t&&!u.flee?1.2:1;amp*=cor;y+=Math.abs(Math.sin(u.ph))*(k.cav?.07:.024);if(!k.cav)q[3]+=.05*cor;if(k.cav){rx+=Math.sin(u.ph*2)*.055;q[3]+=.08;if(sp&&vis&&Math.random()<dt*7)puff(u.x-sn*.4,uY(u)+.05,u.z-cs*.4,2,.5)}else if(sp&&vis&&u.t&&Math.random()<dt*1.5)puff(u.x,uY(u)+.03,u.z,2,.28)}
  else if(!eng){if(!u.foe&&S.time<S.cheer){const f=Math.abs(Math.sin(T*5.4+u.id));y+=f*.09;q[0]=A==='p'?-.1:A==='m'?-.8:-.9-f*.5;q[3]=-.1;q[7]=Math.sin(T*2.7+u.id)*.08}else{const r=Math.sin(T*1.5+u.id);q[3]+=r*.012;q[2]+=Math.sin(T*.37+u.id*2)*.12;q[7]+=Math.sin(T*.29+u.id)*.025;y+=r*.003}}
  putU(u.rk||u.k,px,y,pz,u.ry,u.ph,amp,at,s*(u.k==='capo'?1.05:1),rx,q)};
// ---- cadute: indietro, in avanti sulle ginocchia o di fianco, secondo da dove arriva il colpo
function cade(t){const by=t.hb,cav=U[t.k].cav,d=by?Math.atan2(t.x-by.x,t.z-by.z):t.ry+Math.PI,r=Math.random();return{k:t.rk||t.k,x:t.x,z:t.z,y:uY(t),ry:t.ry,t:0,cav,v:cav?2:r<.5?0:r<.8?1:2,l:Math.random()<.5?-1:1,dx:Math.sin(d),dz:Math.cos(d),f:.16+Math.random()*.2,id:Math.random()*9,s:U[t.k].siege}}
function drawMorto(d){const q=POSA;q.fill(0);const t=Math.min(1,d.t/(d.cav?.75:.55)),e=t*t*(1.6-.6*t),rim=d.t<1.1&&t>=1?Math.max(0,Math.sin((d.t-(d.cav?.75:.55))*9))*.05*(1.1-d.t):0,gi=hAt(d.x,d.z),l=d.f*Math.sin(Math.min(1,d.t/.7)*Math.PI/2),x=d.x+d.dx*l,z=d.z+d.dz*l,giu=Math.max(0,d.t-7)*.1;
  if(d.s){putU(d.k,d.x,gi+.03-giu*2,d.z,d.ry,0,0,-1.2*e,1,.12*e);return}
  let rx=0,y=gi+.05;q[0]=-.9*Math.sin(t*3.1)-.3*e;q[2]=d.l*.5*e;q[4]=.4*Math.sin(t*3);
  if(d.v===0){rx=-1.5*e+rim;q[3]=-.25*Math.sin(t*3.1)}else if(d.v===1){const g=lis(Math.min(1,d.t/.3)),c=lis(clamp((d.t-.28)/.4,0,1));y-=.1*g*(1-c);q[6]=.9*g;rx=.3*g+1.2*c-rim;q[3]=.35*g*(1-c)}else{q[8]=d.l*(d.cav?1.45:1.5)*e-d.l*rim;q[7]=.2*Math.sin(t*3)*d.l;if(d.cav)y+=.1*e}
  if(!d.pf&&t>=1){d.pf=1;for(let i=0;i<(d.cav?6:3);i++)puff(x+(Math.random()-.5)*.5,gi+.05,z+(Math.random()-.5)*.5,2,d.cav?.7:.42)}
  putU(d.k,x,y-giu,z,d.ry,d.id,0,0,1.06,rx,q)}
