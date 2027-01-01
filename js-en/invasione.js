'use strict';
// INVASIONE: chi è in guerra con te non tollera i tuoi edifici sulla sua terra e manda i soldati ad abbatterli
const ivC=()=>[...S.rv.map((r,i)=>({k:'r'+i,i,r,ok:r.alive&&!r.none&&S.war[i]>0,n:REALMS[i].isl})),...(S.cit||[]).map(q=>({k:'c'+q.i,q,ok:q.war>0,n:CITD[q.i].isl}))];
// i tuoi edifici sulla terra del nemico: nell'arcipelago conta l'isola, in terraferma la vicinanza
function ivMiei(c){if(c.q)return S.b.filter(b=>ivVale(b)&&Math.hypot(bcx(b)-c.q.x,bcz(b)-c.q.z)<(feuDi(bcx(b),bcz(b))?.t==='outpost'?46:citR(c.q)+20));
  if(IT())return S.b.filter(b=>ivVale(b)&&c.r.b.some(o=>Math.hypot(bcx(b)-bcx(o),bcz(b)-bcz(o))<(feuDi(bcx(b),bcz(b))?.t==='outpost'?40:18)));
  const T=new Set(c.r.b.map(b=>zoneB(b)));S.own.forEach((o,k)=>{if(o===c.i+2)T.add(k)});T.delete(W.home);return T.size?S.b.filter(b=>ivVale(b)&&T.has(zoneB(b))):[]}
const ivVale=b=>!b.dead&&!b.o&&!B[b.t].trap&&b.t!=='stakes';
const ivMil=(c,n)=>{const o=c.q||c.r;o.mil=Math.max(0,o.mil+n)};
const ivVivi=w=>S.foe.filter(u=>u.g===w&&!u.dead);
function ivCasa(c,b){if(c.q){const p=citPorta(c.q);return comp(...p)===compB(b)?p:null}let m=1e9,o=null;for(const e of c.r.b){if(e.grow<1||compB(e)!==compB(b))continue;const d=Math.hypot(bcx(e)-bcx(b),bcz(e)-bcz(b))-(e.t==='castle'?30:0);if(d<m){m=d;o=e}}return o?[bcx(o),bcz(o)+bd(o)/2+1]:null}
// senza una strada via terra arrivano dal mare, su una spiaggia non troppo vicina
function ivSpiaggia(b){const X=Math.floor(bcx(b)),Z=Math.floor(bcz(b)),g=seaGrid(),k=compB(b);let m=1e9,o=null;for(let j=-34;j<=34;j++)for(let i=-34;i<=34;i++){const d=Math.hypot(i,j),x=X+i,z=Z+j;if(d<10||d>34||d>=m||!inb(x,z)||W.T[ix(x,z)]!==3||occM(ix(x,z))||comp(x,z)!==k)continue;for(const[a,c]of dirV){let q=3;while(q<12&&inb(x+a*q,z+c*q)&&g[ix(x+a*q,z+c*q)])q++;if(q>=12){m=d;o=[x,z,[a,c]];break}}}return o}
function ivParti(c,L){const o=c.q||c.r,dk=DIFF[S.diff].k,n=Math.min(Math.round(o.mil*(c.q?.4:.7)),c.q?8+livQ(c.q)*2:30);if(n<4)return 0;
  const b=L.find(b=>b.t==='outpost')||L[0],p=ivCasa(c,b),y=p?null:ivSpiaggia(b);if(!p&&!y)return 0;const s=p||y,sl=freeNear(Math.floor(s[0]),Math.floor(s[1]),Math.ceil(n/2)+1);if(!sl.length)return 0;if(c.q)citUM(c.q.i);
  const w=o.inv={gar:1,inv:1,realm:c.i,cit:c.q?.i,t:0,killed:0,n,home:[s[0],s[1]],rf:0},mx=['kspear','ksword','karch','ksword','kspear','kknight','karch'];S.gs.push(w);
  for(let i=0;i<n;i++){const q=sl[Math.min(i>>1,sl.length-1)],u=mkU(n>13&&i%14===13?'kcata':mx[i%7],q[0]+(i%2?.2:-.2),q[1],1);u.g=w;u.rk=u.k+(c.q?'_c'+c.q.i:'_'+c.i);if(!c.q)u.vet=.85+.15*dk;if(y)u.ship=8+Math.random()*2;S.foe.push(u)}ivMil(c,-n);
  if(y){const[a,e]=y[2];for(let q=0;q<Math.ceil(n/12);q++){const f=(q-(Math.ceil(n/12)-1)/2)*1.9;(w.nv||(w.nv=[])).push(S.ships[S.ships.push({vk:0,col:c.q?-1:c.i,war:1,x0:y[0]+.5+a*15+e*f,z0:y[1]+.5+e*15+a*f,x1:y[0]+.5+a*2.9+e*f,z1:y[1]+.5+e*2.9+a*f,t:0,d:8,ry:Math.atan2(-a,-e)})-1])}}
  emit(c.n+" attacks: "+n+" soldiers are marching on your buildings in its land.",'war',bcx(b),bcz(b));sfx('horn');return n}
function ivFine(c,w){for(const u of ivVivi(w)){u.dead=2;ivMil(c,1)}w.nv?.forEach(s=>s.out=1);w.end=1;(c.q||c.r).inv=null}
function ivSec(){if(S.demo||!S.founded)return;for(const c of ivC()){const o=c.q||c.r,w=o.inv;if(!c.ok){if(w)ivFine(c,w);o.ivT=0;continue}
    const L=ivMiei(c);
    if(w){const V=ivVivi(w);if(!V.length){ivFine(c,w);o.ivT=S.time+150/DIFF[S.diff].k;if(w.killed>=w.n){const g=w.n*9;S.gold+=inG('bott',g);emit("Attack repelled: "+c.n+': '+w.n+" enemies slain, "+g+" coins of loot.",'good',w.px,w.pz)}continue}
      if(w.t>12)w.nv?.forEach(s=>s.out=1);if(!w.via&&(!L.length||V.length<=w.n*.22||w.t>240)){w.via=1;w.t1=w.t;w.ff=null;V.forEach(u=>u.t=u.bt=null);emit("The soldiers of "+c.n+" withdraw.",'good',V[0].x,V[0].z)}
      if(w.via&&w.t-w.t1>70){ivFine(c,w);o.ivT=S.time+150/DIFF[S.diff].k;continue}
      if(!w.via)ivAiuto(w,V);continue}
    if(!L.length){o.ivT=0;continue}if(!o.ivT){o.ivT=S.time+30;emit(c.n+" will not accept your buildings in its land and is gathering soldiers. Prepare your defences.",'war',bcx(L[0]),bcz(L[0]));continue}
    if(S.time>o.ivT&&!ivParti(c,L))o.ivT=S.time+40}}
// i soldati fermi vicino agli edifici attaccati vanno incontro al nemico
function ivAiuto(w,V){if(!S.adef||!w.tgt||w.tgt.dead)return;const c={x:bcx(w.tgt),z:bcz(w.tgt)},q=w.cit===undefined?null:citQ(w.cit+100),n=nearest(c,q?V.filter(u=>Math.hypot(u.x-q.x,u.z-q.z)>citR(q)+19):V,16);if(!n)return;const L=S.u.filter(u=>!u.dead&&!u.brd&&!u.nv&&!u.ff&&!u.t&&!u.mu&&!u.bt&&Math.hypot(u.x-c.x,u.z-c.z)<30&&comp(u.x,u.z)===comp(n.x,n.z));if(!L.length)return;const h=L.map(u=>[u.hx??u.gx,u.hz??u.gz]);order(L,n.x,n.z,n);L.forEach((u,i)=>{u.hx=h[i][0];u.hz=h[i][1]})}
function ivMarcia(w,f,o,dt){const A=f.find(u=>!u.dead&&!(u.ship>0))||f.find(u=>!u.dead);if(!A)return;w.px=A.x;w.pz=A.z;const c=w.cit===undefined?{i:w.realm,r:S.rv[w.realm]}:{q:citQ(w.cit+100)};
  if(w.tgt?.dead){w.tgt=null;w.ff=null}if((w.rf-=dt)<=0){w.rf=1.5;if(w.via){if(!w.ff)w.ff=flow([ix(Math.floor(w.home[0]),Math.floor(w.home[1]))],1)}else{if(!w.tgt){let m=1e9;for(const b of ivMiei(c)){if(compB(b)!==comp(A.x,A.z))continue;const d=distB(A,b)*(B[b.t].line?2.5:b.t==='outpost'||b.t==='rocca'?.7:1);if(d<m){m=d;w.tgt=b}}}if(w.tgt)w.ff=flow(cellsOf(w.tgt),1);else{w.via=1;w.t1=w.t;w.ff=null}}}
  for(const u of f){if(u.dead)continue;const k=U[u.k];u.mv=0;u.cd-=dt;u.think-=dt;if(u.ship>0){u.ship-=dt;continue}
    if(w.via){if(Math.hypot(u.x-w.home[0],u.z-w.home[1])<3){u.dead=2;ivMil(c,1);continue}u.t=null}
    else if(u.think<=0){u.think=.4;if(u.t&&(u.t.dead||u.t.brd||Math.hypot(u.t.x-u.x,u.t.z-u.z)>k.rng+4))u.t=null;if(!u.t){const t=nearest(u,o,Math.max(k.rng,5));if(t&&(k.rng>2||los(u,t)))u.t=t}if(k.siege){u.bt=null;let m=k.rng;for(const b of S.b){if(!ivVale(b))continue;const d=distB(u,b);if(d<m){m=d;u.bt=b}}}}
    if(k.siege&&u.bt&&!u.bt.dead&&!w.via){if(u.cd<=0)strike(u,u.bt,1);continue}
    if(u.t&&!u.t.dead){const d=Math.hypot(u.t.x-u.x,u.t.z-u.z);if(d<=k.rng+.15){u.ry=Math.atan2(u.t.x-u.x,u.t.z-u.z);if(u.cd<=0)strike(u,u.t)}else if(k.rng<2&&!los(u,u.t))u.t=null;else step(u,u.t.x,u.t.z,dt);continue}
    if(!w.via&&w.tgt&&!w.tgt.dead&&distB(u,w.tgt)<=Math.min(k.rng,3.5)*.9){if(u.cd<=0)strike(u,w.tgt,1);continue}
    if(!w.ff)continue;const n=follow(u,w.ff,dt);if(!n)continue;const ob=S.by[occM(ix(n[0],n[1]))];
    if(ob&&!ob.o&&occM(ix(Math.floor(u.x),Math.floor(u.z)))!==ob.id){if(distB(u,ob)>.35)step(u,n[0]+.5,n[1]+.5,dt);else if(u.cd<=0)strike(u,ob,1);continue}
    step(u,n[0]+.5+(hsh(u.id,3)-.5)*.7,n[1]+.5+(hsh(u.id,4)-.5)*.7,dt)}}
{const G0=garrison;garrison=function(w,f,o,dt){return w.inv?ivMarcia(w,f,o,dt):G0(w,f,o,dt)};
 const S0=realmsSec;realmsSec=function(){S0();ivSec()};
 // chi è fuori a combattere conta nell'esercito salvato
 const P0=pack;pack=function(){const L=[];for(const o of[...S.rv,...(S.cit||[])]){const n=(o.inv?ivVivi(o.inv).length:0)+(o.b&&o.gar?ivVivi(o.gar).length:0);if(n){o.mil+=n;L.push([o,n])}}try{return P0()}finally{for(const[o,n]of L)o.mil-=n}}}
// abbattere un edificio richiede tempo: la difesa deve poter arrivare
{const H0=hurtB;hurtB=function(b,n,u){return H0(b,u?.g?.inv?n*.35:n,u)}}
