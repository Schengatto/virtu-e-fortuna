'use strict';
// CASSE IN MARE: il carico delle navi affondate resta a galla, chi passa lo raccoglie
const CSVITA=240;
function csGetta(s,g,c){S.cas=S.cas||[];const L=[];if(g>0){const n=g>130?2:1;for(let i=0;i<n;i++)L.push(['g',i?g-Math.round(g/2):Math.round(g/n)])}for(const r in c||{})if(RES[r]&&c[r]>=1){const n=c[r]>45?2:1;for(let i=0;i<n;i++)L.push([r,i?Math.floor(c[r]/2):Math.ceil(c[r]/n)])}
  L.forEach(([r,q],i)=>{const A=i/L.length*6.283+Math.random()*.8,d=1+Math.random()*1.3;let x=s.x+Math.cos(A)*d,z=s.z+Math.sin(A)*d;if(!nbAcqua(x,z)){x=s.x;z=s.z}S.cas.push({id:++S.uid,r,q,t:S.time,x,z,x0:s.x,z0:s.z,a:Math.random()*6.283})});while(S.cas.length>60)csVia(S.cas.shift())}
function csVia(c){if(c.m){G3.sc.remove(c.m);c.m=null}}
// chi ha vinto lo scontro, se non ha altri ordini, raccoglie da solo
function csVince(s,t){for(const f of S.fl)if(f===s||f.aff===t.id)f.rac=1}
const csPosto=(s,c)=>c.r==='g'||shCap(s)-shLoad(s)>=1, csNome=c=>c.r==='g'?"coins":RES[c.r].n.toLowerCase();
function csTick(dt){if((csTick.t=(csTick.t||0)+dt)<.2||!S.fl)return;const d1=csTick.t;csTick.t=0;const C=S.cas=S.cas||[];
  for(const c of[...C]){if(S.time-c.t>CSVITA){C.splice(C.indexOf(c),1);csVia(c);continue}if(S.time-c.t<2.5)continue;
    for(const s of S.fl){if(s.dock!==null||Math.hypot(s.x-c.x,s.z-c.z)>2)continue;if(!csPosto(s,c)){if(!(s.rcP>S.time)){s.rcP=S.time+40;emit("The hold of "+naveN(s)+" is full, the crates stay at sea.",'bad',c.x,c.z)}continue}
      let q=c.q;if(c.r==='g')S.gold+=inG('bott',q);else{q=Math.min(q,Math.floor(shCap(s)-shLoad(s)));s.c[c.r]=(s.c[c.r]||0)+q;(s.pre=s.pre||{})[c.r]=(s.pre[c.r]||0)+q}c.q-=q;s.rcL=s.rcL||{};s.rcL[c.r]=(s.rcL[c.r]||0)+q;s.rcT=S.time;FX.float.push({x:c.x,z:c.z,t:0,c:'#ffd860'});sfx(c.r==='g'?'coin':'legno',c.x,c.z);nbSpruzzo(c.x,c.z,.8);if(c.q<1){C.splice(C.indexOf(c),1);csVia(c)}break}}
  for(const s of S.fl){if(s.rcL&&S.time-s.rcT>2.5){const L=Object.entries(s.rcL),m=L.some(([r])=>r!=='g');s.rcL=null;emit(naveN(s)+" recovers "+L.map(([r,q])=>q+' '+(r==='g'?"coins":RES[r].n.toLowerCase())).join(', ')+'.'+(m?" The goods are unloaded on return to port.":''),'good',s.x,s.z);if(UI.ship===s)UI.side(1)}
    if(!s.rac||s.tgt||s.aff||s.rtd||s.rot)continue;if(s.sco){const m=S.fl.find(m=>m.id===s.sco);if(m&&Math.hypot(m.x-s.x,m.z-s.z)>12){s.rac=0;continue}}
    if((s.rcA=(s.rcA||0)-d1)>0&&s.p)continue;s.rcA=1.5;const c=csVicina(s,s.rac===2?70:14);if(!c){if(!C.some(c=>S.time-c.t<2.5))s.rac=0;continue}if(S.time-c.t<2)continue;const k=s.rac;sailTo(s,c.x,c.z);s.rac=k}}
// ogni nave punta la cassa più vicina non ancora presa di mira da un'altra
function csVicina(s,R){let b=null,m=R;for(const c of S.cas||[]){if(!csPosto(s,c)||S.fl.some(o=>o!==s&&o.rac&&o.rcC===c.id&&o.p))continue;const d=Math.hypot(c.x-s.x,c.z-s.z);if(d<m){m=d;b=c}}s.rcC=b?.id;return b}
{const P0=pirTick;pirTick=function(dt){P0(dt);csTick(dt)}}
// chi sta raccogliendo lascia per un momento il posto di scorta
{const T0=scTick;scTick=function(dt){const L=S.fl.filter(s=>s.sco&&s.rac&&!s.tgt),K=L.map(s=>[s,s.sco]);for(const s of L)s.sco=0;T0(dt);for(const[s,k]of K)s.sco=k}}
const csPick=(px,py,dito)=>{let b=null,m=dito?34:24;for(const c of S.cas||[]){for(const y of[.1,1]){const q=scr(c.x,y,c.z);if(!q)continue;const d=Math.hypot(q[0]-px,q[1]-py);if(d<m){m=d;b=c}}}return b};
{const C0=shipCmd;shipCmd=function(px,py){const s=UI.ship;if(s&&S.founded){const c=csPick(px,py,UI.touch);if(c){if(!csPosto(s,c))say("the hold is full");else{if(s.rot)rotSgancia(s);s.tgt=0;s.caccia=0;s.rcC=c.id;sailTo(s,c.x,c.z);s.rac=1;s.rcA=3;FX.float.push({x:c.x,z:c.z,t:0,c:'#ffd860'});sfx('click')}return 1}}const r=C0(px,py);if(r&&s)s.rac=0;return r};
 const A0=UI.acts.shp;UI.acts.shp=function(d){if(UI.ship&&d.v==='go')UI.ship.rac=0;return A0.call(this,d)};
 UI.acts.csr=function(){const L=sqnG();for(const s of L){if(s.rot)rotSgancia(s);s.tgt=0;s.caccia=0;s.rac=2;s.rcA=0}sfx('click');UI.side(1)};
 UI.csBox=function(L){const n=(S.cas||[]).filter(c=>L.some(s=>Math.hypot(s.x-c.x,s.z-c.z)<70)).length;return n?`<button data-a="csr" ${L.every(s=>s.rac)?'disabled':''}>${L.every(s=>s.rac)?"Collecting":"Collect the crates at sea"}</button>`:''};
 const P0=UI.p_ship;UI.p_ship=function(){const h=P0.call(this),s=this.ship;if(!s||!S.fl.includes(s)||!S.founded||this.mob&&!this.shX)return h;const b=this.csBox([s]),i=h.indexOf('<h3>');return b&&i>0?h.slice(0,i)+`<div class="act">${b}</div>`+h.slice(i):h};
 const M0=UI.shipMini;UI.shipMini=function(s,...a){const h=M0.call(this,s,...a),b=S.founded?this.csBox([s]):'';return b?h.replace('<div class="sr">','<div class="sr">'+b):h}}
// ---- disegno: una cassa o un barile che dondola, con sopra il segno di ciò che contiene
const csG={};const csGeo=k=>csG[k]||(csG[k]=(()=>{const g=new Geo();g.ao=0;if(k==='b'){g.push(0,.05,0,.4,1,Math.PI/2-.18);g.cyl(0,-.17,0,.1,.13,.17,10,'#9a6a3c',3);g.cyl(0,0,0,.13,.1,.17,10,'#9a6a3c',3);for(const y of[-.11,.1])g.cyl(0,y,0,.127,.127,.03,10,'#3a3634',0,0);g.pop()}else if(k==='g'){g.box(0,-.08,0,.4,.2,.27,'#7a3f22',3);g.push(0,.12,0,0,1,0,Math.PI/2);g.cyl(0,-.2,0,.135,.135,.4,10,'#8a4a28',3);g.pop();for(const x of[-.14,.14])g.box(x,-.085,0,.045,.3,.285,'#d2a040');g.box(0,.06,.14,.08,.09,.03,'#d2a040')}else{g.box(0,-.1,0,.34,.3,.3,'#a8763f',3);for(const x of[-.15,.15])for(const z of[-.13,.13])g.box(x,-.11,z,.05,.33,.05,'#6b4526',3);for(const y of[-.11,.18]){g.box(0,y,.14,.36,.045,.04,'#6b4526',3);g.box(0,y,-.14,.36,.045,.04,'#6b4526',3)}}return g.build()})());
{const D0=drawPirates;drawPirates=function(T){D0(T);for(const c of S.cas||[]){if(!vicino(c.x,c.z,90)){if(c.m)c.m.visible=false;continue}if(!c.m){c.m=new THREE.Mesh(csGeo(c.r==='g'?'g':['wine','beer','salt','powder','fish','oil'].includes(c.r)?'b':'c'),mat3);c.m.castShadow=true;G3.sc.add(c.m);G3.shipM.push(c.m)}
   const e=S.time-c.t,f=clamp(e/1.1,0,1),fi=clamp((e-CSVITA+8)/8,0,1);c.m.visible=e>0;c.m.position.set(lerp(c.x0??c.x,c.x,f),Math.sin(f*Math.PI)*1.3*(f<1)+Math.sin(T*1.7+c.a)*.035+.02-fi*.5,lerp(c.z0??c.z,c.z,f));c.m.rotation.set(Math.sin(T*1.3+c.a)*.16+(1-f)*5,c.a+T*.04,Math.sin(T*1.1+c.a*2)*.16);c.m.scale.setScalar(1.25)}};
 const T0=drawTags;drawTags=function(c){T0(c);if(!PLAY||CAM.sd>75)return;for(const k of S.cas||[]){if(S.time-k.t<1.2||!vicino(k.x,k.z,70))continue;const s=scr(k.x,.75,k.z);if(!s||s[0]<-30||s[0]>VW+30||s[1]<0||s[1]>VH+30)continue;const y=s[1]-20+Math.sin(S.time*2+k.a)*2;c.fillStyle='#2b1c10d8';c.beginPath();c.arc(s[0],y,15,0,7);c.fill();c.strokeStyle='#e5bd5c';c.lineWidth=1.5;c.stroke();c.drawImage(rico(k.r==='g'?'coin':k.r).c,s[0]-11,y-11,22,22)}};
 const C0=clearFx;clearFx=function(){C0();if(S?.cas)for(const c of S.cas)c.m=null}}
// ---- salvataggio
const csPack=()=>({fe:Math.round(S.fest||0),cq:[Math.round(S.anx||0),S.ras||0],cas:(S.cas||[]).map(c=>[Math.round(c.x*10)/10,Math.round(c.z*10)/10,c.r,Math.round(c.q),Math.round(S.time-c.t)])});
{const L0=gloLoad;gloLoad=function(d){L0(d);if(d.cvT>0)S.cvT=+d.cvT;S.cas=[];for(const a of Array.isArray(d.cas)?d.cas.slice(0,60):[])if(Array.isArray(a)&&Number.isFinite(a[0])&&Number.isFinite(a[1])&&(a[2]==='g'||Object.hasOwn(RES,a[2]))&&a[3]>0)S.cas.push({id:++S.uid,x:a[0],z:a[1],r:a[2],q:+a[3],t:S.time-clamp(+a[4]||0,3,CSVITA),a:Math.random()*6.283})}}
// ---- svuotare la stiva: subito se la nave è in un tuo porto, altrimenti ci torna e scarica da sola
function svuota(s){const L=[];let resto=0;for(const r in s.c){const q=addRes(r,s.c[r]);if(q>0){s.c[r]-=q;S.got[r]=(S.got[r]||0)+q;if(q>=.5)L.push(Math.round(q)+' '+RES[r].n.toLowerCase())}if(s.c[r]<.05)delete s.c[r];else resto+=s.c[r]}s.pre=null;s.svu=0;return[L,resto]}
const svPiene=L=>L.filter(s=>shLoad(s)>=.5), svFuori=s=>!casaD(s.dock)||s.p;
function svB(L){const P=svPiene(L);if(!P.length)return'';const f=P.some(svFuori),v=P.every(s=>s.svu&&svFuori(s));return f&&!portB()?'':`<div class="act"><button class="pri" data-a="svu" ${v?'disabled':''}>${v?"Returning to port to unload":f?"Return to port and empty the hold":"Empty the hold into the storehouse"}</button></div>`}
function svDici(s,[L,resto]){if(L.length)emit(naveN(s)+" unloads into the storehouse: "+L.join(', ')+'.','good',s.x,s.z);if(resto>=.5)emit("The storehouse is full, aboard "+naveN(s)+" there remain "+Math.round(resto)+" goods.",'bad',s.x,s.z);if(L.length)sfx('coin')}
UI.acts.svu=function(){for(const s of svPiene(sqnG())){if(!svFuori(s)){svDici(s,svuota(s));continue}if(s.rot)rotSgancia(s);s.caccia=s.sco=s.tgt=s.rac=s.bom=0;const e=goDock(s,'own');if(e){say(e);continue}s.svu=1;sfx('click')}UI.side(1)};
{const N0=navSec;navSec=function(){for(const s of S.fl)if(s.svu){if(casaD(s.dock)&&!s.p){svDici(s,svuota(s));if(UI.ship===s)UI.side(1)}else if(s.go===null||!casaD(s.go))s.svu=0}N0()};
 const M0=UI.shipMini;UI.shipMini=function(s,...a){const h=M0.call(this,s,...a),b=S.founded?svB([s]).replace(/^<div class="act">|<\/div>$/g,''):'';return b?h.replace('<div class="sr">','<div class="sr">'+b):h}}
