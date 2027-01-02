// Pirati: galee nere che pattugliano il mare, inseguono i mercantili carichi e a volte sbarcano
const PIRN={pace:1,norm:2,hard:3,epic:4};
function pirSpot(far){const g=seaGrid();for(let t=0;t<200;t++){const x=Math.floor(Math.random()*N),z=Math.floor(Math.random()*N);if(g[z*N+x]!==1)continue;const X=x+.5,Z=z+.5;if(far&&(Math.hypot(X-W.cx,Z-W.cz)<70||S.rv.some((r,i)=>r.alive&&Math.hypot(X-W.I[i+1].wx,Z-W.I[i+1].wz)<34)))continue;return[X,Z]}return null}
function addPirate(){const p=pirSpot(1);if(!p)return;S.pir.push({id:++S.uid,x:p[0],z:p[1],ry:0,p:null,i:0,hp:260,st:'roam',t:Math.random()*4,cool:60})}
function pirGo(s,x,z){s.p=seaPath(s.x,s.z,x,z);s.i=0}
function sinkPirate(s,why){naufragio(s);S.pir.splice(S.pir.indexOf(s),1);S.pirAt=S.time+(cvL().length?90:200);const g=110+Math.floor(Math.random()*70);csGetta(s,g);S.sunk=(S.sunk||0)+1;emit(why+" The crates with "+g+" coins and other goods are floating at sea, collect them with a ship.",'good',s.x,s.z)}
function boardShip(s,m){s.cool=150;s.st='roam';s.p=null;s.t=3;const arm=TK('caracca')*.35+TK('bomb')*.35+PG('colombo')*.1;for(let i=0;i<12;i++)puff((s.x+m.x)/2+(Math.random()-.5)*2,.4+Math.random()*.6,(s.z+m.z)/2+(Math.random()-.5)*2,i%3?0:1,1.1);sfx('boom');
  if(Math.random()<arm)return sinkPirate(s,"Your cannons sink a pirate ship!");let n=0;for(const r in m.c){const q=Math.ceil(m.c[r]*(TK('assic')?.3:.6));m.c[r]-=q;n+=q;if(m.c[r]<.05)delete m.c[r]}const g=Math.min(Math.floor(S.gold),Math.round((40+Math.random()*50)*(TK('assic')?.5:1)));S.gold-=outG('furt',g);emit("Pirates board your ship: you lose "+(n?n+" goods and ":'')+g+" coins. With the carrack and cannons you will be able to repel them.",'bad',m.x,m.z)}
function pirTick(dt){for(const s of[...S.pir]){s.cool-=dt;const v=(s.st==='chase'?2.5:s.st==='raid'?2.4:s.st==='fl'?2.2*(s.len||1):1.6)*SPK();
    if(s.p){const n=s.p[s.i+1];if(!n)s.p=null;else{const d=Math.hypot(n[0]-s.x,n[1]-s.z);if(d<.2)s.i++;else{const q=Math.min(d,v*dt);let a=Math.atan2(n[0]-s.x,n[1]-s.z)-s.ry;while(a>Math.PI)a-=6.283;while(a<-Math.PI)a+=6.283;s.ry+=a*Math.min(1,dt*2);{const k=q*clamp(Math.cos(a)*1.25,0,1);s.x+=(n[0]-s.x)/d*k;s.z+=(n[1]-s.z)/d*k}}}}
    if(s.st==='chase'){const m=S.fl.find(f=>f.id===s.tg);if(!m||m.dock!==null||Math.hypot(m.x-s.x,m.z-s.z)>40){s.st='roam';s.p=null;s.cool=40}else if(Math.hypot(m.x-s.x,m.z-s.z)<2.4)boardShip(s,m)}
    else if(s.st==='raid'&&!s.p)landPirates(s)}}
function pirSec(){if(!S.founded)return;const max=cvMax();if(S.time>(S.pirAt||0)&&S.pir.length<max){addPirate();S.pirAt=S.time+(cvL().length?45:140)}
  for(const s of[...S.pir]){
    // torri, castello e fortezze sulla costa tirano sulle navi a portata
    for(const b of S.b){const d=B[b.t];if(!d.rng||b.grow<1||(d.w&&b.w<1))continue;if(Math.hypot(bcx(b)-s.x,bcz(b)-s.z)<d.rng[b.l]+4){mira(b,s);b.spT=S.time;s.hp-=d.dmg[b.l]*.55*dmgMul(b.t);if(Math.random()<.4)shoot(bcx(b),b.y+2,bcz(b),{x:s.x+(Math.random()-.5),z:s.z+(Math.random()-.5),dead:1},0,{by:null})}}
    if(s.hp<=0){sinkPirate(s,"Your towers sink a pirate ship!");continue}
    if(s.st==='roam'){const m=s.cool<0&&S.time>(S.peace||0)&&S.fl.find(f=>f.dock===null&&f.p&&(NAVI[f.t].gun<8||NAVI[f.t].cl==='m'&&f.hp<NAVI[f.t].hp*.6)&&(!scVicine(f)||Math.random()<.008)&&Math.hypot(f.x-s.x,f.z-s.z)<24);if(m){s.st='chase';s.tg=m.id;s.rt=0;cartolina('pirati',"Black sails on the horizon");emit("Black sails in sight: a pirate ship is chasing yours!",'bad',s.x,s.z);sfx('horn')}
      else if(!s.p){s.t--;if(s.t<=0){const q=pirSpot(0);if(q)pirGo(s,...q);s.t=3+Math.random()*6}}}
    else if(s.st==='chase'){s.rt=(s.rt||0)-1;if(s.rt<=0){const m=S.fl.find(f=>f.id===s.tg);if(m)pirGo(s,m.x,m.z);s.rt=2}}}
  // incursioni: sul tuo feudo o su quello dei rivali
  const calm=S.time<(S.peace||0);if(calm&&S.peace>=SENZA)return;if(S.raidAt===undefined)S.raidAt=Math.max(S.time,S.peace||0)+DIFF[S.diff].gap*(.7+Math.random()*.5);
  if(!calm&&S.time>S.raidAt&&S.pir.length){const w=S.wave,L=S.pir.filter(s=>s.st==='roam');if(!L.length)return;const chi=presMira(),own=chi<0;if(own){if(S.wv||w.kind||w.at-S.time<95+WARN()||S.time-(S.la??-1e9)<gapMin()){S.raidAt=S.time+90;return}const sp=spawnPt('pirate');if(!sp[2]){S.raidAt=S.time+200;return}const s=L.sort((a,b)=>Math.hypot(a.x-sp[0],a.z-sp[1])-Math.hypot(b.x-sp[0],b.z-sp[1]))[0];s.st='raid';s.sp=sp;pirGo(s,sp[0]+sp[2][0]*7,sp[1]+sp[2][1]*7);cartolina('pirati',"Black sails on the horizon");emit("A pirate ship is heading for your coast: prepare your defences!",'war',sp[0],sp[1]);sfx('horn')}
    else{const A=alive();if(A.length){const i=chi;S.rv[i].mil=Math.max(0,S.rv[i].mil-2-Math.random()*3-6*presK(i));for(const k of REALMS[i].sell)if(S.sto[i][k])S.sto[i][k]=Math.floor(S.sto[i][k]*.7);emit("Pirates have plundered the coasts: "+REALMS[i].isl+'.','')}}
    S.raidAt=S.time+DIFF[S.diff].gap*presGap()*(1.1+Math.random()*.7)}}
function landPirates(s){const w=S.wave;if(S.wv){s.st='roam';s.t=5;return}S.pir.splice(S.pir.indexOf(s),1);S.pirAt=S.time+160;const n=w.n;Object.assign(w,{raid:{n,at:w.at,last:w.last},kind:'pirate',realm:-1,pow:(5+prestige(-1)/45)*DIFF[S.diff].k,sx:s.sp[0],sz:s.sp[1],sea:s.sp[2],trib:0,mira:magaz().length&&Math.random()<MIRA.pirate?1:0});startWave()}
function drawPirates(T){for(const s of S.pir){if(!s.m){s.m=new THREE.Mesh(shipGeo(2,'#1f1b1d'),mat3);s.m.castShadow=true;sc.add(s.m);G3.shipM.push(s.m)}s.m.position.set(s.x,Math.sin(T*1.4+s.id)*.05,s.z);s.m.rotation.set(Math.sin(T*1.1+s.id)*.03,s.ry,Math.sin(T*1.3+s.id)*.05)}
  if(G3.pirL)for(const s of G3.pirL)if(!S.pir.includes(s)&&s.m){sc.remove(s.m);s.m=null}G3.pirL=[...S.pir]}
