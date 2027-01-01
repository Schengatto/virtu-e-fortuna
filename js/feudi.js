'use strict';
// FEUDI: ogni feudo ha un porto e un castello. Il primo è quello del borgo; gli altri si fondano con una nave che porta i materiali
MODEL.rocca=(g,l,v)=>MODEL.castle(g,l,v);NOFUOCO.rocca=1;if(INFL.castle)INFL.rocca=INFL.castle;
const casaD=k=>k==='own'||k>=1000, feuP=()=>S.b.filter(b=>b.t==='outpost');
const feuD=()=>feuP().filter(b=>b.grow>=1).map(b=>1000+b.id);
// a quale porto fa capo un punto: il più vicino
const feuDi=(x,z)=>{let o=null,m=1e9;for(const b of S.b)if(b.t==='port'||b.t==='outpost'){const d=Math.hypot(bcx(b)-x,bcz(b)-z);if(d<m){m=d;o=b}}return o};
// il castello di un feudo, se è finito
const feuK=(p,tutti)=>S.b.find(b=>b.t==='rocca'&&!b.dead&&(tutti||b.grow>=1&&!(b.site&&!b.site.up))&&feuDi(bcx(b),bcz(b))===p)||null;
const feuN=b=>{if(!b)return'feudo';const i=W.isl[ix(b.x+1,b.z+1)],L=feuP().filter(q=>W.isl[ix(q.x+1,q.z+1)]===i),k=L.indexOf(b);return'feudo di '+iname(i)+(L.length>1?' '+['I','II','III','IV','V'][k]:'')};
const merciP=()=>Object.keys(B.outpost.k).filter(r=>r!=='g'), haPorto=s=>merciP().every(r=>(s.c[r]||0)>=B.outpost.k[r]);
const feuNave=()=>{const L=S.fl.filter(s=>!s.fnd&&haPorto(s));return L.includes(UI.ship)?UI.ship:L[0]};
const feuTot=()=>1+feuP().length+S.fl.filter(s=>s.fnd).length;
{const C0=canPlace;canPlace=function(t,x,z,r,own=1){if(own===1&&!S.demo&&S.founded){
    if(t==='rocca'){const p=feuDi(x+2.5,z+2.5);if(!p||p.t!=='outpost')return feuP().length?'va costruito vicino al porto di un altro feudo':'serve il porto di un altro feudo';if(feuK(p,1))return'questo feudo ha già il suo castello'}
    if(t==='outpost'){if(feuTot()>=Math.max(1,HL()))return HL()<2?'per un secondo porto serve il castello di livello 2':'con il castello di livello '+HL()+' puoi avere '+HL()+' porti in tutto';if(!feuNave())return'serve una nave con a bordo '+merciP().map(r=>B.outpost.k[r]+' '+RES[r].n.toLowerCase()).join(', ')}}
  return C0(t,x,z,r,own)}}
// la nave salpa verso la costa scelta; all'arrivo scarica i materiali e nasce il porto
function feuFonda(x,z,r){const s=feuNave();if(!s)return'serve una nave con i materiali a bordo';if(S.gold<B.outpost.k.g)return'monete insufficienti';if(s.rot)rotSgancia(s);s.caccia=0;const[a,c]=dirV[r];sailTo(s,x+1.5+a*6,z+1.5+c*6);s.fnd=[x,z,r];emit('La nave salpa per fondare un nuovo feudo.','good');sfx('horn');return''}
{const T0=sailTo;sailTo=function(s,...a){if(s.fnd){s.fnd=null;emit('La nave cambia rotta: il nuovo feudo non verrà fondato.','')}if(s.imb)s.imb=null;return T0(s,...a)}}
function feuNasce(s){const[x,z,r]=s.fnd,k=B.outpost.k;s.fnd=null;const w=S.gold<k.g?'monete insufficienti':haPorto(s)?canPlace('outpost',x,z,r):'mancano i materiali a bordo';if(w){emit('Il feudo non è stato fondato: '+w+'.','bad',x,z);return}
  S.gold-=outG('costr',k.g);for(const q of merciP()){s.c[q]-=k[q];if(s.c[q]<.05)delete s.c[q]}const i=W.isl[ix(x+1,z+1)];if(!(S.own[i]>1))S.own[i]=1;S.seen[i]=1;const b=place('outpost',x,z,r);terDirty();depVis();S.net=1;const m=mooring(b,0);s.p=[[s.x,s.z],[m[0],m[1]]];s.i=0;s.mr=m[2];s.go=1000+b.id;emit('È nato un nuovo '+feuN(b)+'. Collega cave e miniere al porto con le strade, poi costruisci il suo castello.','goal',x,z);sfx('goal')}
{const D0=dockPort;dockPort=function(k){if(k>=1000){const b=S.by[k-1000];return b&&!b.dead?b:null}return D0(k)}}
{const T0=shipTick;shipTick=function(dt){for(const s of S.fl)if(s.dock>=1000&&!dockPort(s.dock))s.dock=null;T0(dt);for(const s of S.fl){if(s.fnd&&!s.p)feuNasce(s);if(s.imb)imbTick(s,dt)}}}
{const N0=network;network=function(){N0();if(S.demo)return;const L=feuP().filter(p=>feuK(p));for(const b of S.b)b.fb=L.length&&L.includes(feuDi(bcx(b),bcz(b)))?1.15:1}}
// ---- truppe a bordo
const truCap=s=>NAVI[s.t]?.tr||12, truN=s=>(s.tr||(s.tr=[])).length;
const truIdx=s=>{const L=S.u.filter(u=>!u.dead&&!u.ally);return(s.tr||[]).map(u=>L.indexOf(u)).filter(i=>i>=0)};
// dove salgono a bordo: davanti al porto, oppure sulla riva più vicina se la nave è ferma sotto costa
const nvPunto=s=>{if(casaD(s.dock)&&s.dock!==null){const p=dockPort(s.dock);if(!p)return null;const[a,c]=dirV[p.r];return freeNear(Math.floor(bcx(p)-a*2.3),Math.floor(bcz(p)-c*2.3),1)[0]||doorOf(p)}if(s.p||s.dock!==null)return null;const b=rivaQui(s);return b?freeNear(b[0],b[1],1)[0]||[b[0]+.5,b[1]+.5]:null};
const truQui=s=>{const p=nvPunto(s);if(!p)return[];const i=isle(...p.map(Math.floor));const L=S.u.filter(u=>!u.dead&&!u.brd&&!u.nv&&!u.ally&&!(u.ship>0)&&isle(u.x,u.z)===i&&!S.fl.some(o=>o.imb?.us.includes(u))),sel=L.filter(u=>UI.trS?.includes(u));return(sel.length?sel:L).sort((a,b)=>Math.hypot(a.x-p[0],a.z-p[1])-Math.hypot(b.x-p[0],b.z-p[1]))};
function imbarca(s){const p=nvPunto(s);if(!p)return'avvicina la nave alla costa';const n=truCap(s)-truN(s);if(n<1)return'non c’è più posto per i soldati';const us=truQui(s).slice(0,n);if(!us.length)return'nessun soldato vicino al porto';const f=p;s.p=null;s.go=null;order(us,f[0],f[1]);s.imb={us,x:f[0],z:f[1],t:0};return''}
function imbTick(s,dt){const m=s.imb;m.t+=dt;m.us=m.us.filter(u=>!u.dead&&!u.brd);for(const u of m.us)if(Math.hypot(u.x-m.x,u.z-m.z)<4.5&&truN(s)<truCap(s)){u.brd=1;u.nv=u.ff=u.t=null;s.tr.push(u);S.sel=S.sel.filter(q=>q!==u)}m.us=m.us.filter(u=>!u.brd);if(!m.us.length||m.t>90){s.imb=null;emit('Truppe a bordo: '+truN(s)+'.','good',s.x,s.z);if(UI.ship===s&&UI.panel==='ship')UI.side(1)}}
function rivaQui(s){let b=null,m=81;const X=Math.floor(s.x),Z=Math.floor(s.z);for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){const d=i*i+j*j;if(d<m&&inb(X+i,Z+j)&&walk(X+i,Z+j)&&!occM(ix(X+i,Z+j))){m=d;b=[X+i,Z+j]}}return b}
function sbarca(s){const b=rivaQui(s);if(!b)return'avvicinati di più alla costa';const L=s.tr.filter(u=>!u.dead),sl=freeNear(b[0],b[1],Math.ceil(L.length/2)+1);L.forEach((u,j)=>{const q=sl[j>>1]||[b[0]+.5,b[1]+.5];u.x=q[0]+(j%2?.2:-.2);u.z=q[1];u.gx=u.x;u.gz=u.z;u.brd=0;u.nv=u.ff=u.t=null});s.tr=[];emit('Le truppe sono sbarcate.','good',b[0],b[1]);return''}
{const A0=affonda;affonda=function(s){for(const u of s.tr||[]){u.brd=0;u.x=s.x;u.z=s.z;if(typeof killU==='function')killU(u);else u.dead=1}s.tr=[];A0(s)}}
{const S0=UI.selShip;UI.selShip=function(s){this.trS=S.sel.length?S.sel.slice():null;return S0.call(this,s)}}
// ---- pannello della nave
const caricaP=s=>{const k=B.outpost.k,ok=haPorto(s);return`<div class="box"><b>Fondare un nuovo feudo</b><div class="row" style="flex-wrap:wrap">${merciP().map(r=>`<span class="${(s.c[r]||0)>=k[r]?'':'neg'}">${ic(r)} ${fm(s.c[r]||0)} su ${k[r]}</span>`).join('')}</div><small>Feudi: ${feuTot()} su ${Math.max(1,HL())}. Ogni livello del castello principale ne concede uno in più.</small><div class="act">${ok?`<button class="pri" data-a="shp" data-v="fonda">Scegli la costa</button>`:`<button data-a="shp" data-v="kit">Carica i materiali per un porto</button>`}</div></div>`};
const truppeP=s=>{if(!S.founded)return'';const n=truN(s),c=truCap(s),q=truQui(s).length;return`<h3>Truppe a bordo</h3><div class="row"><span class="f">${pc(n/c)}</span><b>${n} su ${c}</b></div>${s.imb?'<p>I soldati stanno raggiungendo la nave.</p>':''}<div class="act">${nvPunto(s)?`<button data-a="shp" data-v="imb" ${q&&n<c&&!s.imb?'':'disabled'}>Imbarca ${q?Math.min(q,c-n):''} soldati</button>`:''}${n?`<button class="pri" data-a="shp" data-v="sba">Sbarca le truppe</button>`:''}</div>${n?'':'<p><small>Le truppe salgono e scendono vicino a qualsiasi costa, basta che la nave sia ferma sotto riva.</small></p>'}`+(!casaD(s.dock)&&haPorto(s)?`<div class="act"><button class="pri" data-a="shp" data-v="fonda">Fonda un feudo qui vicino</button></div>`:'')};
{const A0=UI.acts.shp;UI.acts.shp=function(d){const s=UI.ship;if(s&&d.v==='kit'){for(const r of merciP()){const n=B.outpost.k[r]-(s.c[r]||0);if(n<=0)continue;const q=Math.min(n,Math.floor(S.st[r]||0),shCap(s)-shLoad(s));if(q>0){S.st[r]-=q;s.c[r]=(s.c[r]||0)+q}}say(haPorto(s)?'':'mancano materiali o posto nella stiva','coin');UI.side(1);return}
  if(s&&d.v==='fonda'){if(!unlocked('outpost'))return say('serve il castello di livello 2');UI.panel=null;UI.side(1);UI.setMode('outpost');return}
  if(s&&(d.v==='imb'||d.v==='sba')){if(s.rot)rotSgancia(s);say(d.v==='imb'?imbarca(s):sbarca(s),'place');UI.side(1);return}return A0.call(this,d)}}
{const P0=UI.p_b;UI.p_b=function(){const h=P0.call(this),b=this.sel;if(!b||b.o||!['port','outpost','castle','rocca'].includes(b.t)||!S.founded||S.demo)return h;const p=b.t==='port'||b.t==='outpost'?b:b.t==='castle'?S.b.find(q=>q.t==='port'):feuDi(bcx(b),bcz(b)),c=p&&(p.t==='port'?keep():feuK(p));return h+`<h3>Feudo</h3><p>${p?.t==='outpost'?feuN(p)[0].toUpperCase()+feuN(p).slice(1)+'.':'Il feudo principale.'} ${c?'Porto e castello lavorano insieme'+(p.t==='outpost'?': la stiva è doppia e le attività rendono il 15% in più.':'.'):'Manca ancora il castello.'}</p><p>Feudi: ${feuTot()} su ${Math.max(1,HL())}.</p>`}}
// ---- mappa Italia: il porto della fazione scelta esiste già, nel suo scalo storico
const SCALI={firenze:['Porto Pisano',10.3,43.57],siena:['Talamone',11.14,42.56],venezia:['Venezia',12.35,45.43],ferrara:['Comacchio',12.2,44.69],napoli:['Napoli',14.26,40.83],genova:['Genova',8.92,44.4]};
function portoGia(){const s=S.fl[0],c=SCALI[S.fz]||SCALI.firenze,[X,Z]=itP4([c[1],c[2]]).map(Math.floor),x0=s.x,z0=s.z;
  // vicino allo scalo vero, ma con terra piana intorno per far crescere il borgo
  const piana=(x,z)=>{let n=0,t=0;for(let j=-16;j<=18;j+=2)for(let i=-16;i<=18;i+=2){t++;if(inb(x+i,z+j)&&W.T[ix(x+i,z+j)]===1&&!W.dep[ix(x+i,z+j)])n++}return n/t};
  for(const R of[45,90,180,320]){const C=[];for(let z=Math.max(3,Z-R);z<Math.min(N-6,Z+R);z++)for(let x=Math.max(3,X-R);x<Math.min(N-6,X+R);x++){const k=ix(x+1,z+1);if(W.isl[k]!==0||W.T[k]===0||W.T[k]===2||W.dep[k])continue;let m=0;for(const[i,j]of dirV)if(isWater(x+1+i*2,z+1+j*2)||isWater(x+1+i*3,z+1+j*3))m=1;if(m)C.push([x,z,Math.hypot(x-X,z-Z)+90*Math.max(0,.55-piana(x,z))+((S.cit||[]).some(q=>Math.hypot(q.x-x,q.z-z)<50)?120:0)])}C.sort((a,b)=>a[2]-b[2]);
    for(const[x,z]of C){s.x=x;s.z=z;if(canPlace('port',x,z,0))continue;s.x=x0;s.z=z0;const b=foundPort(x,z,coastRot(x,z,3));b.grow=1;for(let j=-6;j<=8;j++)for(let i=-6;i<=8;i++)if(inb(x+i,z+j)&&Math.hypot(i-1,j-1)<7&&W.tree[ix(x+i,z+j)])clearTile(ix(x+i,z+j));const m=mooring(b,0);s.p=null;s.go=null;s.dock='own';s.x=m[0];s.z=m[1];s.ry=s.mr=m[2];S.goal=1;depPorto();network();second();return c[0]}}
  s.x=x0;s.z=z0;return''}
