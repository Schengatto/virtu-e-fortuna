'use strict';
// CAMPO DEL PALIO, LIZZA, TEATRO ALL'ANTICA: pista, palchi e cavalieri che corrono davvero
const PLO={L:.62,R:.72,z:.26,w:.25,s:.6},PLC=[['#b3261c','#f0d9a0'],['#1f4f8f','#f2e6c8'],['#2f7a3a','#e9b83a'],['#e3a91f','#7a1f2b'],['#efe6d0','#1f1b1d'],['#6a2f7a','#e8c65a']],PLM=['#5a3520','#8a4f2a','#2f231c','#a8764a','#d8cfc0','#6e4026'];
// posizione sull'ovale: u in giri, fl = scarto di corsia
function plOvale(u,fl=0){const{L,R,z}=PLO,P=4*L+6.28319*R;let s=((u%1)+1)%1*P;const r=R+fl;let X,Z,h,c=0;
 if(s<L){X=s;Z=-r;h=1.5708}else if((s-=L)<Math.PI*R){const f=s/R;X=L+r*Math.sin(f);Z=-r*Math.cos(f);h=1.5708-f;c=1}else if((s-=Math.PI*R)<2*L){X=L-s;Z=r;h=-1.5708}else if((s-=2*L)<Math.PI*R){const f=s/R;X=-L-r*Math.sin(f);Z=r*Math.cos(f);h=-1.5708-f;c=1}else{s-=Math.PI*R;X=-L+s;Z=-r;h=1.5708}
 return[X,Z+z,h,c]}
const plFascia=(g,a,b,y,col,m,n=44)=>{for(let i=0;i<n;i++){const p=plOvale(i/n,a),q=plOvale((i+1)/n,a),r=plOvale((i+1)/n,b),s=plOvale(i/n,b);g.quad([p[0],y,p[1]],[q[0],y,q[1]],[r[0],y,r[1]],[s[0],y,s[1]],col,m);}},
 plRail=(g,a,col,n=26,y=.03,h=.17)=>{for(let i=0;i<n;i++){const p=plOvale(i/n,a),q=plOvale((i+1)/n,a);g.box(p[0],y,p[1],.03,h,.03,col,3);g.seg([p[0],y+h-.02,p[1]],[q[0],y+h-.02,q[1]],.013,.013,col,3,4)}},
 plGente=(g,x,y,z,i,sed)=>{const c=['#9a3b2a','#3f5f86','#c9a24a','#5f7a45','#7a4a68','#d8c9a8','#8a5a34','#b5562e'][i%8],h=sed?.13:.2;g.cyl(x,y,z,.05,.034,h,5,c,9);g.ball(x,y+h+.035,z,.032,.036,.032,'#d9a179',9,5,4);if(i%3)g.ball(x,y+h+.055,z-.004,.036,.022,.036,['#3a2618','#7a2333','#2f3f5f','#e6dcc4'][i%4],9,5,3)},
 // tenda a righe, visibile da sopra e da sotto
 plTenda=(g,x,y,z,w,d,cad,cols,n)=>{for(let i=0;i<n;i++){const a=x-w/2+i*w/n,b=a+w/n,c=cols[i%2];g.quad([a,y-cad,z+d/2],[b,y-cad,z+d/2],[b,y,z-d/2],[a,y,z-d/2],c,9);g.quad([b,y-cad-.006,z+d/2],[a,y-cad-.006,z+d/2],[a,y-.006,z-d/2],[b,y-.006,z-d/2],c,9);g.tri([a,y-cad,z+d/2],[(a+b)/2,y-cad-.09,z+d/2+.004],[b,y-cad,z+d/2],c,9)}},
 plDrappo=(g,x,y,z,h,i)=>{const[a,b]=PLC[i%6];g.cyl(x,y,z,.02,.016,h,6,P.wd2,3);g.ball(x,y+h+.02,z,.03,.04,.03,P.gd,0,7,5);g.box(x,y+h-.06,z+.02,.34,.025,.025,P.gd);for(const[dx,w,c]of[[-.1,.1,a],[0,.1,b],[.1,.1,a]])g.box(x+dx,y+h-.58,z+.025,w,.52,.008,c,9);g.ball(x,y+h-.26,z+.03,.05,.07,.008,P.gd,0,8,5)},
 plPali=(g,L,h)=>L.forEach(([x,z],i)=>{const[a,b]=PLC[i%6];g.cyl(x,0,z,.02,.015,h,5,P.wd2,3);g.ball(x,h+.02,z,.026,.03,.026,P.gd,0,6,4);for(const s of[1,-1]){const q=(u,v,w,c)=>s>0?g.quad(u,v,w,c[0],c[1],9):g.quad(c[0],w,v,u,c[1],9);q([x,h-.34,z],[x+.17,h-.36,z+.03],[x+.17,h-.03,z+.03],[[x,h-.01,z],a]);q([x+.17,h-.36,z+.03],[x+.33,h-.31,z],[x+.33,h-.05,z],[[x+.17,h-.03,z+.03],b])}}),
 plPad=(g,x,z,r,c,h=.52)=>{const n=12;for(let i=0;i<n;i++){const A=i/n*6.28319,B0=(i+1)/n*6.28319,p=(a,k,y)=>[x+Math.sin(a)*k,y,z+Math.cos(a)*k],q=c[i%2];g.quad(p(A,r,0),p(B0,r,0),p(B0,r*1.02,h),p(A,r*1.02,h),q,9);g.tri(p(A,r*1.14,h-.02),p(B0,r*1.14,h-.02),[x,h*2,z],c[(i+1)%2],9)}g.ball(x,h*2+.02,z,.03,.04,.03,P.gd,0,6,4);g.cyl(x,h*2,z,.01,.008,.22,4,P.wd2);g.quad([x,h*2+.08,z],[x+.2,h*2+.13,z],[x+.2,h*2+.15,z],[x,h*2+.2,z],c[0],9);g.quad([x,h*2+.2,z],[x+.2,h*2+.15,z],[x+.2,h*2+.13,z],[x,h*2+.08,z],c[0],9)};
const plFermi=(g,L)=>{if(!g.sola)for(const[k,x,z,r,s]of L){g.push(x,.05,z,r,s||PLO.s);UM[k](g);g.pop()}};
function plPista(g,col,erba){g.box(0,-.3,0,3.92,.32,3.92,erba,erba[1]==='8'?11:12);plFascia(g,-PLO.w,PLO.w,.034,col,11)}
MODEL.arena=(g,l)=>{const W2=P.wd2;
 if(l===1){ // LIZZA: giostra all'incontro lungo la tela
  g.box(0,-.3,0,3.92,.32,3.92,'#8f9a58',11);g.box(0,.0,.3,3.7,.035,1.5,'#cdb17c',11);
  for(let i=0;i<=12;i++){const x=-1.5+i*.25;g.box(x,.03,.3,.035,.3,.035,W2,3);if(i<12){const[a,b]=PLC[i%6];g.box(x+.125,.06,.3,.215,.1,.02,a,9);g.box(x+.125,.16,.3,.215,.1,.02,b,9)}}g.box(0,.27,.3,3.06,.03,.045,P.wd,3);
  for(const z of[-.44,1.08]){for(let i=0;i<=14;i++)g.box(-1.82+i*.26,.02,z,.03,.17,.03,W2,3);g.box(0,.17,z,3.68,.025,.025,P.wd,3)}
  // palco coperto
  for(let t=0;t<4;t++){g.box(0,0,-.78-t*.27,3.5,.18+t*.17,.27,P.wd,3);g.box(0,.18+t*.17,-.68-t*.27,3.5,.02,.04,W2,3);for(let i=0;i<13;i++)if((i*7+t*5)%6)plGente(g,-1.6+i*.266+(t%2)*.05,.19+t*.17,-.8-t*.27,i*3+t,1)}
  for(const x of[-1.72,-.6,.6,1.72]){g.box(x,0,-.7,.06,1.34,.06,W2,3);g.box(x,0,-1.84,.06,1.56,.06,W2,3)}plTenda(g,-1.16,1.56,-1.27,1.12,1.2,.24,['#b3261c','#f0e2c0'],6);plTenda(g,1.16,1.56,-1.27,1.12,1.2,.24,['#1f4f8f','#f0e2c0'],6);
  g.box(0,.6,-1.2,1.16,.1,1.2,P.wd,3);for(const s of[-1,1])g.box(s*.56,0,-.66,.07,1.66,.07,W2,3);plTenda(g,0,1.9,-1.27,1.24,1.26,.26,[P.lap,P.gd],7);g.box(0,.7,-.63,1.14,.2,.03,P.lap,9);g.box(0,.87,-.62,1.16,.03,.04,P.gd);for(let i=0;i<4;i++)plGente(g,-.36+i*.24,.72,-.85,i*5+1,1);
  plPad(g,-1.5,1.56,.3,[PLC[0][0],PLC[0][1]]);plPad(g,1.5,1.56,.3,[PLC[1][0],PLC[1][1]]);
  for(const s of[-1,1]){g.push(s*.95,0,1.62);for(const q of[-.2,.2])g.box(q,0,0,.04,.36,.04,W2,3);g.box(0,.34,0,.48,.03,.04,W2,3);for(let i=0;i<5;i++)g.seg([-.17+i*.085,0,.1],[-.17+i*.085,.92,-.05],.011,.007,PLC[s>0?1:0][i%2],9,4);g.pop()}for(let i=0;i<5;i++)plGente(g,-.5+i*.25,.02,1.34+((i*7)%3)*.06,i*3+2);barrel(g,0,1.72,1);crate(g,.25,1.72,1);
  plPali(g,[[-1.86,-.5],[1.55,-.5],[-1.86,1.16],[1.55,1.16]],1.15);banner(g,-.56,1.66,-.66,P.lap,.6);banner(g,.56,1.66,-.66,P.lap,.6);
  plFermi(g,[['palG0',-.55,.14,1.5708,.66],['palG1',.6,.46,-1.5708,.66]]);return}
 const T=l>1,st='#d6c8a8',C=T?'#d0b283':'#c8a66c';
 g.box(0,-.3,0,3.92,.32,3.92,T?'#b9ab8c':'#7f9a4b',T?12:11);plFascia(g,-PLO.w,PLO.w,.034,C,11);
 // prato interno
 for(let i=0;i<30;i++){const p=plOvale(i/30,-PLO.w-.03),q=plOvale((i+1)/30,-PLO.w-.03);g.tri([0,.03,PLO.z],[p[0],.03,p[1]],[q[0],.03,q[1]],'#86a04e',11);g.tri([0,.03,PLO.z],[q[0],.03,q[1]],[p[0],.03,p[1]],'#86a04e',11)}
 if(!T){ // CAMPO DEL PALIO: steccato e palchi di legno
  plRail(g,-PLO.w-.03,'#a97f4d',20);plRail(g,PLO.w+.04,'#a97f4d',28);
  for(const s of[-1,1])for(let t=0;t<4;t++){g.box(s*1.2,0,-1.0-t*.24,1.3,.14+t*.15,.24,P.wd,3);g.box(s*1.2,.14+t*.15,-.9-t*.24,1.3,.018,.03,W2,3);for(let i=0;i<5;i++)if((i*5+t*3+s)%5)plGente(g,s*1.2-.5+i*.25+(t%2)*.05,.15+t*.15,-1.02-t*.24,i*3+t+(s>0?4:0),1)}
  g.box(0,0,-1.42,.98,.6,.86,P.wd,3);for(const x of[-.44,.44])for(const z of[-1.04,-1.8])g.box(x,.6,z,.05,.8,.05,W2,3);plTenda(g,0,1.5,-1.42,1.06,.94,.2,[P.ver,'#f0e2c0'],6);g.box(0,.6,-.98,.98,.17,.025,P.lap,9);for(let i=0;i<4;i++)plGente(g,-.3+i*.2,.6,-1.2,i*5+1,1);
  plDrappo(g,0,.0,PLO.z,1.15,2);for(let i=0;i<7;i++){const a=i*.9;plGente(g,Math.sin(a)*.34*1.5,.03,PLO.z+Math.cos(a)*.26,i*5+3)}
  for(let i=0;i<13;i++)plGente(g,-1.5+i*.25+((i*7)%3)*.03,.02,1.42+((i*5)%4)*.07,i*3);g.push(-1.55,0,1.72);barrel(g,0,0,1.1);barrel(g,.22,.04,1);g.pop();crate(g,1.6,1.72,1.2);
  plPali(g,[[-1.82,-.72],[1.55,-.72],[-1.84,1.5],[1.52,1.5],[-.72,1.7],[.5,1.7]],1.1)}
 else{ // TEATRO ALL'ANTICA: cavea di pietra, loggia con statue e spina al centro
  plFascia(g,PLO.w+.02,PLO.w+.09,.12,st,1);plFascia(g,-PLO.w-.09,-PLO.w-.02,.1,st,1);const mur=(a,y,h)=>{for(let i=0;i<40;i++){const p=plOvale(i/40,a),q=plOvale((i+1)/40,a),t=(u,v)=>{g.quad([u[0],y,u[1]],[v[0],y,v[1]],[v[0],y+h,v[1]],[u[0],y+h,u[1]],st,1)};t(p,q);t(q,p)}};mur(PLO.w+.02,0,.12);mur(PLO.w+.09,0,.12);mur(-PLO.w-.02,0,.1);
  for(let t=0;t<4;t++){const h=.2+t*.17;g.box(0,-.05,-.98-t*.2,3.9,h+.05,.2,st,1);g.box(0,h,-.91-t*.2,3.9,.018,.05,'#efe6d0');for(let i=0;i<15;i++)if((i*7+t*3)%4)plGente(g,-1.78+i*.254+(t%2)*.06,h+.01,-1.0-t*.2,i*3+t,1)}for(const x of[-.95,.95])for(let t=0;t<4;t++)g.box(x,0,-.93-t*.2,.16,.14+t*.17,.2,'#b9ab8c',1);
  // loggia
  g.box(0,-.05,-1.79,3.9,.9,.3,'#c9a27e',1);for(let i=0;i<=10;i++){const x=-1.85+i*.37;g.cyl(x,.85,-1.7,.045,.038,.46,8,'#ece3d0');g.box(x,.83,-1.7,.12,.03,.12,'#ece3d0');g.box(x,1.3,-1.7,.12,.03,.12,'#ece3d0')}g.box(0,.85,-1.9,3.9,.48,.06,'#e2bf86',5);for(let i=0;i<10;i++)g.box(-1.665+i*.37,.86,-1.865,.17,.36,.01,i%2?'#8a3a2a':'#3f5f78',9);g.box(0,1.33,-1.79,3.92,.11,.32,st,1);g.box(0,1.44,-1.79,3.98,.03,.38,'#efe6d0');coppi(g,0,1.47,-1.8,3.9,.14,.32,P.red);
  // corpo centrale con frontone
  g.box(0,.0,-1.72,.92,1.6,.42,st,1);for(const x of[-.38,-.14,.14,.38]){g.cyl(x,.86,-1.49,.04,.034,.6,8,'#f3ecdc')}g.box(0,.84,-1.49,.96,.03,.12,'#efe6d0');g.box(0,1.47,-1.66,1.02,.1,.48,'#efe6d0');g.gable(0,1.57,-1.66,1.02,.28,.48,P.red,2,st,1,'z');g.box(0,.9,-1.505,.18,.42,.012,'#3a2418');g.box(0,.5,-1.5,.8,.24,.02,P.lap,9);
  for(const x of[-1.72,-.98,.98,1.72])statuaG(g,x*x>2?'eroe':'toga',x,1.5,-1.68,.36,MAR,0,4);
  // spina: obelisco e due statue, e portali d'ingresso
  g.box(0,.03,PLO.z,1.1,.07,.16,st,1);g.box(0,.1,PLO.z,.16,.12,.16,'#efe6d0',1);g.cyl(0,.22,PLO.z,.06,.03,.72,4,'#c98a72');g.cyl(0,.94,PLO.z,.03,0,.07,4,P.gd);for(const s of[-1,1]){g.box(s*.42,.1,PLO.z,.12,.1,.12,'#efe6d0');statuaG(g,'cavaliere',s*.42,.2,PLO.z,.24,BRZ,1.57,5)}
  for(const s of[-1,1]){g.push(s*1.15,0,1.66);for(const q of[-.3,.3])g.box(q,-.05,0,.16,.72,.26,st,1);g.box(0,.67,0,.84,.12,.3,'#efe6d0');g.box(0,.79,0,.5,.12,.22,st,1);g.box(0,.55,0,.46,.12,.2,st,1);g.pop();statuaG(g,'leone',s*1.15,.91,1.66,.2,MAR,0,4)}
  g.box(0,-.05,1.66,1.3,.25,.2,st,1);for(let i=0;i<6;i++)plGente(g,-.5+i*.2,.2,1.66,i*3+1,1);plPali(g,[[-1.84,1.32],[1.52,1.32],[-.66,1.8],[.66,1.8]],1.05)}
 plFermi(g,[0,1,2,3].map(i=>{const p=plOvale(.34+i*.055,-.12+i*.08);return['palR'+(i+(T?2:0)),p[0],p[1],p[2]]}))};
// ---- cavalieri
for(let i=0;i<6;i++)UM['palR'+i]=g=>{const[a,b]=PLC[i];horseG(g,0,0,0,PLM[i],1.15);man(g,{y:.24,ride:1,c:a,arm:b,leg:b,hose:[a,b],trim:b,h:'cap',hc:a,hair:'#3a2618'});g.push(.13,.3,.06,0,1,.9);g.cyl(0,0,0,.008,.005,.2,4,'#3a2a1c',9);g.pop()};
for(let i=0;i<2;i++)UM['palG'+i]=g=>{const[a,b]=PLC[i];horseG(g,0,0,0,i?'#3a2c24':'#d8d0c2',1.15,a);man(g,{y:.24,ride:1,plate:1,c:a,tab:a,cape:b,h:'pot',plume:b,w:'lance',s:'kite',sc:a})};
const PLS=new Map();
// palio: sfilata, mossa al canape, tre giri di corsa, rientro al trotto. Un ciclo dura 46 secondi
function plCorsa(t,i,giro){const g0=-(i%2)*.055,sf=-.075*i,ord=(i*5+giro*3)%4,arr=-ord*.085,e=f=>f<.12?f*f/.24:f-.06,E=e(1);
 if(t<16){const f=t/16;return[lerp(sf,1+g0,f*f*(3-2*f)),.42]}if(t<19)return[1+g0,0];
 if(t<35){const f=(t-19)/16,w=Math.sin(f*Math.PI)*.07*Math.sin(f*9+i*1.9+giro);return[1+g0+(3+arr-g0)*e(f)/E+w,1]}
 const f=(t-35)/11,a=4+arr,z=5+sf;return[a+(z-a)*(1-(1-f)*(1-f)*.55-(1-f)*.45),.6]}
function plDraw(b,T,dt){const l=b.l,R=b.r*Math.PI/2,c=Math.cos(R),s=Math.sin(R),X=bcx(b),Z=bcz(b),y=b.y+.045,mem=PLS.get(b.id)||PLS.set(b.id,[]).get(b.id);
 const metti=(k,x,z,h,ph,amp,rx,q,sc)=>putU(k,X+x*c+z*s,y+(amp>.5?Math.abs(Math.sin(ph))*.045:0),Z-x*s+z*c,h+R,ph,amp,0,sc,rx,q);
 if(l===1){const t=(S.time+b.id*3.7)%24,m=t%12,rev=t>=12;for(let i=0;i<2;i++){const d=(i?-1:1)*(rev?-1:1),z=.3+(i?.17:-.17)*(1),f=clamp((m-3)/3.6,0,1),e=f<.5?2*f*f*(.6)+f*.4:1-(2*(1-f)*(1-f)*.6+(1-f)*.4),x=d*(-1.5+3*e),cor=f>0&&f<1,h0=d>0?1.5708:-1.5708,gi=clamp((m-8)/2,0,1),h=h0+gi*gi*(3-2*gi)*Math.PI*(i?1:-1);
   metti('palG'+i,x,z,h,cor?x*9*d:m*3,cor?.95:gi>0&&gi<1?.5:.04,cor?Math.sin(x*18)*.05:0,[cor?-.1:-.9,0,0,cor?.12:0,0,0,0,0,0],.66);if(cor&&SPD&&Math.random()<dt*9)puff(X+(x-d*.25)*c+z*s,y,Z-(x-d*.25)*s+z*c,2,.4)}
  const k=Math.floor((S.time+b.id*3.7)/12);if(m>4.8&&mem.k!==k){if(mem.k!==undefined&&SPD)for(let i=0;i<7;i++)puff(X+.3*s+(Math.random()-.5)*.3,y+.4+Math.random()*.15,Z+.3*c+(Math.random()-.5)*.3,1,.25);mem.k=k}return}
 const P0=4*PLO.L+6.28319*PLO.R,tt=S.time+b.id*3.7,t=tt%46,giro=Math.floor(tt/46),n=l>1?6:5;
 for(let i=0;i<n;i++){const[u,v]=plCorsa(t,i%4+(i>3?.5:0),giro),o=mem[i]||(mem[i]={u,ph:i,am:0}),du=Math.max(0,Math.abs(u-o.u)<.5?u-o.u:0);o.u=u;o.ph+=du*P0*9;const vel=dt>0&&SPD?du*P0/(dt*SPD):o.v||0;o.v=lerp(o.v||0,vel,.15);o.am=lerp(o.am,o.v>.05?clamp(.35+o.v*.5,0,.95):.02,.15);
  const fl=(-.17+((i*2+giro)%n)*.34/(n-1)),p=plOvale(u,fl),gal=o.v>.9;
  metti('palR'+(i+giro)%6,p[0],p[1],p[2],o.ph,o.am,gal?Math.sin(o.ph*2)*.055:0,[gal?-.5+.4*Math.sin(o.ph*.5+i):0,0,0,gal?.32:0,0,0,0,0,p[3]&&gal?.12:0],PLO.s);
  if(gal&&SPD&&Math.random()<dt*5)puff(X+(p[0]-Math.sin(p[2])*.2)*c+(p[1]-Math.cos(p[2])*.2)*s,y,Z-(p[0]-Math.sin(p[2])*.2)*s+(p[1]-Math.cos(p[2])*.2)*c,2,.38)}}
{const D0=drawGuerra;drawGuerra=function(dt,T){D0(dt,T);if(CAM.sd>60)return;const f=b=>{if(b.t==='arena'&&b.grow>=1&&!b.dead&&!(b.fire>0)&&vicino(bcx(b),bcz(b),34))plDraw(b,T,dt)};S.b.forEach(f);if(S.rv)for(const r of S.rv)r.b?.forEach(f)}}
