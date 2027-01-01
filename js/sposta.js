// SPOSTARE UN EDIFICIO: i costruttori lo smontano, portano i pezzi e lo rialzano altrove. Livello, scorte e ordini restano
const SPK0=20, NOSP=new Set(['castle','hall','port','outpost','fortezza','rocca','gate']);
const spOk=b=>b&&!b.o&&!B[b.t].line&&!B[b.t].trap&&!NOSP.has(b.t)&&!b.site&&b.grow>=1&&!S.tut;
const spFermo=b=>b.fire>0?'prima va spento l’incendio':b.ill>.05?'prima va curata la febbre':b.q?.length||b.cq?.length?'prima finisci ciò che è in lavorazione':S.gold<SPK0?'monete insufficienti':'';
// il posto nuovo si valuta come se l'edificio non ci fosse più
function spNo(b,x,z,r){if(b.x===x&&b.z===z&&b.r===r)return'è già qui';const[w,h]=dims(b.t,r),t0=S.b,C=[];for(let j=0;j<bd(b);j++)for(let i=0;i<bw(b);i++){const k=ix(b.x+i,b.z+j);if(W.occ[k]===b.id)C.push(k)}
  for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(inb(x+i,z+j)&&W.occ[ix(x+i,z+j)]&&W.occ[ix(x+i,z+j)]!==b.id)return'spazio occupato';if(inb(x,z)&&zonaDi(x+w/2,z+h/2)!==zoneB(b))return'si sposta solo sulla stessa terra';
  S.b=t0.filter(q=>q!==b);for(const k of C)W.occ[k]=0;spNo.b=b;try{return canPlace(b.t,x,z,r)}finally{S.b=t0;for(const k of C)W.occ[k]=b.id;spNo.b=null}}
const zonaDi=(x,z)=>zone(Math.floor(x),Math.floor(z));
// il posto scelto resta riservato finché i pezzi non arrivano
{const C0=canPlace;canPlace=function(t,x,z,r,own=1){const w=C0(t,x,z,r,own);if(w||own!==1||!S.b.some(b=>b.sp))return w;const[a,c]=B[t]?.s?dims(t,r):[1,1];return S.b.some(b=>{if(!b.sp||b===spNo.b)return 0;const[p,q,s]=b.sp,[e,f]=dims(b.t,s);return x<p+e&&p<x+a&&z<q+f&&q<z+c})?'posto riservato a un edificio in arrivo':w}}
function spSmonta(b,o){const s=openSite(b,0,o||{});s.got={...s.need};s.tot=Math.max(4,s.tot*.5);s.smo=1;b.grow=spGrow(s);return s}
const spGrow=s=>Math.max(.02,.99*(1-s.work/s.tot));
function spVai(b,x,z,r){const no=spFermo(b)||spNo(b,x,z,r);if(no){say(no);return}S.gold-=outG('costr',SPK0);b.nt=b.n||0;if(b.n){S.camp=(S.camp||0)+b.n;b.n=0}b.w=0;b.sp=[x,z,r];spSmonta(b);spLibera(b);S.crT=0;UI.setMode(null);UI.tabs();UI.cards();UI.top();S.net=1;emit(B[b.t].n+', trasferimento ordinato. I costruttori lo smontano e lo rialzano nel posto nuovo.','',bcx(b),bcz(b));sfx('place')}
function spRimonta(b){let[x,z,r]=b.sp;if(spNo(b,x,z,r)&&!(b.x===x&&b.z===z)){emit('Il posto scelto non è più libero, l’edificio torna dov’era.','bad',bcx(b),bcz(b));x=b.x;z=b.z;r=b.r}
  const set={hp:b.hp,on:b.on,want:b.want,pri:b.pri,nt:b.nt,mov:1};for(const k of['ob','ib','hd','sat','hap'])if(b[k]!==undefined)set[k]=b[k];const sel=UI.sel===b,o={id:b.id,l:b.l,set};if(b.t==='farm'||b.t==='house')o.v=b.v;b.sp=null;b.site=null;removeB(b);const n=place(b.t,x,z,r,o);if(b.t==='house'&&b.v!==undefined){n.v=b.v;meshOf(n)}const s=openSite(n,0);s.got={...s.need};S.crT=0;W.dirty=1;if(sel)UI.select(n);for(let i=0;i<14;i++)puff(bcx(b)+(Math.random()-.5)*2,b.y+.2,bcz(b)+(Math.random()-.5)*2,2,.9)}
const spCasa=b=>{if(b.t==='house'&&b.nt>0){const q=Math.min(b.nt,S.camp||0,TIERS[b.l].cap);b.n=q;S.camp-=q}b.nt=0};
{const C0=closeSite;closeSite=function(b){if(b.site?.smo)return spRimonta(b);C0(b);if(b.mov){b.mov=0;spCasa(b)}};
 const K0=cancelSite;cancelSite=function(b){if(b.site?.smo){b.site=null;b.sp=null;b.grow=1;spCasa(b);S.net=1;W.dirty=1;emit('Trasferimento annullato, l’edificio resta dov’era.','',bcx(b),bcz(b));return}
  if(b.mov){const k=B[b.t].k;for(const r in k)if(r!=='g')addRes(r,Math.floor(k[r]*.5));b.site=null;removeB(b);return}K0(b)};
 const G0=siteStage;siteStage=b=>b.site.smo?'Smontaggio, '+Math.round(b.site.work/b.site.tot*100)+'%':G0(b);
 const X0=UI.siteBox;UI.siteBox=function(b){const h=X0.call(this,b);return b.site.smo||b.mov?h.replace('<h3>Cantiere</h3>','<h3>Trasferimento</h3>'):h}}
const spPack=()=>S.b.filter(b=>b.site&&(b.sp||b.mov)).map(b=>[b.id,b.sp||0,Math.round((b.nt||0)*10)/10]);
function spLoad(L){for(const a of Array.isArray(L)?L:[]){const b=S.by[a?.[0]];if(!b||!b.site||b.site.up)continue;b.nt=clamp(+a[2]||0,0,99);if(Array.isArray(a[1])&&a[1].length===3&&a[1].every(Number.isInteger)){b.sp=a[1];const w=b.site.work,q=b.site.q,h=b.site.hold;spSmonta(b,{work:w,q,hold:h})}else b.mov=1}}
UI.acts.mov=()=>{const b=UI.sel;if(!spOk(b))return;const no=spFermo(b);if(no)return say(no);UI.mvN=b;UI.select(null);UI.rot=b.r;UI.setMode(b.t);UI.tip();if(UI.mob)say('scegli il posto nuovo e conferma');sfx('click')};
UI.spBt=b=>spOk(b)?`<button data-a="mov" title="I costruttori lo smontano e lo rialzano altrove">Sposta, ${SPK0}${ic('coin')}</button>`:'';

// ---- il posto nuovo si vede subito: terreno spianato e picchettato, con le fondamenta di pietra che aspettano i pezzi
function spLibera(b){const[x,z,r]=b.sp,[w,h]=dims(b.t,r);for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(inb(x+i,z+j)&&W.tree[ix(x+i,z+j)])clearTile(ix(x+i,z+j))}
function fondamenta(g,w,h){const x=w/2-.24,z=h/2-.24,C=['#b9b2a4','#a39c8e','#c6bfb0','#98917f'];let n=0;const fila=(a,b,c,d)=>{const L=Math.hypot(c-a,d-b),k=Math.max(1,Math.round(L/.27)),o=Math.abs(c-a)>Math.abs(d-b);for(let i=0;i<k;i++){const t=(i+.5)/k,q=hsh(n,7)*.05;g.box(lerp(a,c,t),.02,lerp(b,d,t),o?L/k-.025:.19,.13+q,o?.19:L/k-.025,C[n++%4],1)}};
  fila(-x,-z,x,-z);fila(-x,-z+.2,-x,z-.2);fila(x,-z+.2,x,z-.2);fila(-x,z,-.24,z);fila(.24,z,x,z);if(w>2)fila(-w*.08,-z+.2,-w*.08,z*.35);if(h>2)fila(x-.2,-h*.06,w*.02,-h*.06)}
const fonG={},fonGeo=(w,h)=>fonG[w+'_'+h]||(fonG[w+'_'+h]=(()=>{const g=new Geo();picchetti(g,w,h,w*h>1);if(w*h>1)fondamenta(g,w,h);return g.build()})());
const spCen=b=>{const[x,z,r]=b.sp,[w,h]=dims(b.t,r);return[x+w/2,z+h/2,w,h]};
const fonM=new Map();let fonS=null;
function fonVista(){if(fonS!==S){for(const m of fonM.values())m.parent?.remove(m);fonM.clear();fonS=S}
  for(const b of S.b){if(!b.sp||fonM.has(b))continue;const[x,z,w,h]=spCen(b),m=new THREE.Mesh(fonGeo(w,h),mat3);m.position.set(x,Math.max(.05,hAt(x,z)),z);m.castShadow=m.receiveShadow=true;sc.add(m);fonM.set(b,m)}
  for(const[b,m]of fonM)if(!b.sp||b.dead||S.by[b.id]!==b){m.parent?.remove(m);fonM.delete(b)}}
{const D0=drawGuerra;drawGuerra=function(dt,T){D0(dt,T);if(PLAY)fonVista()};
 // finché i muri non salgono, anche il cantiere dell'edificio spostato mostra le sue fondamenta
 const C0=cantVista;cantVista=function(b){C0(b);if(b.mov&&b.ck==='v'&&b.sc&&!b.sc.fo){b.sc.geometry=fonGeo(bw(b),bd(b));b.sc.fo=1}};
 // toccare le fondamenta porta alla scheda dell'edificio in viaggio
 const P0=pickB;pickB=function(px,py){const b=P0(px,py);if(b||!fonM.size)return b;const g=ground(px,py);if(!g)return b;for(const q of fonM.keys()){const[x,z,w,h]=spCen(q);if(Math.abs(g[0]-x)<w/2&&Math.abs(g[1]-z)<h/2)return q}return b};
 const T0=drawTags;drawTags=function(c){T0(c);if(!PLAY||CAM.sd>62)return;for(const b of fonM.keys()){if(!b.site)continue;const[x,z]=spCen(b),y=hAt(x,z),s=scr(x,Math.max(0,y)+.9,z);if(!s||s[0]<-80||s[0]>VW+80||s[1]<0||s[1]>VH+20)continue;
   if(UI.sel===b||UI.mode){const a=scr(bcx(b),b.y+.3,bcz(b)),e=scr(x,Math.max(0,y)+.1,z);if(a&&e){c.save();c.setLineDash([8,7]);c.lineWidth=3;c.strokeStyle='#ffe08a';c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo((a[0]+e[0])/2,Math.min(a[1],e[1])-40,e[0],e[1]);c.stroke();c.restore()}}
   const t='Qui arriva: '+B[b.t].n.toLowerCase()+', '+Math.round(clamp(b.site.work/b.site.tot,0,1)*100)+'%';c.font='700 15px "Alegreya Sans",sans-serif';const w=c.measureText(t).width;c.fillStyle='#3b2414f0';c.fillRect(s[0]-w/2-9,s[1]-14,w+18,24);c.strokeStyle='#e2b85c';c.lineWidth=1.5;c.strokeRect(s[0]-w/2-9,s[1]-14,w+18,24);c.fillStyle='#ffeccb';c.fillText(t,s[0]-w/2,s[1]+3)}}}
