// Stato e simulazione economica
let S=null;
const POP=()=>S.pop[0]+S.pop[1]+S.pop[2]+S.pop[3]+(S.camp||0);
const emit=(m,k='',x,z)=>window.onMsg&&onMsg(m,k,x,z);
const PR0={casa:2,cibo:3,mat:2,min:2,art:1,serv:2,mil:1};
function newState(o){return{v:1,td:1,gid:o.gid||'',demo:o.demo||0,seed:o.seed,name:o.name,diff:o.diff,time:0,gold:DIFF[o.diff].gold,st:Object.fromEntries(Object.entries(START).map(([k,v])=>[k,Math.round(v*DIFF[o.diff].st)])),founded:0,home:0,camp:18,tech:{},sci:0,court:[],pir:[],fl:[],shT:0,b:[],by:{},id:0,u:[],uid:0,pop:[0,0,0,0],free:0,wf:0,hap:60,tax:1,pr:{...PR0},got:{},goal:0,won:0,lost:0,
  own:W.I.map((e,i)=>i&&i<4?i+1:0),seen:W.I.map((e,i)=>i?0:1),war:[0,0,0],sto:[{},{},{}],prop:240,voy:[],nav:[],rv:[],wave:{n:0,at:DIFF[o.diff].first,kind:null},rel:[10,0,-15],pact:[0,0,0],trade:{},auto:0,sat:{},plague:0,jobs:{b:2,p:2},ban:BAN,nr:o.nr??3,crew:[],adef:1,h0:6,evAt:420,inc:0,hist:[],over:0,crown:0,loot:0}}
const lvW=b=>B[b.t].w?B[b.t].w+(B[b.t].w>1?b.l:0):0;
const dims=(t,r)=>r%2?[B[t].s[1],B[t].s[0]]:B[t].s;
const bw=b=>dims(b.t,b.r)[0],bd=b=>dims(b.t,b.r)[1],bcx=b=>b.x+bw(b)/2,bcz=b=>b.z+bd(b)/2;
// spese correnti di un edificio e paga dei soldati, al minuto
const upOf=b=>B[b.t].u*.75*DIFF[S.diff].up*(1+b.l*.5)*(b.on||B[b.t].sv?1:.4), pagaMul=()=>1-.25*TK('condotta')-EF('paga');
const maxHp=b=>B[b.t].hp[Math.min(b.l,B[b.t].hp.length-1)]*(b.o&&b.t==='castle'?1.8:1)*(b.o?1:hpMul(b.t));
const srad=b=>B[b.t].r?B[b.t].r+(B[b.t].sv?b.l*1.5:0):0;
const capOf=()=>{let c=60;for(const b of S.b)if(!b.dead&&b.grow>=1){if(b.t==='castle')c+=[40,90,190,320][b.l];if(b.t==='store')c+=[40,90,160,260][b.l];if(b.t==='port')c+=[50,80,120,180][b.l]}return c+EF('cap')};
const reqs=t=>{if(!S.founded)return t==='port'?[]:['il porto commerciale'];if(t==='port'&&!HL()&&!S.unl?.house)return['il municipio'];const r=REQ[t];if(!r||S.unl?.[t])return[];const o=[];if(HL()<r[0])o.push(r[0]===1?'il municipio':'municipio di livello '+r[0]);for(const b of r[1])if(!cnt(b)&&!(b==='coalmine'&&cnt('charcoal')))o.push(B[b].n.toLowerCase());if(BT[t]&&!TK(BT[t]))o.push('il sapere '+TECH[BT[t]].n);return o};
const unlocked=t=>{if(!S.founded&&!S.demo)return t==='port';if(t==='port'&&!S.demo&&!HL()&&!S.unl?.house)return false;if(!REQ[t]||S.unl?.[t])return true;if(reqs(t).length)return false;(S.unl||(S.unl={}))[t]=1;return true};
const canPay=k=>{for(const r in k)if((r==='g'?S.gold:S.st[r]||0)<k[r])return false;return true};
const pay=(k,s=1,c='costr')=>{for(const r in k)if(r==='g')S.gold-=outG(c,k[r]*s);else S.st[r]=Math.max(0,(S.st[r]||0)-k[r]*s)};
const dirV=[[0,1],[1,0],[0,-1],[-1,0]]; // fronte per rotazione 0..3
const isWater=(x,z)=>x<0||z<0||x>=N||z>=N||(inb(x,z)&&W.T[ix(x,z)]===0);
function siteEff(t,x,z,r=0){const d=B[t];if(d.site==='forest'){let n=0;const[w,h]=dims(t,r),cx=x+w/2,cz=z+h/2;for(let j=-d.r;j<=d.r;j++)for(let i=-d.r;i<=d.r;i++){const X=Math.floor(cx+i),Z=Math.floor(cz+j);if(inb(X,Z)&&W.tree[ix(X,Z)]&&i*i+j*j<=d.r*d.r)n++}return Math.min(1,n/26)}return 1}
function coastRot(x,z,w){let best=-1,bn=0;for(let r=0;r<4;r++){const[a,b]=dirV[r];let n=0;for(let i=0;i<w;i++){const X=a?(a>0?x+w:x-1):x+i,Z=b?(b>0?z+w:z-1):z+i;if(isWater(X,Z))n+=2;if(isWater(X+a,Z+b))n++}if(n>bn){bn=n;best=r}}return bn>=3?best:-1}
function landOk(t,x,z,own){const i=W.isl[ix(x,z)],e=W.I[i];if(!e)return'';if(own>1)return'';const o=S.own[i];
  if(S.ter&&S.founded&&!S.demo){const q=ter()[ix(x,z)];if(q>1)return'territorio di '+REALMS[q-2].n;
    if(t==='outpost'){if(q===1)return'qui sei già nel tuo territorio';if(!S.seen[i])return'terra inesplorata: mandaci prima una nave dalla scheda Terre';if(!portL())return'serve un porto';if(S.voy.some(v=>v.kind==='col'))return'una nave di coloni è già in viaggio';return''}
    if(!q&&!portless(t))return NOTER;if(t==='hopfarm'&&!e.fert.hop)return'qui il luppolo non cresce';if(t==='vineyard'&&!e.fert.vine)return'qui la vite non cresce: cerca una terra adatta';return''}
  if(!S.founded&&!S.demo){if(t!=='port')return'prima fonda il porto';if(o)return'terra rivendicata da '+REALMS[o-2].n;if(!S.fl.some(s=>Math.hypot(s.x-x,s.z-z)<20))return'troppo lontano dalla nave: avvicinala';return''}
  if(t==='port'&&i!==W.home)return'qui si fonda un avamposto, non un porto';
  if(t==='outpost'){if(i===W.home)return'l’avamposto si fonda su un’altra terra';if(!S.seen[i])return'terra inesplorata: mandaci prima una nave dalla scheda Terre';if(o>1)return'la terra appartiene a '+REALMS[o-2].n;if(o===1&&S.b.some(b=>b.t==='outpost'&&W.isl[ix(b.x+1,b.z+1)]===i))return'hai già un avamposto qui';if(!portL())return'serve un porto';if(S.voy.some(v=>v.kind==='col'))return'una nave di coloni è già in viaggio'}
  else if(i!==W.home&&(o!==1||(t!=='road'&&!S.b.some(b=>b.t==='outpost'&&W.isl[ix(b.x+1,b.z+1)]===i))))return o>1?'territorio di '+REALMS[o-2].n:'fonda prima un avamposto su questa terra';
  if(t==='hopfarm'&&!e.fert.hop)return'qui il luppolo non cresce';if(t==='vineyard'&&!e.fert.vine)return'qui la vite non cresce: cerca una terra adatta';return''}
const lnT=(t,x,z)=>t==='bridge'?isRiv(x,z)?'bridge':'road':t; // il ponte trascinato sulla riva prosegue come strada
const nearOwn=(x,z,R=24)=>{const T=ter();for(let j=-R;j<=R;j+=4)for(let i=-R;i<=R;i+=4)if(inb(x+i,z+j)&&T[ix(x+i,z+j)]===1)return 1;return 0};
function canPlace(t,x,z,r,own=1){if(t==='paved')t='road';if(S.cmp&&own===1&&S.cmp.some(c=>Math.abs(c.x-x)<5&&Math.abs(c.z-z)<5))return'c’è un accampamento di predoni: distruggilo prima';if(t==='bridge'){if(S.ter&&S.founded&&!S.demo&&own===1){ // il ponte può arrivare sull'altra riva anche se è appena oltre il confine
    if(x<1||z<1||x>N-2||z>N-2||!inb(x,z))return'fuori mappa';const k=ix(x,z),q=ter()[k];if(W.occ[k])return'spazio occupato';if(W.road[k])return'c’è una strada';if(W.T[k]===2)return'terreno troppo ripido';if(W.T[k]===0&&!W.riv[k])return'c’è acqua';if(q>1)return'territorio di '+REALMS[q-2].n;if(!q&&!nearOwn(x,z))return NOTER;return''}
    if(isRiv(x,z)){if(W.road[ix(x,z)])return'c’è una strada';if(x<1||z<1||x>N-2||z>N-2)return'fuori mappa';return landOk('road',x,z,own)}t='road'}const d=B[t];if(d.uniq&&own===1&&S.b.some(b=>b.t===t))return'ne hai già uno';const [w,h]=dims(t,r);let dep=0;const TT=S.ter&&S.founded&&!S.demo?ter():null;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const X=x+i,Z=z+j;if(!inb(X,Z)||X<1||Z<1||X>N-2||Z>N-2)return'fuori mappa';const k=ix(X,Z);if(W.occ[k])return'spazio occupato';if(W.road[k]&&t!=='gate')return t==='wall'?'strada':'c’è una strada';if(TT){const q=TT[k];if(q>1&&q!==own)return'territorio di '+REALMS[q-2].n;if(own>1&&q===1)return'territorio altrui';if(own===1&&!q&&t!=='outpost'&&!portless(t))return NOTER}const T=W.T[k];if(T===2)return'terreno troppo ripido';if(T===0)return t==='road'&&W.riv[k]?'c’è un fiume: serve un ponte':'c’è acqua';if(T===3&&d.site!=='coast'&&!d.line&&t!=='gate'&&t!=='tower')return'spiaggia: solo porti e pescatori';if(W.dep[k])dep=W.dep[k]}
  const lk=landOk(t,x+(w>>1),z+(h>>1),own);if(lk)return lk;
  if(IT()){const i=W.isl[ix(x,z)];if(own>1){if(S.own[i]!==own)return'fuori dai confini'}else if(S.founded&&t!=='outpost'&&t!=='port'&&t!=='road'){const h0=S.ter?S.b.filter(b=>CLR[b.t]&&!(b.site&&!b.site.up)).sort((p,q)=>Math.hypot(bcx(p)-x,bcz(p)-z)-Math.hypot(bcx(q)-x,bcz(q)-z))[0]:i===W.home?seat():S.b.find(b=>b.t==='outpost'&&W.isl[ix(b.x+1,b.z+1)]===i);if(h0){const c0=compB(h0),c1=comp(x+w/2,z+h/2)||comp(x,z);if(c0&&c1&&c0!==c1)return'è oltre il fiume: prima costruisci un ponte'}}}
  if(t==='gate'&&!W.road[ix(x,z)])return'la porta va su una strada';
  if(DEP[d.site]){if(!dep||W.deps[dep-1].k!==d.site)return'serve un giacimento di '+RES[{ore:'ore',stone:'stone',coal:'coal',gold:'gold',salt:'salt',clay:'clay'}[d.site]].n.toLowerCase()}else if(dep&&t!=='road')return'c’è un giacimento';
  if(d.site==='coast'){const q=coastRot(x,z,w);if(q<0)return'va costruito sulla riva';if((t==='port'||t==='outpost')&&!S.demo&&!openSea(x,z,w,q))return'qui non arrivano le navi: serve il mare aperto'}
  if(d.site==='forest'&&siteEff(t,x,z,r)<.3)return'serve un bosco più fitto qui vicino';
  if(S.foe?.some(u=>!u.dead&&u.x>x-.3&&u.x<x+w+.3&&u.z>z-.3&&u.z<z+h+.3))return'nemici sul posto';
  return''}
function place(t,x,z,r,o={}){const d=B[t];if(d.site==='coast')r=coastRot(x,z,d.s[0]);const[w,h]=dims(t,r);
  if(t==='road'||t==='paved'||t==='bridge'){const k=ix(x,z);clearTile(k);W.road[k]=t==='paved'?2:Math.max(1,W.road[k]);if(W.riv[k]&&W.T[k]===0)bvUp(k);if(!(o.o>1))S.net=1;markRd(x,z);S.rc=(S.rc||0)+1;return}
  const b={id:++S.id,t,x,z,r,l:o.l||0,hp:0,w:0,p:0,run:0,on:1,con:-1,grow:o.now?1:0};if(o.id){b.id=o.id;S.id=Math.max(S.id,o.id)}if(o.o>1){b.o=o.o;b.w=1}b.hp=maxHp(b);
  if(t==='house')Object.assign(b,{n:o.n||0,sat:.6,hap:60,g:0,v:Math.floor(hsh(x,z)*8)});if(t==='farm')b.v=o.v??(o.o>1?Math.floor(hsh(x*3,z)*3.99):0);if(d.w)b.want=lvW(b);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=ix(x+i,z+j);clearTile(k);W.occ[k]=b.id;const e=W.dep[k];if(e){b.dp=W.deps[e-1];if(b.dp.m)b.dp.m.visible=false}markRd(x+i,z+j)}
  if(CLR[t]||b.o||t==='hall'||t==='castle')terDirty();if(t!=='gate'&&t!=='wall')b.y=flatten(x,z,w,h);if(t==='port'||t==='outpost'){b.y=Math.max(b.y,.34);dredge(x,z,w,b.r,8.5,2.6)}else if(t==='fisher')dredge(x,z,w,b.r,4,1.1);if(t==='gate'||t==='wall')b.y=hAt(x+.5,z+.5);
  if(b.o){S.rv[b.o-2].b.push(b);S.rvB=null}else S.b.push(b);S.by[b.id]=b;b.eff=1;if(o.set)Object.assign(b,o.set);meshOf(b);if(!b.o)S.net=1;W.dirty=1;if(t==='wall'||t==='gate'||t==='tower')G3.wd=1;return b}
function meshOf(b){if(b.m){G3.sc.remove(b.m);b.m=null}if(b.t==='wall'||b.t==='gate'){G3.wd=1;return}
  const m=new THREE.Mesh(bgeo(b.t,b.l,b.v,b.o),mat3);m.position.set(bcx(b),b.y,bcz(b));m.rotation.y=b.r*Math.PI/2;m.castShadow=m.receiveShadow=true;m.userData.b=b;b.m=m;G3.sc.add(m);addFlags(m,m.geometry,b);
  if(b.t==='mill'){const s=new THREE.Mesh(G3.sail||(G3.sail=(()=>{const g=new Geo();g.ao=0;for(let i=0;i<4;i++){g.push(0,0,0,0,1,0,i*Math.PI/2);g.box(0,.05,0,.05,1.05,.04,P.wd2);g.box(.12,.25,.01,.2,.8,.02,P.wh);g.pop()}return g.build()})()),mat3);s.position.set(0,1.5+Math.min(2,b.l)*.25,.68);s.castShadow=true;m.add(s);b.sail=s}}
function removeB(b,burn){b.dead=1;if(CLR[b.t]||b.o||b.t==='hall'||b.t==='castle')terDirty();if(b.m){G3.sc.remove(b.m);b.m=null}if(b.sc){G3.sc.remove(b.sc);b.sc=null}for(const w of b.ws||[]){if(w.e?.[2]===1)w.e[2]=0;if(w.dr)w.dr.by=0}const w=bw(b),h=bd(b);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=ix(b.x+i,b.z+j);if(W.occ[k]===b.id)W.occ[k]=0;markRd(b.x+i,b.z+j)}depVis();
  {const L=b.o?S.rv[b.o-2].b:S.b,q=L.indexOf(b);if(q>=0)L.splice(q,1);S.rvB=null}delete S.by[b.id];if(!b.o)S.net=1;W.dirty=1;if(['wall','gate','tower'].includes(b.t))G3.wd=1;if(burn){for(let i=0;i<26;i++)puff(bcx(b)+(Math.random()-.5)*w,b.y+Math.random(),bcz(b)+(Math.random()-.5)*h,i%3?1:0,1.6);if(!b.o&&!S.demo&&S.founded&&((b.t==='castle'&&b.grow>=1)||(burn&&!S.b.some(q=>['port','hall','house','castle'].includes(q.t))))){if(b.t==='castle'){S.kpL=1;S.gold=0}lose()}}if(b.o&&b.t==='castle')realmFalls(b.o-2);if(b.t==='outpost'&&!b.o){const i=W.isl[ix(b.x+1,b.z+1)];if(S.own[i]===1)S.own[i]=0}
  if(window.UI&&UI.sel===b)UI.select(null)}
function demolish(b){if(b.t==='castle'&&!(b.site&&!b.site.up)){window.say&&say('il castello custodisce il tesoro del borgo: non si può demolire');return}if(b.site){const up=b.site.up;cancelSite(b);if(!up)return}const k=B[b.t].k;S.gold+=inG('rimb',Math.round((k.g||0)*.5));for(const r in k)if(r!=='g')addRes(r,Math.floor(k[r]*.5));removeB(b)}
function addRes(r,n){const c=capOf();const a=Math.min(n,Math.max(0,c-(S.st[r]||0)));S.st[r]=(S.st[r]||0)+a;return a}
function evolve(b,free){const l=b.l;if(l>=MAXLV(b.t))return'livello massimo';if(b.site)return'i lavori sono già in corso';if(b.grow<1)return'l’edificio è ancora in costruzione';if(!free&&HL()<hreq(b.t,l))return'serve il municipio di livello '+hreq(b.t,l);if(!free&&techWhy(b,l))return techWhy(b,l);if(!free&&b.t==='hall'){const w=hallNeeds(b);if(w.length)return'manca: '+w.join(', ')}if(!free){const k=upCost(b.t,l);if(b.t==='house'){const w=houseReady(b);if(w)return w}if(!canPay(k))return'risorse insufficienti';pay(k);openSite(b,1);return''}
  levelUp(b);return''}
function levelUp(b){const l=b.l;
  const f=b.hp/maxHp(b);b.l++;b.hp=maxHp(b)*f;if(CLR[b.t])terDirty();const old=B[b.t].w?B[b.t].w+(B[b.t].w>1?l:0):0;if(b.want===old)b.want=lvW(b);meshOf(b);if(S.time&&!PLAY)b.grow=1;for(let i=0;i<14;i++)puff(bcx(b)+(Math.random()-.5)*bw(b),b.y+.1,bcz(b)+(Math.random()-.5)*bd(b),2,1);S.net=1}
const hallNeeds=b=>{const q=HALL_UP[b.l];if(!q)return[];const o=[];if(POP()<q.p)o.push(q.p+' abitanti');for(const t of q.b)if(!cnt(t))o.push(B[t].n.toLowerCase());return o};
function houseReady(b){if(b.site)return'attendi la fine dei lavori';if(HL()<hreq('house',b.l))return'serve il municipio di livello '+hreq('house',b.l);if(b.con<0)return'la casa non è collegata alla strada';if(b.n<TIERS[b.l].cap*.95)return'la casa deve essere piena ('+Math.floor(b.n)+'/'+TIERS[b.l].cap+')';if(b.sat<.8)return'i bisogni sono soddisfatti al '+Math.round(b.sat*100)+'%, serve l’80%';if(apOf(b)<AP_REQ[b.l])return'la zona è poco gradita: '+Math.round(apOf(b))+' su '+AP_REQ[b.l]+', allontana le industrie o aggiungi giardini e servizi';return''}

// rete stradale: distanza di ogni casella di strada dal deposito più vicino
function network(){S.net=0;if(!S.demo&&S.founded)setSeat();const D=W.rd&&W.rd.length===N*N&&W.rdq?W.rd:W.rd=new Int16Array(N*N).fill(-1);for(const k of W.rdq||[])D[k]=-1;const q=W.rdq=[];const isR=k=>W.road[k];
  const edge=(b,f)=>{const w=bw(b),h=bd(b);for(let i=0;i<w;i++){f(b.x+i,b.z-1);f(b.x+i,b.z+h)}for(let j=0;j<h;j++){f(b.x-1,b.z+j);f(b.x+w,b.z+j)}};
  for(const b of S.b)if((b.t==='castle'||b.t==='store'||b.t==='outpost'||b.t==='port')&&b.grow>=1)edge(b,(x,z)=>{if(inb(x,z)&&isR(ix(x,z))&&D[ix(x,z)]<0){D[ix(x,z)]=0;q.push(ix(x,z))}});
  for(let i=0;i<q.length;i++){const k=q[i],x=k%N,z=(k-x)/N;for(const[a,b]of dirV){const X=x+a,Z=z+b;if(inb(X,Z)&&isR(ix(X,Z))&&D[ix(X,Z)]<0){D[ix(X,Z)]=D[k]+1;q.push(ix(X,Z))}}}
  // un magazzino vale solo se esiste: ogni rete con castello o magazzino è servita
  for(const b of S.b){if(b.t==='castle'||b.t==='store'||b.t==='outpost'||b.t==='port'){b.con=0;continue}let m=-1,at=-1;edge(b,(x,z)=>{if(!inb(x,z))return;const v=D[ix(x,z)];if(v>=0&&(m<0||v<m)){m=v;at=ix(x,z)}});b.con=m;b.at=at;if(b.t==='wall'||b.t==='gate'||b.t==='tower')b.con=0}
  for(const h of S.b)if(h.t==='house'){h.cov={};for(const b of S.b){const sv=B[b.t].sv;if(sv&&Math.hypot(bcx(b)-bcx(h),bcz(b)-bcz(h))<=srad(b)&&(b.con>=0||sv==='well'))(h.cov[sv]||(h.cov[sv]=[])).push(b.id)}}
  }
function hasSv(h,s,l){let m=-1;for(const id of h.cov?.[s]||[]){const b=S.by[id];if(b&&b.grow>=1&&(b.w>0||!B[b.t].w))m=Math.max(m,b.l)}return m>=l?1:m>=0?.35:0}
const season=()=>Math.floor(S.time/SEASON_LEN)%4, MESE=SEASON_LEN/3, monthN=(t=S.time)=>(2+Math.floor(t/MESE))%12, year=(t=S.time)=>1450+Math.floor((2+Math.floor(t/MESE))/12), YEAR=SEASON_LEN*4;
function workforce(){let wf=0;for(const b of S.b)if(b.t==='house')wf+=b.n*(1-(b.ill||0))*TIERS[b.l].wf;wf=Math.floor(wf+(S.founded?S.camp:0));if(S.plague>0)wf=Math.floor(wf*.75);const army=S.u.filter(u=>!u.dead&&!u.mz).length+S.b.reduce((a,b)=>a+(b.q?b.q.length:0),0);S.army=army;S.wf=wf;let f=Math.max(0,wf-army);S.jw={b:0,p:0};S.jw.b=Math.min(S.jobs.b,f);f-=S.jw.b;S.jw.p=Math.min(S.jobs.p,f);f-=S.jw.p;if(!S.jw.b&&!S.jw.p&&wf-army<1){S.jw={b:1,p:1};S.serv=1}else S.serv=0; // borgo spopolato: due servi del castello possono sempre ricostruire
  
  for(const b of S.b)if(b.grow<1)b.w=0;const L=S.b.filter(b=>B[b.t].w&&b.grow>=1);S.need=0;S.cw={};L.sort((a,b)=>(S.pr[B[b.t].act]-S.pr[B[a.t].act])||(b.pri||0)-(a.pri||0)||a.id-b.id);
  // prima passata: metà organico per tutti, così le catene non si fermano del tutto; seconda: completa
  for(const b of L){b.w=0;const c=S.cw[B[b.t].act]||(S.cw[B[b.t].act]={w:0,n:0});if(!b.on||b.con<0)continue;const n=Math.ceil(wantOf(b)/2);c.n+=b.want;S.need+=b.want;if(S.pr[B[b.t].act]>0){b.w=Math.min(n,f);f-=b.w}}
  for(const b of L){if(b.on&&b.con>=0&&S.pr[B[b.t].act]>0){const a=Math.max(0,Math.min(wantOf(b)-b.w,f));b.w+=a;f-=a}S.cw[B[b.t].act].w+=b.w}S.free=f}
function second(){ // una volta al secondo di gioco
  if(S.net)network();workforce();const cap=S.cap=capOf(),w=season()===3;
  S.pop=[0,0,0,0];for(const b of S.b)if(b.t==='house')S.pop[b.l]+=b.n;
  // consumi
  const D={};S.pop.forEach((p,t)=>{for(const n of TIERS[t].needs)D[n]=(D[n]||0)+p*USE[n]/6000});D.food=(D.food||0)+(S.army+(S.founded?S.camp:0))*.12/60;
  S.use={};let fv=0;for(const n in D){let g=1;if(n==='food'){const a=FOODS.filter(f=>S.st[f]>.05);fv=a.length;let need=D[n];if(need>0){for(let i=0;i<a.length;i++){const q=Math.min(S.st[a[i]],need/(a.length-i));S.st[a[i]]-=q;need-=q;S.use[a[i]]=q*60}g=1-need/D[n]}}else if(D[n]>0){const q=Math.min(S.st[n]||0,D[n]);if(S.st[n])S.st[n]-=q;S.use[n]=q*60;g=q/D[n]}S.sat[n]=lerp(S.sat[n]??1,g,.12)}
  S.dem=D;S.fv=fv;{const q=POP()*1.5/6000;S.oilOn=(S.st.oil||0)>q?1:0;if(S.oilOn){S.st.oil-=q;S.use.oil=q*60}}let cold=0;if(w){const q=S.b.filter(b=>b.t==='house').length*.35/60,t=Math.min(S.st.wood||0,q);S.st.wood-=t;cold=q>0&&t<q*.5?1:0;S.use.wood=t*60}S.cold=cold;
  // case
  let tax=0,hs=0,hn=0;const tx=[10,0,-16][S.tax],tm=[.6,1,1.45][S.tax];
  for(const b of S.b)if(b.t==='house'){const T=TIERS[b.l];let a=0,q=0;for(const n of T.needs){const k=n==='food'?3:1;a+=k*(S.sat[n]??(n==='food'?1:0));q+=k}for(const[s,l]of T.sv){a+=hasSv(b,s,l);q+=1}b.sat=a/q;
    let h=22+b.sat*62+tx+hapAdd()+(S.po?.papa?.bl>S.time?7:0)+lifeHap(b)+Math.min(4,fv)*2+(S.oilOn?3:0)+(hasSv(b,'well',0)?4:0)-(cold?18:0)-(S.plague>0&&!hasSv(b,'infirmary',0)?14:0)+(S.fest>0?12:0)-((S.sat.food??1)<.4?25:0);b.hap=lerp(b.hap,clamp(h,0,100),.05);
    if(b.grow<1)continue;if(b.con<0){if(b.n>0)b.n=Math.max(0,b.n-.1);continue}
    if(S.camp>0&&b.n<T.cap){const q=Math.min(.6,S.camp,T.cap-b.n);b.n+=q;S.camp-=q;if(S.camp<.05)S.camp=0}
    if(b.hap>40&&b.n>=1.5&&b.n<T.cap&&(S.sat.food??1)>.5){const q=Math.min(T.cap-b.n,b.n*.0006*(1+EF('nasc'))*(1+(b.hap-40)/40));b.n+=q;DEM()[0]+=q}else if(b.hap<32)b.n=Math.max(0,b.n-.06);
    if(S.plague>0&&!hasSv(b,'infirmary',0))b.n=Math.max(1,b.n-(TK('anat')?.015:.03));{const due=b.n*T.tax*1.08*(.35+b.sat*.65)*tm;b.td=due*.75;tax+=b.td;b.tx=Math.min((b.tx||0)+due*.5/60,due*3)}hs+=b.hap*b.n;hn+=b.n;b.ready=b.l<3&&!houseReady(b);
    if(S.auto&&b.ready&&sites().length<4&&canPay(upCost('house',b.l))&&Math.random()<.2){evolve(b);emit(B.house.lv[b.l]+': una casa si è evoluta','up',bcx(b),bcz(b))}}
  S.hap=hn?hs/hn:60;let up=0;for(const b of S.b)up+=upOf(b);const arm=S.u.reduce((a,u)=>a+(u.mz||u.ally?0:PAGA[u.k]||4),0)*pagaMul();
  const tC=tax*taxMul(),bk=bankInc(),mB=up*upMul(),cU=courtUp();tax=tC+bk+(S.txR||0);up=mB+cU;S.fin={tax,up,arm,tr:S.trf||0,case:tC,banco:bk,man:mB,corte:cU};inG('case',tC/60);inG('banco',bk/60);outG('man',mB/60);outG('corte',cU/60);outG('paghe',arm/60);S.inc=tax-up-arm+(S.trf||0);S.gold+=(tax-(S.txR||0)-up-arm)/60;if(S.gold<0){S.gold=0;if(S.time%30<1)emit('Le casse sono vuote: alza le tasse, vendi merci o riduci i costi.','bad');if(S.u.length&&S.time%20<1){const u=S.u[S.u.length-1];u.hp=0;killU(u);emit('Un soldato diserta: non ricevi più di che pagarlo.','bad')}}
  for(const b of S.b){if(b.hp<maxHp(b)&&!fighting()&&!S.wx&&!(b.fire>0))b.hp=Math.min(maxHp(b),b.hp+maxHp(b)*.004);if(b.hp<=0){if(b.t==='hall'){sackHall(b);break}if(b.t==='house')S.camp+=b.n*.9;removeB(b,1);emit(B[b.t].n+': distrutto dal fuoco','bad',bcx(b),bcz(b));break}}
  if(S.founded)events();goals();if(!S.demo){borgoSec();vitaSec();gueSec();sciSec();pirSec();fleetSec();shipSec();realmsSec()}if(S.time%15<1){S.hist.push([Math.round(POP()),Math.round(S.gold)]);if(S.hist.length>120)S.hist.shift()}
  const P0=POP();for(const m of[25,50,100,200,350,500,750,1000])if(P0>=m&&(S.mile||0)<m){S.mile=m;if(m>25)emit('Il borgo conta '+m+' abitanti','good')}
  for(const t in B)if(REQ[t]&&!S.unl?.[t]&&unlocked(t)){S.newB=(S.newB||[]).concat(t)}if(!S.founded)S.newB=[];if(S.newB?.length){const n=S.newB.map(t=>B[t].n);emit('Nuovi edifici: '+n.slice(0,3).join(', ')+(n.length>3?' e altri '+(n.length-3):''),'up');S.newB=[]}}
const hasWell=b=>S.b.some(w=>w.t==='well'&&Math.hypot(bcx(w)-bcx(b),bcz(w)-bcz(b))<srad(w));
const portL=()=>{let l=-1;for(const b of S.b)if(b.t==='port'&&b.grow>=1)l=Math.max(l,b.l);return l+1};
function price(r,buy,l=portL()){const p=RES[r].p,pact=S.pact.some(x=>x>0)?.06:0;const f=TK('lettera')*.08;const c=p*(1-f)*(1-EF('compra'))*([2.1,1.6,1.4,1.25,1.2][l]-pact);return buy?c:Math.min(c*.97,p*(1+f)*(1+.1*TK('fiere')+EF('vendi'))*([.4,.62,.74,.86,.92][l]+pact))}
function tradeNow(r,n){if(r==='spice'&&portL()<1&&n>0)return'le spezie arrivano solo via mare: serve un porto';if(n>0){const g=n*price(r,1);if(S.gold<g)return'monete insufficienti';if((S.st[r]||0)+n>capOf())return'magazzino pieno';S.gold-=outG('acq',g);S.st[r]=(S.st[r]||0)+n;S.got[r]=(S.got[r]||0)+n}else{n=Math.min(-n,Math.floor(S.st[r]||0));if(!n)return'niente da vendere';S.st[r]-=n;S.gold+=inG('comm',n*price(r,0))}return''}
function rates(dt){S.mkT=(S.mkT||0)+dt;if(S.mkT>=20){S.rate=S.rate||{};for(const r in RES)S.rate[r]=lerp(S.rate[r]||0,(S.mk[r]||0)*60/S.mkT,S.rate[r]===undefined?1:.6);S.mk={};S.mkT=0}}
function events(){if(S.plague>0){S.plague--;if(!S.plague)emit('La pestilenza è passata.','good')}if(S.fest>0)S.fest--;if(S.time<S.evAt||fighting())return;S.evAt=S.time+260+Math.random()*220;const p=POP(),r=Math.random();
  if(r<.25&&p>90){S.plague=70;emit('Una pestilenza colpisce il borgo: le case vicine a un’infermeria sono protette.','bad')}
  else if(r<.45&&p>40){const b=S.b.filter(b=>['house','bakery','kiln','smelter','tavern'].includes(b.t)&&!hasWell(b));if(b.length){const x=b[Math.floor(Math.random()*b.length)];x.hp=maxHp(x)*.42;emit('Incendio! '+B[x.t].n+' in fiamme: un pozzo vicino spegne il fuoco, oppure riparalo.','bad',bcx(x),bcz(x))}}
  else if(r<.7){const g=80+Math.round(p*1.2);S.gold+=g;emit('Una carovana di pellegrini lascia '+g+' monete in offerte.','good')}
  else{S.fest=60;emit('Raccolto generoso: per un minuto il borgo festeggia e lavora con più lena.','good')}}
function goals(){const g=GOALS[S.goal];if(!g)return;const[a,b]=g.f();if(a>=b){for(const r in g.k)if(r==='g')S.gold+=inG('obie',g.k[r]);else addRes(r,g.k[r]);S.goal++;emit('Obiettivo raggiunto: '+g.n,'goal');window.sfx&&sfx('goal');if(g.win&&!S.crown){S.crown=1;window.UI&&UI.end(1)}}}
function lose(){if(S.over)return;S.over=1;window.UI&&UI.end(0)}

// salvataggio
const num=v=>+v.toFixed(1),num2=v=>+v.toFixed(2);
function pack(){const hold=o=>Object.fromEntries(Object.entries(o||{}).filter(e=>e[1]>.01).map(([k,v])=>[k,num(v)]));
  return JSON.stringify({v:2,ban:BAN,nr:S.nr,gid:S.gid,lg:W.lg,seed:S.seed,name:S.name,diff:S.diff,time:Math.round(S.time),gold:Math.round(S.gold),st:hold(S.st),id:S.id,tax:S.tax,pr:S.pr,got:S.got,goal:S.goal,won:S.won,lost:S.lost,wave:{n:S.wave.n,at:S.wv?S.time+45:Math.round(S.wave.at),kind:null},rel:S.rel.map(num),pact:S.pact,war:S.war,own:S.own,seen:S.seen,sto:S.sto.map(hold),dmg:S.dmg?S.dmg.map(num):0,vt:vtPack(),led:ledPack(),cmp:S.cmp?S.cmp.map(c=>[c.x,c.z,c.l,c.t,Math.round(c.exp)]):0,po:S.po,fr:S.fr.map(num),fw:S.fw.map(Math.round),trf:num(S.trf||0),prop:Math.round(S.prop),trade:S.trade,auto:S.auto,unl:S.unl,mile:S.mile,crown:S.crown,evAt:Math.round(S.evAt),h0:S.h0,jobs:S.jobs,adef:S.adef,hist:S.hist.slice(-40),dq:W.deps.map(d=>Math.round(d.q)),
  col:S.voy.filter(v=>v.kind==='col').map(v=>v.site),fell:S.fell.filter(f=>tm(f.t)?.includes(f.e)).map(f=>[f.t,tm(f.t).indexOf(f.e),Math.round(S.time-f.a)]),pop:S.pop.map(Math.round),
  road:(()=>{const a=[];let p=0;for(let i=0;i<N*N;i++)if(W.road[i]){a.push(i-p);p=i}return a})(),pv:(()=>{const a=[];let p=0;for(let i=0;i<N*N;i++)if(W.road[i]===2){a.push(i-p);p=i}return a})(),mp:W.map,tech:Object.keys(S.tech),pts:1,ter:S.ter?1:0,la:Math.round(S.la??-1),ex:S.ex||[],dl:(S.dl||[]).slice(-24),dn:S.dn||0,sci:num(S.sci),court:S.court,sunk:S.sunk||0,peace:Math.round(S.peace||0),raidAt:Math.round(S.raidAt||0),pir:S.pir.map(p=>[num(p.x),num(p.z),Math.round(p.hp)]),founded:S.founded,home:W.home,camp:num(S.camp),shT:S.shT,gn:GID[S.goal]?.replace(/\W/g,'')||'fine',fl:S.fl.map(s=>[num(s.x),num(s.z),hold(s.c),s.dock===null?-1:s.dock==='own'?9:s.dock]),b:S.b.map(b=>[b.id,b.t,b.x,b.z,b.r,b.l,Math.round(b.hp),num(b.n||0),b.on,b.want??-1,b.pri||0,b.q||0,b.ob?hold(b.ob):0,b.ib?hold(b.ib):0,b.hd?hold(b.hd):0,b.site?[b.site.up,hold(b.site.got),num(b.site.work),b.site.hold||0,b.site.q]:0,b.t==='farm'?b.v||0:0,num2(b.ill||0),num2(b.fire||0)]),u:S.u.filter(u=>!u.dead&&!u.ally).map(u=>[u.k,num(u.brd?W.cx:u.x),num(u.brd?W.cz+4:u.z),Math.round(u.hp),u.sq||0,Math.round(u.mz||0)]),
  rv:S.rv.map(r=>({x:r.none?1:0,f:r.f,a:r.alive,m:num(r.mil),s:r.step,n:num(r.next),b:r.b.map(b=>[b.t,b.x,b.z,b.r,b.l,Math.round(b.hp)])}))})}
function load(j){const d=JSON.parse(j),v1=d.v===1;clearWorld();setBan(d.ban);d.ban=BAN;d.nr=Number.isInteger(d.nr)?clamp(d.nr,0,3):3;genWorld(d.seed,v1||d.lg,d.mp);S=null;buildScene();S=newState(d);S.ter=d.ter?1:0;S.ex=(Array.isArray(d.ex)?d.ex:[]).filter(e=>Array.isArray(e)&&e.length===4&&e.every(Number.isFinite));initWar();
  // le partite della prima versione (mappa 88×88) si riaprono sull'isola madre del nuovo arcipelago
  const e=W.I[0],mx=v1?e.x:0,mz=v1?e.z:0,mt=k=>v1?ix(k%HB+mx,Math.floor(k/HB)+mz):k;
  for(const k of['time','gold','st','tax','pr','got','won','lost','rel','pact','trade','auto','unl','mile','crown','evAt','h0','jobs','adef','hist','pop'].concat(v1?[]:['goal','war','own','seen','sto','prop']))if(d[k]!==undefined)S[k]=d[k];S.wave={...S.wave,n:d.wave.n,at:d.wave.at};S.trf=+d.trf||0;vtLoad(d.vt);gueLoad(d);ledLoad(d.led);if(Array.isArray(d.dmg)&&d.dmg.length===7&&d.dmg.every(Number.isFinite))S.dmg=d.dmg.slice();{const T=S.trade&&typeof S.trade==='object'?S.trade:{};S.trade={};for(const r in T)if(RES[r]&&T[r]&&[1,2].includes(T[r].m))S.trade[r]={m:T[r].m,q:clamp(+T[r].q||0,0,990),b:+T[r].b||0}}
  const pre=d.founded===undefined; // salvataggi di quando si partiva con il borgo già pronto
  if(pre){S.founded=1;S.camp=0;S.own[0]=1;W.home=S.home=0}else{S.founded=d.founded?1:0;S.camp=+d.camp||0;S.shT=+d.shT||0;W.home=S.home=W.I[d.home]?d.home:0}
  {const i=d.gn?GID.findIndex(n=>n.replace(/\W/g,'')===d.gn):GID.indexOf((v1?GOALS_V1:GOALS_V2)[d.goal]);S.goal=i<0?(d.goal?GOALS.length:0):i}
  if(Array.isArray(d.tech)){for(const k of d.tech)if(TECH[k])S.tech[k]=1;S.sci=d.pts?+d.sci||0:Math.min(25,(+d.sci||0)/12+3);S.court=(d.court||[]).filter(k=>COURT[k]);S.sunk=+d.sunk||0;S.dl=(Array.isArray(d.dl)?d.dl:[]).filter(e=>Array.isArray(e)&&REALMS[e[0]]&&DLOG[e[1]]&&Number.isFinite(e[2])&&Number.isFinite(e[3]));S.dn=+d.dn||0;if(d.la>=0)S.la=+d.la;else if(d.la===undefined&&S.time>1080)S.wave.at=Math.max(S.wave.at,S.time+360);S.peace=+d.peace||0;if(+d.raidAt)S.raidAt=+d.raidAt}
  if(v1){delete S.unl?.outpost;S.prop=S.time+120}
  if(d.dq)d.dq.forEach((q,i)=>{if(W.deps[i])W.deps[i].q=q});
  let p=0;for(const k of d.road){p=v1?mt(k):p+k;clearTile(p);W.road[p]=pre?2:1;markRd(p%N,Math.floor(p/N))}p=0;for(const k of d.pv||[]){p+=k;if(W.road[p])W.road[p]=2}W.bv++;
  for(const a of d.b){if(!B[a[1]])continue;place(a[1],a[2]+mx,a[3]+mz,a[4],{id:a[0],l:a[5],n:a[7],now:1,set:{hp:v1?Math.min(a[6],B[a[1]].hp[Math.min(a[5],B[a[1]].hp.length-1)]):a[6],on:a[8],pri:a[10],...(a[9]>=0?{want:a[9]}:{}),...(a[11]?{q:a[11]}:{}),...(a[12]?{ob:a[12]}:{}),...(a[13]?{ib:a[13]}:{}),...(a[14]?{hd:a[14]}:{}),...(a[17]?{ill:clamp(+a[17]||0,0,1)}:{}),...(a[18]?{fire:clamp(+a[18]||0,0,1)}:{})},v:a[1]==='farm'&&CROPS[a[16]]?a[16]:undefined})}
  if(d.v>1)d.b.forEach(a=>{const q=a[15],b=S.by[a[0]];if(q&&b){openSite(b,q[0],{got:q[1]||{},work:+q[2]||0,hold:q[4]&&q[3]?1:0,...(q[4]?{q:+q[4]}:{})})}});
  for(const[k,i,a]of d.fell||[]){const t=mt(k),e=tm(t)?.[i];if(e&&e[0]<3){e[2]=2;W.tree[t]=Math.max(0,W.tree[t]-1);S.fell.push({t,e,a:S.time-a});setTree(e,0)}}S.id=Math.max(S.id,d.id);for(const a of d.u){const u=mkU(a[0],a[1]+mx,a[2]+mz);u.hp=a[3];u.sq=+a[4]||0;if(+a[5])u.mz=+a[5];S.u.push(u)}
  if(v1){let l=1;for(const b of S.b)if(b.l>0)l=Math.max(l,hreq(b.t,b.l-1)||1);if(S.unl)for(const t in S.unl)if(REQ[t]&&cnt(t))l=Math.max(l,REQ[t][0]);setSeat();autoPlace('hall',l-1);for(const t in B)if(cnt(t))(S.unl||(S.unl={}))[t]=1}
  if(d.rv)d.rv.forEach((r,i)=>loadRealm(i,r));else{startRealms(1);const n=Math.min(45,Math.floor(S.time/30));for(let i=0;i<3;i++)for(let q=0;q<n;q++)realmStep(i,1)}
  for(const s of d.col||[])if(!canPlace('road',s[0],s[1],0,2)||1){const f=S.own[W.isl[ix(s[0]+1,s[1]+1)]];if(!f){place('outpost',s[0],s[1],s[2]);S.own[W.isl[ix(s[0]+1,s[1]+1)]]=1}}
  if(pre)for(const t in B)if(cnt(t))(S.unl||(S.unl={}))[t]=1;if(S.founded)setSeat();
  for(const a of Array.isArray(d.fl)?d.fl:[]){const s=mkShip(+a[0]||0,+a[1]||0,a[2]&&typeof a[2]==='object'?a[2]:{});for(const r in s.c)if(!RES[r])delete s.c[r];s.dock=a[3]===9?'own':a[3]>=0&&a[3]<3?a[3]:null;S.fl.push(s);const dp=s.dock!==null&&dockPort(s.dock);if(dp){const m=mooring(dp,S.fl.length-1);s.x=m[0];s.z=m[1];s.ry=s.mr=m[2]}}if(!S.fl.length){const p=portB(),y=bayOf(W.home),q=p?berth(p):[y[0]+y[2][0]*7,y[1]+y[2][1]*7];S.fl.push(mkShip(q[0]+1,q[1]))}
  if(!Array.isArray(d.tech))legacyTech();for(const p of d.pir||[])S.pir.push({id:++S.uid,x:+p[0]||0,z:+p[1]||0,hp:+p[2]||260,ry:0,p:null,i:0,st:'roam',t:3,cool:60});
  depVis();network();second()}
function clearWorld(){if(!S)return;for(const b of S.b.concat(...S.rv.map(r=>r.b))){if(b.m)G3.sc.remove(b.m);if(b.sc)G3.sc.remove(b.sc)}window.clearFx&&clearFx()}
function begin(o){if(!o.demo)return beginSea(o);clearWorld();setBan(o.ban);W.ter=null;genWorld(o.seed);S=null;buildScene();S=newState(o);initWar();const x=W.cx-2,z=W.cz-2;
  place('castle',x,z,0,{now:1});const rd=(a,b,c,d)=>{for(let j=Math.min(b,d);j<=Math.max(b,d);j++)for(let i=Math.min(a,c);i<=Math.max(a,c);i++)if(inb(i,j)&&!W.occ[ix(i,j)]&&W.T[ix(i,j)]!==0&&W.T[ix(i,j)]!==2)place('road',i,j,0)};
  rd(x+2,z+5,x+2,z+9);rd(x-5,z+6,x+9,z+6);const tp=(t,a,b,o)=>{if(!canPlace(t,a,b,0))return place(t,a,b,0,{now:1,...o})};
  tp('market',x+3,z+7);tp('hall',x-1,z+7);tp('house',x-3,z+7,{n:7});tp('house',x+7,z+7,{n:7});tp('house',x-3,z+4,{n:6});tp('house',x+6,z+4,{n:6});tp('house',x-5,z+7,{n:6});tp('well',x+5,z+5);if(!cnt('hall'))autoPlace('hall');
  S.h0=cnt('house');if(!o.demo)startRealms();network();S.cap=capOf();second();S.b.filter(b=>b.t==='house').forEach(b=>b.n=b.n||0)}
// nuova partita: tutti in mare, ognuno davanti alla propria isola
function beginSea(o){clearWorld();setBan(o.ban);genWorld(o.seed,0,o.map==='ita'?'it4':o.map);S=null;buildScene();S=newState(o);S.ter=1;terDirty();initWar();S.h0=0;const y=bayOf(0),s=mkShip(y[0]+.5+y[2][0]*11,y[1]+.5+y[2][1]*11);s.ry=Math.atan2(-y[2][0],-y[2][1]);S.fl=[s];W.cx=y[0];W.cz=y[1];startRealms();depVis();network();S.cap=capOf();second()}
