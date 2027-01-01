'use strict';
// BATTAGLIE NAVALI: le navi si affiancano, scaricano la bordata, si rompono a poco a poco e infine affondano
const NAB={p:[],r:[],g:[],s:[],T:0};
const nbR=n=>(Math.random()-.5)*n, nbE=x=>{x=clamp(x,0,1);return x*x*(3-2*x)}, nbG=a=>{while(a>Math.PI)a-=6.2832;while(a<-Math.PI)a+=6.2832;return a};
const NBL={0:.64,1:1.12,2:.64,3:.46,4:.7,5:.74,6:1.42}, NBH={...NBL,1:.43,6:.62}, nbVk=s=>s.sb?sbVk(s):s.own===undefined?s.t in NAVI?NAVI[s.t].vk:2:s.vk??0, nbCol=s=>s.sb?sbCol(s):s.own===undefined?s.t in NAVI?P.lap:'#1f1b1d':nemC(s);
const nbMx=s=>s.t in NAVI?NAVI[s.t].hp:s.mx||260, nbAcqua=(x,z)=>inb(Math.floor(x),Math.floor(z))&&W.T[ix(Math.floor(x),Math.floor(z))]===0;
// ---- manovra: ci si porta di fianco al bersaglio, sul lato libero più vicino
function nbPosto(s,t,l,q){const lat=NBL[nbVk(s)]+NBL[nbVk(t)]+.8,a=Math.sin(t.ry),c=Math.cos(t.ry),x=t.x+c*lat*l-a*q,z=t.z-a*lat*l-c*q;for(const k of[-1.5,0,1.5])if(!nbAcqua(x+a*k,z+c*k))return null;return[x,z]}
function nbManovra(s,t,v,dt,L){
  if(s.lt!==t.id||S.time>(s.ltT||0)){const l0=(s.x-t.x)*Math.cos(t.ry)-(s.z-t.z)*Math.sin(t.ry)>=0?1:-1,via=L.filter(o=>o!==s&&o.lt===t.id&&o.nbT>S.time-1),ok=(l,q)=>!via.some(o=>o.lato===l&&Math.abs((o.lq||0)-q)<3)&&nbPosto(s,t,l,q);s.lt=t.id;s.ltT=S.time+4;const o=[[l0,0],[-l0,0],[l0,3.9],[-l0,3.9],[l0,-3.9]].find(q=>ok(...q));s.lato=o?o[0]:0;s.lq=o?o[1]:0}
  // si avanza solo di prua, al più con un lieve scarroccio: chi deve tornare indietro vira, chi è avanti rallenta e aspetta
  s.nbT=S.time;const g=s.lato&&nbPosto(s,t,s.lato,s.lq);let tx=0,tz=0;if(t.nbx!==undefined&&dt>0){tx=(t.x-t.nbx)/dt;tz=(t.z-t.nbz)/dt;if(Math.hypot(tx,tz)>9)tx=tz=0}const tv=Math.hypot(tx,tz),h=tv>.35||Math.abs(nbG(t.ry-s.ry))<1.6?t.ry:t.ry+Math.PI;let w=h;
  if(g){const dx=g[0]-s.x,dz=g[1]-s.z,d=Math.hypot(dx,dz),e=Math.sin(s.ry),c=Math.cos(s.ry),av=dx*e+dz*c,la=dx*c-dz*e,an=Math.abs(nbG(Math.atan2(dx,dz)-s.ry));if(d>2.6||d>1.1&&an<1.15)w=Math.atan2(dx,dz);
    const ve=clamp((tx*e+tz*c)+(d>2.6&&an>1.2?v*.45:av*.95),0,v)*(d>2.6?clamp(Math.cos(nbG(w-s.ry))+.35,.28,1):1);s.v=lerp(s.v||0,ve,Math.min(1,dt*2.2));const sc=d<3.2?clamp(la*.6,-.5,.5):0;let x=s.x+(e*s.v+c*sc)*dt,z=s.z+(c*s.v-e*sc)*dt;
    const q=Math.hypot(x-t.x,z-t.z)||1,m=NBL[nbVk(s)]+NBL[nbVk(t)]+.35;if(q<m){x+=(x-t.x)/q*Math.min(m-q,dt*1.2);z+=(z-t.z)/q*Math.min(m-q,dt*1.2)}
    if(nbAcqua(x,z)){s.x=x;s.z=z}else s.v=0;s.fia=Math.abs(la)<.9&&Math.abs(av)<2.3&&Math.abs(nbG(h-s.ry))<.4}
  else{s.fia=0;s.v=(s.v||0)*Math.max(0,1-dt)}
  const q=nbG(w-s.ry),gi=clamp(q*1.8,-1,1);s.ry+=gi*Math.min(1,dt*1.25);s.inc=lerp(s.inc||0,-gi*.13,Math.min(1,dt*1.5))}
function nbTick(dt){const L=S.fl.concat(S.pir,S.nem||[],S.sb||[]),di=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
  for(const s of S.fl){s.aff=0;const v=NAVI[s.t];if(s.dock!==null||!v.gun)continue;let t=s.tgt?bers(s.tgt):null;if(!t&&s.caccia&&s.go===null&&s.hp>v.hp*.35)t=bersagli().filter(p=>(!p.sb||p.st==='mare')&&di(p,s)<7.5).sort((a,b)=>di(a,s)-di(b,s))[0];if(!t||di(s,t)>8.5)continue;s.p=null;s.go=null;s.aff=t.id;nbManovra(s,t,shV(s)*1.05,dt,L)}
  for(const n of S.nem||[]){const m=n.g&&n.tg&&S.fl.find(f=>f.id===n.tg);if(!m||m.dock!==null||di(n,m)>7.5)continue;n.p=null;if(m.aff!==n.id)nbManovra(n,m,2.3*SPK(),dt,L)}
  for(const p of S.pir){if(p.st==='raid'||p.fug)continue;const a=p.abb>S.time&&S.fl.find(f=>f.id===p.abT);if(a&&a.dock===null&&di(a,p)<7){p.p=null;nbManovra(p,a,2.6*SPK(),dt,L);continue}
    if(p.st==='chase'){const m=S.fl.find(f=>f.id===p.tg);if(m&&m.dock===null&&di(m,p)<4.5){p.p=null;nbManovra(p,m,2.9*SPK(),dt,L);if(p.fia&&di(m,p)>=2.4)boardShip(p,m)}continue}
    if(p.ira>S.time&&S.fl.some(f=>f.aff===p.id))p.p=null}
  for(const s of L){s.nbx=s.x;s.nbz=s.z}}
{const P0=pirTick;pirTick=function(dt){P0(dt);nbTick(dt)};const S0=shipTick;shipTick=function(dt){const V=S.fl.filter(s=>s.aff&&!s.p).map(s=>[s,s.v,s.inc]);S0(dt);for(const[s,v,i]of V){s.v=v;s.inc=i}};const I0=insegui;insegui=function(s){const t=bers(s.tgt);if(t&&Math.hypot(t.x-s.x,t.z-s.z)<8){s.p=null;s.go=null;return}I0(s)};
 const B0=boardShip;boardShip=function(s,m){s.abb=S.time+6;s.abT=m.id;bordata(s,m,4);if(NAVI[m.t]?.gun)bordata(m,s,5,.5);B0(s,m)}}
// ---- la bordata: i pezzi sparano uno dopo l'altro dalla fiancata rivolta al nemico
function bordata(a,b,n=3,at=0){if(!PLAY&&!S.demo||!vicino(a.x,a.z,90))return;const nave=a.ry!==undefined&&a.hp!==undefined,k=nave?nbVk(a):0,c=Math.cos(a.ry||0),e=Math.sin(a.ry||0),l=(b.x-a.x)*c-(b.z-a.z)*e>=0?1:-1,bn=b.ry!==undefined&&b.hp!==undefined&&!b.hx,lu=[1,1.1,1,.7,1.45,.8,1.25][k];
  for(let i=0;i<n;i++){const o=n>1?(i/(n-1)-.5)*2*lu:nbR(1.2),q=nave?NBH[k]:0;NAB.p.push({t:-at-i*.11-Math.random()*.05,x:a.x+c*q*l+e*o,y:a.y0??(nave?k===6?.6:.38:1),z:a.z-e*q*l+c*o,a:nave?a:null,l,b:bn?b:null,X:b.x+(bn?Math.sin(b.ry)*nbR(1.8):nbR(1.2)),Z:b.z+(bn?Math.cos(b.ry)*nbR(1.8):nbR(1.2)),no:bn&&Math.random()<.22})}}
function nbSchegge(x,y,z,n,f=1,c=0){for(let i=0;i<n;i++){if(NAB.r.length>=170)NAB.r.shift();const A=Math.random()*6.283,v=(.4+Math.random()*1.3)*f;NAB.r.push({x:x+nbR(.3),y,z:z+nbR(.3),vx:Math.cos(A)*v,vy:1.2+Math.random()*1.9*f,vz:Math.sin(A)*v,a:nbR(6),b:nbR(6),wa:nbR(9),wb:nbR(9),t:0,d:3+Math.random()*3,k:c,s:.55+Math.random()*.7})}}
function nbSpruzzo(x,z,f=1){for(let i=0;i<5;i++)puff(x+nbR(.22),.05+i*.12*f,z+nbR(.22),3,(.95-i*.1)*f)}
// ---- geometrie: taglio dei triangoli con un piano, scafi forati, alberi spezzati, scafo in due tronconi
const NBZ={0:[-.48,.86,1.0,.05],1:[-.05,1.9,.66,.62],2:[-.48,.86,1.0,.05],3:[-.2,1.45,.85,.3],4:[-.36,1.04,1.16,.1],5:[-.5,.98,1.0,.08],6:[-.6,.72,.76,-.05]}, NBK={0:.35,1:.1,2:.35,3:.0,4:.4,5:.4,6:.3};
function nbTri(g){const A=g.attributes,N=Object.keys(A),n=A.position.count/3,o=[];for(let i=0;i<n;i++){const t=[];for(let j=0;j<3;j++){const v={};for(const k of N){const q=A[k],s=q.itemSize;v[k]=Array.from(q.array.subarray((i*3+j)*s,(i*3+j+1)*s))}t.push(v)}o.push(t)}return o}
function nbGeo(T,src){const g=new THREE.BufferGeometry();for(const k in src.attributes){const s=src.attributes[k].itemSize,a=new Float32Array(T.length*3*s);let i=0;for(const t of T)for(const v of t)for(let j=0;j<s;j++)a[i++]=v[k][j];g.setAttribute(k,new THREE.BufferAttribute(a,s))}return g}
function nbTaglia(T,as,h){const su=[],giu=[],mix=(a,b,f)=>{const o={};for(const k in a)o[k]=a[k].map((v,i)=>v+(b[k][i]-v)*f);o.aM&&(o.aM=a.aM);return o};
  for(const t of T){const d=t.map(v=>v.position[as]-h);if(d[0]>=0&&d[1]>=0&&d[2]>=0){su.push(t);continue}if(d[0]<=0&&d[1]<=0&&d[2]<=0){giu.push(t);continue}const a=[],b=[];for(let i=0;i<3;i++){const j=(i+1)%3;(d[i]>=0?a:b).push(t[i]);if(d[i]>=0!==d[j]>=0){const m=mix(t[i],t[j],d[i]/(d[i]-d[j]));a.push(m);b.push(m)}}for(const[p,o]of[[a,su],[b,giu]])for(let i=1;i<p.length-1;i++)o.push([p[0],p[i],p[i+1]])}return[su,giu]}
const nbC={};
function nbPezzi(vk,col){const K='p'+vk+col;if(nbC[K])return nbC[K];const mk=f=>{const g=new Geo();f(g);return g.build()},seg=Geo.prototype.seg,src=mk(g=>{g.noremi=1;g.seg=function(a,b,r,...q){return r<.01?this:seg.call(this,a,b,r,...q)};shipG(g,vk,col)}),[z0,z1,y,zm]=NBZ[vk]||NBZ[0],zk=NBK[vk]??.2,w=NBH[vk]*.82;
  let cen=[],re=[];for(const t of nbTri(src)){const z=(t[0].position[2]+t[1].position[2]+t[2].position[2])/3;(z>z0&&z<z1?cen:re).push(t)}
  let[rig,ba]=nbTaglia(cen,1,y);re=re.concat(ba);
  // vele stracciate: qualche riquadro manca, davanti e dietro insieme
  const buca=(T,q)=>T.filter(t=>{const p=t.map(v=>v.position),m=t[0].aM?.[0],u=[1,0,2].map(k=>p[1][k]-p[0][k]),v=[1,0,2].map(k=>p[2][k]-p[0][k]),ar=Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]),cy=Math.round((p[0][1]+p[1][1]+p[2][1])*6),cx=Math.round((p[0][0]+p[1][0]+p[2][0])*4),cz=vk===1||vk===3||vk===6?Math.round((p[0][2]+p[1][2]+p[2][2])*3):0;return!(m===9&&ar>.008&&cy>15&&hsh(cx*3+cz*7+2,cy)<q)});
  const fori=(n,sd)=>mk(g=>{for(let i=0;i<n;i++){const s=i%2?1:-1,z=-1+hsh(i,sd)*1.7,yy=.08+hsh(i+5,sd)*.22,x=s*(NBH[vk]*.93-Math.abs(z)*.05);g.blob(x,yy,z,.07,.1+hsh(i,3)*.06,.13+hsh(i,4)*.08,'#120c09',9,i+1);for(let q=0;q<4;q++){g.push(x+s*.05,yy+(q%2?.08:-.06),z+(q<2?-.13:.13),0,1,nbF(i,q)*.9,s*.3);g.box(0,0,0,.025,.13,.045,q%2?'#c08a52':'#8a5a34',3);g.pop()}}});
  const unis=(...L)=>{const T=L.flatMap(q=>Array.isArray(q)?q:nbTri(q));return nbGeo(T,src)},m4=new THREE.Matrix4();
  // albero maestro abbattuto fuori bordo
  const giu=nbGeo(buca(rig,.42),src);giu.applyMatrix4(m4.makeTranslation(0,-y,-zm));giu.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(.25,.35,-1.32,'YXZ')));giu.applyMatrix4(new THREE.Matrix4().makeTranslation(.1,y-.05,zm));
  const taglio=mk(g=>{for(const s of[0,1]){const q=s?-1:1;g.push(0,0,zk,s?Math.PI:0);for(let i=0;i<9;i++){const x=(i/8-.5)*2*w,h=Math.sqrt(Math.max(0,1-(x/w)**2))*.42+.1;g.box(x,.42-h,-.02,w*.26,h,.05,'#1a110c',9);if(i%2===0||hsh(i,s)<.6)g.box(x,.05+hsh(i,s+2)*.3,-.1-hsh(i,s+7)*.16,w*.2,.06,.3,i%2?'#b07c48':'#7d5230',3)}g.pop()}});
  const tt=nbTri(taglio),lim=t=>(t[0].position[2]+t[1].position[2]+t[2].position[2])/3>=zk,f2=nbTri(fori(7,9)),[pr,po]=nbTaglia(buca(re,.3).concat(f2),2,zk);
  // le facce del taglio guardano l'una la poppa e l'altra la prua
  const meta=tt.length/2,tPr=tt.slice(0,meta),tPo=tt.slice(meta);
  return nbC[K]={d1:unis(buca(re.concat(rig),.16),fori(3,4)),d2:unis(buca(re,.3),giu,fori(6,9)),rig:nbGeo(buca(rig,.3),src),prua:nbGeo(pr.concat(tPr),src),poppa:nbGeo(po.concat(tPo),src),y,zm,zk}}
const nbF=(a,b)=>hsh(a*7+b,b+3)*2-1;
// ---- naufragio
function naufragio(s){const vk=nbVk(s),col=nbCol(s);for(let i=0;i<NAB.p.length;i++)if(NAB.p[i].b===s)NAB.p[i].b=null;if(!G3.sc||!vicino(s.x,s.z,110)){nbSpruzzo(s.x,s.z,2);return}
  const P=nbPezzi(vk,col),g=new THREE.Group(),pz=(geo,y,z)=>{const h=new THREE.Group(),m=new THREE.Mesh(geo,mat3);m.castShadow=true;h.position.set(0,y,z);m.position.set(0,-y,-z);h.add(m);h.y0=y;h.z0=z;g.add(h);return h};
  if(NAB.g.length>7)nbVia(NAB.g.shift());g.rotation.order='YXZ';g.position.set(s.x,0,s.z);g.rotation.y=s.ry;G3.sc.add(g);const sch=new THREE.Mesh(nbDisco(),nbSchM());sch.renderOrder=3;G3.sc.add(sch);
  NAB.g.push({g,sch,x:s.x,z:s.z,ry:s.ry,t:-.3,k:vk,z2:P.zk,due:vk!==3&&Math.random()<.68,l:s.nbl||(Math.random()<.5?1:-1),pr:pz(P.prua,0,P.zk),po:pz(P.poppa,0,P.zk),ri:pz(P.rig,P.y,P.zm),b:0});sfx('boom',s.x,s.z)}
let nbD=null,nbTx=null;const nbDisco=()=>nbD||(nbD=new THREE.PlaneGeometry(2.3,2.3).rotateX(-Math.PI/2));
// schiuma: tanti fiocchi sfumati, più fitti verso il bordo
const nbSchT=()=>{if(nbTx)return nbTx;const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');for(let i=0;i<620;i++){const a=hsh(i,1)*6.2832,q=hsh(i,2),r=q<.3?hsh(i,5)*58:58+Math.pow(hsh(i,3),1.6)*58*(.72+.28*Math.sin(a*3+1)*Math.sin(a*5)),R=3+hsh(i,4)*13,X=128+Math.cos(a)*r,Y=128+Math.sin(a)*r,g=x.createRadialGradient(X,Y,0,X,Y,R),o=(q<.3?.13:.3)*(1-Math.max(0,r-78)/48);g.addColorStop(0,`rgba(255,255,255,${Math.max(0,o)})`);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(X-R,Y-R,R*2,R*2)}return nbTx=new THREE.CanvasTexture(c)};
const nbSchM=()=>new THREE.MeshBasicMaterial({color:'#f2fafd',map:nbSchT(),transparent:true,opacity:0,depthWrite:false});
function nbVia(w){G3.sc.remove(w.g);G3.sc.remove(w.sch);w.sch.material.dispose()}
function nbAffonda(w,dt){w.t+=dt;const t=w.t,T=NAB.T;if(t>13)return false;const c=Math.cos(w.ry),e=Math.sin(w.ry),pt=(x,z)=>[w.x+c*x+e*z,w.z-e*x+c*z];
  if(t>0&&!w.b){w.b=1;for(let i=0;i<14;i++){const[x,z]=pt(nbR(.9),w.z2+nbR(1.6));puff(x,.35+Math.random()*.8,z,1,1.7);puff(x,.5+Math.random(),z,0,1.5)}nbSchegge(w.x,.6,w.z,w.k===4?28:20,1.25);for(let i=0;i<4;i++)nbSchegge(w.x+nbR(1),.6,w.z+nbR(1),1,.8,1);sfx('boom',w.x,w.z);sfx('legno',w.x,w.z)}
  if(t>1.7&&w.b===1){w.b=2;const[x,z]=pt(w.l*1.6,0);for(let i=0;i<4;i++)nbSpruzzo(x+nbR(1.2),z+nbR(1.2),1.4);nbSchegge(x,.1,z,5,.7);sfx('caduta',w.x,w.z)}
  const q=Math.max(0,t),o=Math.sin(T*1.5)*.03,ab=Math.pow(Math.min(1,q/1.7),2.2);let yp,ys;
  if(w.due){const a=nbE((q-.5)/5.5),b=nbE((q-1.3)/6.5);yp=-Math.pow(Math.max(0,q-2)/8,1.7)*4.6-a*.12;ys=-Math.pow(Math.max(0,q-3.4)/8,1.7)*5-b*.12;w.pr.rotation.set(-a*1.02,a*.16,w.l*a*.3);w.pr.position.set(0,yp+o,w.z2+a*.5);w.po.rotation.set(b*.9,-b*.14,-w.l*b*.42);w.po.position.set(0,ys+o,w.z2-b*.55)}
  else{const a=nbE((q-.4)/6.5),b=nbE((q-2.5)/7);yp=ys=-Math.pow(Math.max(0,q-2.8)/8.5,1.8)*4.8-a*.1;for(const h of[w.pr,w.po]){h.rotation.set(b*.5,0,-w.l*a*1.15);h.position.set(0,yp+o,w.z2);h.rotation.order='YXZ'}}
  w.ri.rotation.set(.12*ab,.2*ab,-w.l*(ab*1.5+Math.sin(Math.min(1,Math.max(0,q-1.7)/.9)*Math.PI)*-.09));w.ri.position.set(w.l*ab*.25,w.ri.y0-ab*.5-Math.pow(Math.max(0,q-3.2)/7,1.5)*3.4,w.ri.z0);
  // fuoco e fumo finché lo scafo è fuori dall'acqua, poi bolle e schiuma
  if(dt>0&&t>0){const k=dt*60;if(t<4.5&&Math.random()<.5*k){const[x,z]=pt(nbR(.8),nbR(2.4)),y=Math.max(.15,.5+yp);puff(x,y,z,1,1.1+Math.random()*.6);if(Math.random()<.55)puff(x,y+.4,z,0,1.8)}if(t>1.2&&t<11&&Math.random()<.42*k){const[x,z]=pt(nbR(1.5),nbR(3.2));puff(x,.04,z,3,.8)}}
  const f=nbE((t-.8)/3)*(1-nbE((t-8.5)/4.5)),r=.9+nbE((t-.5)/8)*1.9;w.sch.visible=f>.01;w.sch.material.opacity=f*.9;w.sch.position.set(w.x,.07,w.z);w.sch.rotation.y=w.ry+t*.08;w.sch.scale.set(r*.95,1,r*1.35);return true}
// ---- disegno: palle, schegge e relitti a galla, navi che rollano, fumano e bruciano
let nbPal=null,nbAss=null,nbBar=null;const nbO=new THREE.Object3D();
function nbDraw(T){const dt=Math.min(.1,NAB.dt||0)*SPD;NAB.dt=0;NAB.T=T;
  if(!nbPal){const L=c=>new THREE.MeshLambertMaterial({color:c});nbPal=new THREE.InstancedMesh(new THREE.SphereGeometry(.07,7,5),L('#1b1a1c'),90);nbAss=new THREE.InstancedMesh(new THREE.BoxGeometry(.06,.028,.27),L('#4a2c18'),170);nbBar=new THREE.InstancedMesh(new THREE.CylinderGeometry(.09,.09,.24,9),L('#4d2d17'),60);for(const m of[nbPal,nbAss,nbBar]){m.frustumCulled=false;m.castShadow=m!==nbPal}}
  if(nbPal.parent!==G3.sc)for(const m of[nbPal,nbAss,nbBar])G3.sc.add(m);
  const mette=(m,i)=>{nbO.updateMatrix();m.setMatrixAt(i,nbO.matrix)};let n=0;
  NAB.p=NAB.p.filter(p=>{const t0=p.t;p.t+=dt;if(p.t<0)return true;if(t0<=0&&!p.v){p.v=1;const dx=p.X-p.x,dz=p.Z-p.z,d=Math.hypot(dx,dz)||1;p.d=Math.max(.16,d/15);if(p.no){p.X+=dx/d*(1.2+Math.random()*1.5)}for(let i=0;i<2;i++)puff(p.x+dx/d*(.15+i*.2),p.y,p.z+dz/d*(.15+i*.2),1,.75);for(let i=0;i<3;i++)puff(p.x+dx/d*(.2+i*.28),p.y+.05,p.z+dz/d*(.2+i*.28),0,.75+i*.2);if(p.a)p.a.rol=clamp((p.a.rol||0)+p.l*.016,-.16,.16);sfx('cannone',p.x,p.z)}
    const f=p.t/p.d;if(f<1){if(n<90){nbO.position.set(lerp(p.x,p.X,f),lerp(p.y,p.no?0:.38,f)+Math.sin(f*Math.PI)*p.d*.55,lerp(p.z,p.Z,f));nbO.rotation.set(0,0,0);nbO.scale.setScalar(1);mette(nbPal,n++)}return true}
    if(p.no)nbSpruzzo(p.X,p.Z,1.1);else{puff(p.X,.45,p.Z,1,.8);puff(p.X,.5,p.Z,2,.9);if(p.b){nbSchegge(p.X,.5,p.Z,2+Math.floor(Math.random()*3),.75);const c=Math.cos(p.b.ry),e=Math.sin(p.b.ry),l=(p.x-p.b.x)*c-(p.z-p.b.z)*e>0?1:-1;p.b.rol=clamp((p.b.rol||0)+l*.03,-.2,.2);p.b.nbl=-l;sfx('legno',p.X,p.Z)}}return false});
  nbPal.count=n;nbPal.instanceMatrix.needsUpdate=true;
  let a=0,b=0;NAB.r=NAB.r.filter(r=>{r.t+=dt;if(r.y>.03||r.vy>0){r.vy-=5.2*dt;r.x+=r.vx*dt;r.y+=r.vy*dt;r.z+=r.vz*dt;r.a+=r.wa*dt;r.b+=r.wb*dt;if(r.y<=.03&&r.vy<0){if(hAt(r.x,r.z)>0)return false;r.y=.02;r.vy=0;r.t=0;r.gal=1;if(Math.random()<.5)puff(r.x,.05,r.z,3,.45)}}else if(r.gal){const k=Math.max(0,1-dt*1.2);r.vx*=k;r.vz*=k;r.x+=(r.vx+.03)*dt;r.z+=r.vz*dt;r.a=lerp(r.a,Math.round(r.a/Math.PI)*Math.PI+Math.sin(T*1.7+r.x*3)*.12,Math.min(1,dt*4));if(r.t>r.d*3)return false}
    const giu=r.gal?clamp((r.t-r.d*2.4)/(r.d*.6),0,1):0;nbO.position.set(r.x,r.y+(r.gal?Math.sin(T*1.6+r.z*2)*.02-giu*.35:0),r.z);nbO.rotation.set(r.a+(r.k?Math.PI/2:0),r.b,0);nbO.scale.setScalar(r.s*(r.k?1.1:1));if(r.k?b<60:a<170)mette(r.k?nbBar:nbAss,r.k?b++:a++);return true});
  nbAss.count=a;nbBar.count=b;nbAss.instanceMatrix.needsUpdate=nbBar.instanceMatrix.needsUpdate=true;
  NAB.g=NAB.g.filter(w=>nbAffonda(w,dt)||(nbVia(w),false));
  for(const s of S.fl.concat(S.pir,S.nem||[],S.sb||[])){if(!s.m)continue;const h=s.hp/nbMx(s),l=h<.34?2:h<.68?1:0;if((s.nbd||0)!==l||s.nbm!==s.m){if(l&&!vicino(s.x,s.z,110))continue;s.nbd=l;s.nbm=s.m;s.m.geometry=l?nbPezzi(nbVk(s),nbCol(s))['d'+l]:shipGeo(nbVk(s),nbCol(s))}
    if(s.rol){s.rvl=(s.rvl||0)-s.rol*16*dt;s.rvl*=Math.max(0,1-dt*1.9);s.rol+=s.rvl*dt;if(Math.abs(s.rol)+Math.abs(s.rvl)<.002)s.rol=s.rvl=0;s.m.rotation.z+=s.rol}
    if(l===2){s.m.rotation.z-=.07;s.m.position.y-=.05}if(!(s.t in NAVI)&&s.inc)s.m.rotation.z+=s.inc*(s.nbT>S.time-1?1:0);
    if(l&&dt>0&&vicino(s.x,s.z,80)){const k=dt*60,c=Math.cos(s.ry),e=Math.sin(s.ry),x=nbR(.7),z=nbR(1.8),X=s.x+c*x+e*z,Z=s.z-e*x+c*z;if(Math.random()<(l===2?.16:.05)*k)puff(X,.6,Z,0,1.1+l*.25);if(l===2&&s.dock===undefined||l===2&&s.dock===null){if(Math.random()<.2*k)puff(X,.45,Z,1,.95)}}
    if(s.fia&&s.nbT>S.time-.5&&dt>0&&Math.random()<dt*2.2){const o=S.fl.concat(S.pir,S.nem||[],S.sb||[]).find(q=>q.id===s.lt);if(o){const[u,v]=Math.random()<.5?[s,o]:[o,s],e=nbR(1.8),x=u.x+Math.sin(u.ry)*e,z=u.z+Math.cos(u.ry)*e;puff(x+(v.x-x)*.15,.75,z+(v.z-z)*.15,1,.4);puff(x+(v.x-x)*.2,.8,z+(v.z-z)*.2,0,.5);sfx('sparo',x,z,.6)}}}}
{const G0=drawGuerra;drawGuerra=function(dt,T){NAB.dt=dt;G0(dt,T)};const D0=drawPirates;drawPirates=function(T){D0(T);nbDraw(T)};const C0=clearFx;clearFx=function(){C0();NAB.p=[];NAB.r=[];for(const w of NAB.g)nbVia(w);NAB.g=[]}}
