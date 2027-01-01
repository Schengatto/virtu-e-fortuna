// Lavoro fisico: ogni lavoratore esce, raggiunge il posto, lavora e riporta il carico; un carro per edificio consegna al deposito.
Object.assign(UM,{
 w_axe:g=>man(g,{c:'#a5482f',arm:'#a5482f',hair:'#5a3720',beard:'#5a3720',h:'cap',hc:'#6b4a2e',w:'axe'}), w_pick:g=>man(g,{c:'#7a6a58',arm:'#a89a84',h:'hood',hc:'#5f5348',beard:'#4a3a2e',w:'t',tool:(g,X,Z)=>{g.cyl(X,.12,Z,.01,.011,.44,6,P.wd2,9);g.seg([X,.55,Z],[X,.515,Z+.15],.015,.003,'#8d979f',9,5);g.seg([X,.55,Z],[X,.52,Z-.13],.015,.004,'#8d979f',9,5)}}),
 w_hoe:g=>man(g,{c:'#8c8a4a',arm:'#eadfc6',h:'straw',w:'t',tool:(g,X,Z)=>{g.cyl(X,.03,Z,.009,.009,.62,6,P.wd2,9);g.seg([X,.64,Z],[X,.6,Z+.13],.012,.01,'#8d979f',9,5);g.box(X,.55,Z+.135,.07,.06,.008,'#c3cbd1',9)}}),
 w_ham:g=>man(g,{c:'#c49a4a',arm:'#d9a179',hair:'#3a2a1e',beard:'#3a2a1e',apron:'#6b4326',w:'t',tool:(g,X,Z)=>{g.cyl(X,.18,Z,.009,.01,.26,6,P.wd2,9);g.push(X,.43,Z-.05,0,1,Math.PI/2);g.cyl(0,0,0,.024,.024,.1,7,'#7d8790',9);g.pop()}}),
 w_bow:g=>man(g,{c:'#5b6b35',arm:'#7a6a42',h:'hood',hc:'#46552a',w:'bow'}),
 w_log:g=>{man(g,{c:'#a5482f',hair:'#5a3720',beard:'#5a3720',h:'cap',hc:'#6b4a2e'});g.push(.105,.415,-.02,0,1,Math.PI/2);g.cyl(0,-.34,0,.052,.05,.68,8,'#8a5f3a',9);g.cyl(0,.335,0,.046,.046,.008,8,'#d9b27a',9);g.pop()},
 deer:g=>{g.box(0,.2,0,.12,.13,.3,'#a8733f',9);g.push(0,.3,.14,0,1,.45);g.box(0,0,0,.06,.18,.07,'#a8733f',9);g.pop();g.box(0,.45,.24,.07,.07,.13,'#96642f',9);for(const s of[-1,1]){g.box(s*.05,.52,.2,.015,.14,.015,'#6b4a2a',9);g.box(s*.08,.6,.2,.05,.015,.015,'#6b4a2a',9);for(const q of[-1,1]){g.limb=s*q;g.box(s*.04,0,q*.11,.03,.21,.035,'#8a5a30',9)}}g.limb=0;g.box(0,.27,-.16,.05,.06,.03,'#f1ebdc',9)},
 boat:g=>{boatG(g,0,-.02,0);man(g,{y:.02,ride:1,c:'#3f6f8a',arm:'#eadfc6',h:'straw',beard:'#c9c2b4',hair:'#c9c2b4'});g.limb=2;g.push(.13,.24,.08,0,1,.9);g.box(0,0,0,.015,.7,.015,P.wd2,9);g.pop();g.limb=0;g.blob(0,.12,-.22,.08,.05,.08,'#9db4c4',9)}
});
const LOADC={grain:'#e3b843',hops:'#94b84a',grapes:'#6f3488',fish:'#8fb0c6',meat:'#a34a30',stone:'#b8b4a8',clay:'#c07a4d',coal:'#2b2b30',ore:'#9a5a40',gold:'#f0bd3a',salt:'#ffffff',wool:'#f7f3ea',cheese:'#f2c544',wax:'#e9a92e',veg:'#7fb04e',citrus:'#f08a1f',oil:'#5e6b2a',hemp:'#a8ad62',saffron:'#8f62bd'};
for(const r in LOADC)UM['c_'+r]=g=>{man(g,{c:'#8c7a52',arm:'#eadfc6',h:'straw'});g.ell(0,.2,-.12,.085,.06,.1,.068,.17,9,'#a8793f');g.ell(0,.365,-.12,.104,.072,.104,.072,.014,9,'#7d5628');g.ball(0,.375,-.12,.095,.06,.066,LOADC[r],9,9,4);for(const q of[-1,1])g.seg([q*.06,.37,-.06],[q*.07,.3,.068],.008,.008,'#6b4326',9,4)};
// dove lavorano: h=porta, s=zone [x,z,ampiezza x,ampiezza z], u=attrezzo, wt=secondi di lavoro per carico
const WS={
 lumber:{u:'w_axe',far:'tree',wt:7.5}, hunter:{u:'w_bow',far:'deer',wt:3}, fisher:{u:'boat',far:'sea',wt:12},
 farm:{u:'w_hoe',h:[-1.1,-.5],s:[[-.95,.75,1.4,1.7],[.95,.75,1.4,1.7]]}, hopfarm:{u:'w_hoe',h:[-.8,-.3],s:[[.3,.6,1.4,1.1]]}, vineyard:{u:'w_hoe',h:[-1.25,-.1],s:[[.7,.1,2,2.2]]},
 dairy:{u:'w_hoe',h:[-1.2,.1],s:[[.8,.1,1.6,1.8]]}, sheep:{u:'w_hoe',h:[-.75,-.2],s:[[.4,.4,1.5,1.4]]}, apiary:{u:'w_hoe',h:[.6,.5],s:[[0,0,1.3,.2]]},
 claypit:{u:'w_pick',h:[-.75,-.2],s:[[.45,.35,1,.8]]}
};
for(const t of['quarry','saltmine','coalmine','ironmine','goldmine'])WS[t]={u:'w_pick',h:[-.6,1.15],s:[[.1,.2,.5,.1],[.75,.0,.3,.1],[-.5,.05,.2,.1]]};
const GATHER=t=>!!WS[t];
const loc=(b,x,z)=>{const a=b.r*Math.PI/2,c=Math.cos(a),s=Math.sin(a);return[bcx(b)+x*c+z*s,bcz(b)-x*s+z*c]};
const doorOf=b=>{const[a,c]=dirV[b.r];return WS[b.t]?.h?loc(b,...WS[b.t].h):[bcx(b)+a*(bw(b)/2+.18),bcz(b)+c*(bd(b)/2+.18)]};
const obSum=b=>{let n=0;for(const r in b.ob)n+=b.ob[r];return n},obMax=b=>5+b.l*3;
const cropOf=b=>b.t==='farm'?CROPS[b.v]||CROPS[0]:null, outOf=b=>cropOf(b)?.o||B[b.t].o, soilOf=(b,v=b.v||0)=>W.I[W.isl[ix(b.x+1,b.z+1)]]?.fert?.c?.[v]??1;
// i tessitori passano alla canapa quando la lana è finita
const insOf=b=>b.t==='weaver'&&b.hm?{hemp:B.weaver.i.wool}:B[b.t].i;
function setCrop(b,v){if(b.t!=='farm'||!CROPS[v]||v===(b.v||0))return'';if(!soilOf(b,v))return'su questa terra non cresce';if((CROPS[v].l||0)>b.l)return'serve la fattoria di livello '+(CROPS[v].l+1);if(S.gold<20)return'monete insufficienti';S.gold-=outG('altro',20);b.v=v;b.lg=[];for(const w of b.ws||[]){w.st=0;w.ld='';w.t=12+Math.random()*6}meshOf(b);emit('Nuova semina: '+CROPS[v].n+'.','',bcx(b),bcz(b));return''}
const spd=b=>LVMUL[b.l]/(1+(B[b.t].w>1?b.l/B[b.t].w:0))*(cropOf(b)?cropOf(b).h[season()]*Math.max(.1,soilOf(b)):B[b.t].sea?HARVEST[season()]:1)*(S.frost>0&&(cropOf(b)||B[b.t].sea)?.25:1)*(S.fest>0?1.1:1)*(b.dp&&b.dp.q<=0?.2:1)*prodMul(b.t)*(b.fb||1);
// ogni carico di legname costa TAGLIO alberi e il bosco ci mette cinque minuti a ricrescere: due capanni vicini se lo contendono
const REGROW=300,TAGLIO=3;
// quanti altri capanni pescano nello stesso bosco
function conTxt(p){const[w,h]=dims('lumber',p[2]||0),R=B.lumber.r*2,n=S.b.filter(b=>b.t==='lumber'&&Math.hypot(bcx(b)-p[0]-w/2,bcz(b)-p[1]-h/2)<R*.85).length;return n?n===1?', un altro boscaiolo taglia già qui':', altri '+n+' boscaioli tagliano già qui':''}
function diradare(b,x,z){const L=treesNear(b).map(p=>{const q=tp(p[1]);return[p,(q[0]-x)**2+(q[2]-z)**2]}).filter(p=>p[1]<16).sort((p,q)=>p[1]-q[1]);for(let i=0;i<TAGLIO-1&&i<L.length;i++){const[t,e]=L[i][0],q=tp(e);fell(t,e,Math.atan2(q[0]-x,q[2]-z))}}

// alberi: scelta, abbattimento, ricrescita
function treesNear(b,n=1e9){const o=[],R=srad(b),cx=bcx(b),cz=bcz(b);for(let j=-R;j<=R&&o.length<n;j++)for(let i=-R;i<=R;i++){const x=Math.floor(cx+i),z=Math.floor(cz+j);if(!inb(x,z)||i*i+j*j>R*R)continue;const t=ix(x,z);if(!W.tree[t]||W.T[t]===2)continue;for(const e of tm(t)||[])if(fusto(e[0])&&!e[2])o.push([t,e,i*i+j*j])}return o}
function setTree(e,s,tilt=0,ry=0){const p=tp(e),m=G3.ch[e[3]].m[e[0]],i=e[1];if(!m)return;dm.position.set(p[0],p[1],p[2]);dm.rotation.set(tilt,ry,0,'YXZ');dm.scale.setScalar(Math.max(.0001,s*p[3]));dm.updateMatrix();m.setMatrixAt(i,dm.matrix);m.instanceMatrix.needsUpdate=true}
function fell(t,e,ry){e[2]=2;W.tree[t]=Math.max(0,W.tree[t]-1);S.fell.push({t,e,a:S.time});FX.fall.push({t,e,q:0,ry})}
function regrow(){for(let i=S.fell.length;i--;){const f=S.fell[i];if(!tm(f.t)?.includes(f.e)){S.fell.splice(i,1);continue}const a=(S.time-f.a)/REGROW;if(a>.35&&((i+Math.floor(S.time))%4===0||a>=1))setTree(f.e,lerp(.12,1,clamp((a-.35)/.65,0,1)),0,hsh(f.e[1],f.e[0])*6.28);if(a>=1){f.e[2]=0;W.tree[f.t]++;S.fell.splice(i,1)}}}
// selvaggina
// i branchi stanno ai margini dei boschi grandi: più il bosco è fitto, più cervi ci vivono
const CACCIA=24, folto=(x,z)=>{let n=0;for(let j=-4;j<=4;j+=2)for(let i=-4;i<=4;i+=2)if(inb(x+i,z+j)&&W.tree[ix(x+i,z+j)])n++;return n};
function branco(hb){const D=FX.deer;let b=null,m=0;for(let q=0;q<(hb?40:24);q++){const a=Math.random()*6.283,r=hb?4+Math.random()*(CACCIA-6):Math.sqrt(Math.random())*48,x=Math.floor((hb?bcx(hb):W.cx)+Math.cos(a)*r),z=Math.floor((hb?bcz(hb):W.cz)+Math.sin(a)*r);if(!inb(x,z)||!walk(x,z)||W.occ[ix(x,z)]||W.road[ix(x,z)])continue;const f=folto(x,z);if(f<6)continue;const v=f+Math.random()*8-(hb?r*.35:0);if(v>m){m=v;b=[x,z]}}
  if(b)for(let i=0,n=m>17?4:3;i<n;i++){const x=b[0]+(i?Math.floor(Math.random()*3)-1:0),z=b[1]+(i?Math.floor(Math.random()*3)-1:0);if(inb(x,z)&&walk(x,z)&&!W.occ[ix(x,z)])D.push({k:'deer',x:x+.5,z:z+.5,hp:1,ry:Math.random()*6,ph:0,wt:Math.random()*3})}return b}
function deerTick(dt){const D=FX.deer;S.dt=(S.dt||0)-dt;if(S.dt<=0){const hs=S.b.filter(b=>b.t==='hunter'&&b.grow>=1),mx=Math.min(110,24+hs.length*10);S.dt=D.length<mx*.6?1.5:5;if(D.length<mx){let hb=null,m=6;for(const h of hs){const n=D.filter(d=>Math.hypot(d.x-bcx(h),d.z-bcz(h))<CACCIA).length;if(n<m){m=n;hb=h}}if(!hb||!branco(hb))branco()}}
  for(let i=D.length;i--;){const d=D[i];if(d.dead){D.splice(i,1);continue}d.mv=0;if(d.tx!==undefined){const l=Math.hypot(d.tx-d.x,d.tz-d.z);if(l<.05)d.tx=undefined;else{const v=Math.min(l,dt*.7);d.ry=Math.atan2(d.tx-d.x,d.tz-d.z);d.x+=(d.tx-d.x)/l*v;d.z+=(d.tz-d.z)/l*v;d.mv=1;d.ph+=dt*8}}else if((d.wt-=dt)<0){d.wt=2+Math.random()*5;const x=d.x+Math.random()*4-2,z=d.z+Math.random()*4-2,k=ix(Math.floor(x),Math.floor(z));if(walk(Math.floor(x),Math.floor(z))&&!W.occ[k]){d.tx=x;d.tz=z}}}}

function goTo(w,x,z,dt,v){const d=Math.hypot(x-w.x,z-w.z);if(d<.04)return 1;const s=Math.min(d,v*dt);w.ry=Math.atan2(x-w.x,z-w.z);w.x+=(x-w.x)/d*s;w.z+=(z-w.z)/d*s;w.mv=1;w.ph+=s*8.5;return 0}
function trek(w,x,z,D,dt,v){const d=Math.hypot(x-w.x,z-w.z);if(d<1.3||!D)return goTo(w,x,z,dt,v);const n=follow(w,D,dt);return n?(goTo(w,n[0]+.5,n[1]+.5,dt,v),0):goTo(w,x,z,dt,v)}
const cellF=(x,z,m)=>flow([ix(clamp(Math.floor(x),1,N-2),clamp(Math.floor(z),1,N-2))],0,m);
function seaSpot(b){const[a,c]=dirV[b.r],h=doorOf(b);for(let q=0;q<14;q++){const L=2.2+Math.random()*4.5,s=(Math.random()-.5)*5,x=h[0]+a*L+c*s,z=h[1]+c*L+a*s;let ok=1;for(let i=1;i<=6;i++){const X=lerp(h[0]+a*.6,x,i/6),Z=lerp(h[1]+c*.6,z,i/6);if(hAt(X,Z)>-.12)ok=0}if(ok)return[x,z]}return null}
function workers(b,dt){const d=B[b.t],c=WS[b.t],n=b.w,L=b.ws||(b.ws=[]);while(L.length<n){const h=doorOf(b);L.push({x:h[0],z:h[1],ry:0,ph:Math.random()*6,st:0,t:.4+L.length*1.6+Math.random(),mv:0})}
  while(L.length>n){const w=L.pop();if(w.e?.[2]===1)w.e[2]=0;if(w.dr)w.dr.by=0}
  const sp=spd(b),h=doorOf(b),v=.95*(1+b.l*.12);if(S.time>(b.nt||0))b.no='';
  for(const w of L){w.mv=0;w.hit=0;
    if(w.st===0){w.t-=dt;if(w.t>0)continue;if(b.tet||obSum(b)>=obMax(b)){w.t=.8;continue}w.x=h[0];w.z=h[1];w.ld='';
      if(c.far==='tree'){const T=treesNear(b);if(!T.length){b.no='trees';b.nt=S.time+4;w.t=2;continue}T.sort((p,q)=>p[2]-q[2]);const p=T[Math.floor(Math.random()*Math.min(T.length,7))];w.e=p[1];w.tl=p[0];w.e[2]=1;const q=tp(w.e),a=Math.atan2(h[0]-q[0],h[1]-q[2]);w.gx=q[0]+Math.sin(a)*.3;w.gz=q[2]+Math.cos(a)*.3;w.fx=q[0];w.fz=q[2];w.D=cellF(w.gx,w.gz,26)}
      else if(c.far==='deer'){let m=CACCIA**2,g=null;for(const e of FX.deer){const q=(e.x-h[0])**2+(e.z-h[1])**2;if(!e.dead&&!e.by&&q<m){m=q;g=e}}if(!g){b.no='deer';b.nt=S.time+4;w.t=2;continue}g.by=1;w.dr=g;w.rt=0}
      else if(c.far==='sea'){if(b.pe===-1&&!(S.time<(b.pt||0))){pesAssegna(b);b.pt=S.time+5}if(b.pe===-1){b.no='fish';w.t=2;continue}b.no='';const q=b.pe>=0?pesPunto(b):seaSpot(b);if(!q){w.t=2;continue}const[a,e]=dirV[b.r];w.x=h[0]+a*.6;w.z=h[1]+e*.6;w.gx=q[0];w.gz=q[1]}
      else{const T=(d.w*d.t*1.15)/sp;w.n=Math.max(1,Math.ceil(T/7));w.sg=T/w.n;spot(b,c,w)}
      w.st=1}
    else if(w.st===1){let ok;if(c.far==='deer'){const g=w.dr;if(!g||(g.dead&&!w.sh)){w.st=3;w.D=cellF(h[0],h[1],40);continue}w.rt-=dt;if(w.rt<=0){w.rt=1.2;w.D=cellF(g.x,g.z,60)}ok=Math.hypot(g.x-w.x,g.z-w.z)<2.8;if(!ok)trek(w,g.x,g.z,w.D,dt,v)}else if(c.far==='sea')ok=goTo(w,w.gx,w.gz,dt,b.pe>=0?PES_V:.8*(1+b.l*.12));else if(c.far)ok=trek(w,w.gx,w.gz,w.D,dt,v);else ok=goTo(w,w.gx,w.gz,dt,.75);
      if(ok){w.st=2;w.t=c.far==='sea'?pesAttesa(b)/sp:c.far?c.wt/sp:w.sg;w.t0=w.t}}
    else if(w.st===2){w.t-=dt;w.hit=1;if(c.far==='tree'){w.ry=Math.atan2(w.fx-w.x,w.fz-w.z);}
      if(c.far==='deer'&&w.dr){const g=w.dr;w.ry=Math.atan2(g.x-w.x,g.z-w.z);w.hit=0;if(!w.sh&&w.t<w.t0*.5){w.sh=1;w.at=1;shoot(w.x,hAt(w.x,w.z)+.35,w.z,g,9)}if(w.sh&&g.dead&&goTo(w,g.x,g.z,dt,v)){w.t=0}else w.t=Math.max(w.t,.01)}
      if(w.t<=0){if(c.far==='tree'){fell(w.tl,w.e,Math.atan2(w.fx-w.x,w.fz-w.z));w.e=null;diradare(b,w.fx,w.fz)}if(c.far==='deer'){w.dr=null;w.sh=0}
        if(!c.far&&--w.n>0){spot(b,c,w);w.st=1;continue}w.st=3;w.ld=Object.keys(outOf(b))[0];if(c.far==='tree'||c.far==='deer')w.D=cellF(h[0],h[1],60)}}
    else{const[a,e]=dirV[b.r];const ok=c.far==='sea'?goTo(w,h[0]+a*.6,h[1]+e*.6,dt,b.pe>=0?PES_V:.75):c.far?trek(w,h[0],h[1],w.D,dt,v*.8):goTo(w,h[0],h[1],dt,.65);
      if(ok){if(w.ld)finish(b);w.st=0;w.ld='';w.t=.7+Math.random()*1.2;w.D=null}}}}
function spot(b,c,w){const s=c.s[Math.floor(Math.random()*c.s.length)];[w.gx,w.gz]=loc(b,s[0]+(Math.random()-.5)*s[2],s[1]+(Math.random()-.5)*s[3])}
function finish(b){const o=outOf(b);if(b.dp){b.dp.q=Math.max(0,b.dp.q-Object.values(o)[0]);if(!b.dp.q&&!b.dp.told){b.dp.told=1;emit('Vena esaurita: '+RES[b.dp.k].n.toLowerCase()+'. La miniera ora rende un quinto: cerca un altro giacimento.','bad',bcx(b),bcz(b))}}for(const r in o)b.ob[r]=(b.ob[r]||0)+o[r];const L=b.lg||(b.lg=[]);L.push(S.time);while(L.length&&L[0]<S.time-90)L.shift()}
const perMin=b=>{const L=(b.lg||[]).filter(t=>t>S.time-90);return L.length*Object.values(outOf(b))[0]*60/90};
const capR=r=>CIBO.has(r)?S.capF??S.cap:S.cap;
// il carro: porta i prodotti al deposito più vicino e torna con le materie prime
function pathOf(b){const D=b.rf&&W.rf||W.rd,p=[b.at];let k=b.at,g=0;while(D[k]>0&&g++<200){const x=k%N,z=(k-x)/N;let nk=-1;for(const[a,c]of dirV)if(inb(x+a,z+c)){const q=ix(x+a,z+c);if(D[q]>=0&&D[q]<D[k]){nk=q;break}}if(nk<0)break;k=nk;p.push(k)}return p}
function cart(b,dt){const d=B[b.t],c=b.ct||(b.ct={st:0,t:0});if(c.st===0){c.t+=dt;const s=obSum(b);let need=0;if(b.t==='weaver'){const q=d.i.wool;b.hm=libera('wool')<q&&(b.ib.wool||0)<q&&(libera('hemp')>=q||(b.ib.hemp||0)>=q)?1:0}const I0=insOf(b);if(!b.tet)for(const r in I0)if((b.ib[r]||0)<I0[r]*1.01&&libera(r)>=I0[r])need=1;
    if(!(s>=3||(s>0&&c.t>9)||need)||(!need&&Object.keys(outOf(b)).every(r=>S.st[r]>=capR(r))))return;c.p=pathOf(b);c.i=0;c.st=1;c.ld={};const cap=4+b.l*2;let n=0;for(const r in b.ob){const q=Math.min(b.ob[r],cap-n);if(q>0){c.ld[r]=q;b.ob[r]-=q;n+=q}}c.x=c.p[0]%N+.5;c.z=Math.floor(c.p[0]/N)+.5;const k1=c.p[1]??c.p[0];c.ry=Math.atan2(k1%N+.5-c.x,Math.floor(k1/N)+.5-c.z);c.ph=0;return}
  if(c.st===2){c.t-=dt;if(c.t>0)return;const op=S.ter?S.b.find(o=>o.t==='outpost'&&Math.max(Math.abs(bcx(o)-.5-c.p[c.p.length-1]%N),Math.abs(bcz(o)-.5-Math.floor(c.p[c.p.length-1]/N)))<2.6)||null:W.isl[c.p[c.p.length-1]]!==W.home?S.b.find(o=>o.t==='outpost'&&W.isl[ix(o.x+1,o.z+1)]===W.isl[c.p[c.p.length-1]]):null;for(const r in c.ld){const q=op?holdAdd(op,r,c.ld[r]):addRes(r,c.ld[r]);S.got[r]=(S.got[r]||0)+q;S.mk[r]=(S.mk[r]||0)+q;if(q>=.5)FX.pop.push({x:c.x,z:c.z,r,n:q,t:0});if(c.ld[r]-q>.01)b.ob[r]=(b.ob[r]||0)+c.ld[r]-q}c.ld={};
    const I1=insOf(b);if(!b.tet)for(const r in I1){const q=Math.min(libera(r),Math.max(0,I1[r]*(4+b.l*2)-(b.ib[r]||0)));if(q>0){S.st[r]-=q;S.mk[r]=(S.mk[r]||0)-q;c.ld[r]=q}}c.st=3;c.ry+=Math.PI;c.p.reverse();c.i=0;return}
  const n=c.p[c.i+1];if(n===undefined){if(c.st===1){c.st=2;c.t=1}else{for(const r in c.ld)b.ib[r]=(b.ib[r]||0)+c.ld[r];c.ld={};c.st=0;c.t=0}return}
  if(!W.road[n]){for(const r in c.ld){const T=c.st===1?b.ob:b.ib;T[r]=(T[r]||0)+c.ld[r]}c.ld={};c.st=0;c.t=0;return}
  const tx=n%N+.5,tz=Math.floor(n/N)+.5,D=Math.hypot(tx-c.x,tz-c.z);if(D<.005){c.i++;return}const v=Math.min(D,(W.road[n]===2?1.6:1.12)*cartMul()*dt),r=Math.atan2(tx-c.x,tz-c.z);let q=r-c.ry;while(q>Math.PI)q-=6.283;while(q<-Math.PI)q+=6.283;c.ry+=q*Math.min(1,dt*7);c.x+=(tx-c.x)/D*v;c.z+=(tz-c.z)/D*v;if(v>=D-.005)c.i++}
function produce(dt){deerTick(dt);S.rgt=(S.rgt||0)+dt;if(S.rgt>1){S.rgt=0;regrow()}
  crewTick(dt);
  for(const b of S.b){if(b.site&&!b.site.up)continue;if(b.grow<1){b.grow=Math.min(1,b.grow+dt/(b.t==='wall'||b.t==='gate'?2.2:4+bw(b)*bd(b)*.9));continue}const d=B[b.t];if(b.q?.length){b.qt=(b.qt||0)+dt*(d.w?istr(b):1)*(1+b.l*.25)*(1+EF('adde'));if(b.qt>=U[b.q[0]].t){b.qt=0;spawnOwn(b.q.shift(),b)}}
    if(!d.o)continue;b.ob||(b.ob={});b.ib||(b.ib={});b.why='';if(!b.on){b.why='off';if(b.ws)workers(Object.assign(b,{w:0}),dt);if(b.con>=0)cart(b,dt);continue}if(b.con<0){b.why='road';b.ct=null;if(b.ws?.length){b.w=0;workers(b,dt)}continue}
    cart(b,dt);if(!b.w){b.why='work';if(b.ws?.length)workers(b,dt);continue}
    // più prodotti: se per uno non c'è più posto in magazzino l'eccesso si scarta, così gli altri non si fermano
    {const O=Object.keys(outOf(b)),pieno=r=>S.st[r]>=capR(r)-1;if(O.length>1&&!O.every(pieno))for(const r of O)if(b.ob[r]>1&&pieno(r))b.ob[r]=1}
    const full=obSum(b)>=obMax(b)&&Object.keys(outOf(b)).every(r=>S.st[r]>=capR(r)-1);if(limTet(b))b.why='max';else if(full)b.why='full';
    if(GATHER(b.t)){workers(b,dt);if(b.no&&!b.why)b.why=b.no;continue}
    if(!b.run){if(b.tet||obSum(b)>=obMax(b))continue;let ok=1;const I2=insOf(b);for(const r in I2)if((b.ib[r]||0)<I2[r]-.001){ok=0;if(libera(r)<I2[r]&&b.ct?.st!==3)b.why=(S.st[r]||0)>=I2[r]?'min':'in:'+r}if(!ok)continue;for(const r in I2)b.ib[r]-=I2[r];b.run=1;b.p=0}
    b.p+=dt*(b.w/d.w)*spd(b)/(d.t*1.15);if(b.p>=1){b.p=0;b.run=0;finish(b)}}}
// disegno
function drawWork(dt,T){drawCrew(T);const amp=SPD?.75:0;
  dettagli();
  for(const b of S.rvB?S.b.concat(S.rvB):S.b){if(!b.o)cantVista(b);if((b.grow<1||b.site)&&b.m){const w=bw(b),h=bd(b);
      if(!b.site)for(let i=0;i<3;i++){const x=b.x+w*[.2,.8,1.12][i],z=b.z+h*[1.1,1.12,.4][i],p={r:((b.id*7+i*37)%100)/100};putU('w_ham',x,hAt(x,z)+.02,z,Math.atan2(bcx(b)-x,bcz(b)-z),0,0,0,.95,0,gesto('w_ham',p))}if(!b.site&&SPD&&Math.random()<dt*2)puff(b.x+Math.random()*w,b.y+.3,b.z+h,2,.5)}
    if(b.ws)for(const w of b.ws){if(!w.st)continue;const c=WS[b.t];if(c.far==='sea'){const p=mosso(w,w.x,w.z,{t:.5,ry:w.ry}),r=CK*2.6+p.r*6;putU('boat',p.x,.02+Math.sin(T*1.6+w.ph)*.025,p.z,p.ry,0,0,lerp(-.3+Math.sin(CK*1.5+w.ph)*.35,-.75+Math.sin(r)*.42,p.m),1.15,Math.cos(r)*.035*p.m,[0,0,0,0,0,0,0,0,Math.sin(T*1.1+w.ph)*.035]);continue}
      w.at=Math.max(0,(w.at||0)-dt*3);const k=w.st===3&&w.ld?(w.ld==='wood'?'w_log':'c_'+w.ld):c.u;const p=mosso(w,w.x,w.z,{ry:w.ry});if(p.k!==k){if(p.k)p.g=1;p.k=k}const al=c.far==='tree'&&w.e&&w.st===2?w.e:null,lav=w.hit&&p.v<.2;putU(k,p.x,hAt(p.x,p.z)+.03+Math.abs(Math.sin(p.ph))*.014*p.m,p.z,p.ry,p.ph,.75*p.m,-w.at,nasce(p),0,lav?gesto(k,p,()=>{if(!vicino(p.x,p.z,24))return;const q=al?.3:.24;puff(p.x+Math.sin(p.ry)*q,hAt(p.x,p.z)+(al?.22:.06),p.z+Math.cos(p.ry)*q,2,al?.3:.24);if(al)scuoti(w.tl,al,p.ry)}):c.u==='w_bow'&&w.st===2&&!w.sh?[-.06,-.02,.12,-.05,0,0,.8,0,0]:andatura(p,w.ld&&w.st===3?w.ld:0))}
    else if(b.run&&b.w&&!b.why&&B[b.t].i){const n=Math.min(2,b.w),a=doorOf(b);for(let i=0;i<n;i++){const[x,z]=loc(b,(i?.62:-.55)*bw(b)/2/1*.9,bd(b)/2+.02);putU('w_ham',x,hAt(x,z)+.03,z,b.r*Math.PI/2+Math.PI+(i?.5:-.4),0,0,0,.98,0,gesto('w_ham',{r:((b.id*7+i*37)%100)/100}))}}
    const c=b.ct;if(c&&c.st)carroU(caricoK(c.ld),c,c.x,c.z,.95,c.st===2?c.r0??(c.r0=c.ry+Math.PI):(c.r0=undefined,c.ry));}
  for(const d of FX.deer)if(!d.dead){const p=mosso(d,d.x,d.z,{t:.25,A:.7,ry:d.ry});putU('deer',p.x,hAt(p.x,p.z)+.02+Math.abs(Math.sin(p.ph*.5))*.02*p.m,p.z,p.ry,p.ph,.7*p.m,0,1.05)}scosse();
  for(let i=FX.fall.length;i--;){const f=FX.fall[i];f.q+=dt*SPD*.8;if(!tm(f.t)?.includes(f.e)){FX.fall.splice(i,1);continue}const q=clamp(f.q,0,1);setTree(f.e,f.q>2.4?0:1,Math.min(1.45,q*q*1.5),f.ry);if(f.q>=1&&!f.d){f.d=1;const p=tp(f.e);for(let j=0;j<7;j++)puff(p[0]+Math.sin(f.ry)*Math.random()*1.1,p[1]+.1,p[2]+Math.cos(f.ry)*Math.random()*1.1,2,.7)}if(f.q>2.4)FX.fall.splice(i,1)}
  const m=G3.stump||(G3.stump=(()=>{const g=new Geo();g.cyl(0,-.05,0,.085,.07,.17,7,'#6b4a2e',3,0);g.cyl(0,.12,0,.07,.07,.005,7,'#d9b27a');const q=new THREE.InstancedMesh(g.build(),mat3,1500);q.frustumCulled=false;q.receiveShadow=true;G3.sc.add(q);return q})());let n=0;for(const f of S.fell){if(n>=1500)break;const p=tp(f.e);dm.position.set(p[0],p[1],p[2]);dm.rotation.set(0,0,0);dm.scale.setScalar(p[3]);dm.updateMatrix();m.setMatrixAt(n++,dm.matrix)}m.count=n;m.instanceMatrix.needsUpdate=true}

// anteprima di strade e mura: percorso che aggira gli ostacoli e geometria reale
let rpK='',rpV=[];
function roadPath(a,b,x1,z1){const k=[a,b,x1,z1,S.b.length,S.rc,UI.mode].join();if(k===rpK)return rpV;rpK=k;const X0=Math.max(1,Math.min(a,x1)-9),X2=Math.min(N-2,Math.max(a,x1)+9),Z0=Math.max(1,Math.min(b,z1)-9),Z2=Math.min(N-2,Math.max(b,z1)+9);
  const C=new Map(),cost=(x,z)=>{const i=ix(x,z);let c=C.get(i);if(c===undefined){c=W.road[i]?6:UI.mode!=='bridge'&&muroDi(x,z)&&!varcoNo(muroDi(x,z))?60:canPlace(UI.mode==='bridge'?'bridge':'road',x,z,0)?0:isRiv(x,z)?30:W.tree[i]?12:10;C.set(i,c)}return c};if(!inb(a,b)||!inb(x1,z1)||!cost(a,b)||!cost(x1,z1))return rpV=null;
  const D=new Map(),pr=new Map(),bk=[[]];const s0=ix(a,b)*4;for(let d=0;d<4;d++){D.set(s0+d,0);bk[0].push(s0+d)}let end=-1;for(let q=0;q<bk.length&&end<0;q++)for(const s of bk[q]||[]){if(D.get(s)!==q)continue;const i=s>>2,d=s&3,x=i%N,z=(i-x)/N;if(x===x1&&z===z1){end=s;break}for(let e=0;e<4;e++){const X=x+dirV[e][0],Z=z+dirV[e][1];if(X<X0||X>X2||Z<Z0||Z>Z2)continue;const c=cost(X,Z);if(!c)continue;const v=q+c+(e!==d?3:0),n=ix(X,Z)*4+e;if(v<(D.get(n)??1e9)){D.set(n,v);pr.set(n,s);(bk[v]||(bk[v]=[])).push(n)}}}
  if(end<0)return rpV=null;const o=[];for(let s=end;s!==undefined;s=pr.get(s)){const i=s>>2;o.push([i%N,Math.floor(i/N)])}return rpV=o.reverse()}
let lgM=null,lgK='';
function lineGhost(t,pts){const k=pts?t+pts.join('|'):'';if(k===lgK)return;lgK=k;if(!lgM){lgM=new THREE.Mesh(new THREE.BufferGeometry(),matGhost);lgM.frustumCulled=false;lgM.renderOrder=2;G3.sc.add(lgM)}lgM.visible=!!pts;if(!pts)return;
  const g=new Geo();g.ao=0;const set=new Set(pts.map(p=>ix(p[0],p[1]))),has=(x,z)=>inb(x,z)&&(set.has(ix(x,z))||(t==='road'||t==='paved'||t==='bridge'?W.road[ix(x,z)]:['wall','gate','tower'].includes(S.by[W.occ[ix(x,z)]]?.t)));
  for(const[x,z]of pts){if(t==='road'||t==='paved'||t==='bridge'){const rv=isRiv(x,z),Y=(a,b)=>rv?BRH+.1:Math.max(.05,hAt(a,b))+.09,q=(a,b,c,d)=>g.quad([x+a,Y(x+a,z+d),z+d],[x+c,Y(x+c,z+d),z+d],[x+c,Y(x+c,z+b),z+b],[x+a,Y(x+a,z+b),z+b],'#c4f59a',12);q(.2,.2,.8,.8);if(has(x+1,z))q(.8,.2,1,.8);if(has(x-1,z))q(0,.2,.2,.8);if(has(x,z+1))q(.2,.8,.8,1);if(has(x,z-1))q(.2,0,.8,.2)}
    else{const m=(has(x+1,z)?1:0)|(has(x,z+1)?2:0)|(has(x-1,z)?4:0)|(has(x,z-1)?8:0);g.push(x+.5,hAt(x+.5,z+.5)+.02,z+.5);if(MODEL[t])MODEL[t](g,0);else wallPiece(g,0,m,W.road[ix(x,z)]);g.pop()}}
  lgM.geometry.dispose();lgM.geometry=g.build()}
