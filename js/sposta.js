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
function spVai(b,x,z,r){const no=spFermo(b)||spNo(b,x,z,r);if(no){say(no);return}S.gold-=outG('costr',SPK0);b.nt=b.n||0;if(b.n){S.camp=(S.camp||0)+b.n;b.n=0}b.w=0;b.sp=[x,z,r];spSmonta(b);S.crT=0;UI.setMode(null);UI.tabs();UI.cards();UI.top();S.net=1;emit(B[b.t].n+', trasferimento ordinato. I costruttori lo smontano e lo rialzano nel posto nuovo.','',bcx(b),bcz(b));sfx('place')}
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
