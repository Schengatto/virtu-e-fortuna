'use strict';
// SUONI: ogni effetto è calcolato una volta sola come campione, in più varianti, e poi suona da dove accade nella mappa
const SUO={sr:innerWidth<900||innerHeight<500?22050:32000,B:{},t:{},voci:0,vol:.8,amb:1,nodo:null,L:{},cfg(){try{const c=JSON.parse(localStorage.getItem('bc_suo'));if(c){this.vol=clamp(Number.isFinite(+c.vol)?+c.vol:.8,0,1);this.amb=c.amb?1:0}}catch(e){}},save(){try{localStorage.setItem('bc_suo',JSON.stringify({vol:this.vol,amb:this.amb}))}catch(e){}}};SUO.cfg();
{const SR=SUO.sr,R=Math.random,rn=(a,b)=>a+R()*(b-a),buf=s=>new Float32Array(Math.ceil(s*SR)),PI2=Math.PI*2;
 // filtro a stato variabile: m = 'l' passa basso, 'b' banda, 'h' passa alto; f può essere una funzione del tempo
 const filt=(a,m,f,q=.8)=>{let lo=0,bp=0;const o=new Float32Array(a.length),fn=typeof f==='function';for(let i=0;i<a.length;i++){const F=2*Math.sin(Math.PI*Math.min(SR/6.5,fn?f(i/SR):f)/SR);for(let k=0;k<2;k++){lo+=F*bp*.5;const h=a[i]-lo-bp/q;bp+=F*h*.5;if(k)o[i]=m==='l'?lo:m==='b'?bp:h}}return o};
 const rum=s=>{const a=buf(s);for(let i=0;i<a.length;i++)a[i]=R()*2-1;return a},inv=(a,f)=>{for(let i=0;i<a.length;i++)a[i]*=f(i/SR);return a},
 somma=(o,a,g=1,t=0)=>{const d=Math.floor(t*SR);for(let i=0;i<a.length&&i+d<o.length;i++)o[i+d]+=a[i]*g;return o},
 seno=(s,f,e)=>{const a=buf(s);let p=0;for(let i=0;i<a.length;i++){const t=i/SR;p+=PI2*(typeof f==='function'?f(t):f)/SR;a[i]=Math.sin(p)*e(t)}return a},
 parz=(s,f,L)=>{const a=buf(s);for(const[r,g,d]of L){const w=PI2*f*r/SR,ph=R()*6;if(f*r>SR*.45)continue;for(let i=0;i<a.length;i++)a[i]+=Math.sin(w*i+ph)*g*Math.exp(-i/SR/d)}return a},
 // ferro colpito: tante vibrazioni a frequenze casuali, ognuna più breve quanto più è acuta, così l'orecchio non trova una nota
 metallo=(s,f0,f1,n,d0,d1)=>{const a=buf(s);for(let k=0;k<n;k++){const u=R(),f=f0*Math.pow(f1/f0,u);if(f>SR*.45)continue;const w=PI2*f/SR,g=(.25+R()*.75)*(1-u*.45)/Math.sqrt(n),d=(d1+(d0-d1)*u)*rn(.6,1.3),ph=R()*6.28,m=Math.min(a.length,Math.ceil(d*7*SR));for(let i=0;i<m;i++)a[i]+=Math.sin(w*i+ph)*g*Math.exp(-i/SR/d)}return a},
 // lama che striscia su lama: rumore acuto e ruvido, a scatti
 attrito=(s,f)=>{const a=filt(rum(s),'b',t=>f*(1+.35*t/s),1.3);let v=1,m=1,c=0;for(let i=0;i<a.length;i++){if(--c<0){c=Math.floor(SR*rn(.002,.006));m=rn(.1,1)}v+=(m-v)*.02;const t=i/SR/s;a[i]*=v*Math.min(1,t*12)*(1-t)**1.6*1.6}return a},
 satura=(a,k=1.5)=>{for(let i=0;i<a.length;i++)a[i]=Math.tanh(a[i]*k);return a},
 // stanza: quattro ritardi riverberanti, basta per dare aria
 aria=(a,m=.25,coda=.6,s=1)=>{const o=new Float32Array(a.length+Math.floor(coda*SR));o.set(a);const w=new Float32Array(o.length);for(const d of[.0297,.0371,.0411,.0437]){const n=Math.floor(d*SR*s),y=new Float32Array(o.length),g=Math.pow(.001,d*s/coda);let lp=0;for(let i=0;i<o.length;i++){const v=i>=n?y[i-n]:0;lp+=(v-lp)*.45;y[i]=o[i]+lp*g;w[i]+=(y[i]-o[i])*.25}}for(let i=0;i<o.length;i++)o[i]=o[i]*(1-m*.4)+w[i]*m*2;return o},
 // corda pizzicata, per i suoni dell'interfaccia: lo stesso liuto della musica
 corda=(s,f,d=1.2,mor=.5)=>{const a=buf(s),n=Math.round(SR/f),q=new Float32Array(n);let l=0;for(let i=0;i<n;i++){l+=((R()*2-1)-l)*mor;q[i]=l}const g=Math.pow(.001,1/(f*d));for(let i=0,j=0;i<a.length;i++){const k=(j+1)%n;a[i]=q[j]*Math.min(1,(a.length-i)/900);q[j]=(q[j]+q[k])*.5*g;j=k}return a},
 // ottone naturale: armonici che si aprono con l'attacco, fiato e lieve vibrato
 corno=(s,f,g=1)=>{const a=buf(s),n=7;let ph=0;for(let i=0;i<a.length;i++){const t=i/SR,e=Math.min(1,t/.07)*Math.min(1,(s-t)/.16),fr=f*(1+.004*Math.sin(t*31)*Math.min(1,t*2)-.03*Math.exp(-t*26));ph+=PI2*fr/SR;const ap=.35+.65*Math.min(1,t/.16);let v=0;for(let k=1;k<=n;k++)v+=Math.sin(ph*k)*Math.pow(ap,k*.55)/Math.pow(k,k<4?.55:1.15);a[i]=v*e*g*.22}return somma(a,inv(filt(rum(s),'b',f*3,1.2),t=>.05*Math.min(1,t/.03)*Math.min(1,(s-t)/.1)),g)},
 grani=(s,n,f0,f1,d,e)=>{const o=buf(s);for(let i=0;i<n;i++){const t=R()*s*.85;somma(o,inv(filt(rum(d*5),'b',rn(f0,f1),2.2),x=>Math.exp(-x/d)),rn(.3,1)*(e?e(t/s):1),t)}return o},
 tonfo=(f=95,d=.09,g=1)=>seno(d*5,t=>f*(1+1.1*Math.exp(-t*45)),t=>g*Math.exp(-t/d));
 // ---- ricette: ognuna restituisce un campione nuovo, sempre un po' diverso
 const SU=SUO.R={
  // due lame che si parano: schiocco, vibrazioni fitte e irregolari subito smorzate, ferro che striscia. Poche note pure e lunghe suonerebbero come una campanella
  hit(){const o=buf(.34),t0=.004;let t=t0;const n=1+Math.floor(R()*3);for(let i=0;i<n;i++){const g=i?rn(.25,.55):1;somma(o,inv(filt(rum(.02),'h',2600),x=>Math.exp(-x*420)),1.5*g,t);somma(o,metallo(.2,1500,9500,46,.009,.03),1.25*g,t);t+=rn(.014,.045)}
    somma(o,metallo(.26,2400,7000,16,.035,.06),.3,t0);somma(o,attrito(rn(.09,.17),rn(2600,4300)),rn(.25,.6),t0+rn(.005,.03));somma(o,inv(filt(rum(.05),'b',rn(500,850),1.2),x=>Math.exp(-x*75)),1.1,t0);somma(o,tonfo(rn(150,190),.016),.5,t0);return aria(satura(o,1.3),.1,.22)},
  // colpo su corazza o elmo: lamiera spessa, cupa e secca
  arma(){const o=buf(.36);somma(o,tonfo(rn(120,165),.032),1);somma(o,inv(filt(rum(.09),'b',rn(700,1150),1.1),x=>Math.exp(-x*48)),1.5);somma(o,metallo(.24,520,3800,48,.014,.036),1.3);somma(o,inv(filt(rum(.02),'h',2400),x=>Math.exp(-x*380)),.8);if(R()<.5)somma(o,metallo(.12,1200,5200,20,.008,.018),.4,rn(.03,.06));return aria(satura(o,1.4),.12,.24)},
  // colpo su stoffa, cuoio o carne: fendente nell'aria e tonfo sordo, niente ferro
  carne(){const o=buf(.32),t=.055;somma(o,inv(filt(rum(.1),'b',x=>900+x*16000,1.6),x=>Math.sin(Math.min(1,x/.1)*3.14)**2),.5);somma(o,tonfo(rn(95,130),.034),1.2,t);somma(o,inv(filt(rum(.09),'l',rn(900,1500),.8),x=>Math.exp(-x*52)),1.9,t);somma(o,grani(.05,5,1200,2600,.004),.35,t);return aria(o,.08,.18)},
  // asta di picca o alabarda: legno duro che schiocca, con la punta di ferro che gratta appena
  asta(){const o=buf(.32);let t=0;for(let i=0;i<2;i++){const g=i?rn(.3,.6):1;somma(o,inv(filt(rum(.05),'b',rn(850,1500),3.2),x=>Math.exp(-x*85)),1.9*g,t);somma(o,inv(filt(rum(.04),'b',rn(2100,3000),2.6),x=>Math.exp(-x*130)),.9*g,t);somma(o,tonfo(rn(170,230),.02),.6*g,t);t+=rn(.035,.07)}if(R()<.6)somma(o,metallo(.1,1900,6500,22,.006,.016),.4,.004);return aria(o,.12,.24)},
  scudo(){const o=buf(.34);somma(o,tonfo(rn(125,170),.045),1);somma(o,inv(filt(rum(.12),'b',rn(450,800),1.6),t=>Math.exp(-t*42)),1.4);somma(o,inv(filt(rum(.05),'b',rn(1400,2100),2.2),t=>Math.exp(-t*100)),.8);somma(o,metallo(.1,900,4200,18,.006,.016),.3);return aria(o,.12,.25)},
  legno(){const o=buf(.45);somma(o,tonfo(rn(90,130),.06),1);for(let i=0;i<4;i++)somma(o,inv(filt(rum(.05),'b',rn(900,2600),3),t=>Math.exp(-t*110)),rn(.4,1),i*rn(.012,.03));return aria(o,.15,.3)},
  bow(){const o=buf(.42);somma(o,corda(.2,rn(88,120),.16,.8),1.3);somma(o,inv(filt(rum(.03),'b',1800,2),t=>Math.exp(-t*130)),.8);somma(o,inv(filt(rum(.3),'b',t=>3600-t*7000,2.4),t=>Math.sin(Math.min(1,t/.3)*3.14)**2),.42,.03);return o},
  freccia(){const o=buf(.25);somma(o,tonfo(rn(170,230),.028),.9);somma(o,inv(filt(rum(.05),'b',rn(1400,2200),2.5),t=>Math.exp(-t*90)),.8);somma(o,seno(.16,rn(58,80),t=>.35*Math.exp(-t*26)*Math.sin(t*200)),1);return o},
  sparo(){const o=buf(.9);somma(o,inv(rum(.05),t=>Math.exp(-t*95)),1.2);somma(o,inv(filt(rum(.5),'l',t=>1900*Math.exp(-t*7)+260),t=>Math.exp(-t*11)),2.4);somma(o,tonfo(rn(75,95),.07),1.1);return satura(aria(o,.3,.9,1.5),1.3)},
  cannone(){const o=buf(1.6);somma(o,inv(rum(.06),t=>Math.exp(-t*70)),1);somma(o,inv(filt(rum(1.4),'l',t=>1200*Math.exp(-t*5)+110),t=>Math.exp(-t*4.2)),3.2);somma(o,seno(1.2,t=>34+62*Math.exp(-t*9),t=>Math.exp(-t*3.6)),1.5);return satura(aria(o,.35,1.6,2),1.35)},
  boom(){const o=buf(1.3);somma(o,tonfo(rn(48,62),.2),1.4);somma(o,inv(filt(rum(.9),'l',t=>1500*Math.exp(-t*6)+160),t=>Math.exp(-t*6)),2.2);somma(o,grani(1.2,26,500,2600,.012,x=>1-x),.8,.06);return satura(aria(o,.25,1,1.6),1.2)},
  caduta(){const o=buf(.7);somma(o,tonfo(rn(70,90),.08),1.1,.12);somma(o,inv(filt(rum(.25),'b',500,1),t=>Math.exp(-t*16)),.7,.1);for(let i=0;i<3;i++)somma(o,metallo(.12,800,4800,20,.007,.02),rn(.2,.45),.12+i*rn(.04,.09));return o},
  click(){const o=buf(.09);somma(o,seno(.08,t=>720-t*2600,t=>Math.exp(-t*95)),.55);somma(o,inv(filt(rum(.05),'b',2400,1.6),t=>Math.exp(-t*190)),.6);return o},
  place(){const o=buf(.55);const c=(t,g)=>{somma(o,tonfo(rn(105,125),.05),g,t);somma(o,parz(.2,rn(400,460),[[1,.35,.045],[1.93,.2,.03],[2.9,.1,.02]]),g,t);somma(o,inv(filt(rum(.05),'b',1700,1.5),x=>Math.exp(-x*110)),g*.7,t)};c(0,1);c(.15,.55);return aria(o,.16,.35)},
  road(){return somma(grani(.24,12,1300,3400,.007),tonfo(110,.02),.35)},
  err(){const o=buf(.42);somma(o,corda(.18,147,.22,.35),.9);somma(o,corda(.24,138.6,.28,.35),.9,.12);return o},
  coin(){const o=buf(.6);let t=0;for(let i=0;i<4;i++){somma(o,parz(.4,rn(3100,4700),[[1,.3,.09],[1.52,.22,.06],[2.21,.12,.035]]),rn(.45,1)*(1-i*.12),t);t+=rn(.03,.085)}return aria(o,.12,.25)},
  up(){const o=buf(1.3);[293.7,370,440,587.3].forEach((f,i)=>somma(o,corda(1.1,f,1.1,.6),.8,i*.075));return aria(o,.3,.9)},
  goal(){const o=buf(2.1);[[.0,.2,293.7],[.18,.2,293.7],[.36,.2,370],[.54,1.1,440]].forEach(([t,s,f])=>{somma(o,corno(s,f,.85),1,t);somma(o,corno(s,f*.75,.5),1,t+.008)});somma(o,corno(1.1,587.3,.4),1,.55);[146.8,220,293.7,440].forEach((f,i)=>somma(o,corda(1.4,f,1.5,.6),.5,.54+i*.03));return aria(o,.32,1.1)},
  horn(){const o=buf(3);for(const[t,s,f,g]of[[0,.75,146.8,1],[.72,2,220,1],[.03,.7,147.5,.6],[.75,1.95,219.2,.6]])somma(o,corno(s,f,g),1,t);return aria(o,.45,1.6,1.7)},
  // folla che urla: molte voci con vocale aperta, attacchi sfalsati
  grido(){const s=1.7,o=buf(s);for(let v=0;v<9;v++){const f=rn(130,300),a=buf(rn(.7,1.2)),d=a.length/SR,v0=rn(4,7);let p=R();for(let i=0;i<a.length;i++){const t=i/SR;p+=f*(1+.22*Math.sin(Math.min(1,t/d)*3.14)+.02*Math.sin(t*v0*6.28))/SR;a[i]=((p%1)*2-1)*Math.min(1,t/.09)*Math.min(1,(d-t)/.3)}const x=buf(d);somma(x,filt(a,'b',rn(620,820),5),1);somma(x,filt(a,'b',rn(1080,1300),6),.6);somma(x,filt(a,'b',2600,6),.18);somma(o,x,.26,rn(0,.4))}somma(o,inv(filt(rum(s),'b',1100,.8),t=>Math.sin(Math.min(1,t/s)*3.14)*.3),1);return aria(o,.35,1.1,1.6)},
  passo(){const o=buf(.16);somma(o,tonfo(rn(75,100),.02),.5);somma(o,grani(.12,5,900,2600,.006),.6);if(R()<.4)somma(o,metallo(.06,2200,7000,14,.004,.009),.2);return o},
  galoppo(){const o=buf(.4);[0,.09,.2].forEach((t,i)=>{somma(o,tonfo(rn(95,130),.03),i===2?1:.75,t);somma(o,inv(filt(rum(.04),'b',900,1.5),x=>Math.exp(-x*90)),.5,t)});return o},
  martello(){const o=buf(.8);const f=rn(1050,1250);for(const[t,g]of[[0,1],[.21,.35]]){somma(o,parz(.6,f,[[1,.4,.18],[2.41,.3,.11],[3.9,.16,.06],[5.4,.1,.03]]),g,t);somma(o,inv(filt(rum(.02),'h',2500),x=>Math.exp(-x*260)),g*.5,t)}return aria(o,.3,.7)},
  campana(){const f=rn(258,266),o=buf(5);for(const[t,g]of[[0,1],[1.7,.85]])somma(o,parz(3.3,f,[[.5,.35,1.7],[1,.5,1.3],[1.19,.36,.9],[1.5,.22,.7],[2,.3,.6],[2.52,.14,.35],[3.01,.1,.25],[4.2,.06,.12]]),g,t);return aria(o,.35,1.4,1.8)},
  uccello(){const o=buf(1.1),n=2+Math.floor(R()*4),f=rn(2500,4300);let t=0;for(let i=0;i<n;i++){const d=rn(.05,.13),a=rn(-900,1300);somma(o,seno(d,x=>f+a*x/d+260*Math.sin(x*rn(90,170)),x=>Math.sin(Math.min(1,x/d)*3.14)**1.4),.5,t);t+=d+rn(.03,.11)}return aria(o,.35,.7,1.4)},
  mare(){const s=9,a=filt(rum(s),'l',900,.7),b=filt(rum(s),'b',2600,.7),o=buf(s);for(let i=0;i<o.length;i++){const t=i/SR,w=(.5-.5*Math.cos(t/s*PI2*2))**2,v=(.5-.5*Math.cos(t/s*PI2*3+2));o[i]=a[i]*(.35+.65*w)*.9+b[i]*w*w*.34+a[i]*v*.18}return giro(o)},
  vento(){const s=8,a=rum(s),o=filt(a,'b',t=>380+190*Math.sin(t/s*PI2)+110*Math.sin(t/s*PI2*3+1),2.6);for(let i=0;i<o.length;i++){const t=i/SR;o[i]*=.6+.4*Math.sin(t/s*PI2*2+.7)}return giro(o)},
  fuoco(){const s=5,o=somma(inv(filt(rum(s),'l',420,.7),()=>.9),grani(s,90,1200,4200,.004),1.1);return giro(o)},
  folla(){const s=8,o=buf(s);for(let v=0;v<26;v++){const f=rn(95,230),d=rn(.18,.5),a=buf(d);let p=R();for(let i=0;i<a.length;i++){const t=i/SR;p+=f*(1+.12*Math.sin(t*rn(6,6.2)))/SR;a[i]=((p%1)*2-1)*Math.sin(Math.min(1,t/d)*3.14)}somma(o,filt(filt(a,'b',rn(380,900),4),'l',1500),rn(.3,.8),rn(0,s-.6))}return giro(o)}};
 // unisce la fine all'inizio per i suoni continui
 function giro(o){const n=Math.floor(SR*.5),r=o.slice(0,o.length-n);for(let i=0;i<n;i++){const k=i/n;r[i]=r[i]*Math.sqrt(k)+o[o.length-n+i]*Math.sqrt(1-k)}return r}
 const VAR={hit:8,arma:6,carne:5,asta:5,scudo:4,legno:4,bow:4,freccia:4,sparo:4,cannone:2,boom:3,caduta:4,click:2,place:3,road:4,coin:3,passo:5,galoppo:3,martello:2,uccello:7,grido:2};
 // volume a parità di picco
 const GA={hit:.3,arma:.42,carne:.4,asta:.52,scudo:.42,legno:.42,bow:.3,freccia:.26,sparo:.5,cannone:.75,boom:.7,caduta:.3,click:.13,place:.42,road:.24,err:.3,coin:.2,up:.34,goal:.42,horn:.5,grido:.34,passo:.13,galoppo:.2,martello:.1,campana:.16,uccello:.09,mare:.34,vento:.2,fuoco:.3,folla:.13};
 SUO.dai=(k,i=0)=>{const L=SUO.B[k]||(SUO.B[k]=[]);if(L[i])return L[i];const a=SU[k]();let m=1e-6;for(let q=0;q<a.length;q++)m=Math.max(m,Math.abs(a[q]));const b=AC.createBuffer(1,a.length,SR),d=b.getChannelData(0);for(let q=0;q<a.length;q++)d[q]=a[q]/m;return L[i]=b};
 SUO.GA=GA;SUO.VAR=VAR;
 SUO.uscita=()=>{let N=SUO.nodo;if(!N||N.c!==AC){const g=AC.createGain(),p=AC.createDynamicsCompressor(),a=AC.createGain();p.threshold.value=-15;p.knee.value=12;p.ratio.value=5;p.attack.value=.004;p.release.value=.18;g.connect(p).connect(AC.destination);a.connect(AC.destination);N=SUO.nodo={c:AC,g,a};SUO.B={};SUO.L={}}N.g.gain.value=mute?0:SUO.vol*1.25;return N};
 // i campioni si preparano nei momenti liberi, uno per volta, così il primo scontro non fa scatti
 SUO.coda=null;SUO.prepara=()=>{if(!AC||mute)return;if(!SUO.coda||SUO.coda.c!==AC){SUO.coda=['click','place','road','coin','err','up','horn','hit','arma','carne','asta','scudo','bow','freccia','caduta','legno','sparo','cannone','boom','grido','goal','passo','galoppo','uccello','martello','campana'].flatMap(k=>Array.from({length:VAR[k]||1},(_,i)=>[k,i]));SUO.coda.sort((a,b)=>a[1]-b[1]);SUO.coda.c=AC}const q=SUO.coda.shift();if(q)SUO.dai(...q)};
 // intervallo minimo fra due suoni uguali e tetto alle voci: nelle battaglie grandi resta chiaro
 const MIN={hit:.06,arma:.06,carne:.06,asta:.06,scudo:.07,legno:.08,bow:.06,freccia:.07,sparo:.07,cannone:.12,boom:.12,caduta:.09,passo:.05,galoppo:.12,click:.03,road:.05,coin:.08,goal:.8,horn:1.2,grido:2.5};
 sfx=function(k,x,z,g=1){if(mute||!AC||AC.state!=='running'||!SU[k]||S?.demo&&k!=='click')return;const t=AC.currentTime;if(t-(SUO.t[k]??-9)<(MIN[k]||.05))return;const forte=['horn','goal','up','boom','cannone','grido','err','click','place'].includes(k);if(SUO.voci>=(forte?26:16))return;let pan=0;
  if(x!==undefined){const d=Math.hypot(x-CAM.sx,z-CAM.sz),r=10+CAM.sd*.95,far=k==='cannone'||k==='boom'||k==='campana'||k==='grido'?1.8:1;g*=clamp(1.25-d/(r*far),0,1)*clamp(1.25-CAM.sd/95,.22,1);if(g<.03)return;const s=scr(x,.4,z);if(s)pan=clamp(s[0]/VW*2-1,-1,1)*.65}
  SUO.t[k]=t;const N=SUO.uscita(),n=VAR[k]||1,s=AC.createBufferSource(),v=AC.createGain();s.buffer=SUO.dai(k,Math.floor(R()*n));s.playbackRate.value=n>1?rn(.94,1.07):1;v.gain.value=GA[k]*g*(x!==undefined?rn(.8,1):1);let o=s.connect(v);if(pan&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=pan;o=o.connect(p)}o.connect(N.g);SUO.voci++;s.onended=()=>{SUO.voci--;o.disconnect();v.disconnect()};s.start()};
 // suoni continui dell'ambiente: cambiano volume con ciò che si vede
 SUO.ciclo=(k,g)=>{const N=SUO.uscita(),L=SUO.L;let q=L[k];if(!q){if(g<.01)return;q=L[k]={n:AC.createGain()};q.n.gain.value=0;const s=AC.createBufferSource();s.buffer=SUO.dai(k);s.loop=true;s.connect(q.n).connect(N.a);s.start(0,R()*3);q.s=s}q.n.gain.setTargetAtTime(g*GA[k]*SUO.vol,AC.currentTime,.7);if(g<.004){q.z=(q.z||0)+1;if(q.z>30){q.s.stop();q.n.disconnect();delete L[k]}}else q.z=0};
 let gio=0,pt=0;SUO.tick=()=>{if(!AC||AC.state!=='running')return;SUO.prepara();const zit=mute||!SUO.amb||!S||!PLAY||S.demo||document.hidden||!$('modal').classList.contains('hid')&&S.over;
  if(zit){for(const k in SUO.L)SUO.ciclo(k,0);return}
  const x0=CAM.sx,z0=CAM.sz,d=CAM.sd;let ac=0,al=0,mo=0,n=0;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const x=Math.floor(x0+i*d*.24),z=Math.floor(z0+j*d*.2);n++;if(!inb(x,z)){ac++;continue}const k=ix(x,z);if(!W.T[k])ac++;else if(W.T[k]===2)mo++;if(W.tree[k])al++}
  const vic=clamp(1.3-d/60,.25,1),inv=season()===3;SUO.ciclo('mare',Math.min(1,ac/n*1.6)*(.45+.55*vic));SUO.ciclo('vento',clamp(d/110+mo/n*.8+(inv?.35:0),0,1)*.9);
  const cas=S.b.filter(b=>b.t==='house'&&b.n>2&&Math.abs(b.x-x0)<d*.4&&Math.abs(b.z-z0)<d*.4).length;SUO.ciclo('folla',fighting()?0:clamp(cas/14,0,1)*vic);
  const fu=S.b.filter(b=>b.fire>0&&Math.abs(b.x-x0)<d*.6&&Math.abs(b.z-z0)<d*.6).length;SUO.ciclo('fuoco',clamp(fu/2,0,1)*vic);
  if(!SPD)return;gio+=.25;if(!inv&&al&&!fighting()&&R()<.05+al*.006)sfx('uccello',x0+rn(-.3,.3)*d,z0+rn(-.3,.3)*d,rn(.4,1));
  if(!fighting()&&R()<.05){const b=S.b.find(b=>['toolmaker','smelter','weaponsmith','armorer','barracks'].includes(b.t)&&b.w&&!b.why&&Math.hypot(b.x-x0,b.z-z0)<d*.5)||S.b.find(b=>b.site?.up&&Math.hypot(b.x-x0,b.z-z0)<d*.5);if(b)sfx('martello',bcx(b),bcz(b))}
  // la campana della cappella all'inizio di ogni mese dispari
  const m=Math.floor(S.time/30);if(m!==pt){pt=m;const c=S.b.find(b=>b.t==='chapel'&&b.grow>=1);if(c&&m%2&&!fighting())sfx('campana',bcx(c),bcz(c))}
  // soldati in marcia vicino alla vista
  const mar=[...S.u,...S.foe].filter(u=>u.mv&&!u.dead&&!u.brd&&!(u.ship>0)&&Math.hypot(u.x-x0,u.z-z0)<d*.55);if(mar.length&&d<55)for(let i=0;i<Math.min(3,Math.ceil(mar.length/4));i++){const u=mar[Math.floor(R()*mar.length)];setTimeout(()=>sfx(U[u.k].cav?'galoppo':'passo',u.x,u.z,.9),i*85)}};
 setInterval(()=>{try{SUO.tick()}catch(e){console.error(e)}},250)}
// il suono di un colpo dipende dall'arma di chi colpisce e da cosa indossa chi lo riceve
const ASTE=new Set(['militia','spear','halb','kspear']);
function suonoColpo(u,t){const a=U[t.k]?.ar||0,p=ASTE.has(u.k),q=Math.random(),lama=U[t.k]&&U[t.k].rng<2&&!ASTE.has(t.k);
  if(p)return a>=4?q<.45?'arma':q<.85?'asta':'scudo':q<.5?'asta':q<.85?'carne':'scudo';
  if(a>=4)return q<.42?'arma':q<.8?(lama?'hit':'arma'):'scudo';
  return lama?q<.42?'hit':q<.84?'carne':'scudo':q<.2?'asta':q<.85?'carne':'scudo'}
// grida all'inizio dell'assalto e dopo la vittoria
{const W0=startWave;startWave=function(){W0();const w=S.wv;if(w)sfx('grido',w.sx,w.sz,1.2)};const E0=endWave;endWave=function(){const w=S.wv;E0();if(w&&w.killed>=w.n*.5){const u=S.u.find(u=>!u.dead);if(u)setTimeout(()=>sfx('grido',u.x,u.z,1),500)}};
 const M0=UI.menu;UI.menu=function(){M0.call(this);const b=$('modal').querySelector('[data-a="mute"]');if(!b)return;const w=b.closest('.opz>*')||b,d=document.createElement('div');d.className='vol'+(mute?' off':'');d.innerHTML=`<label for="svol">Volume degli effetti</label><input id="svol" type="range" min="0" max="100" value="${Math.round(SUO.vol*100)}" ${mute?'disabled':''}>`;w.after(d);const t=document.createElement('div');t.innerHTML=chk('suoamb',SUO.amb,'Suoni d’ambiente','Mare, vento, uccelli e vita del borgo');d.after(...t.children);$('svol').oninput=e=>{SUO.vol=e.target.value/100;SUO.save();if(AC)SUO.uscita()};$('svol').onchange=()=>sfx('place')}}
UI.acts.suoamb=()=>{SUO.amb=SUO.amb?0:1;SUO.save();UI.menu()};
