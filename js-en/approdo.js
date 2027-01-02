'use strict';
// NAVI MERCANTILI DI PASSAGGIO: arrivano dal mare aperto, oltre il bordo della carta, attraccano e se ne vanno per la stessa via
const APR_V=3.1,APR_X=46,APR_C={k:'',m:new Map()};
function rottaDaFuori(p,l){const k=W.seed+'_'+W.map+'_'+N;if(APR_C.k!==k){APR_C.k=k;APR_C.m.clear()}const id=p.x+'_'+p.z+'_'+p.r+'_'+l;if(APR_C.m.has(id))return APR_C.m.get(id);
 const[a,b]=dirV[p.r],X=bcx(p)+a*6+b*1.6*l,Z=bcz(p)+b*6+a*1.6*l,C=[];
 for(const[dx,dz]of[[-1,0],[1,0],[0,-1],[0,1]])for(const o of[0,-38,38]){const ex=dx?(dx<0?1.5:N-1.5):clamp(X+o,3,N-3),ez=dz?(dz<0?1.5:N-1.5):clamp(Z+o,3,N-3),c=seaCell(ex,ez);if(c<0)continue;const x=c%N+.5,z=Math.floor(c/N)+.5,f=dx?(dx<0?x:N-x):(dz<0?z:N-z);if(f>7)continue;C.push({x,z,dx,dz,q:Math.hypot(x-X,z-Z)-(dx*a+dz*b>0?14:0)})}
 C.sort((a,b)=>a.q-b.q);let best=null,prove=0;for(const c of C){if(prove>=3||best&&c.q>best.L)break;prove++;const P=seaPath(c.x,c.z,X,Z);if(!P||P.length<2)continue;const e=P[P.length-1];if(Math.hypot(e[0]-X,e[1]-Z)>5||Math.hypot(P[0][0]-c.x,P[0][1]-c.z)>5)continue;
  const pt=[[c.x+c.dx*20,c.z+c.dz*20],...P.map(q=>[q[0],q[1]])],cu=[0];for(let i=1;i<pt.length;i++)cu.push(cu[i-1]+Math.hypot(pt[i][0]-pt[i-1][0],pt[i][1]-pt[i-1][1]));const L=cu[cu.length-1];if(!best||L<best.L)best={pt,cu,L}}
 if(!best)best={pt:[[X+a*16,Z+b*16],[X,Z]],cu:[0,16],L:16};APR_C.m.set(id,best);return best}
// gente = nave con forestieri a bordo: sosta breve e fianco opposto del molo. Torna i secondi che mancano all'attracco
function rottaMerc(p,gente){const r=rottaDaFuori(p,gente?-1:1),mx=S.tut?18:gente?34:APR_X,sp=Math.max(APR_V,(r.L+6)/mx),[a,b]=dirV[p.r];
 if(S.ships.length<14)S.ships.push({vk:0,trade:1,gente:gente?1:0,por:p.id,pt:r.pt,cu:r.cu,L:r.L,sp,u:0,w:0,st:0,wait:gente?14:SOSTA,x1:p.x,z1:p.z,rm:Math.atan2(-a,-b)});return Math.ceil((r.L+6.2)/sp)}
function rottaPunto(s,u){u=clamp(u,0,s.L);let i=s.ri||1;while(i<s.cu.length-1&&s.cu[i]<u)i++;while(i>1&&s.cu[i-1]>u)i--;s.ri=i;const a=s.pt[i-1],b=s.pt[i],f=(u-s.cu[i-1])/Math.max(.001,s.cu[i]-s.cu[i-1]);return[lerp(a[0],b[0],f),lerp(a[1],b[1],f)]}
const gira=(a,b,m)=>{let d=(b-a)%6.28319;if(d>Math.PI)d-=6.28319;if(d<-Math.PI)d+=6.28319;return a+clamp(d,-m,m)};
function rottaPasso(s,dt,T){if(s.out===1&&s.st<2)s.st=2;
 if(s.st===0){const r=s.L-s.u;s.u+=s.sp*Math.min(1,.12+r/5)*dt;const a=rottaPunto(s,s.u-.8),b=rottaPunto(s,Math.min(s.L,s.u+.8));if(s.ry===undefined)s.ry=Math.atan2(b[0]-a[0],b[1]-a[1]);s.ry=gira(s.ry,r<1.5?s.rm:Math.atan2(b[0]-a[0],b[1]-a[1]),dt*(r<1.5?.5:1.3));if(s.u>=s.L-.02){s.u=s.L;s.st=1}}
 else if(s.st===1){s.w+=dt;s.ry=gira(s.ry,s.rm,dt*.5);if(s.w>s.wait){s.st=2;s.v=0}}
 else{const a=rottaPunto(s,s.u),b=rottaPunto(s,Math.max(0,s.u-1.8)),t=s.u>.1?Math.atan2(b[0]-a[0],b[1]-a[1]):s.ry;s.ry=gira(s.ry,t,dt*.9);s.v=Math.min(s.sp,(s.v||0)+dt*.7);s.u-=s.v*Math.max(.02,Math.cos(s.ry-t))*dt;if(s.u<=0)return 1}
 const q=rottaPunto(s,s.u),m=s.m;s.x=q[0];s.z=q[1];m.position.set(q[0],Math.sin(T*1.4+s.x1)*.05,q[1]);m.rotation.set(Math.sin(T*1.1)*.03,s.ry,Math.sin(T*1.3+s.z1)*.05);return 0}
