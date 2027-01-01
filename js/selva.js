// Selvicoltura: con il sapere i boscaioli piantano alberelli nelle caselle libere della loro area.
// S.pt = caselle piantate (la mappa nasce dal seme, quindi vanno salvate), b.np = questo capanno non pianta
const PIA_T=14; // secondi di lavoro di un uomo per mettere a dimora un albero
const piaSi=b=>b.t==='lumber'&&!b.o&&TK('selv')&&!b.np;
// un albero in più in un blocco già disegnato: se la maglia è piena se ne fa una più capiente
function alberoNuovo(c,k,p){const L=c.p[k],i=L.length;L.push(p);if(!c.tr||!c.terr&&G3.big)return i;let m=c.m[k];
  if(!m||i>=m.instanceMatrix.count){const n=new THREE.InstancedMesh(m?m.geometry:G3.tgeo[k],mat3,i+24),col=new Float32Array((i+24)*3).fill(1);n.instanceColor=new THREE.InstancedBufferAttribute(col,3);if(m){n.instanceMatrix.array.set(m.instanceMatrix.array);if(m.instanceColor)col.set(m.instanceColor.array);n.visible=m.visible;n.castShadow=m.castShadow;G3.sc.remove(m);m.dispose()}else n.castShadow=true;n.receiveShadow=true;n.frustumCulled=false;c.m[k]=m=n;G3.sc.add(n)}
  m.count=i+1;const v=.84+.3*hsh(p[0],p[2]),w=.93+.14*hsh(p[2],i);m.setColorAt(i,tcol.setRGB(v*w,v,v*(1.86-w)*.98));m.instanceColor.needsUpdate=true;return i}
const alberato=t=>(tm(t)||[]).some(e=>fusto(e[0]));
function piaOk(x,z){if(!inb(x,z))return false;const t=ix(x,z);if(W.T[t]!==1||W.tree[t]||W.occ[t]||W.road[t]||W.riv[t]||W.dep[t]||alberato(t))return false;
  for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(inb(x+i,z+j)){const k=ix(x+i,z+j);if(W.occ[k]||W.dep[k])return false}
  return !S.b.some(b=>b.sp&&Math.abs(b.sp[0]-x)<5&&Math.abs(b.sp[1]-z)<5)}
function piantaAlb(t,cresce=1){const x=t%N,z=Math.floor(t/N),e=W.I[W.isl[t]],lv=e?e.fz?HB-(z-e.z):z-e.z:99;tm(t);clearTile(t);const k=specie(x,z,0,G3.big&&lv<24),X=x+.2+.6*hsh(x,z),Z=z+.2+.6*hsh(z,x+9),c=G3.ch[Math.floor(z/CH)*CN+Math.floor(x/CH)],a=[k,0,0,c.id];
  a[1]=alberoNuovo(c,k,[X,hAt(X,Z)-.03,Z,.95+.65*hsh(x,z*3)]);G3.tmap[t]=[a];
  if(cresce){a[2]=2;S.fell.push({t,e:a,a:S.time-REGROW*.35});setTree(a,.12)}else{W.tree[t]=1;setTree(a,1)}return a}
function piaSec(){if(!TK('selv'))return;for(const b of S.b){if(!piaSi(b)||b.grow<1||b.site||!b.on||b.w<1)continue;b.pia=(b.pia||0)+b.w*(1+.15*b.l);if(b.pia<PIA_T)continue;b.pia=0;const R=srad(b),cx=bcx(b),cz=bcz(b);
  for(let q=0;q<14;q++){const a=Math.random()*6.283,r=Math.sqrt(Math.random())*R,x=Math.floor(cx+Math.cos(a)*r),z=Math.floor(cz+Math.sin(a)*r);if((x-cx)**2+(z-cz)**2>R*R||!piaOk(x,z))continue;const t=ix(x,z);piantaAlb(t);(S.pt||(S.pt=[])).push(t);break}}}
{const P0=regrow;regrow=function(){P0();piaSec()}}
const piaPack=()=>[...new Set(S.pt||[])].filter(t=>!W.occ[t]&&!W.road[t]&&alberato(t));
function piaLoad(d){S.pt=[];if(Array.isArray(d.pt))for(const t of d.pt)if(Number.isInteger(t)&&t>=0&&t<N*N&&W.T[t]===1&&!W.occ[t]&&!W.road[t]){S.pt.push(t);if(!W.tree[t]&&!alberato(t))piantaAlb(t,0)}
  if(Array.isArray(d.npi))for(const i of d.npi)if(S.by[i])S.by[i].np=1}
// giovani piante ancora in crescita nell'area del capanno
function piaN(b){const R=srad(b),x=bcx(b),z=bcz(b);let n=0;for(const f of S.fell){const a=f.t%N+.5-x,c=Math.floor(f.t/N)+.5-z;if(a*a+c*c<=R*R)n++}return n}
{const P0=UI.p_b;UI.p_b=function(){const h=P0.call(this),b=this.sel;if(!b||b.o||b.t!=='lumber'||b.site||!S.founded||S.demo)return h;
  return h+'<h3>Selvicoltura</h3>'+(TK('selv')?chk('pia',!b.np,'Pianta nuovi alberi','Nelle caselle libere di tutta la sua area')+`<div class="row"><span class="f">Giovani piante</span><b>${piaN(b)}</b></div>`:'<p>Con il sapere Selvicoltura i boscaioli piantano alberi in tutta la loro area.</p>')}}
UI.acts.pia=()=>{const b=UI.sel;if(b){b.np=b.np?0:1;sfx('click');UI.side(1)}};
