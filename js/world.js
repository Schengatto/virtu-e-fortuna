// Mappa: arcipelago con isole, rilievo, boschi, giacimenti, strade. Una casella = una unità di mondo.
const MG=8, HB=88, CH=32;let RS=2, CV=CH*RS+1, N=320, F=(N+MG*2)*RS+1, CN=N/CH; // la mappa Italia è più grande
function setN(n,rs=2){if(rs!==RS){RS=rs;CV=CH*RS+1;G3.tidx=null}N=n;F=(N+MG*2)*RS+1;CN=N/CH}
const BRH=.44, isRiv=(x,z)=>inb(x,z)&&W.riv[ix(x,z)]&&W.T[ix(x,z)]===0; // altezza dei ponti; casella d'acqua di un fiume
const W={h:null,T:null,tree:null,dep:null,occ:null,road:null,isl:null,deps:[],I:[],cx:0,cz:0,home:0};
const ix=(x,z)=>z*N+x, inb=(x,z)=>x>=0&&z>=0&&x<N&&z<N;
const hi=(i,j)=>W.h[clamp(j,0,F-1)*F+clamp(i,0,F-1)];
function hAt(x,z){if(W.riv){const p=Math.floor(x),q=Math.floor(z);if(p>=0&&q>=0&&p<N&&q<N){const k=q*N+p;if(W.riv[k]&&W.road[k]&&W.T[k]===0)return BRH}}const u=(x+MG)*RS,v=(z+MG)*RS,i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j;return lerp(lerp(hi(i,j),hi(i+1,j),a),lerp(hi(i,j+1),hi(i+1,j+1),a),b)}
const INAMES=['Isola del Sale','Scoglio d’Oro','Isola dei Pini','Terra Alta','Isola delle Vigne','Cala Ferraia','Isola del Vento','Punta Corvo'];
// isola maggiore: profilo in coordinate locali 0..88, mare a ovest e sud, monti a nord ed est
function bigIsland(seed,rnd){
  const R=rng(seed),ox=R()*500,oz=R()*500,p1=R()*6,p2=R()*6;
  const coastX=z=>13+4*Math.sin(z*.085+p1)+3*Math.sin(z*.21+p2), coastZ=x=>HB-12+3.5*Math.sin(x*.09+p2)+2.5*Math.sin(x*.23+p1);
  const cz=52,cx=Math.round(coastX(52)+15),passN={x:56+Math.round(R()*8)},passE={z:26+Math.round(R()*10)};
  const hills=[[cx+17,cz-13,6.5],[cx+31,cz+7,5.5],[cx+6,cz-31,7],[cx+33,cz-22,5]].map(a=>[a[0]+R()*4-2,a[1]+R()*4-2,a[2]]);
  const lake=[cx+20+R()*4,cz+13+R()*3,3.6+R()];
  const H=(x,z)=>{const n=fbm((x+ox)*.13,(z+oz)*.13)-.5,n2=vn((x+ox)*.4,(z+oz)*.4);
    let d=Math.min(x-coastX(z),coastZ(x)-z)+n*5; let h=d<0?Math.max(-2.6,d*.32):Math.min(d*.26,.62)+(n*.9+n2*.14)*sst(1,9,d)*.7;
    const cd=Math.hypot(x-cx,z-cz);h=lerp(h,.72+n2*.05,1-sst(6,12,cd));
    const pass=Math.min(Math.abs(x-passN.x-2*Math.sin(z*.3))+(z>16?99:0),Math.abs(z-passE.z-2*Math.sin(x*.3))+(x<HB-16?99:0)),pf=sst(2.6,8,pass);
    let m=Math.max(0,15-z+n*12)*sst(-4,10,d)+Math.max(0,x-(HB-14)+n*12)*sst(-4,10,d);m=Math.min(m,20)*pf;
    let hh=0;for(const q of hills){const r=Math.hypot(x-q[0],z-q[1])+n*3;hh=Math.max(hh,sst(q[2],q[2]*.2,r)*3.6)}hh*=sst(7,11,cd)*sst(2,7,d);
    if(m>0)h+=Math.pow(m,1.18)*.33*(.55+.9*Math.abs(vn((x+ox)*.33,(z+oz)*.33)-.5)*2+.25*n2);
    if(hh>0)h+=hh*(.7+.7*n2);
    const lr=Math.hypot(x-lake[0],(z-lake[1])*1.25)+n*2.5;h=lerp(-.7,h,sst(lake[2]*.55,lake[2]+1.6,lr));
    const e=Math.max(x-HB-1,-1-z,rnd?Math.hypot(x-55,z-40)-38+n*34:-9);if(e>0)h=lerp(h,-2.6,sst(0,15,e+n*7));return h};
  return{H,R,ox,oz,cx,cz}}
// isola del tutorial: piana larga davanti a una baia a sud, monti solo a nord
function scuolaIsland(seed){const R=rng(seed),ox=R()*500,oz=R()*500,cx=46,cz=54;
  return{R,ox,oz,cx,cz,H:(x,z)=>{const n=fbm((x+ox)*.12,(z+oz)*.12)-.5,n2=vn((x+ox)*.4,(z+oz)*.4),r=Math.hypot((x-46)*.92,z-40),d=30-r+n*9*sst(4,16,Math.abs(x-cx)+Math.max(0,60-z));let h=d<0?Math.max(-2.6,d*.32):Math.min(d*.26,.62)+(n*.7+n2*.12)*sst(1,9,d)*.6;
    const cd=Math.hypot(x-cx,z-cz);h=lerp(h,.7+n2*.05,(1-sst(8,15,cd))*sst(1.5,4,d));const m=sst(33,17,z+n*8)*sst(2,9,d);if(m>0)h+=m*(2.4+3.4*n2);return h}}}
function smallIsland(seed,r){const R=rng(seed),ox=R()*500,oz=R()*500,a=R()*6.28,q=[Math.cos(a)*r*.38,Math.sin(a)*r*.38],sx=.8+R()*.4;
  return{ox,oz,cx:0,cz:0,R,H:(x,z)=>{const n=fbm((x+ox)*.11,(z+oz)*.11)-.5,n2=vn((x+ox)*.4,(z+oz)*.4);const d=r-Math.hypot(x*sx,z/sx)+n*15;let h=d<0?Math.max(-2.6,d*.32):Math.min(d*.26,.62)+(n*.9+n2*.14)*sst(1,9,d)*.7;
    const m=sst(r*.48,r*.1,Math.hypot(x-q[0],z-q[1])+n*4)*sst(1,6,d);if(m>0)h+=m*(2.6+3*n2);return h}}}
// mescolata riproducibile: sort() con un confronto casuale dà risultati diversi secondo il browser, e a parità di seed cambiava la mappa.
// I passi sono quelli dell'ordinamento di Chrome su liste corte, così le partite già salvate ritrovano le loro isole
function mescola(a,cmp){const n=a.length;let r=2,o=cmp(a[1],a[0]);const giu=o<0;while(r<n){o=cmp(a[r],a[r-1]);if(giu?o>=0:o<0)break;r++}if(giu)a.splice(0,r,...a.slice(0,r).reverse());for(;r<n;r++){const p=a[r];let l=0,h=r;while(l<h){const m=l+((h-l)>>1);if(cmp(p,a[m])<0)h=m;else l=m+1}a.splice(r,1);a.splice(l,0,p)}return a}
function genWorld(seed,legacy,map){
  W.seed=seed;W.tut=map==='tut'?1:0;W.lg=legacy?1:0;W.map=['ita','it2','it3','it4'].includes(map)?map:'arc';if(W.map==='it4')setN(EUN,1);else setN(W.map==='it3'?960:W.map==='it2'?480:320);W.dv=(W.dv||0)+1;W.bv=(W.bv||0)+1;W.riv=new Uint8Array(N*N);W.h=new Float32Array(F*F).fill(-2.6);W.T=new Uint8Array(N*N);W.tree=new Uint8Array(N*N);W.dep=new Uint16Array(N*N);W.occ=new Int32Array(N*N);W.road=new Uint8Array(N*N);W.isl=new Uint8Array(N*N).fill(255);W.deps=[];
  const Q=rng(seed^0x5bd1e995),p0=Math.floor(Q()*4),I=W.I=[];
  W.rq=null;if(W.map==='it4')return genEu(seed);
  // 4 isole maggiori negli angoli: 0 = giocatore, 1..3 = regni rivali
  if(W.map==='it3')I.push(...italy3(seed));else if(W.map==='it2')I.push(...italy2(seed,Q));else if(W.map==='ita')I.push(...italy(seed,Q));else{
  const pq=W.tut?0:p0,quad=[pq,(pq+1)%4,(pq+2)%4,(pq+3)%4];
  quad.forEach((k,o)=>{const g=W.tut&&!o?scuolaIsland(seed):bigIsland(o?Math.floor(Q()*1e9):seed,o||!legacy),ri=k%2,bo=k>1,fx=o?Q()<.5:false,fz=o?Q()<.5:false;const X=ri?(fx?226:208):(fx?28:6),Z=bo?(fz?206:228):(fz?4:24);
    I.push({...g,x:X,z:Z,fx,fz,big:1,rad:46,n:o?'':'Terra madre',own:o?o+1:1,wx:X+(fx?HB-g.cx:g.cx),wz:Z+(fz?HB-g.cz:g.cz)})});
  const nm=mescola([...INAMES],()=>Q()-.5);
  [[136,136,17],[186,184,17],[160,50,18],[160,272,18],[48,160,17],[272,160,17]].forEach(([x,z,r],i)=>{const g=smallIsland(Math.floor(Q()*1e9),r+Q()*4);I.push({...g,x:Math.round(x+Q()*12-6),z:Math.round(z+Q()*12-6),rad:r+4,n:nm[i],own:0});const e=I[I.length-1];e.wx=e.x;e.wz=e.z})}
  if(W.map==='it3')rise3(seed);else if(W.map==='it2')riseItaly(seed);else I.forEach((e,id)=>{const lo=e.big?-26:-e.rad*1.6-6,up=e.big?HB+26:e.rad*1.6+6;let x0=Math.max(-MG,e.x+lo),x1=Math.min(N+MG,e.x+up),z0=Math.max(-MG,e.z+lo),z1=Math.min(N+MG,e.z+up);if(e.bx){x0=Math.max(-MG,Math.floor(e.bx[0]));z0=Math.max(-MG,Math.floor(e.bx[1]));x1=Math.min(N+MG,Math.ceil(e.bx[2]));z1=Math.min(N+MG,Math.ceil(e.bx[3]))}e.box=[Math.max(0,Math.floor(x0)),Math.max(0,Math.floor(z0)),Math.min(N,Math.ceil(x1)),Math.min(N,Math.ceil(z1))];
    for(let j=Math.floor((z0+MG)*RS);j<=(z1+MG)*RS;j++)for(let i=Math.floor((x0+MG)*RS);i<=(x1+MG)*RS;i++){const x=i/RS-MG-e.x,z=j/RS-MG-e.z,h=e.H(e.fx?HB-x:x,e.fz?HB-z:z),k=j*F+i;if(h>W.h[k]){W.h[k]=h;if(h>-.3&&!(i%RS)&&!(j%RS)){const X=i/RS-MG,Z=j/RS-MG;for(const[a,b]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(inb(X+a,Z+b))W.isl[ix(X+a,Z+b)]=id}}}});
  for(let z=0;z<N;z++)for(let x=0;x<N;x++){const q=ix(x,z);if(W.isl[q]===255)continue;let a=9,b=-9;const i=(x+MG)*RS,j=(z+MG)*RS;for(let v=0;v<=2;v++)for(let u=0;u<=2;u++){const h=W.h[(j+v)*F+i+u];if(h<a)a=h;if(h>b)b=h}
    const c=(a+b)/2;W.T[q]=c<.06?0:b-a>.62||c>2?2:c<.24?3:1;if(W.rq){const r=W.rq[q];if(W.riv[q]&&r<9&&c<.1&&W.T[q])W.T[q]=0;if(r<9&&W.T[q]>1&&(W.T[q]===3||c<1.3))W.T[q]=1}}
  if(W.map==='it2')oldBridges();if(W.map==='it3'){bridges3();I.forEach(e=>e.sea=0);const g=seaGrid();for(let z=3;z<N-3;z++)for(let x=3;x<N-3;x++){const k=ix(x,z);if(W.T[k]===3&&(g[k+3]||g[k-3]||g[k+3*N]||g[k-3*N]))I[W.isl[k]].sea=1}}
  W.cx=I[0].wx;W.cz=I[0].wz;W.home=0;
  // giacimenti: dotazione fissa per isola, così ogni regno ha le basi e le rarità stanno sulle isole minori
  const T=(x,z)=>inb(x,z)?W.T[ix(x,z)]:0,free=(x,z)=>{for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(T(x+i,z+j)!==1)return 0;return 1};
  const near=(x,z,t,r)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(T(x+i,z+j)===t)return 1;return 0};
  const put=(k,x,z,id)=>{W.deps.push({k,x,z,i:id,q:RESERVE[k]});W.dep[ix(x,z)]=W.deps.length};
  if(legacy){const e=I[0],R=e.R;const place=(k,n,r0,r1,rock)=>{for(let q=0;q<n;q++)for(let t=0;t<900;t++){const loose=t>500,x=2+Math.floor(R()*(HB-4)),z=2+Math.floor(R()*(HB-4)),d=Math.hypot(x-e.cx,z-e.cz),X=x+e.x,Z=z+e.z;
      if(d<r0||d>(q===0?r1:99)||!free(X,Z)||(!loose&&!near(X,Z,rock,k==='clay'?6:3))||W.deps.some(g=>Math.hypot(g.x-X,g.z-Z)<5))continue;put(k,X,Z,0);break}};
    place('stone',4,9,24,2);place('clay',4,8,20,0);place('ore',3,11,34,2);place('coal',4,11,34,2);place('salt',3,11,34,2);place('gold',2,18,46,2)}
  const dist=(id,L,at)=>{const e=at?{big:1,wx:at[0],wz:at[1]}:I[id],[x0,z0,x1,z1]=at?[Math.max(2,at[0]-50),Math.max(2,at[1]-50),Math.min(N-2,at[0]+50),Math.min(N-2,at[1]+50)]:I[id].box;for(const[k,r0,r1]of L){const rock=k==='clay'?0:2,sp=at?7:W.map==='it3'?24:e.big?11:6;let best=null,bs=1e9;for(let t=0;t<1500;t++){const x=x0+Math.floor(Q()*(x1-x0)),z=z0+Math.floor(Q()*(z1-z0));if(W.isl[ix(x,z)]!==id||!free(x,z))continue;const d=Math.hypot(x-e.wx,z-e.wz);let s=0;if(e.big){if(d<r0)continue;if(d>r1)s+=(d-r1)}if(!near(x,z,rock,rock?3:5))s+=at?5:W.map==='it3'?9:25;const m=Math.min(99,...W.deps.map(g=>Math.hypot(g.x-x,g.z-z)));if(m<5)continue;if(m<sp)s+=(sp-m)*4;if(s<bs){bs=s;best=[x,z];if(!s)break}}if(best)put(k,...best,id)}};
  if(W.map==='it3'){const y=bayOf(0);dist(0,[['stone',9,20],['clay',8,20],['coal',14,30],['ore',16,34],['stone',22,38]],[y[0],y[1]]);DP3.forEach((L,i)=>dist(i,L.map((k,q)=>[k,i<4?(q<4?10:20):0,i<4?(q<4?32:75):200])))}else{
  if(W.tut){const e=I[0];for(const[k,a,b]of[['stone',12,-9],['clay',-13,-2],['coal',19,-15],['ore',7,-20],['stone',22,-6],['clay',-16,-12]]){let m=1e9,c=null;for(let z=e.wz+b-8;z<e.wz+b+8;z++)for(let x=e.wx+a-8;x<e.wx+a+8;x++){const d=Math.hypot(x-e.wx-a,z-e.wz-b);if(d<m&&free(x,z)&&!W.deps.some(g=>Math.hypot(g.x-x,g.z-z)<4)){m=d;c=[x,z]}}if(c)put(k,...c,0)}}else if(!legacy)dist(0,[['stone',10,20],['clay',9,18],['coal',16,30],['ore',18,34],['stone',26,46],['clay',24,44]]);
  dist(1,[['stone',9,20],['clay',9,20],['ore',12,28],['coal',12,28],['ore',22,44]]);dist(2,[['stone',9,20],['clay',9,20],['coal',12,30],['clay',22,40]]);dist(3,[['stone',9,20],['clay',9,20],['salt',12,30],['gold',18,40],['coal',14,34]]);
  [['gold','salt','coal'],['gold','ore','stone'],['salt','coal','clay'],['ore','salt','stone'],['coal','gold','ore'],['salt','stone','coal']].forEach((l,i)=>dist(4+i,l.map(k=>[k])))}
  if(W.map==='it2')for(const[i,l]of[[0,['stone','clay','coal']],[1,['stone','clay']],[2,['stone','clay']],[3,['stone','clay']],[4,['stone','clay','ore']],[5,['stone','clay','coal']],[7,['clay','ore']],[8,['stone','clay']],[9,['clay','ore']]])dist(i,l.map(k=>[k,0,60]));
  // terreni adatti alle colture speciali
  I.forEach((e,i)=>{e.fert=legacy&&!i?{hop:1,vine:1}:{hop:[1,0,1,1,0,1,1,0,1,0][i],vine:[0,0,1,0,1,0,1,1,0,1][i]};e.fert.c=(W.map==='arc'?SOIL_A:SOIL_I)[i]||[1,1,1,0,1,0]});if(W.map!=='arc')I[0].fert.vine=1;if(W.map==='it3')I.forEach((e,i)=>e.fert={hop:FH3[i],vine:FV3[i],c:SL3[i]});
  // boschi
  for(let z=0;z<N;z++)for(let x=0;x<N;x++){const i=ix(x,z);if(W.T[i]!==1)continue;const e=I[W.isl[i]],u=x-e.x,v=z-e.z,f=fbm((u+e.ox)*.16+40,(v+e.oz)*.16+40);if(e.big&&Math.hypot(x-e.wx,z-e.wz)<8)continue;if(W.deps.some(g=>Math.abs(g.x-x)<2&&Math.abs(g.z-z)<2))continue;
    if(W.tut&&e===I[0]){const a=x-e.wx,b=z-e.wz;if([[-10,-9,5.5],[13,2,4.5],[-3,-19,6],[17,-10,5]].some(q=>Math.hypot(a-q[0],b-q[1])<q[2]+(f-.5)*6))W.tree[i]=f>.5?2:1;continue}if(f>.53)W.tree[i]=f>.6?2:1;else if(hsh(u+e.ox,v)>.96)W.tree[i]=1}
}
const isle=(x,z)=>inb(Math.floor(x),Math.floor(z))?W.isl[ix(Math.floor(x),Math.floor(z))]:255;
const G3={};
const mat3=makeMat(),matAn=makeMat({anim:1}),TINT={value:new THREE.Color(0,1,0)},matGhost=makeMat({ghost:1,tint:TINT});
const dm=new THREE.Object3D();
function paintTerrain(i0=0,j0=0,i1=F-1,j1=F-1,one){if(one){i0--;j0--;i1++;j1++}const o=MG*RS,GR=suGrid();for(const c of one?[one]:G3.ch){if(!c.terr)continue;const a=c.cx*CH*RS+o,b=c.cz*CH*RS+o;if(i1<a||j1<b||i0>=a+CV||j0>=b+CV)continue;const g=c.terr.geometry,p=g.attributes.position,n=g.attributes.normal,q=g.attributes.color,aS=g.attributes.aS.array,aT=g.attributes.aT.array,x0=c.cx*CH,z0=c.cz*CH,DP=W.deps.filter(d=>d.x>x0-8&&d.x<x0+CH+8&&d.z>z0-8&&d.z<z0+CH+8);
  for(let j=Math.max(b,j0);j<Math.min(b+CV,j1+1);j++)for(let i=Math.max(a,i0);i<Math.min(a+CV,i1+1);i++){const k=(j-b)*CV+i-a,x=i/RS-MG,z=j/RS-MG,h=W.h[j*F+i],dx=(hi(i+1,j)-hi(i-1,j))*RS/2,dz=(hi(i,j+1)-hi(i,j-1))*RS/2,L=Math.hypot(dx,1,dz);
    p.setXYZ(k,x,h,z);n.setXYZ(k,-dx/L,1/L,-dz/L);suolo(x,z,h,Math.hypot(dx,dz),GR,DP);q.setXYZ(k,suC[0],suC[1],suC[2]);const e=k*4;aS[e]=suW[0]*255;aS[e+1]=suW[1]*255;aS[e+2]=suW[2]*255;aS[e+3]=suW[3]*255;aT[e]=suS[0]*255;aT[e+1]=suS[1]*255;aT[e+2]=suS[2]*255;aT[e+3]=suW[4]*255}
  p.needsUpdate=n.needsUpdate=q.needsUpdate=g.attributes.aS.needsUpdate=g.attributes.aT.needsUpdate=true}}
function flatten(x,z,w,d){let s=0,n=0;for(let j=0;j<=d*2;j++)for(let i=0;i<=w*2;i++){s+=hAt(x+i/2,z+j/2);n++}const h=Math.max(.3,s/n),i0=(x+MG)*RS,j0=(z+MG)*RS;for(let j=j0;j<=j0+d*RS;j++)for(let i=i0;i<=i0+w*RS;i++)W.h[j*F+i]=h;paintTerrain(i0-2,j0-2,i0+w*RS+2,j0+d*RS+2);if(h<(G3.big?.34:.45))G3.hDirty=1;return h}
// bacino davanti ad approdi e pontili: la spiaggia viene scavata, così il molo sta sempre nell'acqua
function dredge(x,z,w,r,len,wide){const[a,c]=dirV[r],cx=x+w/2,cz=z+w/2,e=w/2,i0=Math.max(0,Math.floor((cx-len-e-2+MG)*RS)),i1=Math.min(F-1,Math.ceil((cx+len+e+2+MG)*RS)),j0=Math.max(0,Math.floor((cz-len-e-2+MG)*RS)),j1=Math.min(F-1,Math.ceil((cz+len+e+2+MG)*RS));
  const busy=(X,Z)=>{for(const[p,q]of[[0,0],[-1,0],[0,-1],[-1,-1]]){const u=Math.floor(X)+p,v=Math.floor(Z)+q;if(X%1&&p||Z%1&&q)continue;if(inb(u,v)&&(W.occ[ix(u,v)]||W.road[ix(u,v)]||W.dep[ix(u,v)]))return 1}return 0};
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const X=i/RS-MG,Z=j/RS-MG,u=(X-cx)*a+(Z-cz)*c-e,v=Math.abs((X-cx)*c-(Z-cz)*a);if(u<.2||u>len||v>wide+1.6)continue;const k=sst(wide+1.6,wide-.2,v)*sst(len,len-2,u),t=-.55-.75*sst(.2,2.4,u);if(k<=0||busy(X,Z))continue;const q=j*F+i;W.h[q]=Math.min(W.h[q],lerp(W.h[q],t,k))}
  for(let Z=Math.floor(j0/RS-MG);Z<=j1/RS-MG;Z++)for(let X=Math.floor(i0/RS-MG);X<=i1/RS-MG;X++){if(!inb(X,Z)||!inb(X+1,Z+1))continue;const q=ix(X,Z);if(W.T[q]===0||W.occ[q]||W.road[q])continue;const m=(hAt(X,Z)+hAt(X+1,Z)+hAt(X,Z+1)+hAt(X+1,Z+1))/4;if(m<.06){clearTile(q);W.T[q]=0;W.isl[q]=W.isl[q]}}if(BIG())seaPatch(Math.floor(i0/RS-MG)-1,Math.floor(j0/RS-MG)-1,Math.ceil(i1/RS-MG)+1,Math.ceil(j1/RS-MG)+1);else{W.dv++;W.bv++}
  paintTerrain(i0,j0,i1,j1);G3.hDirty=1}
// il terreno e gli alberi di un blocco nascono solo quando il blocco entra in vista
function chunkTerr(c){const sc=G3.sc;    const g=new THREE.BufferGeometry(),n=CV*CV;for(const[a,s]of[['position',3],['normal',3],['color',3]])g.setAttribute(a,new THREE.BufferAttribute(new Float32Array(n*s),s));g.setAttribute('aM',new THREE.BufferAttribute(new Float32Array(n).fill(11),1));for(const a of['aS','aT'])g.setAttribute(a,new THREE.BufferAttribute(new Uint8Array(n*4),4,true));g.setIndex(G3.tidx);
    c.terr=new THREE.Mesh(g,matTerr);c.terr.receiveShadow=true;g.boundingSphere=new THREE.Sphere(c.s.center,CH*.8);sc.add(c.terr)}
const tcol=new THREE.Color();
function chunkTree(c){const sc=G3.sc;c.tr=1;for(let k=0;k<NK;k++){const L=c.p[k];if(!L.length)continue;const m=new THREE.InstancedMesh(G3.tgeo[k],mat3,L.length);L.forEach((t,i)=>{dm.position.set(t[0],t[1],t[2]);dm.rotation.set(0,hsh(i,k)*6.28,0);dm.scale.setScalar(t[3]||0);dm.updateMatrix();m.setMatrixAt(i,dm.matrix);const v=.84+.3*hsh(t[0],t[2]),w=.93+.14*hsh(t[2],i);m.setColorAt(i,tcol.setRGB(v*w,v,v*(1.86-w-.0)*.98))});m.castShadow=m.receiveShadow=k!==3;m.frustumCulled=false;c.m[k]=m;sc.add(m)}}
function chunkMake(c){G3.lst?.(c);chunkTerr(c);const o=MG*RS,a=c.cx*CH*RS+o,b=c.cz*CH*RS+o;paintTerrain(a+1,b+1,a+CV-2,b+CV-2,c);chunkTree(c);for(const f of S?.fell||[])if(f.e[3]===c.id&&tm(f.t)?.includes(f.e))setTree(f.e,0)}
function buildScene(){
  const sc=G3.sc;for(const c of G3.ch||[]){for(const m of[c.terr,c.road,c.pon,...c.m])if(m){sc.remove(m);if(m===c.terr||m===c.road||m===c.pon)m.geometry.dispose();else m.dispose()}}for(const k of['depG','walls'])if(G3[k]){(G3[k].children?.length?G3[k].children:[G3[k]]).forEach(m=>m.geometry?.dispose());sc.remove(G3[k])}
  if(!G3.tidx){G3.big=0;const id=new Uint16Array((CV-1)*(CV-1)*6);let q=0;for(let j=0;j<CV-1;j++)for(let i=0;i<CV-1;i++){const a=j*CV+i,b=a+1,c=a+CV,d=c+1;id[q++]=a;id[q++]=c;id[q++]=b;id[q++]=b;id[q++]=c;id[q++]=d}G3.tidx=new THREE.BufferAttribute(id,1);
    G3.tgeo=[...Array(NK)].map((_,k)=>{const ge=new Geo();if(k===3)erbaG(ge);else treeG(ge,0,0,1,k);return ge.build()});G3.tlo=[...Array(NK)].map((_,k)=>{if(k===3)return G3.tgeo[3];const ge=new Geo();ge.lo=1;treeG(ge,0,0,1,k);return ge.build()})}
  G3.big=BIG();G3.ch=[];G3.tmap={};G3.rdC=new Set();
  for(let cz=0;cz<CN;cz++)for(let cx=0;cx<CN;cx++){const c={cx,cz,id:cz*CN+cx,m:Array(NK).fill(null),p:[...Array(NK)].map(()=>[]),s:new THREE.Sphere(new THREE.Vector3((cx+.5)*CH,1,(cz+.5)*CH),CH*.78)};G3.ch.push(c);let top=-9;const o=MG*RS;for(let j=0;j<CV;j+=2)for(let i=0;i<CV;i+=2)top=Math.max(top,W.h[(cz*CH*RS+o+j)*F+cx*CH*RS+o+i]);if(top<-2.35)continue;c.land=1}
  const lazy=N>500;if(!lazy)for(const c of G3.ch)if(c.land)chunkTerr(c);
  if(!lazy)paintTerrain();
  const chOf=(x,z)=>G3.ch[Math.floor(z/CH)*CN+Math.floor(x/CH)];
  const add=(k,x,z,s,t)=>{const c=chOf(x,z);if(t>=0)(G3.tmap[t]||(G3.tmap[t]=[])).push([k,c.p[k].length,0,c.id]);c.p[k].push([x,hAt(x,z)-.03,z,s])};
  const fillTiles=(x0,z0,x1,z1)=>{for(let z=z0;z<z1;z++)for(let x=x0;x<x1;x++){const t=ix(x,z),c=W.tree[t],ty=W.T[t];if(W.road[t]||W.occ[t])continue;if(ty===2){if(hsh(x,z*3)>.93&&hAt(x+.5,z+.5)<5)add(1,x+.5,z+.5,.7+hsh(x,z)*.5,-1);continue}if(ty!==1)continue;const e=W.I[W.isl[t]],lv=e.fz?HB-(z-e.z):z-e.z;
    for(let i=0;i<c;i++){const X=x+.2+.6*hsh(x+i*7,z),Z=z+.2+.6*hsh(z+i*3,x+9),v=specie(x,z,i,e.big&&lv<24);add(v,X,Z,.95+.65*hsh(x+i,z*3),t)}
    if(!c&&hsh(x*3,z)>.6)for(let i=0;i<2;i++)add(3,x+hsh(x+i,z)*.98,z+hsh(z,x+i*5)*.98,.7+hsh(x,i+z),t);if(!c&&hsh(x*5+1,z*3)>.95&&!W.deps.some(d=>Math.abs(d.x-x)<3&&Math.abs(d.z-z)<3))add(7,x+.3+.4*hsh(x,z*7),z+.3+.4*hsh(z,x*7),.8+.7*hsh(z,x),t)}};
  if(G3.big)G3.lst=c=>{if(!c.ls){c.ls=1;fillTiles(c.cx*CH,c.cz*CH,c.cx*CH+CH,c.cz*CH+CH)}};else{G3.lst=null;fillTiles(0,0,N,N)}
  if(!lazy)for(const c of G3.ch)chunkTree(c);
  G3.depG=new THREE.Group();W.deps.forEach((d,i)=>{d.m=null;d.mk=()=>{const ge=new Geo();const h0=hAt(d.x+.5,d.z+.5);ge.alt=(x,z)=>hAt(d.x+.5+x,d.z+.5+z)-h0;giac(ge,d.k,1.05,i%37+1);const m=new THREE.Mesh(ge.build(),mat3);m.position.set(d.x+.5,hAt(d.x+.5,d.z+.5),d.z+.5);m.castShadow=m.receiveShadow=true;d.m=m;G3.depG.add(m)};if(!G3.big)d.mk()});sc.add(G3.depG);depVis();
  G3.walls=new THREE.Mesh(new THREE.BufferGeometry(),mat3);G3.walls.castShadow=G3.walls.receiveShadow=true;G3.walls.frustumCulled=false;sc.add(G3.walls);
  makeWater();
}
const tp=e=>G3.ch[e[3]].p[e[0]][e[1]];
function depVis(){for(const d of W.deps){const v=!W.occ[ix(d.x,d.z)]&&(!S||S.demo||!S.seen||!!S.seen[d.i]);if(v&&!d.m&&d.mk&&S)d.mk();if(d.m)d.m.visible=v}}
// alberi di una casella: sulla mappa grande l'elenco del blocco nasce alla prima richiesta
const tm=t=>{if(G3.lst)G3.lst(G3.ch[Math.floor(Math.floor(t/N)/CH)*CN+Math.floor(t%N/CH)]);return G3.tmap[t]};
function clearTile(t){if(G3.lst&&!G3.ch[Math.floor(Math.floor(t/N)/CH)*CN+Math.floor(t%N/CH)].ls){W.tree[t]=0;return}if(W.tree[t]||G3.tmap[t]){for(const[k,i,,c]of G3.tmap[t]||[]){const m=G3.ch[c].m[k];G3.ch[c].p[k][i][3]=0;if(!m)continue;dm.scale.setScalar(0);dm.position.set(0,-9,0);dm.updateMatrix();m.setMatrixAt(i,dm.matrix);m.instanceMatrix.needsUpdate=true}delete G3.tmap[t];W.tree[t]=0}}
function makeWater(){ // il rilievo in una texture dà schiuma a riva e profondità
  const d=W.h;const up=()=>{G3.hT.needsUpdate=true};
  G3.hT?.dispose();G3.hT=new THREE.DataTexture(d,F,F,THREE.RedFormat,THREE.FloatType);G3.hT.minFilter=G3.hT.magFilter=THREE.NearestFilter;G3.hUp=up;up();
  if(!G3.water){const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,fog:false,uniforms:{uT:UNI.uT,uNz:NZ,uF:{value:F},uR:{value:RS},uH:{value:null},uFog:{value:new THREE.Color()},uFr:{value:new THREE.Vector2(70,190)},uSun:{value:new THREE.Vector3(.5,.7,.3)},uIce:UNI.uSnow},
    vertexShader:`varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader:`varying vec3 w;uniform float uT,uIce,uF,uR;uniform sampler2D uH;uniform vec3 uFog,uSun;uniform vec2 uFr;${GLSL_N}
     float H(vec2 p){vec2 u=(p+${MG}.)*uR;vec2 i=floor(u),f=fract(u);float F=uF;
       #define S(a) texture2D(uH,(clamp(i+a,0.,F-1.)+.5)/F).r
       return mix(mix(S(vec2(0,0)),S(vec2(1,0)),f.x),mix(S(vec2(0,1)),S(vec2(1,1)),f.x),f.y);}
     float wv(vec2 p){return vnz(p*.9+vec2(uT*.35,uT*.2))+.5*vnz(p*2.3-vec2(uT*.4,-uT*.3))+.25*vnz(p*5.+uT*.6);}
     void main(){float d=-H(w.xz);float e=.12;float a=wv(w.xz);vec3 n=normalize(vec3(a-wv(w.xz+vec2(e,0)),.55,a-wv(w.xz+vec2(0,e))));
       vec3 V=normalize(cameraPosition-w);float fr=pow(1.-max(dot(n,V),0.),3.);
       vec3 c=mix(vec3(.10,.46,.50),vec3(.015,.13,.27),smoothstep(0.,2.2,d));c=mix(c,vec3(.55,.75,.88),fr*.55);
       float sp=pow(max(dot(reflect(-uSun,n),V),0.),90.);c+=vec3(1.,.9,.7)*sp*.8;
       float fo=smoothstep(.34,.0,d+.13*sin(uT*1.1+w.x*.6+w.z*.8)+.14*vnz(w.xz*4.+uT*.3)-.06);float l2=smoothstep(.05,.0,abs(d-.5-.12*sin(uT*.7+w.x*.35+w.z*.4))-.03*vnz(w.xz*3.));
       c=mix(c,vec3(.9,.96,.98),clamp(fo*.8+l2*.28,0.,1.));float al=clamp(.52+d*.55+fo*.3+fr*.3,0.,.97);
       float D=length(cameraPosition-w);float fg=smoothstep(uFr.x,uFr.y,D);c=mix(c,uFog,fg);al=max(al,fg);
       gl_FragColor=vec4(pow(c,vec3(1./2.2)),al);}`});
    G3.water=new THREE.Mesh(new THREE.PlaneGeometry(1500,1500).rotateX(-Math.PI/2),m);G3.water.renderOrder=2;G3.sc.add(G3.water)}
  G3.water.position.set(N/2,0,N/2);G3.water.scale.setScalar(Math.max(1,(N+1100)/1500));G3.water.material.uniforms.uF.value=F;G3.water.material.uniforms.uR.value=RS;G3.water.material.uniforms.uH.value=G3.hT}
function markRd(x,z){const f=(a,b)=>{if(inb(a,b))G3.rdC.add(Math.floor(b/CH)*CN+Math.floor(a/CH))};f(x,z);f(x+1,z);f(x-1,z);f(x,z+1);f(x,z-1);G3.rd=1}
function rebuildRoads(){for(const c of G3.rdC)roadChunk(G3.ch[c]);G3.rdC.clear()}
function roadChunk(C){const g=new Geo(),L=[];g.ao=0;
  const on=(x,z)=>inb(x,z)&&(W.road[ix(x,z)]||(W.occ[ix(x,z)]>0&&(()=>{const b=S.by[W.occ[ix(x,z)]];return b&&b.t!=='wall'&&b.t!=='tower'})()));
  for(let z=C.cz*CH;z<C.cz*CH+CH;z++)for(let x=C.cx*CH;x<C.cx*CH+CH;x++){const t=W.road[ix(x,z)];if(!t)continue;const pv=t===2;if(isRiv(x,z)){bridgeG(g,x,z,on,pv);continue}
    const R=(i,j)=>inb(x+i,z+j)&&W.road[ix(x+i,z+j)]?1:0,A=on(x+1,z)?1:0,D=on(x,z+1)?2:0,E=on(x-1,z)?4:0,H=on(x,z-1)?8:0,q=(i,j,b)=>on(x+i,z)&&on(x,z+j)&&on(x+i,z+j)?b:0,m=A|D|E|H|q(1,1,16)|q(-1,1,32)|q(-1,-1,64)|q(1,-1,128)|(pv?256:0);L.push([x,z,m]);bordoStrada(g,x,z,m,pv);
    for(const[p,r]of dirV)if(isRiv(x+p,z+r)&&R(p,r)){const w=pv?.3:.26,A=[x+.5+p*.5,z+.5+r*.5],B0=[x+.5-p*.2,z+.5-r*.2],y1=BRH+.02,y0=hAt(...B0)+.02,V=(P,k,y)=>[P[0]+r*k,y,P[1]-p*k],c=pv?'#b8ab92':'#9a7448';g.quad(V(B0,w,y0),V(B0,-w,y0),V(A,-w,y1),V(A,w,y1),c,pv?12:3);g.quad(V(B0,-w,y0),V(B0,w,y0),V(A,w,y1),V(A,-w,y1),c,pv?12:3)}}
  if(!C.road){C.road=new THREE.Mesh(new THREE.BufferGeometry(),matStrada);C.pon=new THREE.Mesh(new THREE.BufferGeometry(),mat3);C.road.renderOrder=1;for(const m of[C.road,C.pon]){m.receiveShadow=true;G3.sc.add(m)}}
  C.road.geometry.dispose();C.road.geometry=stradaGeo(L);C.road.visible=L.length>0;C.pon.geometry.dispose();C.pon.geometry=g.build();C.pon.visible=g.p.length>0}
// un tratto di ponte: impalcato, pali e parapetti dove non prosegue la strada
function bridgeG(g,x,z,on,st){const X=x+.5,Z=z+.5,h=BRH,wx=on(x+1,z)||on(x-1,z),wz=on(x,z+1)||on(x,z-1),c=st?'#c3b79d':'#9a7448',c2=st?'#a2967f':'#6d4c2c',m=st?1:3,sx=wz&&!wx?.72:1,sz=wx&&!wz?.72:1;
  g.box(X,h-.13,Z,sx,.14,sz,c,st?12:13);if(!st)for(let i=0;i<4;i++)g.box(X+(sz<1||wx?-.375+i*.25:0),h+.008,Z+(sz<1||wx?0:-.375+i*.25),sz<1||wx?.2:sx*.96,.014,sz<1||wx?sz*.96:.2,i%2?'#a98352':'#8c683f',13);else g.box(X,h+.008,Z,sx*.8,.014,sz*.8,'#b8ab92',12);
  for(const[a,b]of dirV){if(on(x+a,z+b))continue;const ex=X+a*(sx/2-.04),ez=Z+b*(sz/2-.04);if(st)g.box(ex,h,ez,a?.09:sx,.2,a?sz:.09,c,1);else{g.box(ex,h+.17,ez,a?.05:sx,.045,a?sz:.05,c2,3);for(const s of[-.42,0,.42])g.box(ex+(a?0:s*sx),h-.02,ez+(a?s*sz:0),.05,.22,.05,c2,3)}}
  if(st){g.box(X,-1,Z,sx*(sx<1?1:.46),h+.9,sz*(sz<1?1:.46),c2,1)}else for(const p of[-1,1])for(const q of[-1,1])g.cyl(X+p*(sx/2-.1),-1.1,Z+q*(sz/2-.1),.055,.05,h+1,6,c2,3,0)}
function rebuildWalls(){const g=new Geo(),is=(x,z)=>{if(!inb(x,z))return 0;const b=S.by[W.occ[ix(x,z)]];return b&&!b.o&&(b.t==='wall'||b.t==='gate'||MUROK.has(b.t))?1:0};
  for(const b of S.b)if(b.t==='wall'||b.t==='gate'){const m=is(b.x+1,b.z)|is(b.x,b.z+1)<<1|is(b.x-1,b.z)<<2|is(b.x,b.z-1)<<3;g.push(b.x+.5,hAt(b.x+.5,b.z+.5),b.z+.5);const fc=faseDi(b);fc>=0?muroCant(g,b.l,m,b.t==='gate',fc):wallPiece(g,b.l,m,b.t==='gate');g.pop()}
  G3.walls.geometry.dispose();G3.walls.geometry=g.build();G3.walls.visible=g.p.length>0}
const frus=new THREE.Frustum(),prM=new THREE.Matrix4();
// quanti blocchi creare per fotogramma: tutti insieme al primo colpo d'occhio, pochi durante il gioco
function cullChunks(cam){cullChunks.n=W.fresh!==W.seed+W.map?400:7;W.fresh=W.seed+W.map;prM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);frus.setFromProjectionMatrix(prM);const far=G3.sc.fog.far+CH;let mk=0;for(const c of G3.ch){const d=Math.hypot(c.s.center.x-cam.position.x,c.s.center.z-cam.position.z);if(d>=far){if(c.on){c.on=0;if(c.terr)c.terr.visible=false;for(const m of c.m)if(m)m.visible=false;if(c.road)c.road.visible=c.pon.visible=false}if(G3.big&&c.terr&&d>far+240){const sc=G3.sc;sc.remove(c.terr);c.terr.geometry.dispose();c.terr=null;c.m.forEach((m,k)=>{if(m){sc.remove(m);m.dispose();c.m[k]=null}})}continue}c.on=1;const v=frus.intersectsSphere(c.s),near=Math.hypot(c.s.center.x-CAM.sx,c.s.center.z-CAM.sz)<clamp(CAM.sd*.95,12,48)*1.42+24;const on=(v||near)&&d<far;if(on&&c.land&&!c.terr&&mk<(cullChunks.n||0)){mk++;chunkMake(c)}if(c.terr)c.terr.visible=v&&d<far;const lon=Math.hypot(c.s.center.x-CAM.sx,c.s.center.z-CAM.sz)+Math.max(0,CAM.sd-12)>(QUAL?22:12);for(let k=0;k<NK;k++)if(c.m[k]){c.m[k].geometry=(lon?G3.tlo:G3.tgeo)[k];c.m[k].visible=k===3?v&&d<75:on;c.m[k].castShadow=k!==3&&near}if(c.road){c.road.visible=v&&c.road.geometry.attributes.position?.count>0;c.pon.visible=v&&c.pon.geometry.attributes.position?.count>0}}}
