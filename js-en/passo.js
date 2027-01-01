'use strict';
// MOVIMENTO E GESTI: chi cammina o traina segue la sua strada con velocità continua, curva invece di scattare e appoggia i piedi dove passa
let CK=0,MDT=0,ckT=0,ckF=0;
const MV=new WeakMap();
// una volta per fotogramma: tempo di gioco trascorso e orologio dei gesti, che a velocità alta non diventa frenetico
function mossoT(){MDT=clamp(S.time-ckT,0,.3);ckT=S.time;CK+=MDT*Math.min(1,1.6/Math.max(1,SPD));ckF++}
// o = chi si muove; restituisce lo stato da disegnare. t: morbidezza, A: ampiezza del passo, s: scala, ry: dove guarda da fermo, lato: scarto a destra
function mosso(o,x,z,{t=.13,A=.75,s=1,ry,lato=0}={}){let p=MV.get(o);const nuovo=!p||ckF-p.f>2||Math.abs(x-p.x)+Math.abs(z-p.z)>3;
  if(nuovo){p={x,z,vx:0,vz:0,ry:ry??o.ry??0,ph:o.ph||0,m:0,v:0,a:0,f:ckF,r:Math.random(),n:-1,g:0,k:'',T:[],X:x,Z:z};MV.set(o,p)}
  const dt=MDT;if(p.f===ckF&&!nuovo)return p;p.f=ckF;if(dt>0){p.a+=dt;const w=2/t,q=w*dt,e=1/(1+q+.48*q*q+.235*q*q*q);
    for(const[a,va,g]of[['x','vx',x],['z','vz',z]]){const c=p[a]-g,h=(p[va]+w*c)*dt;p[va]=(p[va]-w*h)*e;p[a]=g+(c+h)*e}
    p.v=Math.hypot(p.vx,p.vz);p.m+=((p.v>.06?clamp(p.v/.45,.25,1):0)-p.m)*Math.min(1,dt*9);p.ph+=p.v*dt*7.14/(A*s);
    const g=p.v>.12?Math.atan2(p.vx,p.vz):ry??p.ry;let d=(g-p.ry)%6.28319;if(d>Math.PI)d-=6.28319;if(d<-Math.PI)d+=6.28319;p.ry+=clamp(d*Math.min(1,dt*9),-dt*7,dt*7);p.g=Math.max(0,p.g-dt*2.2)}
  const k=nuovo?1:Math.min(1,dt*2);p.ox=lerp(p.ox||0,-Math.cos(p.ry)*lato,k);p.oz=lerp(p.oz||0,Math.sin(p.ry)*lato,k);p.X=p.x+p.ox;p.Z=p.z+p.oz;return p}
const nasce=p=>Math.min(1,.35+p.a*2.6);
// il secondo carro ripercorre la scia del primo, a distanza L
function sciaC(p,L){const T=p.T,l=T[T.length-1];if(!l||Math.hypot(l[0]-p.X,l[1]-p.Z)>.05){T.push([p.X,p.Z]);if(T.length>60)T.shift()}let x=p.X,z=p.Z,r=L;for(let i=T.length;i--;){const d=Math.hypot(T[i][0]-x,T[i][1]-z);if(d>=r&&d>1e-4){const f=r/d;return[lerp(x,T[i][0],f),lerp(z,T[i][1],f)]}r-=d;x=T[i][0];z=T[i][1]}const q=T.length>1?Math.atan2(T[1][0]-T[0][0],T[1][1]-T[0][1]):p.ry;return[x-Math.sin(q)*r,z-Math.cos(q)*r]}
// un colpo intero: si carica piano, resta un attimo in alto, cade accelerando, rimbalza e si libera. a = alzato, b = colpito
const COLPO=.66, morb=t=>t*t*(3-2*t), battuta=(u,a,b)=>{const c=lerp(a,b,.6);return u<.44?lerp(c,a,morb(u/.44)):u<.54?a:u<COLPO?a+(b-a)*((u-.54)/.12)**2:u<.8?b-(b-a)*.09*Math.sin((u-COLPO)/.14*Math.PI):lerp(b,c,morb((u-.8)/.2))};
const Q0=[0,0,0,0,0,0,0,0,0];
// gesto del mestiere k; fa(i) parte nell'istante in cui l'attrezzo colpisce
const GEST={w_axe:[1.25,7],w_pick:[1.4,6],w_hoe:[1.75,6],w_ham:[.62,7]};
function gesto(k,p,fa){const g=GEST[k];if(!g)return Q0;const t=CK/(g[0]*(.9+p.r*.2))+p.r*9,n=Math.floor(t),u=t-n,c=n%g[1],B=(a,b)=>battuta(u,a,b);
  // ogni tanto si raddrizza e riprende fiato
  if(c===g[1]-1){const e=Math.sin(Math.min(1,u*1.0)*Math.PI);p.n=n;return k==='w_ham'?[.15*(1-e)+.45,0,.1*e,.1+.1*e,.4,0,.1,0,0]:[.5,0,.3*Math.sin(u*6.283),.1-.16*e,.3+1.2*e,0,.1,.04*e,0]}
  if(u>=COLPO&&p.n!==n){p.n=n;if(MDT>0&&fa)fa()}
  if(k==='w_axe')return[B(-.85,.95),B(0,.03),B(-.62,.42),B(-.04,.3),B(.9,1.7),B(-.5,.35),.75,B(-.07,.06),0];
  if(k==='w_pick')return[B(-1.25,1.05),B(-.02,.03),B(-.16,.12),B(-.14,.5),B(1.9,1.5),0,B(.45,.95),0,0];
  if(k==='w_ham')return[B(-.75,.85),0,B(-.14,.1),B(.08,.22),.5,0,.35,0,0];
  // zappa: colpisce davanti e poi tira la terra a sé
  const tira=u>COLPO?Math.sin((u-COLPO)/(1-COLPO)*Math.PI):0;return[B(-.7,1.1)-tira*.3,B(0,.05)-tira*.05,B(-.14,.1),B(.06,.52)-tira*.14,B(1.5,1.2),0,B(.35,.75),0,0]}
// chi cammina: dondola appena, e sotto un peso si piega in avanti; g = ha appena raccolto o posato qualcosa
function andatura(p,peso,T){const s=Math.sin(p.ph),q=peso?.17:.0,g=Math.sin(p.g*Math.PI);return[peso==='wood'?-2.05:peso?-.35:0,0,0,q*Math.min(1,.5+p.m)+g*.75+(p.m<.1?.02*Math.sin(CK*1.7+p.r*9):0),peso==='wood'?0:peso?.9:g*1.6,0,g*.8,s*p.m*(peso?.06:.035),0]}
// scossa dell'albero a ogni colpo d'ascia
const SCO=new Map();
function scuoti(t,e,ry){if(CAM.sd<30)SCO.set(e,{q:1,ry,t})}
function scosse(){for(const[e,s]of SCO){s.q-=MDT*3;if(e[2]!==1||!tm(s.t)?.includes(e)){SCO.delete(e);continue}setTree(e,1,s.q>0?.055*s.q*Math.sin(s.q*17):0,s.ry);if(s.q<=0)SCO.delete(e)}}

// ---- carri: ruote a raggi che girano davvero, e si vede se viaggiano carichi o vuoti
function ruotaG(g,x,y,z,r,c=P.wd2){const b=g.base,L=g.limb;g.limb=10;g.base=[x,y,z,r];const n=g.lo?8:12;for(let i=0;i<n;i++){const a=i/n*6.28319,e=(i+1)/n*6.28319,p=(q,k,w)=>[x+w,y+Math.cos(q)*k,z+Math.sin(q)*k],i0=r*.8,w=.018;for(const s of[-1,1]){const A=p(a,i0,s*w),B2=p(e,i0,s*w),C=p(e,r,s*w),D=p(a,r,s*w);s>0?g.quad(D,C,B2,A,c,9):g.quad(A,B2,C,D,c,9)}g.quad(p(a,r,-w),p(e,r,-w),p(e,r,w),p(a,r,w),'#4d4a48',9);g.quad(p(a,i0,w),p(e,i0,w),p(e,i0,-w),p(a,i0,-w),c,9)}
  for(let i=0;i<6;i++){const a=i/6*6.28319;g.seg([x,y,z],[x,y+Math.cos(a)*r*.85,z+Math.sin(a)*r*.85],.011,.009,P.wd,9,4)}g.seg([x-.035,y,z],[x+.035,y,z],.026,.026,'#5a5048',9,7);g.limb=L;g.base=b}
function carretto(g,c){g.limb=0;animal(g,0,.3,0,'#9b7b58','#6f543a',1.3);g.seg([-.17,.13,-.3],[.17,.13,-.3],.014,.014,'#5a5048',9,5);g.box(0,.155,-.3,.3,.03,.5,P.wd,3);for(const s of[-1,1]){g.box(s*.145,.185,-.3,.022,.1,.5,P.wd2,3);for(const z of[-.52,-.3,-.08])g.box(s*.158,.15,z,.018,.15,.025,P.wd,3);ruotaG(g,s*.19,.13,-.3,.13);g.seg([s*.12,.17,-.06],[s*.1,.27,.42],.012,.01,P.wd2,9,5);g.seg([s*.1,.27,.38],[0,.31,.4],.009,.009,'#4a2f1c',9,4)}g.box(0,.185,-.545,.29,.08,.02,P.wd2,3);g.box(0,.185,-.055,.29,.07,.02,P.wd2,3);
  if(!c)return;if(c==='wood'){for(let i=0;i<5;i++){const y=.215+(i>2?.065:0),x=i>2?(i-3.5)*.075:(i-1)*.08;g.seg([x,y,-.58],[x,y,-.03],.036,.034,'#8a5f3a',9,7);g.seg([x,y,-.584],[x,y,-.58],.03,.03,'#d9b27a',9,7)}}
  else if(c==='planks'){for(let i=0;i<5;i++)g.box((i%2)*.02-.01,.19+i*.026,-.3,.22,.022,.56,i%2?'#d0a468':'#c29458',9)}
  else for(let i=0;i<5;i++){const x=(i%2-.5)*.13,z=-.45+(i>>1)*.15;g.ball(x,.25+(i>3?.05:0),z,.068,.07,.07,'#c9b288',9,8,5);g.ball(x,.305+(i>3?.05:0),z,.05,.03,.05,c,9,7,4)}}
UM.cart=g=>carretto(g,'#d8c9a0');UM.cart0=g=>carretto(g);UM.ca_wood=g=>carretto(g,'wood');UM.ca_planks=g=>carretto(g,'planks');
const caricoK=ld=>{let k='',m=0;for(const r in ld||{})if(ld[r]>m){m=ld[r];k=r}if(!k)return'cart0';const u='ca_'+k;if(!UM[u]){const c=LOADC[k]||MATC[k]||RES[k]?.c||'#d8c9a0';UM[u]=g=>carretto(g,c)}return u};
// disegna un carro; lato = tiene la destra, così due carri che si incrociano non si attraversano
function carroU(k,o,x,z,s=.95,ry,lato=.1){const p=mosso(o,x,z,{t:.3,A:.6,s,ry,lato}),y=hAt(p.X,p.Z),a=hAt(p.X+Math.sin(p.ry)*.35,p.Z+Math.cos(p.ry)*.35),b=hAt(p.X-Math.sin(p.ry)*.35,p.Z-Math.cos(p.ry)*.35),d=clamp(Math.atan2(b-a,.7),-.35,.35);p.i=lerp(p.i??d,d,Math.min(1,MDT*8));
  putU(k,p.X,Math.max(y,(a+b)/2)+.04+Math.abs(Math.sin(p.ph))*.006*p.m,p.Z,p.ry,p.ph,.6*p.m,0,s*nasce(p),p.i,p.v>.1?[0,0,0,0,0,0,0,0,Math.sin(p.ph*.5)*.012]:undefined);return p}
// carovana: primo carro, secondo sulla sua scia, mercante a piedi di fianco
function carovana(c,k,s){const p=carroU('cart',c,c.x,c.z,s),[x,z]=sciaC(p,1.15);let q=p.q;if(!q)q=p.q={ry:p.ry,ph:p.ph+1};carroU('cart',q,x,z,s*.97,p.ry,0);const e=p.w||(p.w={ph:p.ph}),w=mosso(e,p.X+Math.cos(p.ry)*.44,p.Z-Math.sin(p.ry)*.44,{t:.2,A:.7,ry:p.ry});putU(k,w.x,hAt(w.x,w.z)+.03,w.z,w.ry,w.ph,.7*w.m,0,.95,0,andatura(w,0));return p}
