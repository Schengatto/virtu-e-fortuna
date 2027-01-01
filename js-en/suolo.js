// Suolo: ogni terra ha il suo terreno. Dalla resa delle colture nascono erba e colore della terra: grasse dove il grano rende,
// arse e rossastre dove crescono olivi e agrumi, fredde e sassose in montagna. I valori si sfumano fra una regione e l'altra.
const SUP=6,suG={k:''};
const suR=e=>{const c=e?.fert?.c||[1,1,1,0,1,0],[g,v,o,a,h]=c,s=g+v+o+a+h;return[clamp(((g+v+h)/3-.7)/.55,0,1),clamp((o*.6+a*.5-.42)/.95,0,1),clamp(3.1-s,0,1)]};
// griglia rada con fertilità, aridità e freddo, sfocata più volte ignorando il mare
function suGrid(){const k=W.seed+'_'+W.map+'_'+N+'_'+(W.I[0]?.fert?.c||'');if(suG.k===k)return suG;suG.k=k;const n=suG.n=Math.ceil(N/SUP)+1,R=W.I.map(suR);let A=[0,1,2,3].map(()=>new Float32Array(n*n));
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=Math.min(N-1,i*SUP),z=Math.min(N-1,j*SUP),t=z*N+x,r=R[W.isl[t]];if(!r)continue;const q=j*n+i;A[3][q]=1;for(let c=0;c<3;c++)A[c][q]=r[c]}
  for(let p=0;p<4;p++)for(const d of[1,n]){const B=A.map(a=>new Float32Array(a.length));for(let j=0;j<n;j++)for(let i=0;i<n;i++){const q=j*n+i,u=d===1?i:j;for(let s=-2;s<=2;s++){if(u+s<0||u+s>=n)continue;for(let c=0;c<4;c++)B[c][q]+=A[c][q+s*d]*.2}}A=B}
  for(let q=0;q<n*n;q++){const w=A[3][q];if(w>1e-4)for(let c=0;c<3;c++)A[c][q]/=w;else{A[0][q]=.5;A[1][q]=.2}}suG.a=A;return suG}
const suAt=(G,x,z,o)=>{const n=G.n,u=clamp(x/SUP,0,n-1.01),v=clamp(z/SUP,0,n-1.01),i=u|0,j=v|0,f=u-i,g=v-j,q=j*n+i;for(let c=0;c<3;c++){const a=G.a[c];o[c]=(a[q]*(1-f)+a[q+1]*f)*(1-g)+(a[q+n]*(1-f)+a[q+n+1]*f)*g}return o};
const suP=(()=>{const C={};for(const[k,h]of Object.entries({gr1:'#6fa03c',gr2:'#4c8431',ri1:'#679a3a',ri2:'#477e33',se1:'#b9a955',se2:'#939544',al1:'#84986a',al2:'#5f7b56',loam:'#6b4a2e',rossa:'#a0694a',alpe:'#857a66',sab:'#cbae78',sand:'#dcc68e',deep:'#5f7f6a',clay:'#a5583a',ore:'#7d4a33',coal:'#3f3c3a',salt:'#d9d4c6',stone:'#9b9485',gold:'#b08a48'}))C[k]=lin(h);return C})();
const suK={clay:'clay',ore:'ore',coal:'coal',salt:'salt',stone:'stone',gold:'gold'},suT=[0,0,0],suC=[0,0,0],suS=[0,0,0],suW=[0,0,0,0,0];
const mx3=(o,a,b,t)=>{o[0]=a[0]+(b[0]-a[0])*t;o[1]=a[1]+(b[1]-a[1])*t;o[2]=a[2]+(b[2]-a[2])*t;return o},suA=[0,0,0],suB=[0,0,0];
// colore dell'erba (suC), della terra (suS) e pesi (suW): sabbia o neve, roccia, sottobosco, terra nuda, rigoglio
function suolo(x,z,h,slope,G,deps){const n=fbm(x*.22+9,z*.22+4),m=fbm(x*.045+31,z*.045+17),n2=vn(x*1.7,z*1.7);
  if(h<-.05){mx3(suC,suP.sand,suP.deep,sst(0,-1.6,h));suS.splice(0,3,...suP.sab);suW[0]=1;suW[1]=suW[2]=suW[3]=suW[4]=0;return}
  suAt(G,x+(vn(x*.05,z*.05+9)-.5)*26,z+(vn(x*.05+9,z*.05)-.5)*26,suT);
  const tx=Math.floor(x),tz=Math.floor(z),big=BIG();let um=0,bo=0;if(tx>3&&tz>3&&tx<N-4&&tz<N-4){const t=tz*N+tx;for(const d of[1,-1,N,-N])um=Math.max(um,W.riv[t+d]?1:W.riv[t+d*2]?.7:W.riv[t+d*3]?.35:0);for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(W.tree[t+j*N+i])bo++}
  let lu=clamp(suT[0]+(m-.5)*1.1+um*.4-sst(.25,.8,slope)*.35,0,1),ar=clamp(suT[1]+(.5-m)*.7-um*.6+sst(.2,.7,slope)*.15,0,1)*(1-suT[2]),fr=clamp(suT[2]+sst(1.6,4.2,h)*.8,0,1);
  const t1=sst(.35,.65,n);mx3(suC,suP.gr1,suP.gr2,t1);mx3(suC,suC,mx3(suA,suP.ri1,suP.ri2,t1),lu*.85);mx3(suC,suC,mx3(suA,suP.se1,suP.se2,t1),ar*(1-lu*.45)*.85);mx3(suC,suC,mx3(suA,suP.al1,suP.al2,t1),fr*.8);
  mx3(suS,suP.sab,suP.loam,.35+lu*.65);mx3(suS,suS,suP.rossa,ar*.85);mx3(suS,suS,suP.alpe,fr*.85);
  let nu=clamp(.1+(1-lu)*.24+ar*.26+fr*.1+(n-.5)*.35,0,.8);
  if(deps)for(const d of deps){const r=Math.hypot(d.x+.5-x,d.z+.5-z);if(r<7){const q=sst(7,1.5,r+(n2-.5)*2);mx3(suS,suS,suP[suK[d.k]]||suP.loam,q);nu=Math.max(nu,q*.95)}}
  suW[0]=h>4?(big?sst(7.4,9.6,h+n*2.2+(n2-.5)*2.4)*(1-.9*sst(.7,1.35,slope)):sst(6.5,9,h+n*2)):1-sst(.13,.46,h+(n2-.5)*.14);suW[1]=clamp(sst(.5,1.05,slope)+sst(3,5.6,h)*.75,0,1);suW[2]=bo/9*(1-suW[1]);suW[3]=nu;suW[4]=lu}
// ---- trama: ciuffi, zolle, foglie secche, increspature della sabbia, strati e crepe della roccia; i confini seguono il rumore
// rumore con un hash più uniforme e assi ruotati, così non si vedono righe né quadretti
const GLSL_NT=`float hT(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
#if __VERSION__ >= 300
float nT(vec2 p){return vnz(p);}
#else
float nT(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);i=mod(i,1024.);return mix(mix(hT(i),hT(i+vec2(1,0)),f.x),mix(hT(i+vec2(0,1)),hT(i+vec2(1,1)),f.x),f.y);}
#endif
const mat2 R1=mat2(.829,.559,-.559,.829),R2=mat2(.358,-.934,.934,.358);`;
const GLSL_T=`{ float fw=max(fwidth(vW.x),fwidth(vW.y)); float a0=nT(R2*vW*.33+7.),a1=nT(R1*vW*.83)*.6+nT(R2*vW*1.9+5.)*.4,a2=nT(R1*vW*2.9+3.)*.55+nT(R2*vW*6.7)*.45,k=1.-smoothstep(.02,.085,fw),k2=1.-smoothstep(.06,.3,fw);
#ifdef TERR_LQ
  float a3=a2,bl=.5,gz=.5;
#else
  float a3=mix(.5,nT(R1*vW*14.),k2),bl=.5,gz=.5;
  if(k>.01){ bl=mix(nT((R1*vW)*vec2(41.,12.)),nT((R2*vW)*vec2(13.,43.)),smoothstep(.35,.65,a1)); gz=nT(vW*31.); }
#endif
  a2=mix(.5,a2,k2); float lu=vT.a;
  vec3 gr=c*(.82+.2*a0+.2*(a1-.5)+.34*(a2-.5)+.14*a3)*mix(1.,.7+.6*bl,k);
  gr=mix(gr,gr*vec3(1.3,1.12,.62),smoothstep(.5,.8,a2*.55+a1*.45)*(.55-.35*lu)+uAut*.3);
  gr=mix(gr,gr*vec3(.78,.95,.8),smoothstep(.52,.75,a1*.6+(1.-a2)*.4)*lu*.7);
#ifndef TERR_LQ
  if(k>.01&&lu>.3){ vec2 q=vW*5.5,id=floor(q); float r=hT(id); vec2 f=fract(q)-.5-(vec2(hT(id+3.),hT(id+8.))-.5)*.5; float fl=step(.955,r)*(1.-smoothstep(.07,.13,length(f)))*k*smoothstep(.5,.62,a1)*(1.-uAut)*(1.-uSnow);
    gr=mix(gr,r>.985?vec3(.62,.1,.07):r>.97?vec3(.8,.62,.1):vec3(.8,.79,.72),fl*smoothstep(.3,.6,lu)); }
#endif
  float sw=smoothstep(.44,.72,vS.w+(a1*.5+a2*.32+a3*.18-.5)*.95);
  vec3 so=vT.rgb*(.66+.5*a2+.22*a3)*mix(1.,.76+.48*gz,k);
  c=mix(gr,so,sw*.88);
  float lw=smoothstep(.3,.68,vS.z+(a2-.5)*.5+(a3-.5)*.3); vec3 li=mix(vec3(.085,.075,.03),vec3(.2,.125,.05),a3)*mix(1.,.7+.6*gz,k); c=mix(c,mix(c*.62,li,.55),lw*.8);
  float rw=smoothstep(.34,.6,vS.y+(a2-.5)*.36+(a1-.5)*.3); if(rw>.003){ float st=nT(vec2(vP.y*5.5+a1*2.6,a0*5.)),cr=abs(nT(vW*2.7+vP.y*1.3)-.5)*2.; vec3 ro=mix(vec3(.27,.245,.21),vT.rgb*1.15,.28)*(.62+.6*st)*(.84+.32*a3); ro*=mix(1.,mix(.8,1.,smoothstep(.01,.11,cr)),k2);
    ro=mix(ro,c*.9,smoothstep(.55,.8,a1*.5+a2*.5)*(1.-smoothstep(3.,5.5,vP.y))*.45); c=mix(c,ro,rw); }
  if(vP.y>4.){ c=mix(c,vec3(.89,.92,.955)*(.93+.1*a2),smoothstep(.3,.7,vS.x+(a2-.5)*.3)); }
  else { float aw=smoothstep(.34,.66,vS.x+(a2-.5)*.34+(a3-.5)*.18); if(aw>.003){ vec3 sa=mix(vec3(.72,.565,.27),diffuseColor.rgb,smoothstep(.04,-.08,vP.y)); sa*=.86+.12*a1+.1*a2+.1*a3; sa*=mix(1.,.94+.12*sin(vW.x*9.+vW.y*15.+a1*9.),k*.7)*mix(1.,.86+.28*gz,k); sa*=mix(.7,1.,smoothstep(.02,.2,vP.y+(a2-.5)*.08)); c=mix(c,sa,aw); } }
}`;
const matTerr=makeMat({terr:1});

// ---- giacimenti sempre in piano: se intorno mancano spazio o strada, la vena si sposta nel posto adatto più vicino
// ok = quanta terra piana serve entro 6 caselle, dh = dislivello ammesso entro 4
function depPiano(x,z,ok,dh,C,cm){if(x<8||z<8||x>N-9||z>N-9)return 0;const t=z*N+x;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const k=t+j*N+i;if(W.T[k]!==1||W.riv[k]||W.road[k]||C&&C[k])return 0}
  if(cm&&comp(x,z)!==cm)return 0;let lo=99,hi=-99;for(let j=-4;j<=4;j+=2)for(let i=-4;i<=4;i+=2){const h=hAt(x+i+.5,z+j+.5);lo=Math.min(lo,h);hi=Math.max(hi,h)}if(hi-lo>dh)return 0;
  let n=0;for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const k=t+j*N+i;if(W.T[k]===1&&!W.riv[k])n++}return n>=ok*169}
// la parte di regione che si raggiunge a piedi: quella con più terra
function compMax(id){const c={},[x0,z0,x1,z1]=W.I[id].box||[0,0,N,N],st=Math.max(1,Math.floor(Math.max(x1-x0,z1-z0)/60));for(let z=Math.max(0,Math.floor(z0));z<Math.min(N,z1);z+=st)for(let x=Math.max(0,Math.floor(x0));x<Math.min(N,x1);x+=st)if(W.isl[z*N+x]===id&&W.T[z*N+x]===1){const q=comp(x,z);if(q)c[q]=(c[q]||0)+1}let b=0,m=0;for(const k in c)if(c[k]>m){m=c[k];b=+k}return b}
// v: undefined partita nuova, lista di posizioni dal salvataggio, oppure {b,c} edifici e città di una vecchia partita da non toccare
function depFix(v){const L=W.deps,sp=d=>{for(let z=-1;z<2;z++)for(let x=-1;x<2;x++){const k=(d.z+z)*N+d.x+x;if(k>=0&&k<N*N)W.tree[k]=0}},rif=()=>{W.dep.fill(0);L.forEach((d,i)=>{W.dep[d.z*N+d.x]=i+1;sp(d)})};
  if(Array.isArray(v)){if(v.length===L.length*2&&v.every(Number.isInteger)){L.forEach((d,i)=>{const x=v[i*2],z=v[i*2+1];if(x>0&&z>0&&x<N-1&&z<N-1){d.x=x;d.z=z;const q=W.isl[z*N+x];if(q<255&&W.I[q])d.i=q}});rif()}return}
  const G=Math.max(1,Math.ceil(N/16)),BK={},key=(x,z)=>(z>>4)*G+(x>>4),met=(d)=>(BK[key(d.x,d.z)]||(BK[key(d.x,d.z)]=[])).push(d),lib=(x,z,d,r)=>{for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)for(const q of BK[key(x,z)+j*G+i]||[])if(q!==d&&Math.hypot(q.x-x,q.z-z)<r)return 0;return 1};L.forEach(met);
  let C=null;const fer=new Set();if(v){C=new Uint8Array(N*N);const m=(x,z,w,h)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(inb(x+i,z+j))C[(z+j)*N+x+i]=1};for(const[t,x,z]of v.b){const[w,h]=B_s(t);m(x,z,w,h);fer.add(x+1+'_'+(z+1))}for(const[x,z,r]of v.c)m(x-r,z-r,r*2,r*2);for(const k of v.r)if(k<N*N)C[k]=1}
  const via=[];if(BIG()&&typeof POT!=='undefined')for(const k in POT)via.push([...itP4(POT[k].at),17]);for(let i=0;i<4;i++)if(W.I[i])via.push([W.I[i].wx,W.I[i].wz,10]);const lon=(x,z)=>via.every(q=>Math.hypot(q[0]-x,q[1]-z)>q[2]),cm={};let mossi=0;
  for(const d of L){if(fer.has(d.x+'_'+d.z))continue;const id=d.i,M=cm[id]??(cm[id]=compMax(id));if(depPiano(d.x,d.z,.8,1.1,C,M))continue;let b=null;
    for(const[ok,dh,rs]of[[.86,.9,7],[.74,1.3,6],[.6,1.8,5]]){for(let r=2;r<(ok>.8?90:170)&&!b;r+=2){const n=Math.max(8,Math.ceil(r*2.2)),o=hsh(d.x,d.z+r)*6.28;for(let a=0;a<n;a++){const x=Math.round(d.x+Math.cos(o+a/n*6.2832)*r),z=Math.round(d.z+Math.sin(o+a/n*6.2832)*r);if(!inb(x,z)||W.isl[z*N+x]!==id||W.T[z*N+x]!==1||!lib(x,z,d,rs)||!lon(x,z)||!depPiano(x,z,ok,dh,C,M))continue;b=[x,z];break}}if(b)break}
    if(!b)continue;const l=BK[key(d.x,d.z)];l.splice(l.indexOf(d),1);d.x=b[0];d.z=b[1];met(d);mossi++}
  depFix.n=mossi;if(mossi)rif()}
const B_s=t=>B[t]?.s||[1,1];
// che cosa c'è già in una partita salvata prima dei giacimenti in piano: edifici del giocatore e dei regni, città e strade
function depOld(d){const b=[],r=[];for(const q of Array.isArray(d.b)?d.b:[])if(Array.isArray(q))b.push([q[1],q[2],q[3]]);for(const v of Array.isArray(d.rv)?d.rv:[])for(const q of v?.b||[])if(Array.isArray(q))b.push([q[0],q[1],q[2]]);let p=0;for(const q of Array.isArray(d.road)?d.road:[]){p+=+q||0;r.push(p)}
  return{b,r,c:(Array.isArray(d.cit)?d.cit:[]).filter(Array.isArray).map(q=>[q[1],q[2],16])}}
