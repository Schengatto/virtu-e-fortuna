'use strict';
// GIACIMENTI DI PARTENZA sulla mappa Italia: ogni porto ha pietra e argilla a portata di mano, ferro e carbone nell'entroterra raggiungibili con il castello, sale con castello e fortezza
const RAG={porto:21.5,cast:19.5,fort:21.5}; // raggio utile: tutta la miniera deve stare dentro il confine
function depVicini(){const P=portB();if(!P)return null;const px=bcx(P),pz=bcz(P),cP=compB(P),T=ter(),D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),p=[px,pz];
  const ok=(x,z)=>{if(!inb(x,z))return 0;const k=ix(x,z);return W.T[k]===1&&!W.occ[k]&&T[k]<2&&!W.road[k]&&!W.riv[k]},cit=(x,z)=>(S.cit||[]).some(q=>Math.hypot(q.x-x,q.z-z)<22);
  const area=(x,z,w,h)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(!ok(x+i,z+j))return 0;return 1};
  // punti adatti a una miniera: piano intorno e raggiungibili a piedi dal porto
  const spot=q=>{const L=[];for(let z=Math.floor(pz-72);z<pz+72;z++)for(let x=Math.floor(px-72);x<px+72;x++){if(!ok(x,z)||!area(x-1,z-1,3,3)||Math.hypot(x+.5-px,z+.5-pz)>70||comp(x,z)!==cP||cit(x,z))continue;let n=0,t=0,a=1e9,b=-1e9;for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){t++;if(ok(x+i,z+j))n++;if(Math.abs(i)<2&&Math.abs(j)<2){const h=hAt(x+i+.5,z+j+.5);a=Math.min(a,h);b=Math.max(b,h)}}if(n/t<q[0]||b-a>q[1])continue;L.push([x+.5,z+.5,n/t])}return L};
  // dove può nascere il castello: tutto dentro il territorio del porto
  const K=[];for(let z=Math.floor(pz-22);z<pz+22;z++)for(let x=Math.floor(px-22);x<px+22;x++){const c=[x+2.5,z+2.5];if(D(c,p)>20||D(c,p)<6||!area(x,z,5,5))continue;K.push(c)}
  let ex=0,ez=0;for(let a=0;a<48;a++)for(let r=6;r<46;r+=3){const x=Math.floor(px+Math.cos(a/48*6.283)*r),z=Math.floor(pz+Math.sin(a/48*6.283)*r);if(inb(x,z)&&W.T[ix(x,z)]>0){ex+=Math.cos(a/48*6.283);ez+=Math.sin(a/48*6.283)}}const el=Math.hypot(ex,ez)||1,den=s=>((s[0]-px)*ex+(s[1]-pz)*ez)/el; // quanto un punto sta nell'entroterra
  const top=(L,f)=>{let b=null,m=-1e9;for(const s of L){const v=f(s);if(v>m){m=v;b=s}}return m>-1e8?b:null},NO=-1e9;
  for(const q of[[.8,.9],[.62,1.4],[.45,2.2]]){const L=spot(q),A=L.filter(s=>D(s,p)>24&&D(s,p)<40),n=new Map(A.map(s=>[s,K.reduce((a,c)=>a+(D(c,s)<=RAG.cast?1:0),0)]));
    const V=A.filter(s=>n.get(s)>0).sort((a,b)=>(n.get(b)/K.length*30+den(b)*.5)-(n.get(a)/K.length*30+den(a)*.5));
    for(let t=0;t<Math.min(V.length,160);t+=4){const ore=V[t],coal=top(V,s=>D(s,ore)<7||D(s,ore)>17?NO:n.get(s)/K.length*30+den(s)*.4-Math.abs(D(s,ore)-9));if(!coal)continue;const C=K.filter(c=>D(c,ore)<=RAG.cast&&D(c,coal)<=RAG.cast&&D(c,ore)>5&&D(c,coal)>5);if(C.length<4)continue;const c=C[C.length>>1];
      const lib=(s,o)=>o.every(r=>D(r,s)>=6.5),stone=top(L,s=>D(s,p)>RAG.porto-1||D(s,p)<8||D(s,c)<6||!lib(s,[ore,coal])?NO:-Math.abs(D(s,p)-13)+s[2]*4);if(!stone)continue;
      const cl=s=>D(s,c)<6||D(s,p)<8||!lib(s,[ore,coal,stone]),clay=top(L,s=>cl(s)||D(s,p)>RAG.porto-1?NO:-Math.abs(D(s,p)-16)+s[2]*4)||top(L,s=>cl(s)||D(s,c)>RAG.cast?NO:-D(s,p));if(!clay)continue;
      // la fortezza sta nel territorio del porto o del castello e da lì arriva al sale
      const F=[];for(let z=Math.floor(c[1]-22);z<c[1]+22;z+=2)for(let x=Math.floor(c[0]-22);x<c[0]+22;x+=2){const f=[x+1.5,z+1.5];if(D(f,c)>20||D(f,c)<6||!area(x,z,3,3)||[ore,coal,stone,clay].some(r=>D(r,f)<5))continue;F.push(f)}
      const salt=top(L,s=>D(s,p)<27||D(s,c)<24||D(s,c)>39||!lib(s,[ore,coal,stone,clay])?NO:(F.reduce((a,f)=>a+(D(f,s)<=RAG.fort?1:0),0)||NO)-Math.abs(D(s,p)-44)*.4);if(!salt)continue;
      return{stone,clay,coal,ore,salt,c,k:C.length,f:F.filter(f=>D(f,salt)<=RAG.fort)}}}
  return null}
// sposta i giacimenti più vicini della stessa specie: il loro numero non cambia, così i salvataggi restano validi
function depPorto(){const R=depVicini();if(!R)return 0;const P=portB(),px=bcx(P),pz=bcz(P),V=['stone','clay','coal','ore','salt'],pre=new Set();
  for(const k of V){let d=null,m=1e9;for(const q of W.deps){if(q.k!==k||W.occ[ix(q.x,q.z)]||pre.has(q)||S.own[q.i]>1&&q.i!==W.home)continue;const e=Math.hypot(q.x-px,q.z-pz);if(e<m){m=e;d=q}}if(d){pre.add(d);R[k].d=d}}
  // gli altri giacimenti che intralciano i nuovi vengono lasciati stare: si cambia solo ciò che serve
  for(const k of V){const d=R[k].d;if(!d)continue;W.dep[ix(d.x,d.z)]=0}
  for(const k of V){const d=R[k].d;if(!d)continue;const x=Math.floor(R[k][0]),z=Math.floor(R[k][1]);d.x=x;d.z=z;d.i=W.isl[ix(x,z)];W.dep[ix(x,z)]=W.deps.indexOf(d)+1;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)clearTile(ix(x+i,z+j));if(d.m){G3.depG.remove(d.m);d.m.geometry.dispose();d.m=null}}
  terDirty();ter();paintTerrain();depVis();depPorto.r=R;return 1}
