'use strict';
// LE NAVI: sei tipi d'epoca con fasciame, sartie, castelli e marinai. 0 caracca, 1 galea, 2 nave pirata, 3 caravella, 4 galeone, 5 cocca, 6 galeazza
const nvTin=(c,f)=>'#'+[1,3,5].map(i=>clamp(Math.round(parseInt(c.slice(i,i+2),16)*f),0,255).toString(16).padStart(2,'0')).join('');
const nvHex=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#'+new THREE.Color(c).getHexString(), NVO='#d2a040', NVR='#5d4d38';
// scafo: le ordinate date [z, larghezza, chiglia, bordo] vengono raccordate da curve; corsi di fasciame, cinte sporgenti, ruota di prua e capo di banda
function nvScafo(g,S,o){const P0=i=>S[clamp(i,0,S.length-1)],cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t),Q=[],m=g.lo?1:3;for(let i=0;i<S.length-1;i++)for(let j=0;j<m;j++)Q.push([0,1,2,3].map(k=>cr(P0(i-1)[k],S[i][k],S[i+1][k],P0(i+2)[k],j/m)));Q.push(S[S.length-1]);
  const n=8,tu=o.tu??.16,pt=(q,i,s,e=0)=>{const t=i/n,f=Math.pow(Math.sin(Math.min(1,t*1.32)*Math.PI*.5),.66)*(t>.62?1-(t-.62)/.38*tu:1);return[s*(Math.max(0,q[1])*f+e),q[2]+(q[3]-q[2])*Math.pow(t,1.15),q[0]]},C=nvHex(o.c),col=i=>i<2?o.c2:i===n-1?o.ba||C:nvTin(C,[1,.9,1.05,.94,1.02,.9][i%6]);
  for(let a=0;a<Q.length-1;a++)for(const s of[1,-1]){for(let i=0;i<n;i++){const A=pt(Q[a],i,s),B=pt(Q[a+1],i,s),D=pt(Q[a+1],i+1,s),E=pt(Q[a],i+1,s);if(s>0)g.quad(B,A,E,D,col(i),3);else g.quad(A,B,D,E,col(i),3);if(i>4){const k=nvTin(C,.72);if(s>0)g.quad(A,B,D,E,k,3);else g.quad(B,A,E,D,k,3)}}
    // cinte: due corsi più spessi che corrono da poppa a prua
    for(const[t,h,c]of o.ci||[[.6,.03,'#3b2616'],[.82,.026,NVO]]){const y=(q,u)=>{const p=pt(q,t*n+u/((q[3]-q[2])/n||1),s,.014);return p},A=y(Q[a],-h*.5),B=y(Q[a+1],-h*.5),D=y(Q[a+1],h*.5),E=y(Q[a],h*.5);if(s>0)g.quad(B,A,E,D,c,3);else g.quad(A,B,D,E,c,3);const i0=(p,e)=>[p[0]-s*.016,p[1]+e,p[2]];if(s>0)g.quad(E,i0(E,0),i0(D,0),D,c,3);else g.quad(D,i0(D,0),i0(E,0),E,c,3)}
    const r=pt(Q[a],n,s),R=pt(Q[a+1],n,s);if(!g.lo)g.seg(r,R,.021,.021,o.ca||'#8a6238',3,4);else g.seg(r,R,.02,.02,o.ca||'#8a6238',3,3)}
  // specchio di poppa e ruota di prua
  const q=Q[0],z=Q[Q.length-1];for(let i=0;i<n;i++){const L=pt(q,i,-1),R=pt(q,i,1),L1=pt(q,i+1,-1),R1=pt(q,i+1,1);g.quad(R,L,L1,R1,col(i),3);g.quad(L,R,R1,L1,nvTin(C,.7),3)}
  const pr=[];for(let i=Math.max(0,Q.length-4);i<Q.length;i++)pr.push([0,Q[i][2],Q[i][0]]);pr.push([0,(z[2]+z[3])*.5,z[0]+.05],[0,z[3]+.07,z[0]+.07]);for(let i=0;i<pr.length-1;i++)g.seg(pr[i],pr[i+1],.034,.034,'#4a2f1c',3,5);
  g.seg([0,q[2],q[0]],[0,q[3],q[0]-.03],.034,.03,'#4a2f1c',3,4);
  // ponte
  const h=e=>Math.min(e[3]-(o.mu??.13),o.po??.42),w=e=>{const t=clamp(Math.pow(clamp((h(e)-e[2])/(e[3]-e[2]),0,1),1/1.15),0,1);return Math.abs(pt(e,t*n,1)[0])*.985};for(let a=0;a<Q.length-1;a++){const A=Q[a],B=Q[a+1];g.quad([-w(A),h(A),A[0]],[-w(B),h(B),B[0]],[w(B),h(B),B[0]],[w(A),h(A),A[0]],'#b98d58',3)}
  const at=Z=>{for(let a=0;a<Q.length-1;a++)if(Z>=Q[a][0]&&Z<=Q[a+1][0]){const f=(Z-Q[a][0])/(Q[a+1][0]-Q[a][0]||1);return Q[a].map((v,i)=>lerp(v,Q[a+1][i],f))}return Z<Q[0][0]?Q[0]:Q[Q.length-1]};
  return{x:(Z,y)=>{const e=at(Z),t=Math.pow(clamp((y-e[2])/(e[3]-e[2]),0,1),1/1.15);return pt(e,t*n,1)[0]},d:Z=>h(at(Z)),b:Z=>at(Z)[3]}}
const nvAlb=(g,z,y,h,r,c='#6b4a2c')=>{g.cyl(0,y,z,r,r*.55,h,g.lo?5:8,c,3);if(!g.lo)for(const k of[.16,.3,.44])g.cyl(0,y+h*k,z,r*1.14,r*1.1,.03,8,'#3a2717',3)};
const nvCoffa=(g,z,y,r=.13)=>{g.cyl(0,y,z,r*.62,r,.08,g.lo?6:10,'#7a5330',3);if(!g.lo)for(let i=0;i<8;i++){const a=i/8*6.283;g.seg([Math.cos(a)*r,y+.08,z+Math.sin(a)*r],[Math.cos(a)*r*1.05,y+.17,z+Math.sin(a)*r*1.05],.009,.008,'#5b3d24',3,3)}g.cyl(0,y+.165,z,r*1.08,r*1.08,.018,g.lo?6:10,'#8a6238',3,0)};
const nvPen=(g,z,y,w)=>{g.push(0,y,z,0,1,0,Math.PI/2);g.cyl(0,-w,0,.01,.022,w,5,'#5b3d24',3,0);g.cyl(0,0,0,.022,.01,w,5,'#5b3d24',3,0);g.pop()};
// vela quadra: ferzi cuciti, gonfiore pieno in basso, insegna del casato
function nvQuadra(g,z,y0,y1,w0,w1,bel,c1,c2,em){const nx=g.lo?5:10,ny=g.lo?3:6,C=nvHex(c1),p=(i,j)=>{const u=i/nx*2-1,v=j/ny,w=lerp(w0,w1,v)*(1-.05*Math.sin(v*Math.PI));return[u*w,lerp(y0,y1,v)+(1-v)*(1-u*u)*.075,z+bel*Math.pow(1-u*u*.82,.8)*Math.sin(Math.PI*(.14+.86*(v*.9+.1)))]},dx=c2!==c1;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=p(i,j),b=p(i+1,j),c=p(i+1,j+1),d=p(i,j+1),f=i%2?.955:1,k=em===2?(i%4<2?C:nvHex(c2)):dx&&(j===0||j===ny-1)?nvTin(nvHex(c2),f):nvTin(C,f);g.quad(a,b,c,d,k,9);g.quad(d,c,b,a,nvTin(k,.93),9)}
  if(!g.lo){const s=(a,b)=>g.seg(a,b,.007,.007,NVR,9,3);for(const u of[-1,1]){s(p(u<0?0:nx,0),[u*w0*.9,y0-.3,z-.12])}for(let i=1;i<nx;i+=2){const a=p(i,ny-2),e=.012;for(const q of[1,-1])g.box(a[0],a[1]-.05,a[2]+q*e,.008,.07,.006,'#c9b88e',9)}}
  if(em===1)for(const s of[1,-1]){const y=lerp(y0,y1,.48),Z=z+bel*.99+s*.022,r=(y1-y0)*.26,k=nvHex(c2);g.push(0,y,Z,s>0?0:Math.PI);for(let q=0;q<4;q++){g.push(0,0,0,0,1,0,q*Math.PI/2);g.quad([-r*.13,r*.1,0],[r*.13,r*.1,0],[r*.34,r,0],[-r*.34,r,0],k,9);g.pop()}g.box(0,-r*.16,-.004,r*.32,r*.32,.008,k,9);g.pop()}}
// vela latina su antenna incrociata, con bordo colorato
function nvLatina(g,z,y,L,c1,c2,sb=.1){const C=nvHex(c1),K=nvHex(c2),a=[.02,y-.4*L,z+.66*L],b=[.02,y+.64*L,z-.5*L],d=[sb*.4,y-.44*L,z-.58*L];g.seg(a,[.02,lerp(a[1],b[1],.52),lerp(a[2],b[2],.52)],.014,.026,'#5b3d24',3,5);g.seg([.02,lerp(a[1],b[1],.48),lerp(a[2],b[2],.48)],b,.026,.011,'#5b3d24',3,5);
  const n=g.lo?4:9,mm=g.lo?2:4,P=(t,v)=>{const A=[lerp(a[0],b[0],t),lerp(a[1],b[1],t)-.015,lerp(a[2],b[2],t)],D=[lerp(a[0],d[0],t),lerp(a[1],d[1],t),lerp(a[2],d[2],t)],o=[0,1,2].map(i=>lerp(A[i],D[i],v));o[0]+=Math.sin(Math.min(1,t*1.1)*Math.PI*.82)*Math.sin(v*Math.PI*.86)*sb*1.9*L;return o};
  for(let i=0;i<n;i++)for(let j=0;j<mm;j++){const A=P(i/n,j/mm),B=P((i+1)/n,j/mm),D=P((i+1)/n,(j+1)/mm),E=P(i/n,(j+1)/mm),k=c2!==c1&&(i>=n-(g.lo?1:2))?K:nvTin(C,i%2?.955:1);g.quad(A,E,D,B,k,9);g.quad(B,D,E,A,nvTin(k,.93),9)}if(!g.lo)g.seg(d,[sb*.3,Math.max(.55,d[1]-.35),d[2]-.12],.007,.007,NVR,9,3)}
// sartie con griselle, da entrambi i lati
function nvSartie(g,H,z,y0,zt,yt,w=.34,n=4){if(g.lo)return;for(const s of[-1,1]){const B=[],T=[s*.03,yt,zt];for(let i=0;i<n;i++){const Z=z-w/2+w*i/(n-1);B.push([s*(H.x(Z,y0)+.02),y0,Z]);g.seg(B[i],T,.0065,.005,NVR,9,3)}for(let k=1;k<7;k++){const f=k/7.6,a=B[0].map((v,i)=>lerp(v,T[i],f)),b=B[n-1].map((v,i)=>lerp(v,T[i],f));g.seg(a,b,.0042,.0042,NVR,9,3)}g.seg([B[0][0]+s*.02,y0,B[0][2]-.05],[B[n-1][0]+s*.02,y0,B[n-1][2]+.05],.018,.018,'#5b3d24',3,4)}}
const nvCima=(g,a,b)=>{if(!g.lo)g.seg(a,b,.0065,.0055,NVR,9,3)};
// pezzo d'artiglieria con portello aperto
function nvPezzo(g,x,y,z,s,k=1){g.box(s*x,y-.05*k,z,.03,.115*k,.13*k,'#150e0a');g.push(s*(x+.015),y+.066*k,z,0,1,0,s*.42);g.box(s*.045*k,-.006,0,.1*k,.016,.135*k,'#a32c18',3);g.pop();if(g.lo)return;g.push(s*(x-.03),y,z,0,1,0,-s*Math.PI/2);g.cyl(0,0,0,.034*k,.027*k,.16*k,7,'#57503f');g.cyl(0,.145*k,0,.034*k,.034*k,.022*k,7,'#6d6450');g.pop()}
// ringhiera a colonnine intorno a un ponte rialzato
function nvRing(g,y,z,w0,w1,d,lati='lrb',c='#8a6238'){const h=.13,R=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(2,Math.round(L/.11));g.seg([a[0],y+h,a[1]],[b[0],y+h,b[1]],.015,.015,c,3,4);if(!g.lo)for(let i=0;i<=n;i++){const x=lerp(a[0],b[0],i/n),q=lerp(a[1],b[1],i/n);g.box(x,y,q,.016,h,.016,nvTin(nvHex(c),.8),3)}},A=[-w0,z-d/2],B=[w0,z-d/2],C=[w1,z+d/2],D=[-w1,z+d/2];if(lati.includes('b'))R(A,B);if(lati.includes('l'))R(A,D);if(lati.includes('r'))R(B,C);if(lati.includes('f'))R(D,C)}
// castello: fianchi che seguono lo scafo, cornice dorata, ponte
function nvCast(g,y,z,w0,w1,d,h,c,or=NVO){const C=nvHex(c),a=z-d/2,b=z+d/2,T=.96,V=[[-w0,y,a],[w0,y,a],[w1,y,b],[-w1,y,b],[-w0*T,y+h,a],[w0*T,y+h,a],[w1*T,y+h,b],[-w1*T,y+h,b]];g.quad(V[1],V[0],V[4],V[5],C,3);g.quad(V[3],V[2],V[6],V[7],C,3);g.quad(V[2],V[1],V[5],V[6],nvTin(C,.95),3);g.quad(V[0],V[3],V[7],V[4],nvTin(C,.95),3);g.quad(V[7],V[6],V[5],V[4],'#b98d58',3);g.quad(V[0],V[1],V[2],V[3],nvTin(C,.6),3);
  for(const q of[.02,h]){const p=(x,Z)=>[x,y+q,Z],r=.017;g.seg(p(-w0,a),p(w0,a),r,r,or,3,4);g.seg(p(-w1,b),p(w1,b),r,r,or,3,4);g.seg(p(-w0,a),p(-w1,b),r,r,or,3,4);g.seg(p(w0,a),p(w1,b),r,r,or,3,4)}}
const nvFin=(g,x,y,z,w=.1,h=.12)=>{g.box(x,y-.015,z,w+.035,h+.03,.02,NVO,3);g.box(x,y,z-.008,w,h,.02,'#ffd27a',6);g.box(x,y,z-.02,.01,h,.01,'#5b3d24',3);g.box(x,y+h*.48,z-.02,w,.01,.01,'#5b3d24',3)};
const nvFan=(g,x,y,z)=>{g.seg([x,y-.1,z+.04],[x,y,z],.012,.012,'#3a3028',9,4);g.cyl(x,y,z,.03,.042,.07,6,'#ffc45a',10);g.cyl(x,y+.07,z,.048,.008,.05,6,NVO,9)};
const nvAnc=(g,x,y,z,s)=>{if(g.lo)return;g.seg([s*x,y,z],[s*x,y-.26,z+.03],.012,.012,'#2c2a2b',9,4);g.seg([s*x,y-.26,z+.03],[s*(x+.01),y-.18,z+.13],.012,.005,'#2c2a2b',9,4);g.seg([s*x,y-.26,z+.03],[s*(x+.01),y-.18,z-.07],.012,.005,'#2c2a2b',9,4);g.seg([s*x-.05,y-.01,z],[s*x+.05,y-.01,z],.014,.014,'#6b4a2c',3,4)};
const nvBoc=(g,y,z,w=.3,d=.26)=>{g.box(0,y,z,w,.035,d,'#6b4a2c',3);if(!g.lo)for(let i=0;i<4;i++)g.box(-w/2+w*(i+.5)/4,y+.036,z,w*.11,.006,d*.86,'#1a120c',9)};
// marinaio: pochi solidi, ma sul ponte fanno vita
function nvUomo(g,x,y,z,c,r=0,br=0){if(g.lo||g.mag)return;g.push(x,y,z,r);for(const s of[-1,1])g.cyl(s*.022,0,0,.017,.019,.1,5,'#4a3a2c',9,0);g.ell(0,.095,0,.044,.032,.05,.034,.105,7,c);g.ball(0,.235,0,.031,.036,.032,'#d2a07a',9,7,5);g.ball(0,.252,-.004,.035,.026,.036,br?'#a32c18':'#3a2a1e',9,7,4,0,.6);for(const s of[-1,1])g.seg([s*.05,.19,0],[s*.07,.1+(s>0?br*.09:0),.045],.015,.012,c,9,4);g.pop()}
const nvRemo=(g,s,x,y,z,L,i)=>{g.seg([s*(x-.12),y+.05,z],[s*(x+L),-.07,z-.16],.0115,.0115,'#c9a66b',3,4);g.push(s*(x+L),-.07,z-.16,0,1,0,0);g.box(s*.07,-.04,-.01,.17,.014,.06,'#d8b87c',3);g.pop()};
// remi: una pala per banco; in gioco stanno in due gruppi a parte che vogano
const NVREM={1:{n:13,z0:-1.3,dz:.2,x:.4,y:.25,L:.72},6:{n:12,z0:-1.28,dz:.235,x:.6,y:.3,L:.84}};
function nvRemi(g,vk,s){const r=NVREM[vk];for(let i=0;i<r.n;i++)nvRemo(g,s,r.x-Math.pow(Math.abs(r.z0+i*r.dz)/2.1,3)*.14,r.y,r.z0+i*r.dz,r.L,i)}
const nvSkull=(g,y,z)=>{for(const s of[1,-1]){g.push(0,y,z+s*.03,s>0?0:Math.PI);g.ball(0,.07,0,.17,.17,.014,'#efe8da',9,10,6);g.box(0,-.14,0,.17,.1,.016,'#efe8da',9);for(const q of[-1,1]){g.ball(q*.065,.06,.014,.042,.05,.008,'#1c1512',9,7,5);g.seg([-.25*q,-.32,0],[.25*q,-.15,0],.022,.022,'#efe8da',9,4)}for(let q=-1;q<2;q++)g.box(q*.045,-.13,.01,.012,.06,.012,'#1c1512',9);g.pop()}};
shipG=function(g,vk,col){col=nvHex(col||P.lap);const pir=vk===2,V=pir?'#2b2529':'#f4ecd8',C2=pir?'#8c1f16':col,fo=Math.max(0,1);
  if(vk===3){ // caravella: scafo snello, due vele latine e un cassero basso
    const H=nvScafo(g,[[-1.42,.25,.04,.84],[-1.15,.35,-.12,.72],[-.6,.43,-.24,.52],[.05,.45,-.27,.45],[.65,.37,-.2,.47],[1.1,.2,-.04,.58],[1.42,.02,.2,.74]],{c:'#a87442',c2:'#5a3a22',ba:col,po:.3,tu:.1});
    nvCast(g,.6,-1.12,.25,.32,.5,.17,'#8c5a34');nvRing(g,.77,-1.12,.24,.3,.5);for(const s of[-1,1])nvFin(g,s*.11,.44,-1.44,.08,.1);g.box(0,-.2,-1.47,.035,.84,.13,'#4a2f1c',3);nvFan(g,0,.94,-1.42);g.seg([.0,.8,-1.34],[0,.9,-.98],.012,.014,'#c9a66b',3,4);
    nvAlb(g,.3,.2,2.0,.048);nvAlb(g,-.78,.5,1.35,.036);nvLatina(g,.3,1.66,1.55,V,C2);nvLatina(g,-.78,1.5,.95,V,C2);g.seg([0,.62,1.2],[0,.92,1.85],.03,.012,'#5b3d24',3,5);
    nvSartie(g,H,.25,.42,.3,1.95,.36,3);nvCima(g,[0,2.1,.3],[0,.9,1.8]);nvCima(g,[0,1.75,-.78],[0,2.1,.3]);nvBoc(g,.3,-.2);barrel(g,.2,.02,.62);g.push(0,.3,0);crate(g,-.17,.12,.7);barrel(g,.16,.5,.6);g.pop();nvAnc(g,.3,.5,1.0,1);nvAnc(g,.3,.5,1.0,-1);
    nvUomo(g,.06,.77,-1.15,'#7a2f22',0,1);nvUomo(g,-.2,.3,.5,'#e0d3b4',1.2);nvUomo(g,.17,.3,-.45,'#47617a',-.7);banner(g,0,2.12,.3,col,.34);return}
  if(vk===5){ // cocca: panciuta, bordi alti, una grande vela quadra e la stiva piena
    const H=nvScafo(g,[[-1.62,.36,.1,1.1],[-1.35,.52,-.16,.96],[-.8,.66,-.36,.7],[-.1,.71,-.42,.58],[.6,.65,-.36,.6],[1.15,.45,-.18,.76],[1.5,.2,.06,.94],[1.72,.03,.3,1.08]],{c:'#9b6a3c',c2:'#4f3420',ba:col,po:.38,tu:.2,ci:[[.5,.034,'#3b2616'],[.68,.034,'#3b2616'],[.86,.028,NVO]]});
    nvCast(g,.92,-1.32,.42,.52,.62,.24,'#8c5a34');nvRing(g,1.16,-1.32,.4,.5,.62,'lrbf');for(const s of[-1,1]){nvFin(g,s*.18,.68,-1.65);nvPezzo(g,H.x(-.5,.34),.34,-.5,s,.85);nvPezzo(g,H.x(.5,.34),.34,.5,s,.85)}g.box(0,-.25,-1.69,.045,1.15,.17,'#4a2f1c',3);nvFan(g,0,1.38,-1.64);
    nvCast(g,.84,1.28,.36,.2,.5,.15,'#8c5a34');nvRing(g,.99,1.28,.35,.19,.5,'lrf');g.seg([0,.95,1.5],[0,1.4,2.3],.04,.014,'#5b3d24',3,5);
    nvAlb(g,.08,.3,2.95,.07);nvAlb(g,-1.15,1.1,1.25,.038);nvCoffa(g,.08,2.72,.15);nvPen(g,.16,2.48,1.16);nvQuadra(g,.17,1.04,2.46,1.16,1.08,.46,V,C2,1);nvLatina(g,-1.15,2.0,.92,V,C2);
    nvSartie(g,H,-.02,.6,.08,2.7,.5,5);nvCima(g,[0,3.1,.08],[0,1.36,2.2]);nvCima(g,[0,2.3,-1.15],[0,2.7,.08]);
    // merci legate sul ponte
    g.push(0,.38,0);nvBoc(g,0,-.3,.36,.3);for(const[x,z]of[[.36,.35],[.2,.42],[.32,.56],[-.36,-.62],[-.2,-.66]])barrel(g,x,z,.8);crate(g,-.34,.4,1.1);crate(g,-.3,.66,.9);crate(g,-.34,.4,.8,.22);for(const[x,z,c]of[[.36,-.55,'#d9c79a'],[.2,-.6,'#cdb684'],[.3,-.56,'#b9a06c']])g.blob(x,c==='#b9a06c'?.22:.08,z,.12,.1,.14,c,9,3);g.pop();nvAnc(g,.5,.72,1.1,1);nvAnc(g,.5,.72,1.1,-1);
    nvUomo(g,.1,1.16,-1.3,'#7a2f22',.2,1);nvUomo(g,-.14,1.16,-1.42,'#e0d3b4',2);nvUomo(g,.05,.38,.62,'#47617a',-1);nvUomo(g,-.1,.38,.25,'#e0d3b4',1.9,1);nvUomo(g,.0,.99,1.3,'#6b5a34',0);banner(g,0,3.2,.08,col,.44);banner(g,0,2.3,-1.15,col,.26);return}
  if(vk===1||vk===6){ // galee: scafo lungo e basso, sperone, banchi di voga e vele latine
    const G=vk===6,H=nvScafo(g,G?[[-2.2,.3,.1,.98],[-1.85,.46,-.12,.8],[-1.1,.58,-.3,.56],[0,.61,-.34,.5],[1.0,.55,-.28,.53],[1.6,.4,-.14,.62],[2.0,.18,.04,.7],[2.22,.03,.18,.76]]:[[-2.05,.18,.14,.82],[-1.7,.3,-.06,.6],[-1.0,.4,-.2,.42],[0,.43,-.23,.37],[.95,.38,-.19,.39],[1.5,.24,-.06,.44],[1.85,.1,.08,.5],[2.05,.02,.18,.54]],{c:G?'#8a5532':'#86452a',c2:'#4a2a1c',ba:col,po:G?.36:.26,mu:.12,tu:.06,ci:[[.72,.03,NVO]]}),z1=G?2.2:2.02,y1=G?.46:.36;
    g.seg([0,y1,z1],[0,y1-.06,z1+.62],.055,.014,'#4a2f1c',3,6);g.cyl(0,y1+.02,z1-.02,.05,.05,.06,8,NVO);
    // corsia centrale, banchi e pavesata con gli scudi del casato
    const w=G?.6:.42,yb=G?.38:.28,R=NVREM[vk];g.box(0,yb,0,.13,.05,G?2.7:2.5,'#a87c4a',3);for(let i=0;i<R.n;i+=g.lo?3:1){const z=R.z0+i*R.dz;g.box(0,yb+.02,z,w*1.55,.03,.06,'#8a6238',3);if(!g.lo&&i%2===(G?0:1)&&!g.mag)for(const s of[-1,1])nvUomo(g,s*w*.5,yb-.03,z-.05,i%4<2?'#e0d3b4':'#b8996a',0)}
    for(const s of[-1,1]){g.box(s*(w+.07),G?.43:.33,-.08,.05,.05,G?2.95:2.75,'#6b4a2c',3);if(!g.lo)for(let i=0;i<R.n;i++){const z=R.z0+i*R.dz+R.dz*.5,x=s*(w+.1),c=i%2?col:'#f0e4c4';g.box(x,G?.48:.38,z,.022,.13,R.dz*.66,c,9);g.box(x+s*.012,G?.525:.425,z,.012,.04,.04,NVO)}}
    for(const z of[-.08-(G?1.47:1.37),-.08+(G?1.47:1.37)])g.box(0,G?.43:.33,z,(w+.1)*2,.05,.07,'#6b4a2c',3);
    if(!g.noremi)for(const s of[-1,1])nvRemi(g,vk,s);
    // piattaforma dei cannoni a prua
    if(G){g.cyl(0,.56,1.55,.46,.44,.3,12,'#8c5a34',3);g.cyl(0,.85,1.55,.47,.47,.03,12,NVO,3);for(const a of[-1.2,-.6,0,.6,1.2]){const s=Math.sin(a),c=Math.cos(a);g.box(s*.44,.66,1.55+c*.44,.1,.1,.1,'#150e0a');g.seg([s*.4,.71,1.55+c*.4],[s*.66,.71,1.55+c*.66],.036,.03,'#6d6450',9,7)}for(let i=0;i<9;i++){const a=i/9*6.283;g.box(Math.cos(a)*.42,.88,1.55+Math.sin(a)*.42,.1,.09,.1,'#8c5a34',3)}for(const s of[-1,1])for(const z of[-.95,-.35,.25,.85]){g.seg([s*.52,.6,z],[s*.84,.6,z],.032,.027,'#6d6450',9,7);g.box(s*.5,.5,z,.16,.07,.09,'#5b3d24',3)}}
    else{g.box(0,.42,1.4,.56,.05,.55,'#8c5a34',3);for(const x of[-.16,0,.16])g.seg([x,.5,1.3],[x,.5,1.78+(x?0:.1)],x?.026:.036,x?.022:.03,'#6d6450',9,7);nvRing(g,.47,1.36,.27,.24,.5,'lr');for(const s of[-1,1])for(const z of[-.7,.1,.8])g.seg([s*.36,.46,z],[s*.6,.47,z],.022,.018,'#6d6450',9,6)}
    // poppa con tendale a righe
    const zp=G?-1.82:-1.62,yp=G?.86:.6,lp=G?.72:.66,wp=G?.42:.28;nvCast(g,yp-.16,zp,wp*.8,wp,lp,.16,'#8c5a34');for(const s of[-1,1])for(const q of[-.42,0,.42])g.cyl(s*wp*.86,yp,zp+lp*q,.014,.014,.36,5,NVO);const nT=6;for(let i=0;i<nT;i++){const a=zp-lp*.52+lp*1.04*i/nT,b=a+lp*1.04/nT,c=i%2?'#f0e4c4':col,y=yp+.36,t=yp+.54;for(const s of[-1,1]){const A=[s*wp*1.0,y-.06,a],B=[s*wp*1.0,y-.06,b],D=[s*wp*.55,t-.03,b],E=[s*wp*.55,t-.03,a],F=[0,t+.02,b],I=[0,t+.02,a];for(const[q,u,v,o]of[[A,B,D,E],[E,D,F,I]]){if(s>0)g.quad(q,o,v,u,c,9),g.quad(u,v,o,q,c,9);else g.quad(u,v,o,q,c,9),g.quad(q,o,v,u,c,9)}}}
    for(const s of[-1,1])nvFan(g,s*wp*.6,yp+.16,zp-lp*.62);nvFan(g,0,yp+.34,zp-lp*.66);g.box(0,-.2,G?-2.24:-2.08,.04,G?1:.84,.13,'#4a2f1c',3);nvUomo(g,0,yp,zp,'#7a2f22',0,1);nvUomo(g,.0,yb+.05,.35,'#47617a',3.1,1);nvUomo(g,.12,G?.88:.47,1.45,'#5c4a6a',0);if(G){nvUomo(g,-.18,.88,1.4,'#7a2f22',.4);nvUomo(g,.0,yb+.05,-.7,'#6b5a34',0)}
    const Al=G?[[1.05,2.35,1.5,.05],[-.05,2.9,1.85,.062],[-1.2,2.0,1.15,.044]]:[[.62,2.15,1.7,.05],[-.72,1.75,1.25,.042]];for(const[z,h,L,r]of Al){nvAlb(g,z,yb,h,r);nvLatina(g,z,yb+h*.8,L,V,C2,.11);nvSartie(g,{x:()=>w*.96},z-.06,G?.5:.4,z,yb+h*.97,.34,3);banner(g,0,yb+h,z,z===Al[G?1:0][0]?col:col,G?.4:.32)}return}
  if(vk===4){ // galeone: sperone, due ponti di cannoni, quattro ordini di vele
    const H=nvScafo(g,[[-2.2,.36,.14,1.5],[-1.95,.5,-.14,1.34],[-1.35,.61,-.36,.98],[-.5,.66,-.44,.76],[.4,.64,-.43,.72],[1.1,.54,-.34,.78],[1.65,.36,-.16,.9],[2.0,.16,.04,.98],[2.2,.03,.22,1.04]],{c:'#85502e',c2:'#46291a',ba:col,po:.56,tu:.22,ci:[[.5,.034,'#2f1e12'],[.68,.026,NVO],[.86,.034,NVO]]});
    for(const s of[-1,1]){for(let i=0;i<8;i++){const z=-1.45+i*.36;nvPezzo(g,H.x(z,.12),.12,z,s)}for(let i=0;i<7;i++){const z=-1.27+i*.36;nvPezzo(g,H.x(z,.42),.42,z,s,.9)}
      // gallerie di poppa
      g.box(s*.46,.9,-1.98,.13,.34,.34,'#8c5a34',3);g.box(s*.46,1.24,-1.98,.17,.04,.4,NVO,3);g.box(s*.46,.87,-1.98,.17,.04,.4,NVO,3);g.box(s*.53,.99,-1.98,.02,.16,.2,'#ffd27a',6)}
    nvCast(g,1.18,-1.8,.44,.55,.84,.3,'#8c5a34');nvRing(g,1.48,-1.62,.46,.54,.46,'lrf');nvCast(g,1.48,-1.99,.38,.44,.46,.26,'#8c5a34');nvRing(g,1.74,-1.99,.37,.43,.46,'lrbf');
    for(const x of[-.27,0,.27])nvFin(g,x,1.02,-2.24,.12,.15);for(const x of[-.2,.2])nvFin(g,x,1.52,-2.24,.1,.12);g.box(0,1.3,-2.235,.2,.16,.03,col,9);g.box(0,1.3,-2.25,.06,.16,.02,NVO);g.box(0,1.36,-2.25,.2,.05,.02,NVO);g.box(0,-.3,-2.3,.05,1.35,.2,'#4a2f1c',3);for(const x of[-.34,0,.34])nvFan(g,x,1.98,-2.26);
    nvCast(g,.94,1.58,.45,.26,.6,.2,'#8c5a34');nvRing(g,1.14,1.58,.43,.25,.6,'lrf');
    // sperone con polena
    g.seg([0,.84,2.1],[0,.74,2.72],.09,.03,'#6b4428',3,6);for(const s of[-1,1]){g.seg([s*.16,.98,2.0],[0,.82,2.66],.016,.014,NVO,3,4);g.seg([s*.13,.72,2.05],[0,.72,2.6],.016,.014,NVO,3,4)}g.ball(0,.84,2.76,.06,.09,.09,NVO,0,8,6);g.seg([0,.86,2.78],[0,.98,2.9],.035,.02,NVO,0,6);g.seg([0,1.08,1.85],[0,1.72,3.0],.05,.016,'#5b3d24',3,6);
    nvAlb(g,.1,.5,3.3,.078);nvAlb(g,1.35,1.0,2.35,.062);nvAlb(g,-1.12,1.0,2.2,.054);nvCoffa(g,.1,2.62,.16);nvCoffa(g,1.35,2.36,.13);nvCoffa(g,-1.12,2.5,.1);
    nvPen(g,.19,2.48,1.2);nvQuadra(g,.2,1.16,2.46,1.2,1.1,.44,V,C2,1);nvPen(g,.18,3.5,.82);nvQuadra(g,.19,2.78,3.48,.96,.76,.27,V,C2);nvPen(g,1.43,2.24,.9);nvQuadra(g,1.44,1.3,2.22,.9,.82,.32,V,C2);nvPen(g,1.42,3.02,.6);nvQuadra(g,1.43,2.5,3.0,.68,.54,.19,V,C2);nvLatina(g,-1.12,2.5,1.2,V,C2);nvPen(g,2.5,1.36,.42);nvQuadra(g,2.5,1.0,1.34,.4,.4,.1,V,C2);
    nvSartie(g,H,-.02,.78,.1,2.6,.56,6);nvSartie(g,H,1.28,.84,1.35,2.34,.4,4);nvSartie(g,{x:()=>.5},-1.2,1.16,-1.12,2.48,.3,3);nvCima(g,[0,3.8,.1],[0,2.4,1.35]);nvCima(g,[0,2.6,.1],[0,1.2,1.4]);nvCima(g,[0,3.3,1.35],[0,1.68,2.9]);nvCima(g,[0,3.1,-1.12],[0,2.6,.1]);
    nvBoc(g,.56,-.35,.4,.34);nvBoc(g,.56,.62,.34,.28);nvAnc(g,.5,.82,1.5,1);nvAnc(g,.5,.82,1.5,-1);
    // scialuppa sul ponte
    g.push(0,.66,.0,0,.28);nvScafo(g,[[-.8,.18,.06,.3],[-.3,.28,-.06,.24],[.3,.26,-.05,.25],[.85,.03,.08,.34]],{c:'#a87442',c2:'#7a5330',po:.1,ci:[]});g.pop();
    for(const[x,y,z,c,r,b]of[[0,1.74,-2,'#7a2f22',0,1],[.2,1.48,-1.58,'#47617a',.5],[-.22,.56,-.75,'#e0d3b4',1.3],[.3,.56,-.6,'#6b5a34',-1.4,1],[-.34,.56,.35,'#e0d3b4',-1.5],[.34,.56,.95,'#7a2f22',1.4],[.1,1.14,1.6,'#47617a',0]])nvUomo(g,x,y,z,c,r,b);
    banner(g,0,3.78,.1,col,.52);banner(g,0,3.34,1.35,col,.36);banner(g,0,3.18,-1.12,col,.32);return}
  // caracca e nave pirata: castelli alti, tre alberi
  const H=nvScafo(g,[[-1.85,.34,.12,1.22],[-1.55,.47,-.12,1.04],[-1.0,.58,-.34,.74],[-.2,.62,-.41,.56],[.55,.59,-.38,.58],[1.1,.46,-.24,.74],[1.5,.25,0,.92],[1.8,.03,.26,1.06]],{c:pir?'#4a3026':'#94602f',c2:pir?'#241814':'#4f3420',ba:pir?'#6b1c14':col,po:.42,tu:.2,ca:pir?'#3a281c':undefined,ci:pir?[[.56,.034,'#1d130e'],[.84,.028,'#7a5a34']]:undefined}),cc=pir?'#4f3426':'#8c5a34',or=pir?'#7a5a34':NVO;
  for(const s of[-1,1]){for(let i=0;i<5;i++){const z=-.95+i*.42;nvPezzo(g,H.x(z,.26),.26,z,s)}nvFin(g,s*.19,.78,-1.88)}
  nvCast(g,1.0,-1.5,.4,.5,.72,.28,cc,or);nvRing(g,1.28,-1.34,.44,.5,.4,'lrf',pir?'#5b3d24':undefined);nvCast(g,1.28,-1.68,.36,.41,.34,.2,cc,or);nvRing(g,1.48,-1.68,.35,.4,.34,'lrb',pir?'#5b3d24':undefined);g.box(0,-.25,-1.93,.05,1.2,.18,'#3b2616',3);nvFan(g,0,1.72,-1.86);
  nvCast(g,.92,1.34,.38,.2,.52,.2,cc,or);nvRing(g,1.12,1.34,.37,.19,.52,'lrf',pir?'#5b3d24':undefined);g.seg([0,1.04,1.55],[0,1.6,2.55],.046,.015,'#5b3d24',3,6);
  nvAlb(g,.05,.38,2.85,.068);nvAlb(g,1.12,.95,1.75,.05);nvAlb(g,-1.18,1.1,1.6,.044);nvCoffa(g,.05,2.36,.15);nvCoffa(g,1.12,2.02,.1);
  nvPen(g,.13,2.22,1.06);nvQuadra(g,.14,.98,2.2,1.06,.97,.4,V,C2,pir?0:1);if(pir)nvSkull(g,1.62,.14+.4);nvPen(g,.12,3.04,.66);nvQuadra(g,.13,2.5,3.02,.76,.6,.22,V,C2);nvPen(g,1.19,1.98,.72);nvQuadra(g,1.2,1.2,1.96,.74,.66,.27,V,C2);nvLatina(g,-1.18,2.1,1.0,V,C2);
  nvSartie(g,H,-.06,.6,.05,2.34,.5,5);nvSartie(g,H,1.06,.78,1.12,2.0,.32,3);nvCima(g,[0,3.15,.05],[0,2.1,1.12]);nvCima(g,[0,2.6,1.12],[0,1.56,2.46]);nvCima(g,[0,2.6,-1.18],[0,2.34,.05]);
  g.push(0,.42,0);nvBoc(g,0,-.38,.36,.3);if(!pir){barrel(g,.34,.3,.72);barrel(g,.22,.42,.72);crate(g,-.33,.34,.95);crate(g,-.3,-.1,.8)}else{barrel(g,-.33,.36,.75);barrel(g,.34,-.05,.75)}g.pop();nvAnc(g,.48,.74,1.1,1);nvAnc(g,.48,.74,1.1,-1);
  for(const[x,y,z,c,r,b]of[[.05,1.48,-1.68,'#7a2f22',0,1],[-.24,1.28,-1.3,'#47617a',.4],[.2,.42,-.62,'#e0d3b4',-1.2],[-.3,.42,.62,'#6b5a34',1.4,1],[.3,.42,.72,'#e0d3b4',-1.5],[0,1.12,1.32,'#5c4a6a',0]])nvUomo(g,x,y,z,pir?nvTin(c,.6):c,r,b||(pir&&x>0?1:0));
  banner(g,0,3.2,.05,pir?'#171315':col,.46);banner(g,0,2.68,-1.18,pir?'#171315':col,.28);banner(g,0,2.66,1.12,pir?'#171315':col,.28)};
// ---- remi in movimento: due gruppi per nave, che si tuffano e tirano a tempo
const NVG={};function nvRemM(vk,s){return NVG[vk+'_'+s]||(NVG[vk+'_'+s]=(()=>{const g=new Geo();nvRemi(g,vk,s);return g.build()})())}
function nvVoga(dt){const T=performance.now()/1000;for(const[L,via]of[[S.fl,0],[S.nem||[],0],[S.sb||[],0],[S.rs||[],0],[S.voy||[],1],[S.ships||[],1]])for(const s of L){const m=s.m;if(!m)continue;const vk=s.t in NAVI?NAVI[s.t].vk:s.vk??(s.sb?sbVk(s):0);if(vk!==1&&vk!==6)continue;if(!vicino(m.position.x,m.position.z,80)){if(m.rem)for(const q of m.rem)q.visible=false;continue}
  if(!m.rem)m.rem=[-1,1].map(k=>{const q=new THREE.Mesh(nvRemM(vk,k),mat3);q.castShadow=true;m.add(q);q.k=k;return q});const mo=via||s.p||(s.v||0)>.15;s.rmv=lerp(s.rmv||0,mo&&SPD?1:0,Math.min(1,dt*2.5));s.rmf=(s.rmf||0)+dt*SPD*(vk===6?2.5:3.3);
  for(const q of m.rem){q.visible=s.dock===undefined||s.dock===null;const a=Math.sin(s.rmf),b=Math.cos(s.rmf);q.position.set(0,(1-s.rmv)*.05,a*.1*s.rmv);q.rotation.z=q.k*((b*.085+.02)*s.rmv+(1-s.rmv)*.09)}}}
{const D0=drawPirates;drawPirates=function(T){D0(T);nvVoga(nvVoga.dt||0);nvVoga.dt=0};const G0=drawGuerra;drawGuerra=function(dt,T){nvVoga.dt=dt;G0(dt,T)}}
