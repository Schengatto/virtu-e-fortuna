'use strict';
// SCORTA: una nave con i cannoni accompagna un mercantile, ne segue le soste e affronta chi lo minaccia
const scDi=m=>S.fl.filter(s=>s.sco===m.id), scM=s=>S.fl.find(m=>m.id===s.sco), scNome=s=>{const m=scM(s);return m?naveN(m):'un mercantile'}, scD=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const scVicine=m=>S.fl.some(s=>s.sco===m.id&&!s.rtd&&scD(s,m)<12);
// il convoglio va al passo della nave più lenta, e aspetta chi resta indietro
function scPasso(s,v){if(!s||!s.id||!S?.fl||S.fl.length<2)return v;for(const e of S.fl)if(e.sco===s.id&&!e.rtd&&!e.tgt){const d=scD(e,s);if(d<18)v=Math.min(v,shV0(e)*(d>7?.72:.98))}return v}
function scMinaccia(s,m){let b=null,q=1e9;for(const p of bersagli()){if(p.fug||p.sb&&p.st!=='mare')continue;const d=scD(p,m),mira=p.tg===m.id&&(p.st==='chase'||p.g);if(d<(mira?26:10)&&d<q){q=d;b=p}}return b}
function scTick(dt){for(const s of S.fl){if(s.scI!==undefined){s.sco=S.fl[s.scI]&&S.fl[s.scI]!==s?S.fl[s.scI].id:0;delete s.scI}if(!s.sco)continue;const m=scM(s);if(!m||s.rot||s.caccia||s.fnd){s.sco=0;continue}if(s.rtd||s.imb)continue;
  if(s.tgt){const t=bers(s.tgt);if(t&&scD(t,m)<24){s.dock=null;continue}s.tgt=0;s.aff=0}
  if((s.scV=(s.scV||0)-dt)<=0){s.scV=1;const t=scMinaccia(s,m);if(t&&m.dock===null){if(s.scU!==t.id){s.scU=t.id;emit(naveN(s)+' difende '+naveN(m)+' e punta sul nemico.','war',t.x,t.z);sfx('horn')}s.tgt=t.id;s.tAt=0;s.dock=null;insegui(s);continue}}
  s.scA=(s.scA||0)-dt;
  if(m.dock!==null){if(s.dock!==m.dock&&s.go!==m.dock&&s.scA<=0){s.scA=3;goDock(s,m.dock)}continue}
  const gd=scD(s,m);if(s.dock===null&&!m.p&&!m.aff&&gd<5.5&&!s.p){s.v=0;continue}
  const k=Math.max(0,scDi(m).indexOf(s)),l=k%2?-1:1,lat=NBL[nbVk(s)]+NBL[nbVk(m)]+1.5,ind=1.2+(k>>1)*4.4,a=Math.sin(m.ry),c=Math.cos(m.ry),posto=q=>[m.x-a*ind+c*lat*q,m.z-c*ind-a*lat*q];
  let P=posto(l);if(!nbAcqua(...P))P=posto(-l);
  if(gd<10&&s.scA<=0&&s.dock===null&&nbAcqua(...P)&&seg0([s.x,s.z],P)){const dx=P[0]-s.x,dz=P[1]-s.z,d=Math.hypot(dx,dz),av=dx*a+dz*c,w=d>1.3&&av>-.4?Math.atan2(dx,dz):m.ry,q=nbG(w-s.ry),gi=clamp(q*1.6,-.9,.9);s.ry+=gi*Math.min(1,dt*1.3);s.inc=lerp(s.inc||0,-gi*.13,Math.min(1,dt*1.5));
    const vt=clamp((m.v||0)+av*.7+(d>3?1:0),0,shV0(s)*1.12)*Math.max(.3,Math.cos(q));s.v=lerp(s.v||0,vt,Math.min(1,dt*1.2));const la=clamp((dx*Math.cos(s.ry)-dz*Math.sin(s.ry))*.3,-.35,.35),x=s.x+(Math.sin(s.ry)*s.v+Math.cos(s.ry)*la)*dt,z=s.z+(Math.cos(s.ry)*s.v-Math.sin(s.ry)*la)*dt;
    if(nbAcqua(x,z)&&nbAcqua(x+Math.sin(s.ry)*1.6,z+Math.cos(s.ry)*1.6)){s.p=null;s.go=null;s.x=x;s.z=z;s.scF=S.time;continue}s.scA=3;sailTo(s,m.x,m.z);continue}
  if(!s.p||s.scA<=-2.5||s.dock!==null||s.go!==null){if(s.scA<=0){s.scA=gd<10?1:2.5;sailTo(s,m.x,m.z)}}}}
{const P0=pirTick;pirTick=function(dt){P0(dt);scTick(dt)};const S0=shipTick;shipTick=function(dt){const V=S.fl.filter(s=>s.sco&&s.scF>S.time-.3&&!s.p).map(s=>[s,s.v,s.inc]);S0(dt);for(const[s,v,i]of V){s.v=v;s.inc=i}};
 const A0=affonda;affonda=function(s){for(const e of scDi(s)){e.sco=0;emit(naveN(e)+' ha perso la nave che scortava.','bad',e.x,e.z)}A0(s)};
 const C0=shipCmd;shipCmd=function(px,py){const s=UI.ship,t0=s?.tgt,r=C0(px,py);if(r&&s&&s.sco&&!(s.tgt&&s.tgt!==t0))scFine(s);return r}}
function scFine(s){if(!s.sco)return;const n=scNome(s);s.sco=0;emit(naveN(s)+' non scorta più '+n+'.','',s.x,s.z)}
function scVai(s,m){if(!s||!m||s===m||!nvGuer(s.t))return;if(s.rot)rotSgancia(s);for(const e of scDi(s))e.sco=0;s.caccia=0;s.tgt=0;s.sco=m.id;s.scA=0;s.scV=0;s.scU=0;sfx('horn');say(naveN(s)+' ora scorta '+naveN(m))}
// ---- pannelli
const scSt=s=>s.sco?'scorta '+scNome(s):s.rot?'su una rotta commerciale':s.tgt?'all’attacco':s.caccia?'a caccia di pirati':s.p?'in navigazione':s.dock==='own'?'in porto':s.dock!==null?'a '+rotI(s.dock).isl:'alla fonda';
const scRiga=(n,t,b)=>`<div class="row"><img src="${naveT(n.t)}" alt="" style="width:52px;height:46px;object-fit:contain"><span class="f"><b>${naveN(n)}</b><br><small>${NAVI[n.t].n}, ${t}</small></span>${b}</div>`;
// vista del mercantile: chi lo scorta e chi potrebbe farlo
UI.scoBox=function(m){const I=x=>S.fl.indexOf(x),E=scDi(m),L=S.fl.filter(s=>s!==m&&nvGuer(s.t)&&s.sco!==m.id&&m.sco!==s.id&&!s.rot).sort((a,b)=>(NAVI[b.t].cl==='g')-(NAVI[a.t].cl==='g')||shV0(b)-shV0(a)).slice(0,4);
  return`<h3>Scorta</h3>${E.map(e=>scRiga(e,e.tgt?'in combattimento':e.rtd?'si ripara in porto':'al suo fianco',`<button data-a="scx" data-i="${I(e)}">Congeda</button>`)).join('')}${L.map(s=>scRiga(s,scSt(s),`<button data-a="sco" data-i="${I(s)}" data-m="${I(m)}">Assegna</button>`)).join('')}<p><small>${E.length||L.length?'La scorta segue il mercantile in ogni porto e affronta chi lo minaccia. Il convoglio va al passo della nave più lenta.':'Nessuna nave armata libera. Una galea o una caracca armata possono scortare i tuoi mercantili.'}</small></p>`};
UI.scoG=function(s){const I=x=>S.fl.indexOf(x),m=scM(s);if(m)return`<h3>Scorta</h3>${scRiga(m,scSt(m),`<button data-a="scx" data-i="${I(s)}">Smetti</button>`)}<p><small>${s.rtd?'La nave è malconcia e si ripara in porto, poi torna al suo posto.':'Naviga al suo fianco e affronta chi la minaccia. Se le dai un altro ordine, lascia la scorta.'}</small></p>`;
  const L=S.fl.filter(q=>q!==s&&NAVI[q.t].cl==='m'&&!q.sco).slice(0,6);return`<h3>Scorta un mercantile</h3>${L.map(q=>scRiga(q,scDi(q).length?'già scortata da '+scDi(q).length:scSt(q),`<button data-a="sco" data-i="${I(s)}" data-m="${I(q)}">Scorta</button>`)).join('')||'<p>Non hai mercantili da scortare.</p>'}`};
Object.assign(UI.acts,{sco(d){scVai(S.fl[+d.i],S.fl[+d.m]);UI.side(1)},scx(d){const s=S.fl[+d.i];if(s)scFine(s);sfx('click');UI.side(1)}});
{const A0=UI.acts.shp;UI.acts.shp=function(d){const s=UI.ship;if(s&&s.sco&&d.v==='go')scFine(s);return A0.call(this,d)};
 const P0=UI.p_ship;UI.p_ship=function(){const h=P0.call(this),s=this.ship;if(!s||!S.fl.includes(s)||!S.founded||this.mob&&!this.shX||S.fl.length<2&&!nvGuer(s.t))return h;const i=h.indexOf('<h3>Stiva'),x=NAVI[s.t].cl==='m'&&!s.sco?this.scoBox(s)+(nvGuer(s.t)?this.scoG(s):''):this.scoG(s);return i<0?h+x:h.slice(0,i)+x+h.slice(i)};
 const M0=UI.shipMini;UI.shipMini=function(s,...a){const h=M0.call(this,s,...a);if(!S.founded||S.fl.length<2)return h;const I=x=>S.fl.indexOf(x);let b='';if(s.sco)b=`<button data-a="scx" data-i="${I(s)}">Smetti di scortare ${scNome(s)}</button>`;else if(nvGuer(s.t))b=S.fl.filter(q=>q!==s&&NAVI[q.t].cl==='m'&&!q.sco).slice(0,2).map(q=>`<button data-a="sco" data-i="${I(s)}" data-m="${I(q)}">Scorta ${naveN(q)}</button>`).join('');return b?h.replace(/<button data-a="shp" data-v="more"[^]*?<\/button>/,q=>q+b):h}}
