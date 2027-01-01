// Età della popolazione: i bambini crescono, gli adulti lavorano, gli anziani riposano e muoiono di vecchiaia.
// Il cimitero dà sepoltura e la confraternita accompagna i defunti con la bara a spalla o con il carro.
const ETA_B=3,ETA_A=15,ETA_V=1.6,TOMBE=[100,200,300],TOMBA_A=10,FUN_R=30; // anni di gioco; un anno dura 360 secondi
const etaS=()=>S.eta||(S.eta={k:0,v:0,m:0,p:POP()-tenN(),lut:0,mo:0,y:year()}),defS=()=>S.def||(S.def=[]),tombS=()=>S.tb||(S.tb={});
const etaP=()=>Math.max(1,POP()-tenN()),quotaA=()=>S.eta?clamp(1-(S.eta.k+S.eta.v)/etaP(),.2,1):1;
const partW=l=>Math.min(1,TIERS[l].wf/.76); // chi ha rendite lavora meno: conta solo per gli adulti
const natM=()=>S.eta?clamp(1.6-4*S.eta.k/etaP(),0,1):1;
const cimR=b=>FUN_R+b.l*6,cimit=()=>S.b.filter(b=>b.t==='cimitero'&&b.grow>=1&&(!b.site||b.site.up)),tombe=b=>tombS()[b.id]||0;
const cimOk=(b,x,z)=>b.on&&b.w>0&&b.con>=0&&tombe(b)+defS().filter(d=>d.c===b.id).length<TOMBE[b.l]&&Math.hypot(bcx(b)-x,bcz(b)-z)<cimR(b);
// il lutto pesa finché ci sono defunti in attesa o sepolti senza rito
const lutHap=()=>S.eta?-Math.min(14,(S.eta.lut+.5*defS().filter(d=>d.t>40).length)/etaP()*140):0;
function etaSec(){if(!S.founded||S.demo)return;const e=etaS(),y=year();if(e.y!==y){e.y=y;e.mo=0}
  const P=etaP(),nat=S.nat||0,d=P-e.p-nat;S.nat=0;if(d>0)e.k+=d*.18;else if(d<0&&e.p>0){const s=Math.max(0,1+d/e.p);e.k*=s;e.v*=s}e.k+=nat;
  const cr=e.k/(ETA_B*YEAR),inv=Math.max(0,P-e.k-e.v)/(ETA_A*YEAR);e.k-=cr;e.v+=inv;e.m+=e.v/(ETA_V*YEAR);e.lut*=1-1/YEAR;e.p=P;
  for(const i in tombS()){S.tb[i]-=S.tb[i]/(TOMBA_A*YEAR);if(!S.by[i]||S.by[i].dead)delete S.tb[i]}
  if(e.m>=1&&P>10&&e.v>=1)muore(e);
  // i defunti aspettano la confraternita; dopo cinque mesi la famiglia li seppellisce da sola fuori dal borgo
  const D=defS();for(let i=D.length;i--;){const q=D[i];if(q.c)continue;q.t++;if(q.t>150){D.splice(i,1);e.lut++;avvisa('f',cimit().length?'Un defunto è stato sepolto fuori dal borgo, perché nessun cimitero vicino aveva posto o becchini.':'Un defunto è stato sepolto fuori dal borgo senza rito. Costruisci un cimitero, nella scheda Borgo.','bad',q.x,q.z)}}
  if(fighting())return;for(const q of D){if(q.c)continue;const L=cimit().filter(b=>cimOk(b,q.x,q.z)&&S.fun.filter(f=>f.b===b.id).length<1+b.l).sort((a,b)=>Math.hypot(bcx(a)-q.x,bcz(a)-q.z)-Math.hypot(bcx(b)-q.x,bcz(b)-q.z));if(L[0])corteo(L[0],q)}}
function muore(e){const H=S.b.filter(b=>b.t==='house'&&b.grow>=1&&b.n>=1.2);if(!H.length)return;let r=Math.random()*H.reduce((a,b)=>a+b.n,0),h=H[0];for(const b of H){r-=b.n;if(r<=0){h=b;break}}
  h.n-=1;e.m-=1;e.v=Math.max(0,e.v-1);e.p-=1;e.mo++;const o=doorOf(h);defS().push({h:h.id,x:o[0],z:o[1],t:0,c:0});
  if(!cimit().length)avvisa('d','Un anziano è morto di vecchiaia e il borgo non ha un cimitero. Il lutto senza sepoltura abbassa la felicità.','bad',o[0],o[1])}
// ---- corteo funebre: andata alla casa, veglia, ritorno con la bara
function corteo(b,q){const a=doorOf(b);q.c=b.id;S.fun.push({b:b.id,q,l:b.l,x:a[0],z:a[1],gx:q.x,gz:q.z,D:cellF(q.x,q.z,48),st:0,t:0,ry:0,ph:0,tr:[]})}
function funTick(dt){if(!S.fun)S.fun=[];for(let i=S.fun.length;i--;){const f=S.fun[i],b=S.by[f.b];f.mv=0;if(!b||b.dead){f.q.c=0;S.fun.splice(i,1);continue}f.t+=dt;
  const u=f.tr[f.tr.length-1];if(f.st!==1&&(!u||Math.hypot(u[0]-f.x,u[1]-f.z)>.22)){f.tr.push([f.x,f.z,f.ry]);if(f.tr.length>14)f.tr.shift()}
  if(f.st===0){if(trek(f,f.gx,f.gz,f.D,dt,f.l?1.5:1.25)||f.t>80){f.x=f.gx;f.z=f.gz;f.st=1;f.t=0}}
  else if(f.st===1){if(f.t>5){const a=doorOf(b);f.st=2;f.t=0;f.D=cellF(a[0],a[1],48);f.gx=a[0];f.gz=a[1]}}
  else if(trek(f,f.gx,f.gz,f.D,dt,f.l?1.05:.95)||f.t>110){S.fun.splice(i,1);const D=defS(),k=D.indexOf(f.q);if(k>=0)D.splice(k,1);tombS()[b.id]=tombe(b)+1;if(tombe(b)>=TOMBE[b.l]-.5)avvisa('p','Il cimitero è pieno. Fallo evolvere o costruiscine un altro.','bad',bcx(b),bcz(b))}}}
{const V0=vitaTick;vitaTick=function(dt){V0(dt);if(S.founded)funTick(dt)};const B0=borgoSec;borgoSec=function(){B0();if(!S.fun)S.fun=[];etaSec()}}
// ---- figure
UM.becchino=g=>man(g,{c:'#26242b',arm:'#26242b',skirt:1,h:'hood',hc:'#1d1b21',belt:'#d8cba8',boot:'#2a2018'});UM.m_cimitero=UM.becchino;UM.m_fortezza=UM.m_tower;
UM.frate=g=>man(g,{c:'#6b5138',arm:'#6b5138',skirt:1,belt:'#e6dcc0',hair:'#7a6a58',boot:'#4a3524',extra:g=>{g.box(0,.5,.14,.018,.3,.018,P.gd);g.box(0,.68,.14,.11,.018,.018,P.gd)}});
UM.dolente=g=>man(g,{c:'#38343f',arm:'#38343f',skirt:1,h:'veil',hc:'#23202a',boot:'#2a2018'});
UM.vecchio=g=>man(g,{c:'#6f6a5c',arm:'#6f6a5c',skirt:1,hair:'#e6e1d6',beard:'#e6e1d6',long:1,boot:'#4a3524',extra:g=>g.seg([.15,.02,.1],[.13,.42,.08],.012,.014,P.wd2,3,5)});
UM.vecchia=g=>man(g,{c:'#5a4a5c',arm:'#5a4a5c',skirt:1,h:'veil',hc:'#d8d0c0',hair:'#e6e1d6',boot:'#4a3524'});
const baraG=(g,y,z)=>{g.box(0,y,z,.2,.13,.56,'#5a3a24',3);g.box(0,y+.13,z,.21,.03,.58,'#6d4a2e',3);g.box(0,y+.162,z,.025,.008,.42,P.gd);g.box(0,y+.162,z+.08,.12,.008,.025,P.gd)};
UM.feretro=g=>{baraG(g,.4,0);for(const s of[-1,1])g.box(s*.1,.38,0,.022,.022,.95,P.tm,3)};
UM.carrof=g=>{animal(g,0,.52,0,'#7a4e30','#2a2018',1.25);const n='#26232a',r=(x,z)=>{g.push(x,.13,z,0,1,0,Math.PI/2);g.cyl(0,-.018,0,.13,.13,.036,10,n,3);g.cyl(0,-.024,0,.045,.045,.048,8,P.gd);g.pop()};for(const x of[-.18,.18])for(const z of[-.48,-.02])r(x,z);g.box(0,.16,-.25,.34,.05,.7,n,3);g.box(0,.21,-.25,.3,.03,.66,'#6b2a4a',9);for(const s of[-1,1]){g.box(s*.07,.18,.25,.02,.02,.42,P.tm,3);for(const z of[-.56,.06])g.cyl(s*.15,.2,z,.012,.012,.42,5,n)}g.box(0,.62,-.25,.38,.03,.7,n,3);g.box(0,.56,-.25,.4,.06,.72,'#6b2a4a',9);for(const s of[-1,1])for(const z of[-.56,.06])g.ball(s*.15,.68,z,.025,.035,.025,P.gd,0,6,4)};
UM.barac=g=>baraG(g,.24,-.25);
{const D0=drawTrav;drawTrav=function(T){D0(T);for(const f0 of S.fun||[]){if(!vicino(f0.x,f0.z,70))continue;const p0=mosso(f0,f0.x,f0.z,{t:.28,A:.55}),f={...f0,x:p0.x,z:p0.z,ry:p0.ry,ph:p0.ph},m=.55*p0.m,y=hAt(f.x,f.z)+.03,c=Math.sin(f.ry),s=Math.cos(f.ry),p=(u,a,l,h=0)=>{const x=f.x+c*a+s*l,z=f.z+s*a-c*l;putU(u,x,hAt(x,z)+.03+h,z,f.ry,f.ph+a*3,h||u==='barac'?0:m,0,.95)};
  if(f.l){putU('carrof',f.x,y,f.z,f.ry,f.ph,m,0,1);if(f.st===2)putU('barac',f.x,y,f.z,f.ry,0,0,0,1);p('becchino',.35,.32)}else{if(f.st===2)p('feretro',0,0,.001);p('becchino',.42,0);p('becchino',-.42,0)}
  if(f.st===2){const n=2+f.l;for(let i=0;i<n;i++){const t=f.tr[Math.max(0,f.tr.length-4-i*2)];if(t){const K=p0.q||(p0.q=[]),e=mosso(K[i]||(K[i]={ph:i}),t[0],t[1],{t:.55,A:.55,ry:t[2],lato:i%2?-.16:.12});putU(i?'dolente':'frate',e.X,hAt(e.X,e.Z)+.03,e.Z,e.ry,e.ph,.55*e.m,0,i===2?.8:.93)}}}}}}
// bambini e anziani a passeggio
{const T0=townsfolk;townsfolk=function(dt){const n=FX.walk.length;T0(dt);if(!S.eta||S.demo||FX.walk.length<=n)return;const w=FX.walk[FX.walk.length-1];if(!w.u||w.u.startsWith('m_'))return;const r=Math.random()*etaP();if(r<S.eta.k){w.s=.58+Math.random()*.12;w.u='c'+[0,1,5,2][Math.floor(Math.random()*4)];w.sp*=1.25}else if(r<S.eta.k+S.eta.v){w.u=Math.random()<.5?'vecchio':'vecchia';w.sp*=.6}}}
{const D0=drawTags;drawTags=function(c){D0(c);if(!S.founded||S.demo||CAM.sd>60)return;for(const q of S.def||[]){if(q.t<15||q.c)continue;const b=S.by[q.h],s=scr(q.x,hAt(q.x,q.z)+(b?1.5+b.l*.35:.6),q.z);if(!s||s[0]<-20||s[0]>VW+20||s[1]<0||s[1]>VH+20)continue;c.fillStyle='#1f1b22e0';c.beginPath();c.arc(s[0],s[1],10,0,7);c.fill();c.fillStyle='#efe6d2';c.fillRect(s[0]-1.3,s[1]-6,2.6,12);c.fillRect(s[0]-4,s[1]-3,8,2.6)}}}
// ---- modello: camposanto recintato, cimitero della Misericordia con cappella, camposanto monumentale con portico
MODEL.cimitero=(g,l)=>{const m=['#a39a88','#b9ad93','#d9cba8'][l],W=1.4;g.box(0,-.3,0,2.86,.32,2.86,'#7f9a4a',11);g.box(0,.015,.1,.36,.018,2.5,l?'#cfc3a6':'#a88a5e',l?12:11);g.box(0,.016,-.05,2.4,.016,.3,l?'#cfc3a6':'#a88a5e',l?12:11);
  const mu=(x,z,w,d)=>{g.box(x,-.1,z,w,l?.42:.34,d,m,1);g.box(x,l?.32:.24,z,w+.04,.045,d+.04,l?PS:'#8f8778')};mu(0,-W,2.86,.12);for(const s of[-1,1]){mu(s*W,0,.12,2.7);mu(s*.86,W,1.14,.12)}
  for(const s of[-1,1]){g.box(s*.28,-.1,W,.17,.78+l*.12,.17,m,1);g.box(s*.28,.68+l*.12,W,.22,.05,.22,PS);l?g.ball(s*.28,.8+l*.12,W,.065,.075,.065,PS,0,8,5):g.cyl(s*.28,.73,W,.09,0,.12,4,PS);g.push(s*.2,.0,W,s*.7);for(let i=0;i<4;i++)g.box(-s*(.03+i*.05),.03,0,.013,.5+.05*(3-i)*(l?1:0),.013,P.iron);for(const y of[.1,.42])g.box(-s*.1,y,0,.2,.018,.018,P.iron);g.pop()}
  if(l){arcoG(g,-.2,.2,.66+l*.12,.98+l*.12,W,.12,m,1);g.box(0,.98+l*.12,W,.62,.05,.17,PS);g.box(0,1.03+l*.12,W,.03,.22,.03,P.gd);g.box(0,1.15+l*.12,W,.13,.03,.03,P.gd)}
  // tombe in fila: croci di legno, lapidi, sarcofagi
  let n=0;for(const s of[-1,1])for(let r=0;r<4;r++)for(let c=0;c<3;c++){const x=s*(.42+c*.34),z=-.82+r*.52+(r>1?.12:0);if(Math.abs(z+.05)<.16)continue;if(!l&&(n*7)%5>2){n++;continue}if(l&&z<-.6&&Math.abs(x)<.8){n++;continue}const h=hsh(n,3+l);n++;
    g.box(x,.02,z+.1,.17,.05,.32,h>.5?'#7a6a42':'#6f7f3e',11);if(l===2&&n%4===0){g.box(x,.02,z+.08,.22,.17,.36,'#e6dcc4');g.box(x,.19,z+.08,.25,.035,.39,PS);g.box(x,.225,z+.08,.03,.012,.24,P.gd)}
    else if(!l||h<.3){g.box(x,.02,z-.08,.032,.32,.03,'#6b4a2e',3);g.box(x,.21,z-.08,.16,.032,.03,'#6b4a2e',3)}
    else{const w=.15+.03*h;g.box(x,.02,z-.08,w,.2,.045,['#c9c2b2','#b5ada0','#ddd5c4'][n%3],5);fan(g,x,.22,z-.057,w/2,['#c9c2b2','#b5ada0','#ddd5c4'][n%3],5,7);g.box(x,.14,z-.055,.018,.09,.006,'#6f685c');g.box(x,.19,z-.055,.055,.016,.006,'#6f685c')}
    if(h>.62)for(let k=0;k<3;k++)g.blob(x-.04+k*.04,.09,z+.2,.022,.022,.022,['#e2452f','#f4ecd6','#e8c84a'][(n+k)%3],8,k)}
  if(!l){g.push(-.98,0,-.98);assito(g,.52,.42,.4,'#8a6d4a');scandole(g,.52,.42,.42,.24);uscio(g,0,.22,.17,.3);g.pop();g.box(0,.0,-1.08,.09,.95,.08,'#6b4a2e',3);g.box(0,.62,-1.08,.5,.08,.07,'#6b4a2e',3);g.box(0,-.05,-1.08,.42,.12,.34,PD,1)}
  else{ // cappella
    const c=l>1?'#efe3c8':'#d9c49a',w=l>1?.92:.78,h=l>1?.84:.68;g.push(0,0,-1.0);g.box(0,-.1,0,w+.08,.2,.66,PD,1);g.box(0,.08,0,w,h,.58,c,5);spigoli(g,w,.58,h+.06,PS);l>1?coppi(g,0,h+.1,0,w,.2,.56,P.red):0;g.gable(0,h+.08,0,w,.32,.58,P.red,2,c,5,'z',.07);portal(g,0,.29,0,.2,.32);g.push(0,h*.82+.08,.295,0,1,Math.PI/2);g.cyl(0,0,0,.09,.09,.014,14,PS);g.cyl(0,.014,0,.065,.065,.006,14,'#5b7a94');g.pop();g.box(0,h+.38,.26,.03,.24,.03,P.gd);g.box(0,h+.51,.26,.14,.03,.03,P.gd);if(l>1){g.push(.34,h+.12,-.12);g.box(0,0,0,.2,.4,.2,c,5);altana(g,0,.4,0,.26,.26,P.red);g.pop()}g.pop()}
  if(l>1)for(const s of[-1,1]){g.push(s*1.2,0,-.02,-s*Math.PI/2);loggia(g,0,.1,2.1,6,.4,.26,{r:.03,tondi:1,rf:P.red});g.pop()}
  for(const s of[-1,1]){cipresso(g,s*.2+s*.36,1.12,.85+l*.12);cipresso(g,s*(l>1?.72:1.16),-1.14,1.05+l*.1);if(l<2)cipresso(g,s*1.16,.98,.8)}if(l){for(const s of[-1,1])siepe(g,s*.24,.55,.06,.9,.11);vaso(g,-.3,-.52);vaso(g,.3,-.52)}};
// ---- schede
const etaDi=b=>{const n=Math.floor(b.n+.01),P=etaP(),k=S.eta?Math.round(n*S.eta.k/P):0,v=S.eta?Math.round(n*S.eta.v/P):0;return[k,Math.max(0,n-k-v),v]};
const etaTile=(k,a,v)=>`<div class="tiles" style="grid-template-columns:repeat(3,1fr)"><div>Bambini<b>${k}</b></div><div>Adulti<b>${a}</b></div><div>Anziani<b>${v}</b></div></div>`;
{const P0=UI.p_pop;UI.p_pop=function(){const e=etaS(),P=etaP(),D=defS(),k=Math.round(e.k),v=Math.round(e.v),riga=(a,b,c='')=>`<div class="row"><span class="f">${a}</span><b class="${c}">${b}</b></div>`,h=lutHap(),t=cimit().reduce((a,b)=>a+tombe(b),0),mx=cimit().reduce((a,b)=>a+TOMBE[b.l],0);
  return P0.call(this).replace('<h3>Lavoro e affitti</h3>',()=>`<h3>Età della popolazione</h3>${etaTile(k,Math.max(0,Math.floor(POP())-k-v),v)}<p>I bambini crescono in tre anni e solo da adulti cercano lavoro. Gli anziani non lavorano più e non contano fra i disoccupati.</p><div class="box">${riga('Morti di vecchiaia quest’anno',e.mo)}${riga('Tombe occupate',mx?Math.round(t)+' su '+mx:'nessun cimitero',mx?'':'neg')}${D.length?riga('In attesa di sepoltura',D.length,'neg'):''}${h<-.05?riga('Lutto senza rito','−'+c1(-h),'neg'):''}</div><h3>Lavoro e affitti</h3>`)};
 const B0=UI.p_b;UI.p_b=function(){let h=B0.call(this);const b=this.sel;if(!b||b.o||b.site&&!b.site.up)return h;if(b.t==='house')return h.replace('<div class="row"><span class="f">Bisogni soddisfatti</span>',()=>etaTile(...etaDi(b))+'<div class="row"><span class="f">Bisogni soddisfatti</span>');
  if(b.t==='cimitero'){const t=Math.round(tombe(b)),m=TOMBE[b.l],n=(S.fun||[]).filter(f=>f.b===b.id).length;return h.replace('Rumore e fumo: abbassa','Un luogo di lutto abbassa').replace('<h3>Lavoratori</h3>',()=>`<h3>Sepolture</h3><div class="row"><span class="f">Tombe occupate</span><b>${t} su ${m}</b></div>${pc(t/m,t/m>.9?'r':'g')}<div class="row"><span class="f">Funerali in corso</span><b>${n} su ${1+b.l}</b></div><p>${b.l?'La confraternita va a prendere i defunti con il carro funebre':'I becchini portano la bara a spalla'} entro ${cimR(b)} caselle. Le tombe più vecchie di ${TOMBA_A} anni lasciano il posto alle nuove.</p><h3>Lavoratori</h3>`)}return h}}
{const G0=UI.gain;UI.gain=function(t,l){const o=G0.call(this,t,l);if(t==='cimitero'){o.push('Tombe da '+TOMBE[l]+' a '+TOMBE[l+1],'un funerale in più per volta');if(!l)o.push('carro funebre')}return o}}
// ---- salvataggio
const etaPack=()=>S.eta?[S.eta.k,S.eta.v,S.eta.m,S.eta.lut,S.eta.mo,S.eta.y].map(v=>Math.round(v*100)/100):0,defPack=()=>defS().map(d=>[Math.round(d.x*10)/10,Math.round(d.z*10)/10,Math.round(d.t),d.h]),tombPack=()=>Object.fromEntries(Object.entries(tombS()).map(([k,v])=>[k,Math.round(v*10)/10]));
function etaLoad(d){S.eta=null;S.def=[];S.fun=[];S.tb={};S.nat=0;const ok=(v,n)=>Array.isArray(v)&&v.length===n&&v.every(Number.isFinite);etaLoad.q=ok(d.eta,6)?d.eta:null;
  if(Array.isArray(d.def))for(const q of d.def.slice(0,200))if(ok(q,4)&&inb(q[0],q[1]))S.def.push({x:q[0],z:q[1],t:clamp(q[2],0,150),h:q[3],c:0});if(d.tb&&typeof d.tb==='object')for(const k in d.tb)if(/^\d+$/.test(k)&&Number.isFinite(d.tb[k]))S.tb[k]=clamp(d.tb[k],0,180)}
// le partite di prima delle età partono con una popolazione già mista
function etaFine(){if(!S.founded)return;let p=S.camp||0;for(const b of S.b)if(b.t==='house'&&!b.o)p+=b.n||0;const q=etaLoad.q;S.eta=q?{k:clamp(q[0],0,p),v:clamp(q[1],0,p),m:clamp(q[2],0,50),lut:Math.max(0,q[3]),mo:q[4],y:q[5],p}:{k:p*.15,v:p*.06,m:0,lut:0,mo:0,y:year(),p}}
