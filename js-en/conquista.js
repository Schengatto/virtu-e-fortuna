'use strict';
// CONQUISTA: caduto il castello si sceglie se radere al suolo la città, con un grande bottino, o tenerla, con un bottino minore e un anno di malumore
const CQ_ANX=.35;
// bottino di un regno, secondo quanti edifici sono ancora in piedi
function cqBott(i,f){const n=S.rv[i].b.length,o={planks:70+1.2*n,stone:70+1.2*n,bricks:40+.7*n,tools:20+.3*n,iron:20+.3*n,bread:50+n,g:2500+25*n};for(const k of REALMS[i].sell)o[k]=(o[k]||0)+70;for(const k in o)o[k]=Math.round(o[k]*f/5)*5;return o}
function cqBottC(q,f){const v=livQ(q),o={planks:40+12*v,stone:40+12*v,bricks:20+8*v,tools:10+4*v,iron:10+4*v,bread:30+10*v,g:2000*CITD[q.i].t+300*v};for(const k of CITD[q.i].sell)o[k]=(o[k]||0)+40+10*v;for(const k in o)o[k]=Math.round(o[k]*f/5)*5;return o}
// ciò che non entra nei magazzini viene venduto a metà prezzo
function cqPrendi(o){let g=o.g,resto=0;for(const r in o)if(r!=='g'){const a=addRes(r,o[r]);resto+=(o[r]-a)*(RES[r]?.p||0)*.5}g+=Math.round(resto);S.gold+=inG('bott',g);return g}
const cqTxt=o=>`${ic('coin')} ${fm(o.g)} `+Object.keys(o).filter(r=>r!=='g'&&o[r]>0).map(r=>`<span style="white-space:nowrap">${ic(r)} ${o[r]}</span>`).join(' ');
const cqMal=()=>{S.anx=S.time+YEAR};
function cqAsk(t,p,bt,ba,pro,contro,raso,annetti,v){UI.ask(t,p+`<span class="cqs"><b>If you raze it</b>${cqTxt(bt)}</span><span class="cqs"><b>If you keep it</b>${cqTxt(ba)}</span><small>Goods that do not fit in your storehouses become coins, at half price.</small>`,[
  ["Keep the city<small class=\"hn up\">"+pro+"</small><small class=\"hn dn\">Happiness −20% in all your towns for a year</small>",annetti],
  ["Raze the city<small class=\"hn up\">All the loot, at once</small><small class=\"hn dn\">"+contro+'</small>',raso]],'v_'+v)}
// ---- regni
function cqFine(){S.rvB=null;terDirty();depVis();S.net=1;if(S.rv.every(q=>!q.alive))setTimeout(()=>{if(S.rv.every(q=>!q.alive&&!q.b.length))window.UI&&UI.end(2)},1500)}
function cqTerra(i){S.own.forEach((o,k)=>{if(o===i+2)S.own[k]=k===i+1&&!S.ter?1:0});if(S.ter)(S.ex||(S.ex=[])).push([W.I[i+1].wx,W.I[i+1].wz,26,++S.id]);S.seen[i+1]=1}
function cqRadi(i){const r=S.rv[i],o=cqBott(i,1);for(const b of[...r.b])removeB(b,1);cqTerra(i);const g=cqPrendi(o);for(const j of alive())rel(j,-10);emit(REALMS[i].isl+" is razed to the ground: loot of "+g+" coins and plenty of goods.",'goal');sfx('goal');cqFine()}
function cqTieni(i){const r=S.rv[i],o=cqBott(i,CQ_ANX),L=r.b.map(b=>({t:b.t,x:b.x,z:b.z,r:b.r,l:b.l,v:b.v,hp:b.hp/maxHp(b)}));let n=0,ab=0;for(const b of[...r.b])removeB(b);cqTerra(i);terDirty();
  // il porto dà vita al feudo: se l'assedio lo ha distrutto se ne cerca uno nuovo
  if(!L.some(b=>b.t==='port'||b.t==='outpost')){const q=findSpot('outpost',i+1,i+2);if(q)L.push({t:'outpost',x:q[0],z:q[1],r:q[2],l:0,hp:1})}
  L.sort((a,b)=>(b.t==='port'||b.t==='outpost')-(a.t==='port'||a.t==='outpost'));
  for(const b of L){let t=b.t==='port'?'outpost':b.t;if(t==='hall'||t==='castle'||B[t].uniq&&S.b.some(q=>q.t===t))continue;const l=Math.min(b.l,MAXLV(t),t==='house'?2:9),m=t==='house'?Math.round(TIERS[l].cap*.6):0,e=place(t,b.x,b.z,b.r,{now:1,l,n:m,v:b.v});e.hp=Math.max(1,maxHp(e)*b.hp);if(m)e.hap=45;ab+=m;n++}
  const g=cqPrendi(o);cqMal();for(const j of alive())rel(j,-3);network();emit(REALMS[i].isl+" is now yours: "+n+" buildings and "+ab+" inhabitants. Loot of "+g+" coins. The people will be unhappy for a year.",'goal');sfx('goal');cqFine()}
function cqRegno(i){const R=REALMS[i],n=S.rv[i].b.length;cqAsk(R.isl+" has fallen","The castle of "+R.isl+" lies in ruins and "+R.r+" has fled. What will you do with the city?",cqBott(i,1),cqBott(i,CQ_ANX),"Houses, workshops and inhabitants become yours as a new fief, "+n+" buildings in all","Only rubble remains, relations with the other realms drop by 10",()=>{cqRadi(i)},()=>{cqTieni(i)},R.fz)}
{const F0=realmFalls;realmFalls=function(i){const r=S.rv[i];if(!r.alive)return;if(!S.war[i]||S.demo||!window.UI||!S.founded)return F0(i);
   r.alive=0;S.war[i]=0;S.pact[i]=0;r.mil=0;S.foe.forEach(u=>{if(u.g?.gar&&u.g.realm===i)u.dead=2});if(r.gar){r.gar.end=1;r.gar=null}if(S.wave.kind==='realm'&&S.wave.realm===i&&!S.wv)nextWave();cqRegno(i)};
 // la scelta resta in sospeso finché non viene fatta, anche dopo un salvataggio
 const S0=realmsSec;realmsSec=function(){S0();if(S.demo||!S.founded||!$('modal').classList.contains('hid'))return;const i=S.rv.findIndex(r=>!r.alive&&!r.none&&r.b.length);if(i>=0)return cqRegno(i);const q=(S.cit||[]).find(q=>q.cad);if(q)cqCitta(q)}}
// ---- città d'Italia
function cqCitta(q){const D=CITD[q.i];cqAsk(D.isl+" has fallen","The last defender is down and the keys of the city are yours. What will you do with it?",cqBottC(q,1),cqBottC(q,CQ_ANX),"It pays you "+Math.round(citTrib(q)*(q.vas>1?1:1.5)/10)*10+" coins every year, trades with you, sends reinforcements and never rebels","The city vanishes from the map, relations with the others drop by 15",()=>{citRadi(q)},()=>{citTieni(q)},D.k)}
citCade=function(q){q.lv=Math.max(1,livQ(q)-1);q.vas=1;q.p=1;q.r=0;q.war=0;q.og=0;q.beat=0;q.tr=S.time+YEAR*3;q.mil=citMil(q)*.3;q.hp=Math.max(q.hp,citHp(q)*.2);q.ty=year();citVia(q);if(S.wave.kind==='citta'&&S.wave.cit===q.i&&!S.wv)nextWave();S.won++;S.cheer=S.time+6;q.cad=1;cqCitta(q)};
function citTieni(q){const o=cqBottC(q,CQ_ANX);q.cad=0;q.vas=2;const g=cqPrendi(o);cqMal();for(const c of S.cit)if(c!==q)citRel(c,-6);for(const i of alive())rel(i,-3);emit(CITD[q.i].isl+" is now yours. Loot of "+g+" coins. The people will be unhappy for a year.",'goal',q.x,q.z);sfx('goal')}
function citRadi(q){const o=cqBottC(q,1),d=q.i+100,R=Math.ceil(citR(q))+1;if(UI.cit===q){UI.cit=null;UI.panel=null}UI.rg=null;
  for(const r of[...(S.rt||[])])if(r.d===d)rotTogli(r);for(const s of S.fl)if(s.dock===d||s.go===d){s.p=null;s.go=null;s.dock=null}S.nem=(S.nem||[]).filter(n=>n.own!==d);
  for(const m of[q.m,q.mp])if(m){G3.sc.remove(m);const k=G3.shipM.indexOf(m);if(k>=0)G3.shipM.splice(k,1);m.geometry.dispose()}q.m=q.mp=null;
  const libera=(x,z)=>{if(inb(x,z)&&W.occ[ix(x,z)]===2e9+2){W.occ[ix(x,z)]=0;markRd(x,z)}};for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++)if(Math.hypot(i,j)<=R)libera(q.x+i,q.z+j);if(q.pt)for(let j=0;j<3;j++)for(let i=0;i<3;i++)libera(q.pt.x+i,q.pt.z+j);
  for(let i=0;i<46;i++){const a=Math.random()*6.283,k=Math.random()*R;puff(q.x+Math.cos(a)*k,hAt(q.x,q.z)+Math.random()*1.5,q.z+Math.sin(a)*k,i%3?2:1,1.8)}
  S.cit=S.cit.filter(c=>c!==q);S.ras=(S.ras||0)+1;S.rc=(S.rc||0)+1;W.dirty=1;S.net=1;const g=cqPrendi(o);for(const c of S.cit)citRel(c,-15);for(const i of alive())rel(i,-10);emit(CITD[q.i].isl+" is razed to the ground: loot of "+g+" coins and plenty of goods.",'goal',q.x,q.z);sfx('boom');sfx('goal')}
// ---- salvataggio e avviso nella scheda del popolo
{const L0=gloLoad;gloLoad=function(d){L0(d);const c=Array.isArray(d.cq)?d.cq:[];S.anx=+c[0]||0;S.ras=clamp(c[1]|0,0,40)};
 const P0=UI.p_pop;UI.p_pop=function(){const h=P0.call(this);return S.anx>S.time?h.replace('</h2>',`</h2><div class="box"><b>Unrest over the conquest</b><p>Happiness is 20% lower for another ${mesiT(S.anx-S.time)}.</p></div>`):h}}
