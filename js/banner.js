// Araldica: colore del feudo e stendardo. Le figure sono poligoni usati sia nel disegno 2D sia sugli scudi in 3D.
const FCOL=[['Blu','#2a52b0'],['Rosso','#b3261e'],['Verde','#3f7a2f'],['Nero','#2e2c33'],['Arancio','#cf6a1f'],['Azzurro','#3a96bf'],['Magenta','#a93a78'],['Bruno','#6e4526'],['Bianco','#f4f1e8'],['Oro','#e3ae34']];
const FMET=[['Bianco','#f4f1e8'],['Giallo','#edc04a'],['Rosso','#c0281f'],['Nero','#2b2930'],['Blu','#2a52b0']];
const FCAMPO=['Pieno','Partito','Troncato','Banda','Inquartato','Fascia','Pali','Croce','Bande','Bande scaccate','Fasciato','Croce col capo']; // le ultime tre servono solo alle città
const FNO=8,FLEO=9,FBIS=10; // posti di Nessuna, Leone alato e Biscione
const rc4=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]], mir=L=>L.concat(L.map(p=>p.map(([x,y])=>[-x,y]).reverse()));
// curva morbida a larghezza variabile, spezzata in quadrilateri: punti [x,y,larghezza]
const nastro=(P0,n=4)=>{const L=[],k=P0.length;for(let i=0;i<k-1;i++){const a=P0[Math.max(0,i-1)],b=P0[i],c=P0[i+1],d=P0[Math.min(k-1,i+2)];for(let j=i?1:0;j<=n;j++){const t=j/n;L.push([0,1,2].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t)))}}
  const S=L.map((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=Math.max(.01,p[2])/2;return[[p[0]-dy/l*w,p[1]+dx/l*w],[p[0]+dy/l*w,p[1]-dx/l*w]]});return S.slice(1).map((s,i)=>[S[i][0],S[i][1],s[1],s[0]])};
const ovale=(x,y,a,b,n=12)=>[Array.from({length:n},(_,i)=>[x+Math.cos(i/n*Math.PI*2)*a,y+Math.sin(i/n*Math.PI*2)*b])];
const raggi=(x,y,r,R,n)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2,w=Math.PI/n*1.1;return[[x+Math.cos(a-w)*r,y+Math.sin(a-w)*r],[x+Math.cos(a+w)*r,y+Math.sin(a+w)*r],[x+Math.cos(a)*R,y+Math.sin(a)*R]]});
const EMB=[
 ['Croce',[rc4(-.17,-1,.17,1),rc4(-.68,.12,-.17,.46),rc4(.17,.12,.68,.46)]],
 ['Torre',[rc4(-.48,-.75,.48,.35),rc4(-.66,-.98,.66,-.75),rc4(-.64,.35,.64,.6),rc4(-.64,.6,-.36,.9),rc4(-.14,.6,.14,.9),rc4(.36,.6,.64,.9)],[rc4(-.15,-.75,.15,-.25),rc4(-.09,-.02,.09,.2)]],
 ['Giglio',[[[0,1],[-.24,.42],[-.12,-.18],[.12,-.18],[.24,.42]],...mir([[[.14,-.18],[.5,.02],[.56,.52],[.3,.36]],[[.56,.52],[.5,.02],[.72,.06],[.86,.3],[.78,.5]]]),rc4(-.46,-.36,.46,-.2),[[-.13,-.36],[0,-.98],[.13,-.36]],...mir([[[.16,-.36],[.28,-.66],[.54,-.72],[.4,-.36]]])]],
 ['Stella',[Array.from({length:10},(_,i)=>{const a=Math.PI/2+i*Math.PI/5,r=i%2?.4:1;return[Math.cos(a)*r,Math.sin(a)*r]})]],
 ['Corona',[rc4(-.8,-.72,.8,-.36),[[-.8,-.3],[-.18,-.3],[-.88,.5]],[[-.46,-.3],[.46,-.3],[0,.72]],[[.18,-.3],[.8,-.3],[.88,.5]],...[[-.88,.6],[0,.84],[.88,.6]].map(([x,y])=>[[x-.12,y],[x,y-.12],[x+.12,y],[x,y+.12]])]],
 ['Albero',[rc4(-.12,-1,.12,-.45),[[-.72,-.5],[.72,-.5],[0,.2]],[[-.56,-.06],[.56,-.06],[0,.6]],[[-.4,.36],[.4,.36],[0,1]]]],
 ['Ancora',[rc4(-.09,-.85,.09,.55),rc4(-.46,.26,.46,.42),[[-.2,.75],[-.1,.56],[.1,.56],[.2,.75],[.1,.95],[-.1,.95]],...mir([[[0,-1],[.58,-.76],[.48,-.54],[0,-.74]],[[.58,-.76],[.92,-.3],[.66,-.18],[.48,-.54]]])],[[[-.09,.75],[-.04,.67],[.04,.67],[.09,.75],[.04,.83],[-.04,.83]]]],
 ['Aquila',[[[0,-.62],[.15,-.4],[.2,.2],[.1,.55],[-.1,.55],[-.2,.2],[-.15,-.4]],[[-.13,.72],[-.08,.56],[.1,.56],[.14,.74],[.02,.9]],[[.12,.8],[.13,.66],[.34,.66]],[[-.1,-.5],[-.36,-1],[.36,-1],[.1,-.5]],...mir([[[.17,.42],[.5,.36],[.98,.86],[.44,.76]],[[.19,.2],[.54,.02],[.98,.44],[.5,.4]],[[.17,0],[.38,-.32],[.84,-.06],[.52,.08]]])]],
 ['Nessuna',[]],
 ['Leone alato',[...nastro([[-.42,.02,.5],[-.05,-.1,.4],[.3,-.08,.36],[.56,-.14,.34]]),...ovale(-.5,.34,.27,.29,14),...raggi(-.5,.34,.24,.43,14),
  ...nastro([[-.12,.05,.2],[.02,.5,.24],[.3,.86,.16],[.5,.98,.02]]),...nastro([[0,.05,.2],[.2,.4,.22],[.5,.66,.15],[.74,.76,.02]]),...nastro([[.1,.03,.18],[.36,.26,.2],[.66,.42,.14],[.92,.46,.02]]),
  ...nastro([[.6,-.08,.1],[.82,-.1,.07],[.93,-.32,.06],[.84,-.52,.05]]),...ovale(.83,-.58,.09,.11,8),
  ...nastro([[.56,-.2,.3],[.64,-.5,.17],[.54,-.72,.12],[.56,-.9,.13]]),...ovale(.49,-.93,.15,.06,8),...nastro([[.34,-.2,.26],[.34,-.5,.15],[.24,-.72,.12],[.26,-.9,.13]]),...ovale(.19,-.93,.15,.06,8),
  ...nastro([[-.24,-.12,.26],[-.2,-.5,.16],[-.22,-.9,.13]]),...ovale(-.29,-.93,.15,.06,8),...nastro([[-.5,-.05,.22],[-.62,-.24,.15],[-.76,-.32,.13]]),...ovale(-.8,-.32,.12,.07,8),rc4(-1,-.92,-.56,-.42)],
  [...ovale(-.6,.4,.035,.045,8),...ovale(-.4,.4,.035,.045,8),[[-.56,.27],[-.44,.27],[-.5,.19]],...nastro([[-.6,.14,.02],[-.5,.1,.035],[-.4,.14,.02]],2),rc4(-.795,-.88,-.765,-.46),rc4(-.94,-.6,-.83,-.565),rc4(-.94,-.72,-.83,-.685),rc4(-.73,-.6,-.62,-.565),rc4(-.73,-.72,-.62,-.685)]],
 ['Biscione',[...nastro([[.74,-1.02,.02],[.4,-.98,.12],[-.1,-.98,.19],[-.52,-.8,.23],[-.44,-.52,.26],[.02,-.42,.27],[.42,-.26,.28],[.4,.04,.28],[0,.14,.28],[-.42,.24,.28],[-.54,.52,.27],[-.34,.8,.25],[-.1,.88,.26]],3),
  [[-.2,.74],[.04,.68],[.12,.84],[.06,1.04],[-.2,1.02]],[[.02,1.03],[.08,.82],[.5,.92],[.4,1.03],[.2,1.08]],[[-.04,.72],[.24,.5],[.34,.56],[.12,.8]],[[-.24,.98],[-.06,1.02],[-.22,1.2]]],[...ovale(.06,.94,.045,.045,8)],
  [...nastro([[.16,.76,.15],[.4,.66,.19],[.62,.56,.15]],2),...ovale(.76,.48,.12,.12,12),...nastro([[.48,.66,.08],[.66,.8,.08],[.84,.84,.06]],2),...nastro([[.46,.6,.08],[.44,.4,.08],[.56,.26,.06]],2)]],
 ['Grifone',[...nastro([[.2,-.62,.34],[.12,-.25,.36],[-.02,.12,.36],[-.1,.45,.26],[-.12,.68,.24]]),...ovale(-.16,.76,.17,.15,10),[[-.28,.84],[-.3,.66],[-.52,.66]],[[-.12,.86],[.02,.8],[.02,1.02]],
  ...nastro([[.02,.2,.2],[.2,.55,.22],[.46,.86,.14],[.62,.98,.02]]),...nastro([[.06,.1,.18],[.32,.35,.2],[.62,.56,.13],[.82,.62,.02]]),
  ...nastro([[-.08,.3,.16],[-.4,.34,.12],[-.6,.5,.09]]),...ovale(-.66,.55,.1,.09,8),...nastro([[-.02,.02,.16],[-.4,-.02,.12],[-.64,.08,.09]]),...ovale(-.7,.11,.1,.09,8),
  ...nastro([[.1,-.5,.24],[-.18,-.66,.17],[-.24,-.9,.12]]),...ovale(-.32,-.94,.15,.07,8),...nastro([[.24,-.6,.24],[.42,-.78,.16],[.36,-.92,.12]]),...ovale(.28,-.95,.15,.06,8),...nastro([[.32,-.45,.08],[.62,-.4,.07],[.7,-.1,.06],[.86,.05,.1]])],[...ovale(-.2,.78,.03,.03,6)]],
 ['Rosa',[...[0,1,2,3,4].flatMap(i=>{const a=Math.PI/2+i*Math.PI*.4;return[...ovale(Math.cos(a)*.55,Math.sin(a)*.55,.42,.42,14),[[Math.cos(a+.63)*.6,Math.sin(a+.63)*.6],[Math.cos(a+.5)*.8,Math.sin(a+.5)*.8],[Math.cos(a+.63)*1.05,Math.sin(a+.63)*1.05],[Math.cos(a+.76)*.8,Math.sin(a+.76)*.8]]]}),...ovale(0,0,.4,.4,14)],[...ovale(0,0,.2,.2,12)]]
];
for(const e of EMB)for(const L of e.slice(1))for(const p of L){let a=0;p.forEach(([x,y],i)=>{const q=p[(i+1)%p.length];a+=x*q[1]-q[0]*y});if(a<0)p.reverse()}
const RBAN=[{c:'#3f7a3a',m:0,p:0,e:7},{c:'#86215c',m:1,p:0,e:6},{c:'#d08a1b',m:0,p:3,e:4}];
let BAN={c:0,m:0,p:0,e:0};
const banCol=b=>typeof b.c==='string'?b.c:FCOL[b.c][1];
// colore dei soldati, dei tetti e della mappa: su un campo bianco è quello del simbolo, l'oro diventa più scuro
const livCol=b=>{const c=typeof b.c==='string'?b.c:b.c===8?[null,'#c4851a',FMET[2][1],FMET[3][1],FMET[4][1]][b.m]||'#8d8a80':b.c===9?'#c4851a':banCol(b);return c};
// simbolo e campo dello stesso colore non si leggono
const banUg=b=>b.c===8&&b.m===0||b.c===9&&b.m===1||b.c===1&&b.m===2||b.c===3&&b.m===3||b.c===0&&b.m===4;
// ritaglio di un poligono convesso con il semipiano a*x+b*y<=c
const taglia=(p,a,b,c)=>{const o=[];p.forEach((A,i)=>{const B=p[(i+1)%p.length],s=a*A[0]+b*A[1]-c,t=a*B[0]+b*B[1]-c;if(s<=0)o.push(A);if(s*t<0){const k=s/(s-t);o.push([A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k])}});return o};
const QU=rc4(-1,-1,1,1);
// parti del campo nel secondo colore, in coordinate -1..1
const CAMPI=[[],[rc4(0,-1,1,1)],[rc4(-1,-1,1,0)],[[[-1,1],[-1,.44],[.36,-1],[1,-1],[1,-.44],[-.36,1]]],[rc4(0,0,1,1),rc4(-1,-1,0,0)],[rc4(-1,-.36,1,.36)],
 [0,1,2,3].map(i=>rc4(-1+(2*i+1)*2/9,-1,-1+(2*i+2)*2/9,1)),[rc4(-.2,-1,.2,1),rc4(-1,-.13,-.2,.2),rc4(.2,-.13,1,.2)],[0,1,2].map(i=>taglia(taglia(QU,1,1,-2+(2*i+2)*2/3),-1,-1,2-(2*i+1)*2/3))];
{const B3=[0,1,2].map(i=>[-2+(2*i+.75)*2/3,-2+(2*i+2.25)*2/3]),t=(p,a,b,c)=>taglia(p,a,b,c),oro=[],ros=[];for(const[a,b]of B3)for(let r=0;r<3;r++)for(let q=0;q<18;q++){const s0=a+(b-a)*r/3,s1=a+(b-a)*(r+1)/3,d0=-2+q*4/18,d1=d0+4/18;let p=t(t(t(t(QU,1,1,s1),-1,-1,-s0),1,-1,d1),-1,1,-d0);if(p.length>2)((q+r)%2?oro:ros).push(p)}
 CAMPI.push(ros,[0,1,2,3].map(i=>rc4(-1,-1+(2*i+1)*2/9,1,-1+(2*i+2)*2/9)));CAMPI[9].t=[oro,FMET[1][1]]}
CAMPI[11]=CAMPI[7].slice();CAMPI[11].t=[[rc4(-1,.52,1,1)],FMET[4][1]];CAMPI[7]=CAMPI[7].slice();
for(const L of CAMPI)for(const p of L.t?L.concat(L.t[0]):L){let a=0;p.forEach(([x,y],i)=>{const q=p[(i+1)%p.length];a+=x*q[1]-q[0]*y});if(a<0)p.reverse()}
// disegna lo stendardo in 3D dentro un contorno convesso: V porta le coordinate -1..1 nel modello
function insegnaB(g,b,out,V,M){const met=FMET[b.m][1],f=(p,c,z)=>{for(let i=1;i<p.length-1;i++)g.tri(V(p[0],z),V(p[i],z),V(p[i+1],z),c,M)};f(out,banCol(b),0);
  for(const[p,mt]of CAMPI[b.p].map(p=>[p,met]).concat((CAMPI[b.p].t?.[0]||[]).map(p=>[p,CAMPI[b.p].t[1]]))){let q=p;out.forEach((A,i)=>{const B=out[(i+1)%out.length],nx=B[1]-A[1],ny=A[0]-B[0];if(q.length)q=taglia(q,nx,ny,nx*A[0]+ny*A[1])});if(q.length>2)f(q,mt,mt===met?.0016:.0022)}}
const cleanBan=b=>{const f=(v,n)=>Number.isInteger(v)&&v>=0&&v<n?v:0;b=b||{};return{c:f(b.c,FCOL.length),m:f(b.m,FMET.length),p:f(b.p,FCAMPO.length),e:f(b.e,EMB.length)}};
function charge(g,e,x,y,z,s,col,hole){if(e===FNO)return;const L=EMB[e]||EMB[0],f=(p,c,dz)=>{const star=e===3&&p.length===10,o=star?[0,0]:p[0],V=q=>[x+q[0]*s,y+q[1]*s,z+dz];for(let i=star?0:1;i<(star?10:p.length-1);i++)g.tri(V(o),V(p[i]),V(p[(i+1)%p.length]),c,9)};L[1].forEach(p=>f(p,col,0));if(!g.lo){if(hole)(L[2]||[]).forEach(p=>f(p,hole,.002));(L[3]||[]).forEach(p=>f(p,FMET[2][1],.002))}}
// disegni degli stemmi: figure in grigio da tingere, drappo con le pieghe e bordo dorato. Finché non sono pronti restano i poligoni
const FIMG=['croce','torre','giglio','stella','corona','albero','ancora','aquila','','leone','biscione','grifone','rosa'],STM={};
const tela=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingQuality='high';return[c,x]};
// figura colorata: il grigio moltiplica il colore, così ombre e contorni restano. Senza ombre serve per l'alone
function figura(e,col,piena){const k=e+col+(piena?1:0),U=figura.u||(figura.u={});if(U[k])return U[k];const I=STM[FIMG[e]],[c,x]=tela(I.width,I.height);x.drawImage(I,0,0);if(piena){x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height)}else{x.globalCompositeOperation='multiply';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='destination-in';x.drawImage(I,0,0);if(FIMG[e]==='biscione'){x.globalCompositeOperation='source-over';x.drawImage(STM.biscione_r,0,0)}}return U[k]=c}
// campo e figura su un rettangolo, usato dalle bandiere e dagli stendardi
function drawBan(c,b,w,h,st){const col=banCol(b),met=FMET[b.m][1];c.fillStyle=col;c.fillRect(0,0,w,h);c.fillStyle=met;const p=b.p;
  for(const L of CAMPI[p]){c.beginPath();L.forEach(([x,y],i)=>c[i?'lineTo':'moveTo']((x+1)/2*w,(1-y)/2*h));c.fill()}
  if(CAMPI[p].t){c.fillStyle=CAMPI[p].t[1];for(const L of CAMPI[p].t[0]){c.beginPath();L.forEach(([x,y],i)=>c[i?'lineTo':'moveTo']((x+1)/2*w,(1-y)/2*h));c.fill()}}
  // sulle bande l'aquila è piccola e sta sulla prima banda d'oro, come nell'arme dei Montefeltro
  const mf=p===8&&b.e===7;
  if(b.e!==FNO&&STM.ok){const S=Math.min(w,h)*(mf?.46:.8),X=(w-S)/2+(mf?w*.13:0),Y=(h-S)/2-(mf?h*.23:0);c.imageSmoothingQuality='high';if(p){const A=figura(b.e,met,1),r=S*.022;for(let i=0;i<8;i++)c.drawImage(A,X+Math.cos(i*Math.PI/4)*r,Y+Math.sin(i*Math.PI/4)*r,S,S)}c.drawImage(figura(b.e,p||b.m===3?'#57505c':met),X,Y,S,S)}
  else if(b.e!==FNO){const s=Math.min(w,h)*.33,path=L=>{c.beginPath();for(const q of L){q.forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](w/2+x*s,h/2-y*s));c.closePath()}},E=EMB[b.e],dk=p?'#241a12':met;c.lineJoin='round';c.lineWidth=s*(p?.3:.14);c.strokeStyle=p?met:'#0000';path(E[1]);c.stroke();c.fillStyle=dk;c.fill();if(E[2]){c.fillStyle=p?met:col;path(E[2]);c.fill()}if(E[3]){c.fillStyle=FMET[2][1];path(E[3]);c.fill()}}
  if(st)return;c.fillStyle='#0000001c';for(let i=0;i<w;i+=w/3)c.fillRect(i,0,w/9,h);c.strokeStyle='#e0b648';c.lineWidth=Math.max(1.5,w*.035);c.strokeRect(c.lineWidth/2,c.lineWidth/2,w-c.lineWidth,h-c.lineWidth)}
// stendardo appeso, con il drappo dipinto
function stendardo2D(c,b,w,h){if(!STM.ok){c.save();c.beginPath();c.moveTo(0,0);c.lineTo(w,0);c.lineTo(w,h*.74);c.lineTo(w/2,h);c.lineTo(0,h*.74);c.clip();drawBan(c,b,w,h);c.restore();return}
  const[t,x]=tela(Math.round(w*2),Math.round(h*2)),W=t.width,H=t.height;x.fillStyle=banCol(b);x.fillRect(0,0,W,H);x.save();x.translate(W*.03,H*.02);drawBan(x,b,W*.94,H*.9,1);x.restore();x.globalCompositeOperation='multiply';x.drawImage(STM.drappo,0,0,W,H);x.globalCompositeOperation='destination-in';x.drawImage(STM.drappo,0,0,W,H);x.globalCompositeOperation='source-over';x.drawImage(STM.drappo_o,0,0,W,H);c.imageSmoothingQuality='high';c.drawImage(t,0,0,w,h)}
Promise.all([...FIMG.filter(Boolean),'biscione_r','drappo','drappo_o'].map(n=>new Promise((s,r)=>{const i=new Image();i.onload=()=>{STM[n]=i;s()};i.onerror=r;i.src='icons/stemmi/'+n+'.webp'}))).then(()=>{STM.ok=1;stemmiPronti()}).catch(()=>{});
// all'arrivo dei disegni si rifà ciò che era già stato mostrato con i poligoni
function stemmiPronti(){for(const k in banU)delete banU[k];for(const k in flagM){const f=flagM[k];if(f.userData.b)f.userData.b()}try{citBan.c={}}catch(e){}try{drawFz();drawTB()}catch(e){}}
const banU={};const banKey=b=>[banCol(b),b.m,b.p,b.e].join();
function banImg(b,w=60,h=72){const k=banKey(b)+w;return banU[k]||(banU[k]=(()=>{const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const x=c.getContext('2d');x.scale(2,2);stendardo2D(x,b,w,h);return c.toDataURL()})())}
// bandiere al vento sugli edifici
const flagM={};let flagG=null;
function flagMat(b){const k=banKey(b);return flagM[k]||(flagM[k]=(()=>{const c=document.createElement('canvas');c.width=256;c.height=192;const d=()=>drawBan(c.getContext('2d'),b,256,192);d();const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;const m=new THREE.MeshLambertMaterial({map:t,side:THREE.DoubleSide});m.userData.b=()=>{d();t.needsUpdate=true};return m})())}
function addFlags(m,geo,b){if(!geo.flags?.length)return;if(!flagG){flagG=new THREE.PlaneGeometry(.56,.42,8,1).translate(.28,0,0);const p=flagG.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,Math.sin(x*10)*.045*Math.min(1,x*4));p.setY(i,p.getY(i)-x*.06)}flagG.computeVertexNormals()}
  const mt=flagMat(b.o>1?RBAN[b.o-2]:BAN);for(const f of geo.flags){const q=new THREE.Mesh(flagG,mt);q.position.set(...f);q.castShadow=true;m.add(q)}}
function setBan(b){b=cleanBan(b);const same=banKey(b)===banKey(BAN);BAN=b;P.lap=livCol(b);if(window.coloriR&&coloriR(b))setBan.d=0;if(same&&setBan.d)return;setBan.d=1;for(const k in geoCache){geoCache[k].dispose();delete geoCache[k]}Thumb.clear();for(const k in shC){shC[k].dispose();delete shC[k]}for(const k in IM){sc.remove(IM[k]);IM[k].geometry.dispose();IM[k].dispose();delete IM[k]}if(window.UI){UI.th=0;for(const i of['rail','cards'])if($(i))$(i)._h=''}}
