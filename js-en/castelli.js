'use strict';
// CASTELLI DI PIETRA (livelli 2-5): cortine a scarpa con beccatelli, torrioni, torre d'ingresso e un mastio che domina il borgo.
// Il primo livello, in legno, sta in modelli3.js. L'altezza cresce a ogni livello: KAST_H serve a etichette e barre.
const KAST_H=[5,6.4,7.4,8.6,9.8];
// feritoia: fessura scura con cornice, sul lato f
const ferit=(g,x,y,z,f=0,h=.24)=>{g.push(x,y,z,f*Math.PI/2);g.box(0,-.02,.004,.1,h+.05,.012,PS,1);g.box(0,0,.012,.04,h,.012,'#241c16');g.pop()};
// corona sporgente su beccatelli, pianta quadrata: ritorna la quota del camminamento
const coronaQ=(g,x,y,z,w,d,c,s=.13,out=.11)=>{const n=Math.max(3,Math.round(w/.2)),m=Math.max(3,Math.round(d/.2));
  if(!g.lo){for(let i=0;i<n;i++)for(const k of[-1,1])g.box(x-w/2+w*(i+.5)/n,y,z+k*(d/2+out*.4),.075,.17,out*1.1,PS,1);for(let i=0;i<m;i++)for(const k of[-1,1])g.box(x+k*(w/2+out*.4),y,z-d/2+d*(i+.5)/m,out*1.1,.17,.075,PS,1)}
  const W=w+out*2,D=d+out*2;g.box(x,y+.16,z,W+.03,.05,D+.03,PS);g.box(x,y+.21,z,W,.2,D,c,1);g.push(x,y+.41,z);ghib(g,W,D,0,c,s);g.pop();return y+.41};
// torre quadrata: scarpa, cordone, fusto con finestre e corona. tet = altezza del tetto, 0 senza
const torreQ=(g,x,z,s,h,c,o={})=>{const{y=0,tet=.45,rf=P.sl,fin=2,sc=1.2,alt=0,lati=[0,1,2,3]}=o;
  if(!y){g.box(x,-.4,z,s*sc,h*.3+.4,s*sc,c,1,1/sc+.02);g.box(x,h*.3-.02,z,s+.09,.06,s+.09,PS)}
  g.box(x,y,z,s,h-y,s,c,1);if(!g.lo)spigG(g,x,y?y:h*.32,z,s,h-(y?y:h*.32));
  for(let k=0;k<fin;k++){const q=(y||h*.34)+(h-(y||h*.34))*(k+.35)/fin;for(const f of lati){const X=x+[0,s/2,0,-s/2][f],Z=z+[s/2,0,-s/2,0][f];k===fin-1?bif(g,X,q,Z,f,1.15):ferit(g,X,q,Z,f)}}
  let t=coronaQ(g,x,h,z,s,s,c);if(alt){const a=s*.62;g.box(x,t-.05,z,a,alt,a,c,1);for(const f of lati)win(g,x+[0,a/2,0,-a/2][f],t+alt*.3,z+[a/2,0,-a/2,0][f],f,.95);g.box(x,t+alt-.05,z,a+.12,.06,a+.12,PS);t+=alt;if(tet)coppi(g,x,t,z,a+.04,tet,a+.04,rf)}else if(tet)coppi(g,x,t,z,s+.02,tet,s+.02,rf);return t+tet};
// cantonali chiari agli angoli della torre
const spigG=(g,x,y,z,s,h)=>{const n=Math.min(14,Math.floor(h/.24));for(const a of[-1,1])for(const b of[-1,1])for(let i=0;i<n;i++)g.box(x+a*(s/2-.03),y+i*h/n,z+b*(s/2-.03),i%2?.09:.15,h/n*.52,i%2?.15:.09,PS,1)};
// torrione tondo
const torreT=(g,x,z,r,h,c,o={})=>{const{tet=0,rf=P.sl,n=16,cu=0}=o,b=h*.34;g.cyl(x,-.4,z,r*(r>.5?1.12:1.22),r*1.02,b+.4,n,c,1);g.cyl(x,b,z,r*1.09,r*1.09,.06,n,PS);g.cyl(x,b+.06,z,r,r*.97,h-b-.06,n,c,1);
  for(let k=0;k<5;k++){const a=k*1.2566+Math.atan2(z,x)-2.5;g.push(x,0,z,-a);g.push(r*.985,h*.62,0,Math.PI/2);ferit(g,0,0,.0,0,.22);g.pop();g.pop()}
  const k=g.lo?0:14;for(let i=0;i<k;i++){const a=i/k*6.2832;g.push(x+Math.cos(a)*r*1.02,h-.02,z+Math.sin(a)*r*1.02,-a);g.box(0,0,0,.13,.17,.07,PS,1);g.pop()}
  const R=r*1.18;g.cyl(x,h+.14,z,R+.02,R+.02,.05,n,PS);g.cyl(x,h+.19,z,R,R,.2,n,c,1);const m=Math.round(R*13);for(let i=0;i<m;i++){const a=i/m*6.2832;g.push(x+Math.cos(a)*(R-.05),h+.39,z+Math.sin(a)*(R-.05),-a);g.box(0,0,0,.09,.13,.14,c,1);for(const s of[-1,1])g.box(0,.13,s*.045,.09,.07,.05,c,1,.6);g.pop()}
  if(cu){g.cyl(x,h+.39,z,r*.74,r*.74,.3,n,c,1);g.cyl(x,h+.69,z,r*.82,r*.82,.05,n,PS);domeG(g,x,h+.74,z,r*.78,r*.8,cu);return h+.8+r*.8}
  if(tet){g.cyl(x,h+.39,z,r*.76,r*.76,.24,n,c,1);g.cyl(x,h+.6,z,r*.98,0,tet,n,rf,2,0);g.blob(x,h+.62+tet,z,.045,.07,.045,P.gd);return h+.65+tet}return h+.5};
// cinta: quattro cortine a scarpa con camminamento coperto di merli, varco davanti
const cintaK=(g,E,H,c,o={})=>{const{v=.62,t=.42}=o,L=2*E;for(let i=0;i<4;i++){g.push(0,0,0,i*Math.PI/2);const T=i?[[0,L]]:[[-(E+v)/2,E-v],[(E+v)/2,E-v]];for(const[x,w]of T){g.box(x,-.4,E+.04,w,.4+H*.42,t+.26,c,1,1);g.quad([x-w/2,H*.42,E+.04+t/2+.13],[x+w/2,H*.42,E+.04+t/2+.13],[x+w/2,H*.42+.12,E+t/2],[x-w/2,H*.42+.12,E+t/2],PS,1);g.box(x,H*.42,E,w,H*.58,t,c,1);g.box(x,H*.42+.11,E+.01,w,.05,t+.05,PS)}
    const n=Math.round(L/.23);if(!g.lo)for(let k=0;k<n;k++){const X=-E+L*(k+.5)/n;if(!i&&Math.abs(X)<v)continue;g.box(X,H-.14,E+t/2+.05,.08,.16,.13,PS,1)}
    for(const[x,w]of T){g.box(x,H,E+.05,w,.05,t+.18,PS);g.box(x,H+.05,E+t/2+.06,w,.15,.12,c,1);const m=Math.max(2,Math.round(w/.27));for(let k=0;k<m;k++){const X=x-w/2+w*(k+.5)/m;g.box(X,H+.2,E+t/2+.06,.15,.12,.1,c,1);for(const s of[-1,1])g.box(X+s*.047,H+.32,E+t/2+.06,.05,.07,.1,c,1,.6)}
      const q=Math.round(w/.75);for(let k=0;k<q;k++)ferit(g,x-w/2+w*(k+.5)/q,H*.62,E+t/2,0,.2)}g.pop()}};
// portone ad arco con ponte levatoio e stemma
const portoneK=(g,z,k,h,o={})=>{g.push(0,0,z);g.box(0,-.05,0,k+.18,h+.05,.08,PS,1);fan(g,0,h,.041,k/2+.09,PS,1,9);g.box(0,-.02,.03,k,h+.02,.05,'#1d1611');fan(g,0,h,.057,k/2,'#1d1611',0,9);
  for(let i=0;i<5;i++)g.box(-k/2+k*(i+.5)/5,h*.42,.06,.022,h*.6+k*.34-Math.abs(i-2)*k*.09,.02,P.iron);for(let i=0;i<3;i++)g.box(0,h*(.5+i*.2),.062,k,.02,.02,P.iron);
  g.box(0,-.06,.22,k,.07,.46,P.wd2,3);for(const s of[-1,1])g.seg([s*k*.46,0,.42],[s*k*.46,h+.12,.05],.013,.013,P.iron,0,4);
  g.box(0,h+k*.5+.14,.03,.34,.4,.05,PS,1);g.box(0,h+k*.5+.18,.06,.26,.32,.03,P.lap);stemma3(g,QU,([u,v],q)=>[u*.13,h+k*.5+.34+v*.16,.08+q],0,h+k*.5+.34,.087,.115);g.pop()};
// stemma di chi possiede l'edificio, su un contorno piano rivolto in avanti
function stemma3(g,out,V,x,y,z,s){const b=P.ban||BAN;insegnaB(g,b,out,V,9);charge(g,b.e,x,y,z,s,b.p?'#241a12':FMET[b.m][1],b.p?FMET[b.m][1]:banCol(b))}
// drappo lungo appeso alla torre
const drappo=(g,x,y,z,w,h,c=P.lap)=>{g.box(x,y,z+.02,w+.06,.035,.035,P.gd);const T=h+w*.5,b=2*(T-h)/T-1;stemma3(g,[[-1,1],[-1,b],[0,-1],[1,b],[1,1]],([u,v],q)=>[x+u*w/2,y-T*(1-v)/2,z+.022+q],x,y-h*.47,z+.03,w*.42)};
const corte=(g)=>{g.box(0,.02,0,3.9,.05,3.9,'#c9bb9b',12);g.cyl(0,.05,.95,.26,.24,.18,10,PS);g.cyl(0,.22,.95,.2,.2,.012,10,'#5b9dbd');g.cyl(0,.06,.95,.05,.04,.44,7,P.wh)};
{const L0=MODEL.castle;MODEL.castle=(g,l)=>{if(!l)return L0(g,0);corte(g);
  if(l===1){ // rocca del podestà: pietra chiara, quattro torrioni tondi e mastio quadrato
    const c='#b9a98d';cintaK(g,1.98,1.5,c);for(const a of[-1,1])for(const b of[-1,1])torreT(g,a*1.98,b*1.98,.46,b>0?2.35:2.1,c);
    torreQ(g,0,2.02,.98,2.55,c,{tet:.4,rf:P.red,fin:1,sc:1.1,lati:[2]});portoneK(g,2.58,.5,.5);for(const s of[-1,1])drappo(g,s*.36,2.3,2.52,.17,.72);
    torreQ(g,-.35,-.72,1.42,4.35,c,{tet:.62,rf:P.red,fin:3,sc:1.14,alt:.42});banner(g,-.35,5.7,-.72,P.lap,1.05);
    g.push(1.0,.05,-.85);pal(g,{w:1.2,d:1.5,fl:4,fh:.56,wall:'#d8c39a',base:'#a99b84',rf:P.red,rh:.42,door:0});g.pop();
    g.push(-1.4,.05,.75,Math.PI/2);houseG(g,{w:1.2,d:.6,h:.95,ax:'x',wall:'#d8c39a',rf:P.red,rh:.4,ch:0});g.pop();g.push(1.4,.05,.8,-Math.PI/2);houseG(g,{w:1.2,d:.6,h:.95,ax:'x',wall:'#e2c493',rf:P.red,rh:.4,ch:1});g.pop();return}
  if(l===2){ // castello signorile: cotto, quattro torri quadrate con altana, mastio slanciato
    const c='#bd7553';cintaK(g,1.98,1.75,c);for(const a of[-1,1])for(const b of[-1,1]){torreQ(g,a*1.95,b*1.95,.86,b>0?3.0:2.75,c,{tet:.38,rf:P.red,fin:2,sc:1.18,alt:.5,lati:[b>0?0:2,a>0?1:3]})}
    torreQ(g,0,2.02,1.02,2.75,c,{tet:0,fin:1,sc:1.1,lati:[2],alt:0});g.box(0,3.1,2.02,.62,.72,.5,c,1);bif(g,0,3.28,2.27,0,1.2);g.box(0,3.8,2.02,.74,.06,.62,PS);coppi(g,0,3.86,2.02,.7,.3,.58,P.red);portoneK(g,2.6,.52,.58);for(const s of[-1,1])drappo(g,s*.38,2.5,2.54,.18,.85);
    g.push(.35,.05,-.75);pal(g,{w:2.4,d:1.25,fl:5,fh:.56,wall:'#e4cb9d',base:'#b9a88c',bi:1,rf:P.red,rh:.5,door:0});loggia(g,0,1.02,2.2,6,.46,.42,{rf:P.red});g.pop();
    torreQ(g,-1.0,-.72,1.08,5.35,c,{tet:.5,rf:P.red,fin:4,sc:1.15,alt:.55});banner(g,-1.0,6.75,-.72,P.lap,1.05);
    for(const s of[-1,1]){g.push(s*1.42,.05,.75,-s*Math.PI/2);houseG(g,{w:1.2,d:.56,h:1.2,ax:'x',wall:'#e2bf86',rf:P.red,rh:.42,ch:0});g.pop();cipresso(g,s*.55,.75,.95)}return}
  // castello ducale e fortezza del principe
  const F=l>3,c=F?'#cdb68c':'#b4694a',rf=F?P.sl:P.red,d=F?.35:0;cintaK(g,1.98,F?2.05:1.95,c);
  for(const a of[-1,1]){torreT(g,a*1.96,1.96,.62,3.1+d,c,F?{cu:'#d9a635',n:18}:{tet:.85,rf,n:18});torreQ(g,a*1.95,-1.95,.9,3.7+d,c,{tet:F?0:.42,rf,fin:3,sc:1.18,alt:.55,lati:[2,a>0?1:3]});if(F){domeG(g,a*1.95,3.7+d+.96,-1.95,.34,.42,'#d9a635')}}
  // torre d'ingresso a gradoni, con orologio e lanterna
  torreQ(g,0,2.02,1.12,3.0+d,c,{tet:0,fin:1,sc:1.08,lati:[2]});portoneK(g,2.65,.58,.66);{let y=3.35+d;g.box(0,y,2.02,.8,.95,.66,c,1);g.push(0,y+.52,2.355,0,1,Math.PI/2);g.cyl(0,0,0,.21,.21,.03,18,P.wh);g.cyl(0,.03,0,.17,.17,.006,18,'#3f5a8a');g.box(0,.036,-.06,.022,.014,.14,P.gd);g.box(.04,.036,0,.1,.014,.022,P.gd);g.pop();y=coronaQ(g,0,y+.95,2.02,.8,.66,c,.1,.07);g.cyl(0,y,2.02,.27,.27,.44,8,PS);for(let k=0;k<4;k++)win(g,[0,.255,0,-.255][k],y+.12,2.02+[.255,0,-.255,0][k],k,.9);g.cyl(0,y+.44,2.02,.33,.33,.05,12,PS);domeG(g,0,y+.49,2.02,.29,.36,F?'#d9a635':'#a14d30')}
  for(const s of[-1,1])drappo(g,s*.42,2.75+d,2.585,.2,1.05);
  // palazzo: alto corpo con loggia d'onore
  g.push(.32,.05,-.7);const w=2.5,h=pal(g,{w,d:1.35,fl:6,fh:.56,wall:F?'#efe2c6':'#e6cda2',base:'#b9a88c',bi:1,rf,rh:.5,door:0});loggia(g,0,1.1,2.3,6,.5,.44,{rf});g.pop();
  if(F){ // due torricini slanciati ai lati del balcone e cupola sulla cappella
    for(const s of[-1,1]){g.cyl(.32+s*.95,.05,.02,.24,.22,4.55,14,'#efe2c6',5);for(const q of[1.6,2.7,3.8])g.cyl(.32+s*.95,q,.02,.26,.26,.05,14,PS);g.cyl(.32+s*.95,4.6,.02,.24,.31,.12,14,PS);g.cyl(.32+s*.95,4.72,.02,.27,.27,.34,14,'#efe2c6',5);g.cyl(.32+s*.95,5.06,.02,.33,0,.85,14,P.sl,2,0);g.blob(.32+s*.95,5.95,.02,.045,.09,.045,P.gd);for(const q of[1.95,3.05,4.0])win(g,.32+s*.95,q,.245,0,1)}
    g.cyl(1.0,3.55,-.75,.5,.5,.5,14,'#efe2c6',5);g.cyl(1.0,4.05,-.75,.56,.56,.06,14,PS);domeG(g,1.0,4.11,-.75,.52,.66,'#7f98a6')}
  torreQ(g,-.98,-.85,1.22,(F?6.9:6.2),c,{tet:F?0:.6,rf,fin:5,sc:1.12,alt:.6});if(F){domeG(g,-.98,6.9+1.01,-.85,.45,.56,'#d9a635');banner(g,-.98,8.75,-.85,P.lap,1)}else banner(g,-.98,7.75,-.85,P.lap,1.05);
  drappo(g,-.98,F?5.9:5.3,-.235,.34,1.3);
  for(const s of[-1,1]){g.push(s*1.42,.05,.72,-s*Math.PI/2);houseG(g,{w:1.15,d:.56,h:1.45,ax:'x',wall:'#e2bf86',rf,rh:.42,ch:0});g.pop();cipresso(g,s*.58,.72,1.1);if(F){g.box(s*.78,-.1,2.72,.3,.5,.3,PS,1);g.blob(s*.78,.52,2.72,.15,.15,.15,'#d9a635')}else vaso(g,s*.72,2.62)}
}}
