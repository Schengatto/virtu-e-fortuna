// Araldica: colore del feudo e stendardo. Le figure sono poligoni usati sia nel disegno 2D sia sugli scudi in 3D.
const FCOL=[['Blu','#2a52b0'],['Rosso','#b3261e'],['Verde','#3f7a2f'],['Nero','#2e2c33'],['Arancio','#cf6a1f'],['Azzurro','#3a96bf'],['Magenta','#a93a78'],['Bruno','#6e4526']];
const FMET=[['Bianco','#f4f1e8'],['Giallo','#edc04a']];
const FCAMPO=['Pieno','Partito','Troncato','Banda','Inquartato','Fascia'];
const rc4=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]], mir=L=>L.concat(L.map(p=>p.map(([x,y])=>[-x,y]).reverse()));
const EMB=[
 ['Croce',[rc4(-.17,-1,.17,1),rc4(-.68,.12,-.17,.46),rc4(.17,.12,.68,.46)]],
 ['Torre',[rc4(-.48,-.75,.48,.35),rc4(-.66,-.98,.66,-.75),rc4(-.64,.35,.64,.6),rc4(-.64,.6,-.36,.9),rc4(-.14,.6,.14,.9),rc4(.36,.6,.64,.9)],[rc4(-.15,-.75,.15,-.25),rc4(-.09,-.02,.09,.2)]],
 ['Giglio',[[[0,1],[-.24,.42],[-.12,-.18],[.12,-.18],[.24,.42]],...mir([[[.14,-.18],[.5,.02],[.56,.52],[.3,.36]],[[.56,.52],[.5,.02],[.72,.06],[.86,.3],[.78,.5]]]),rc4(-.46,-.36,.46,-.2),[[-.13,-.36],[0,-.98],[.13,-.36]],...mir([[[.16,-.36],[.28,-.66],[.54,-.72],[.4,-.36]]])]],
 ['Stella',[Array.from({length:10},(_,i)=>{const a=Math.PI/2+i*Math.PI/5,r=i%2?.4:1;return[Math.cos(a)*r,Math.sin(a)*r]})]],
 ['Corona',[rc4(-.8,-.72,.8,-.36),[[-.8,-.3],[-.18,-.3],[-.88,.5]],[[-.46,-.3],[.46,-.3],[0,.72]],[[.18,-.3],[.8,-.3],[.88,.5]],...[[-.88,.6],[0,.84],[.88,.6]].map(([x,y])=>[[x-.12,y],[x,y-.12],[x+.12,y],[x,y+.12]])]],
 ['Albero',[rc4(-.12,-1,.12,-.45),[[-.72,-.5],[.72,-.5],[0,.2]],[[-.56,-.06],[.56,-.06],[0,.6]],[[-.4,.36],[.4,.36],[0,1]]]],
 ['Ancora',[rc4(-.09,-.85,.09,.55),rc4(-.46,.26,.46,.42),[[-.2,.75],[-.1,.56],[.1,.56],[.2,.75],[.1,.95],[-.1,.95]],...mir([[[0,-1],[.58,-.76],[.48,-.54],[0,-.74]],[[.58,-.76],[.92,-.3],[.66,-.18],[.48,-.54]]])],[[[-.09,.75],[-.04,.67],[.04,.67],[.09,.75],[.04,.83],[-.04,.83]]]],
 ['Aquila',[[[0,-.62],[.15,-.4],[.2,.2],[.1,.55],[-.1,.55],[-.2,.2],[-.15,-.4]],[[-.13,.72],[-.08,.56],[.1,.56],[.14,.74],[.02,.9]],[[.12,.8],[.13,.66],[.34,.66]],[[-.1,-.5],[-.36,-1],[.36,-1],[.1,-.5]],...mir([[[.17,.42],[.5,.36],[.98,.86],[.44,.76]],[[.19,.2],[.54,.02],[.98,.44],[.5,.4]],[[.17,0],[.38,-.32],[.84,-.06],[.52,.08]]])]]
];
for(const e of EMB)for(const L of e.slice(1))for(const p of L){let a=0;p.forEach(([x,y],i)=>{const q=p[(i+1)%p.length];a+=x*q[1]-q[0]*y});if(a<0)p.reverse()}
const RBAN=[{c:'#3f7a3a',m:0,p:0,e:7},{c:'#86215c',m:1,p:0,e:6},{c:'#d08a1b',m:0,p:3,e:4}];
let BAN={c:0,m:0,p:0,e:0};
const banCol=b=>typeof b.c==='string'?b.c:FCOL[b.c][1];
const cleanBan=b=>{const f=(v,n)=>Number.isInteger(v)&&v>=0&&v<n?v:0;b=b||{};return{c:f(b.c,FCOL.length),m:f(b.m,2),p:f(b.p,FCAMPO.length),e:f(b.e,EMB.length)}};
function charge(g,e,x,y,z,s,col,hole){const L=EMB[e]||EMB[0],f=(p,c,dz)=>{const star=e===3&&p.length===10,o=star?[0,0]:p[0],V=q=>[x+q[0]*s,y+q[1]*s,z+dz];for(let i=star?0:1;i<(star?10:p.length-1);i++)g.tri(V(o),V(p[i]),V(p[(i+1)%p.length]),c,9)};L[1].forEach(p=>f(p,col,0));if(!g.lo&&hole)(L[2]||[]).forEach(p=>f(p,hole,.002))}
function drawBan(c,b,w,h){const col=banCol(b),met=FMET[b.m][1];c.fillStyle=col;c.fillRect(0,0,w,h);c.fillStyle=met;const p=b.p;
  if(p===1)c.fillRect(w/2,0,w/2,h);if(p===2)c.fillRect(0,h/2,w,h/2);if(p===4){c.fillRect(w/2,0,w/2,h/2);c.fillRect(0,h/2,w/2,h/2)}if(p===5)c.fillRect(0,h*.32,w,h*.36);if(p===3){c.beginPath();c.moveTo(0,0);c.lineTo(w*.32,0);c.lineTo(w,h*.72);c.lineTo(w,h);c.lineTo(w*.68,h);c.lineTo(0,h*.28);c.fill()}
  const s=Math.min(w,h)*.33,path=L=>{c.beginPath();for(const q of L){q.forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](w/2+x*s,h/2-y*s));c.closePath()}},E=EMB[b.e],dk=p?'#241a12':met,ed=p?met:'#00000055';
  c.lineJoin='round';c.lineWidth=s*(p?.3:.14);c.strokeStyle=ed;path(E[1]);c.stroke();c.fillStyle=dk;path(E[1]);c.fill();c.lineWidth=1;c.strokeStyle=dk;c.stroke();if(E[2]){c.fillStyle=p?met:col;path(E[2]);c.fill()}
  c.fillStyle='#0000001c';for(let i=0;i<w;i+=w/3)c.fillRect(i,0,w/9,h);c.strokeStyle='#e0b648';c.lineWidth=Math.max(1.5,w*.035);c.strokeRect(c.lineWidth/2,c.lineWidth/2,w-c.lineWidth,h-c.lineWidth)}
const banU={};const banKey=b=>[banCol(b),b.m,b.p,b.e].join();
function banImg(b,w=60,h=72){const k=banKey(b)+w;return banU[k]||(banU[k]=(()=>{const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const x=c.getContext('2d');x.scale(2,2);x.beginPath();x.moveTo(0,0);x.lineTo(w,0);x.lineTo(w,h*.74);x.lineTo(w/2,h);x.lineTo(0,h*.74);x.clip();drawBan(x,b,w,h);return c.toDataURL()})())}
// bandiere al vento sugli edifici
const flagM={};let flagG=null;
function flagMat(b){const k=banKey(b);return flagM[k]||(flagM[k]=(()=>{const c=document.createElement('canvas');c.width=256;c.height=192;drawBan(c.getContext('2d'),b,256,192);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return new THREE.MeshLambertMaterial({map:t,side:THREE.DoubleSide})})())}
function addFlags(m,geo,b){if(!geo.flags?.length)return;if(!flagG){flagG=new THREE.PlaneGeometry(.56,.42,8,1).translate(.28,0,0);const p=flagG.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,Math.sin(x*10)*.045*Math.min(1,x*4));p.setY(i,p.getY(i)-x*.06)}flagG.computeVertexNormals()}
  const mt=flagMat(b.o>1?RBAN[b.o-2]:BAN);for(const f of geo.flags){const q=new THREE.Mesh(flagG,mt);q.position.set(...f);q.castShadow=true;m.add(q)}}
function setBan(b){b=cleanBan(b);const same=banKey(b)===banKey(BAN);BAN=b;P.lap=banCol(b);if(same&&setBan.d)return;setBan.d=1;for(const k in geoCache){geoCache[k].dispose();delete geoCache[k]}Thumb.clear();for(const k in shC){shC[k].dispose();delete shC[k]}for(const k in IM){sc.remove(IM[k]);IM[k].geometry.dispose();IM[k].dispose();delete IM[k]}if(window.UI){UI.th=0;for(const i of['rail','cards'])if($(i))$(i)._h=''}}
