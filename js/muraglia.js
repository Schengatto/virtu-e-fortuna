'use strict';
// Difese sulle mura: torri, vedette, baliste, bastioni, batterie e fortezze prendono il posto dei tratti che coprono e la cinta resta chiusa
const MUROK=new Set(['tower','beacon','ballista','bastion','battery','fortezza']);
const suMura=(t,k)=>{if(!MUROK.has(t))return 0;const b=S.by[W.occ[k]];return b&&b.t==='wall'&&!b.o?b:0};
const muriSotto=(t,x,z,r)=>{const o=[],[w,h]=dims(t,r);for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(inb(x+i,z+j)){const b=suMura(t,ix(x+i,z+j));if(b)o.push(b)}return o};
{const P0=place;place=function(t,x,z,r,o={}){if(!MUROK.has(t)||o.o>1||o.id)return P0(t,x,z,r,o);const M=muriSotto(t,x,z,r),mu=M.map(b=>[b.x,b.z,b.l]);for(const b of M)removeB(b);const b=P0(t,x,z,r,o);if(mu.length)b.mu=mu;return b}}
// chi demolisce la difesa ritrova le mura che c'erano prima
{const R0=removeB;removeB=function(b,burn){const mu=b.mu;R0(b,burn);if(mu&&!burn&&!b.o)for(const[x,z,l]of mu)if(inb(x,z)&&!W.occ[ix(x,z)]&&!W.road[ix(x,z)])place('wall',x,z,0,{l,now:1})}}
const muroTxt=(t,g)=>{const n=g&&MUROK.has(t)?muriSotto(t,...g).length:0;return n===1?'sulle mura, sostituisce un tratto':n?'sulle mura, sostituisce '+n+' tratti':''};
// ---- soldati sui camminamenti: servono mura di pietra. Dall'alto si tira più lontano, si è al riparo e la mischia non arriva
const muroSu=(x,z)=>{const b=inb(x,z)&&S.by[W.occ[ix(x,z)]];return b&&!b.o&&(b.t==='wall'||b.t==='gate')&&b.l>=1&&b.grow>=1&&!(b.site&&!b.site.up)?b:null}, uY=u=>{const b=u.su&&u.mu&&muroSu(Math.floor(u.x),Math.floor(u.z));return hAt(u.x,u.z)+(b?(calY(b)-hAt(b.x+.5,b.z+.5)-.04)*Math.min(1,u.su):0)};
const muroCap=2, muroSale=u=>!U[u.k].cav&&!U[u.k].siege;
function muroPick(px,py){let o=null,m=Math.max(15,300/CAM.sd);for(const b of S.b){if(b.t!=='wall'&&b.t!=='gate'||Math.abs(b.x-CAM.sx)>50||Math.abs(b.z-CAM.sz)>50)continue;const s=scr(b.x+.5,hAt(b.x+.5,b.z+.5)+(b.l?.7:.4),b.z+.5);if(!s)continue;const d=Math.hypot(s[0]-px,s[1]-py);if(d<m){m=d;o=b}}return o}
const muroPosti=()=>{const m={};for(const u of S.u)if(!u.dead&&u.mu){const k=u.mu.c[0]+','+u.mu.c[1];(m[k]=m[k]||[]).push(u.mu.c[2])}return m};
// casella libera ai piedi delle mura, dalla parte del castello
function muroPiede(x,z){const s=seat(),cx=s?bcx(s):x,cz=s?bcz(s):z;let o=null,m=1e9;for(const[a,b]of NB){const X=x+a,Z=z+b;if(!walk(X,Z)||occM(ix(X,Z)))continue;const d=Math.hypot(X+.5-cx,Z+.5-cz)+(a&&b?.4:0);if(d<m){m=d;o=[X,Z]}}return o}
function salite(us,b){if(!b||b.o)return'';if(!muroSu(b.x,b.z))return b.l<1?'servono mura di pietra: sulla palizzata non si sale':'le mura sono ancora in costruzione';const L=us.filter(u=>!u.dead&&!u.brd&&muroSale(u)),no=us.length-L.length;if(!L.length)return'cavalieri e artiglieria non salgono sulle mura';
  // dal tratto indicato ci si allarga lungo la cinta, due soldati per tratto
  for(const u of L)if(u.mu&&!u.su)u.mu=null;const old=new Set(L);const P={};for(const u of S.u)if(!u.dead&&u.mu&&!old.has(u)){const k=u.mu.c[0]+','+u.mu.c[1];(P[k]=P[k]||[]).push(u.mu.c[2])}
  const q=[[b.x,b.z,[]]],vis=new Set([ix(b.x,b.z)]),posti=[];while(q.length&&posti.length<L.length&&vis.size<400){const[x,z,v]=q.shift(),path=v.concat([[x,z]]),oc=P[x+','+z]||[];if(muroSu(x,z).t==='wall')for(let i=0;i<muroCap;i++)if(!oc.includes(i))posti.push([x,z,i,path]);for(const[a,c]of dirV){const X=x+a,Z=z+c;if(!muroSu(X,Z)||vis.has(ix(X,Z)))continue;vis.add(ix(X,Z));q.push([X,Z,path])}}
  if(!posti.length)return'su questo tratto non c’è più posto';let f=null;for(let i=0;i<posti.length&&!f;i++)f=muroPiede(posti[i][0],posti[i][1]);if(!f)return'nessuno riesce ad avvicinarsi a queste mura';
  // i tiratori prendono i posti più vicini al punto scelto
  L.sort((a,c)=>U[c.k].rng-U[a.k].rng);const S1=L.slice(0,posti.length),giu=S1.filter(u=>!u.su);S1.forEach(u=>{if(u.su)scendi(u)});order(S1,f[0]+.5,f[1]+.5);S1.forEach((u,i)=>{const p=posti[i];u.mu={c:[p[0],p[1],p[2]],p:p[3],i:0,f,t:0,r:0}});FX.float.push({x:b.x+.5,z:b.z+.5,t:0,c:'#ffe27a'});sfx('click');
  return posti.length<L.length?'salgono in '+S1.length+', per gli altri non c’è posto':no?'cavalieri e artiglieria restano a terra':''}
function scendi(u){if(u.su){const x=Math.floor(u.x),z=Math.floor(u.z),f=muroPiede(x,z)||freeNear(x,z,1)[0]?.map(Math.floor);if(f){u.x=f[0]+.5;u.z=f[1]+.5}}u.su=0;u.mu=null}
{const O0=order;order=function(us,...a){for(const u of us)if(u.mu)scendi(u);return O0(us,...a)}}
// restituisce 1 se il soldato è sulle mura e pensa a tutto questa funzione
function suMuro(u,dt,f){const m=u.mu,k=U[u.k];if(!u.su){m.t+=dt;const d=Math.hypot(m.f[0]+.5-u.x,m.f[1]+.5-u.z);if(d<1.5||(!u.ff&&d<3.5)){if(!muroSu(...m.p[0])){u.mu=null;return 0}u.su=.05;u.ff=u.t=u.bt=u.atk=null}else{if(!u.ff&&!u.t&&m.t>3){if(++m.r>3){u.mu=null;return 0}m.t=0;const q=u.mu;u.mu=null;order([u],m.f[0]+.5,m.f[1]+.5);u.mu=q}return 0}}
  u.mv=0;u.cd-=dt;u.think-=dt;u.su=Math.min(1,u.su+dt*2);const W0=muroSu(Math.floor(u.x),Math.floor(u.z));if(!W0&&m.i>0){u.su=0;u.mu=null;for(let i=0;i<4;i++)puff(u.x,hAt(u.x,u.z)+.3,u.z,2,.7);hurtU(u,u.max*.35,null,1);u.gx=u.x;u.gz=u.z;return 1}
  // lungo il camminamento fino al proprio posto
  if(m.i<m.p.length){const[x,z]=m.p[m.i],ul=m.i===m.p.length-1,o=ul?muroOff(m.c):[0,0],tx=x+.5+o[0],tz=z+.5+o[1];if(!muroSu(x,z)){u.mu.p=m.p.slice(0,Math.max(1,m.i));m.i=m.p.length;const c=m.p[m.p.length-1];m.c=[c[0],c[1],m.c[2]]}else{step(u,tx,tz,dt,.85);if(Math.hypot(tx-u.x,tz-u.z)<.08)m.i++}}
  const R=k.rng>2?k.rng+1.5:1.7;if(u.think<=0){u.think=.35;if(u.t&&(u.t.dead||Math.hypot(u.t.x-u.x,u.t.z-u.z)>R))u.t=null;if(!u.t)u.t=nearest(u,f,R)}if(u.t&&!u.t.dead&&m.i>=m.p.length){u.ry=Math.atan2(u.t.x-u.x,u.t.z-u.z);if(u.cd<=0&&Math.hypot(u.t.x-u.x,u.t.z-u.z)<=R)strike(u,u.t)}else if(m.i>=m.p.length&&!u.t){const s=seat();if(s&&!u.mv)u.ry=Math.atan2(u.x-bcx(s),u.z-bcz(s))}u.gx=u.x;u.gz=u.z;return 1}
// due soldati affiancati lungo il tratto
const muroOff=c=>{const l=muroSu(c[0]+1,c[1])||muroSu(c[0]-1,c[1]),s=c[2]?.24:-.24;return l?[s,0]:[0,s]};
function muroTorna(u,c){if(!muroSu(c[0],c[1]))return;const o=muroOff(c);u.x=c[0]+.5+o[0];u.z=c[1]+.5+o[1];u.gx=u.x;u.gz=u.z;u.su=1;u.mu={c:c.slice(),p:[[c[0],c[1]]],i:1,f:[c[0],c[1]],t:0,r:0}}
// dietro i merli arriva la metà dei colpi
{const H0=hurtU;hurtU=function(t,n,by,pz){return H0(t,t.su&&!pz?n*.5:n,by,pz)}}
// scheda delle mura: chi c'è sopra e chi può salirci
{const P0=UI.p_b;UI.p_b=function(){const h=P0.call(this),b=this.sel;if(!b||b.o||b.t!=='wall'&&b.t!=='gate'||!S.founded||S.demo)return h;const n=S.u.filter(u=>!u.dead&&u.mu).length,L=muroLib();return h+`<h3>Soldati sulle mura</h3>`+(b.l<1?'<p>Con le mura di pietra i soldati possono salire sul camminamento.</p>':`<p>Seleziona fanti o tiratori e indica un tratto di mura per farli salire, due per tratto. Da lassù tirano più lontano, subiscono metà dei danni e la mischia non li raggiunge. Se il tratto crolla, cadono e si feriscono.</p><div class="row"><span class="f">Sulle mura adesso</span><b>${n}</b></div><div class="act"><button class="pri" data-a="musu" ${L.length?'':'disabled'}>Fai salire i tiratori${L.length?', '+L.length:''}</button>${n?'<button data-a="mugi">Falli scendere tutti</button>':''}</div>`)}}
const muroLib=()=>S.u.filter(u=>!u.dead&&!u.brd&&!u.mu&&!u.ally&&!u.nv&&muroSale(u)&&U[u.k].rng>2);
Object.assign(UI.acts,{musu(){const b=UI.sel;if(b)say(salite(muroLib(),b));UI.side(1)},mugi(){for(const u of S.u)if(u.mu){scendi(u);u.gx=u.x;u.gz=u.z;u.ff=null}sfx('click');UI.side(1)}});

// ---- una strada che attraversa le mura: quel tratto diventa una porta dello stesso livello, e i costruttori la montano sul posto
const muroDi=(x,z)=>{const b=inb(x,z)&&S.by[W.occ[ix(x,z)]];return b&&!b.o&&b.t==='wall'&&b.grow>=1&&!b.site?b:null};
const muroQui=(x,z)=>{const b=inb(x,z)&&S.by[W.occ[ix(x,z)]];return b&&!b.o&&(b.t==='wall'||b.t==='gate'||MUROK.has(b.t))?b:null};
function varcoNo(b){const e=muroQui(b.x+1,b.z),o=muroQui(b.x-1,b.z),s=muroQui(b.x,b.z+1),n=muroQui(b.x,b.z-1);if((e||o)&&(s||n))return'la porta si apre solo in un tratto di mura dritto';if([e,o,s,n].some(q=>q?.t==='gate'))return'c’è già una porta qui accanto';return''}
// la strada può attraversare le mura, non correrci sopra
function varcoOk(x,z){const b=muroDi(x,z);if(!b||varcoNo(b)||othr(ix(x,z)))return false;if(!line)return true;const L=linePts(),i=L.findIndex(p=>p[0]===x&&p[1]===z);return![L[i-1],L[i+1]].some(p=>p&&muroQui(...p))}
function varco(b,t){const k=ix(b.x,b.z);b.t='gate';b.daM=W.road[k]?2:1;b.hp=Math.round(b.hp/B.wall.hp[b.l]*B.gate.hp[b.l]);W.road[k]=t==='paved'?2:1;markRd(b.x,b.z);S.rc=(S.rc||0)+1;if(S.ter)terDirty();openSite(b);S.net=1;W.dirty=1;G3.wd=1;if(UI.sel===b)UI.side(1)}
{const C0=closeSite;closeSite=function(b){C0(b);if(b.daM){b.daM=0;emit('Porta aperta nelle mura.','unit',b.x+.5,b.z+.5)}};
 // annullando i lavori il tratto di mura torna com'era
 const K0=cancelSite;cancelSite=function(b){if(!b.daM||b.t!=='gate')return K0(b);const k=siteCost(b),i=ix(b.x,b.z);for(const r in k)if(r==='g')S.gold+=inG('rimb',k.g);else addRes(r,k[r]);b.site=null;b.t='wall';b.grow=1;b.daM=0;b.hp=Math.round(b.hp/B.gate.hp[b.l]*B.wall.hp[b.l]);W.road[i]=0;markRd(b.x,b.z);S.rc=(S.rc||0)+1;S.net=1;W.dirty=1;G3.wd=1;if(UI.sel===b)UI.side(1)}}
