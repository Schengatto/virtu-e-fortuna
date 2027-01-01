// LE VIE DELLA GLORIA: dal quarto livello del castello si sceglie come vincere. Ogni via ha i suoi traguardi e una prova finale;
// intanto una cronaca annota i fatti del casato, e alla fine un punteggio entra nell'albo delle partite.
const MERAV=['arco','battistero','colosso','tempio','anfiteatro'];
const glo=()=>S.gl||(S.gl={v:null,w:[],lg:null,op:0}), meravN=()=>MERAV.filter(t=>cnt(t)).length;
const vasN=()=>(S.cit||[]).filter(q=>q.vas).length, cadN=()=>(S.nr||0)?S.rv.slice(0,3).filter((r,i)=>!r.alive&&gloRiv().includes(i)).length:0;
// i regni presenti all'inizio di questa partita
const gloRiv=()=>[[],[0],[0,2],[0,1,2]][S.nr]||[];
// il più illustre fra regni e città, per capire chi va superato
function gloRivale(){let m=0,n='';for(const i of alive()){const p=prestige(i);if(p>m){m=p;n=REALMS[i].isl}}for(const q of S.cit||[]){const p=citPre(q);if(p>m){m=p;n=CITD[q.i].isl}}return[m,n]}
const domMx=()=>BIG()?5:Math.max(1,gloRiv().length||3), domN=()=>BIG()?vasN()+cadN()+(S.ras||0):gloRiv().length?cadN():cnt('outpost');
const VIE={
 mag:{n:'Il Magnifico',m:'La via della bellezza',c:'#8f3b6e',im:()=>bico('opera',3),d:'Artisti, monumenti e fama: l’Italia intera verrà a guardare la tua città.',
  f:()=>{const[p,n]=gloRivale(),q=Math.max(1050,p+1);return[['Meraviglie diverse',meravN(),3,'Arco, battistero, colosso, tempio, anfiteatro o la meraviglia della tua città'],['Talenti a corte',S.court.length,3],['Prestigio',Math.floor(prestige(-1)),q,p>=1050?'Da superare, '+n:'']]},
  t:'La Grande Opera',p:'Costruisci il tempio più grande d’Italia in quattro tappe. Ognuna chiede merci di lusso e un anno di lavori.',
  on:()=>!!operaB(),pc:()=>operaN()/4,rg:()=>'Tappe concluse '+operaN()+' su 4',bt:'Posa la prima pietra',go(){UI.panel=null;UI.setMode('opera')},
  st(){const O=operaB();return O.site?'Lavori in corso alla Grande Opera.':O.l<3?operaWhy(O)?'I maestri preparano la prossima tappa, '+mesiT(glo().op+YEAR-S.time)+'.':'La prossima tappa della Grande Opera può cominciare.':''},
  fi:['L’Italia ti chiama il Magnifico','La cupola della Grande Opera si vede da ogni colle. Artisti e sovrani vengono a renderti omaggio.']},
 pri:{n:'Il Principe',m:'La via del potere',c:'#a32d1c',im:()=>uico('knight'),d:'Chi non ti ama deve almeno temerti: piega le città e i regni vicini.',
  f:()=>[['Livello del castello',HL(),5],[BIG()?'Città e regni sottomessi':gloRiv().length?'Regni caduti':'Altri feudi',domN(),domMx()],['Soldati al tuo comando',S.u.filter(u=>!u.dead&&!u.ally&&!u.mz).length,120]],
  t:'La Lega contro di te',p:'Le potenze rimaste si uniscono e assaltano il borgo tre volte, sempre più forti. Resisti e nessuno discuterà più il tuo dominio.',
  on:()=>!!S.gl?.lg,pc:()=>S.gl.lg.n/3,rg:()=>'Assalti respinti '+S.gl.lg.n+' su 3',bt:'Sfida la Lega',go(){legaVia()},
  st:()=>S.wave.kind==='lega'||S.wv?'La Lega attacca, resisti!':'Prossimo assalto della Lega fra '+mesiT(Math.max(1,S.gl.lg.at-S.time))+'.',
  fi:['L’Italia ti chiama Principe','La Lega è spezzata e nessuna potenza osa più sfidarti.']}};
const operaB=()=>S.b.find(b=>b.t==='opera'&&!b.o),operaN=()=>{const O=operaB();return O.site&&!O.site.up?0:O.l+1};
// una prova cominciata blocca il cambio di via
const provaVia=()=>Object.keys(VIE).find(k=>!glo().w.includes(k)&&VIE[k].on());
const viaOk=k=>VIE[k].f().every(r=>r[1]>=r[2]), viaPc=k=>{const L=VIE[k].f();return L.reduce((a,r)=>a+clamp(r[1]/r[2],0,1),0)/L.length};
const gloAp=()=>S.founded&&!S.demo&&!S.tut&&(HL()>=4||!!S.gl?.v);

// ---- la Grande Opera
const operaOk=()=>S.gl?.v==='mag'&&viaOk('mag')||!!S.b.find(b=>b.t==='opera'&&!b.o);
const operaWhy=b=>{const r=glo().op+YEAR-S.time;return S.gl.v!=='mag'?'serve la via del Magnifico':r>0?'serve ancora tempo ai maestri, '+mesiT(r):''};
{const C0=closeSite;closeSite=function(b){const o=b.t==='opera'&&!b.o;C0(b);if(!o||S.demo)return;glo().op=S.time;cro('opera',b.l);if(!b.l)cartolina('cantiere','La prima pietra della Grande Opera');if(b.l<3)emit(B.opera.lv[b.l]+': tappa finita. Fra un anno i maestri saranno pronti per la prossima.','goal',bcx(b),bcz(b));else gloVinci('mag')}}

// ---- la Lega: tre assalti di fila
function legaVia(){const g=glo();if(g.lg||g.v!=='pri'||!viaOk('pri'))return;g.lg={n:0,at:S.time+YEAR/2};cro('lega');cartolina('lega','La Lega contro di te');for(const i of alive()){if(S.pact[i]!==2)rel(i,-20)}for(const q of S.cit||[])if(!q.vas&&q.p!==2)citRel(q,-15);
  emit('Le potenze d’Italia stringono una Lega contro di te. Il primo assalto arriverà fra sei mesi: prepara le difese.','war');sfx('horn')}
const legaPow=n=>(12+S.army*.75+Math.min(60,presPow())*.45)*1.9*Math.max(.75,DIFF[S.diff].k)*[1,1.25,1.5][n];
function legaSec(){const l=S.gl?.lg;if(!l||l.n>2||S.time<l.at||S.wv||S.wave.kind||S.over||!keep())return;const w=S.wave;w.raid={n:w.n,last:w.last,at:w.at};w.kind='lega';w.realm=-1;w.warned=0;w.trib=0;{const q=legaPow(l.n);w.pow=Math.min(132,q);l.f=Math.sqrt(Math.max(1,q/132))}const p=spawnPt('lega');w.sx=p[0];w.sz=p[1];w.sea=p[2];w.at=S.time+WARN();w.mira=0;
  emit('La Lega è in marcia, assalto '+(l.n+1)+' di 3. Puntano al castello!','war',w.sx,w.sz);sfx('horn')}
{const S0=startWave;startWave=function(){const l=S.wave.kind==='lega',n0=S.foe.length;S0();if(!l)return;const A=alive();S.foe.slice(n0).forEach((u,i)=>{u.rk=u.k+'_'+(A.length?A[i%A.length]:i%3);rinforza(u,(1+.15*(S.gl.lg?.n||0))*(S.gl.lg?.f||1))})};
 const N0=nextWave;nextWave=function(){const l=S.wave.kind==='lega'&&S.gl?.lg;N0();if(!l||S.over)return;l.n++;cro('legav',l.n);if(l.n>2){S.gl.lg=null;gloVinci('pri')}else{l.at=S.time+YEAR*.55;emit('La Lega si ritira. Assalti respinti '+l.n+' su 3, tornerà fra pochi mesi.','good')}}}

// ---- vittoria
function gloVinci(v){const g=glo();if(g.w.includes(v))return;g.w.push(v);g.v=null;g.bk=null;g.li=null;g.fin=[v,Math.round(S.time)];cro('gloria',v);S.cheer=S.time+10;S.gold+=inG('obie',10000);albSegna();sfx('goal');Medaglie.dai({mag:'magnifico',pri:'machiavello',ban:'medici',pac:'paciere'}[v]);UI.finale(v)}

// ---- cronaca: [tempo, fatto, dettaglio]
const CRO={fond:()=>'I coloni sbarcano e fondano il porto.',vecchie:()=>'Le pagine più antiche sono andate perdute.',cast:l=>l<2?'Finito il mastio, cuore del borgo.':'Il castello cresce, ora è '+B.castle.lv[l-1].toLowerCase()+'.',pop:n=>'Il borgo conta '+n+' abitanti.',vin:n=>n===1?'Respinto il primo assalto.':'Respinti '+n+' assalti.',
 vas:i=>CITD[i].isl+' giura fedeltà come vassalla.',cade:i=>REALMS[i].n+' è caduto.',tal:k=>COURT[k].n+' entra a corte.',mer:t=>'Innalzata una meraviglia, '+B[t].n.toLowerCase()+'.',catt:()=>'Consacrata la cattedrale con la cupola.',pest:()=>'La pestilenza colpisce il borgo.',riv:()=>'Il popolo si ribella.',deb:()=>'Chiesto un prestito ai banchieri.',feudo:n=>n===1?'Fondato un secondo feudo.':'I feudi oltre il primo sono '+n+'.',
 all:i=>'Alleanza con '+REALMS[i].n+'.',cor:()=>'La corona riconosce la grandezza del casato.',via:v=>'Il casato sceglie la sua strada, '+VIE[v].n+'.',lega:()=>'Le potenze d’Italia si uniscono in una Lega nemica.',legav:n=>'La Lega è respinta, '+n+' su 3.',opera:l=>B.opera.lv[l]+', tappa conclusa.',gloria:v=>'Il casato raggiunge la gloria, '+VIE[v].n+'.',fine:()=>'Il casato cade.'};
const CRG=new Set(['gloria','lega','cor','cade','vas','mer','fine','opera']);
function cro(k,a){const L=S.cr||(S.cr=[]);L.push([Math.round(S.time),k,a??0]);if(L.length>140)L.splice(1,1)}
// ogni secondo confronta il borgo con l'ultima fotografia e annota le novità
function croFoto(){return{h:HL(),p:[100,250,500,1000].filter(n=>POP()>=n).length,w:[1,5,10,20,40,80].filter(n=>S.won>=n).length,v:(S.cit||[]).filter(q=>q.vas).map(q=>q.i),r:gloRiv().filter(i=>!S.rv[i]?.alive),t:[...S.court],m:MERAV.filter(t=>cnt(t)),c:cnt('chapel',2)?1:0,e:S.plague>0||S.illM?1:0,b:S.wv?.kind==='rebel'?1:0,d:S.ln?1:0,f:cnt('outpost'),a:[0,1,2].filter(i=>S.pact[i]===2),k:S.crown?1:0}}
function croSec(){if(!S.founded||S.tut||S.demo||S.over)return;const n=croFoto(),o=S.cm;S.cm=n;if(!o){if(!S.cr)cro(S.time>90?'vecchie':'fond');return}
  if(n.h>o.h)cro('cast',n.h);if(n.p>o.p)cro('pop',[100,250,500,1000][n.p-1]);if(n.w>o.w)cro('vin',[1,5,10,20,40,80][n.w-1]);for(const[k,c]of[['v','vas'],['r','cade'],['t','tal'],['m','mer'],['a','all']])for(const x of n[k])if(!o[k].includes(x))cro(c,x);
  if(n.c>o.c)cro('catt');if(n.e>o.e)cro('pest');if(n.b>o.b)cro('riv');if(n.d>o.d)cro('deb');if(n.f>o.f)cro('feudo',n.f);if(n.k>o.k)cro('cor');
  // chi resta sordo alla gloria viene avvisato una volta sola
  if(n.h>=4&&!glo().avv){S.gl.avv=1;emit('Il tuo nome corre per l’Italia: scegli la tua via della gloria dalla scheda del castello.','goal');UI.vie()}}
const croHtml=()=>`<ul class="crn">${(S.cr||[]).filter(c=>CRO[c[1]]).map(c=>`<li class="${CRG.has(c[1])?'g':''}"><b>Anno ${year(c[0])}</b>${CRO[c[1]](c[2])}</li>`).join('')}</ul>`;

// ---- punteggio e albo
const GLD={pace:.7,norm:1,hard:1.35,epic:1.8},TITOLI=[[0,'Castellano'],[700,'Podestà'],[1400,'Signore'],[2400,'Duca'],[3600,'Principe del Rinascimento'],[5200,'Il più grande d’Italia']];
function gloPunti(){const g=glo(),a=g.fin?g.fin[1]/YEAR:0,V=[['Prestigio',prestige(-1)],['Abitanti',POP()],['Assalti respinti',S.won*12],['Domini',vasN()*60+cadN()*120+cnt('outpost')*30],['Saperi e talenti',Object.keys(S.tech).length*5+S.court.length*20],['Tesoro',Math.min(600,Math.sqrt(Math.max(0,S.gold))*.6)],['Vie della gloria',g.w.length*700],['Rapidità',g.fin?Math.max(0,500-a*8):0]].map(v=>[v[0],Math.round(v[1])]),k=GLD[S.diff]||1;return{V,k,n:Math.round(V.reduce((s,v)=>s+v[1],0)*k)}}
const titolo=n=>TITOLI.filter(t=>n>=t[0]).pop()[1];
const Albo={let(){try{const v=JSON.parse(localStorage.getItem('bc_albo')||'[]');return Array.isArray(v)?v.filter(e=>e&&Number.isFinite(e.p)&&typeof e.n==='string'&&DIFF[e.d]):[]}catch(e){return[]}},
 metti(e){const L=this.let().filter(q=>q.g!==e.g);L.push(e);L.sort((a,b)=>b.p-a.p);try{localStorage.setItem('bc_albo',JSON.stringify(L.slice(0,60)))}catch(e){}}};
function albSegna(){if(!S||S.demo||S.tut||!S.founded||HL()<1&&!S.over)return;Albo.metti({g:S.gid||'',n:String(S.name).slice(0,40),d:S.diff,p:gloPunti().n,y:year(),w:glo().w.slice(),o:S.over?1:0,t:Date.now()})}

// ---- salvataggio
const gloPack=()=>({gl:S.gl||0,cr:S.cr||0,cm:S.cm||0});
function gloLoad(d){S.gl=null;S.cr=null;S.cm=null;const g=d.gl;if(g&&typeof g==='object'){const q=glo();q.v=VIE[g.v]?g.v:null;q.w=(Array.isArray(g.w)?g.w:[]).filter(k=>VIE[k]);q.op=+g.op||0;q.avv=g.avv?1:0;if(Array.isArray(g.fin)&&VIE[g.fin[0]]&&Number.isFinite(g.fin[1]))q.fin=g.fin;if(g.lg&&Number.isFinite(g.lg.n)&&Number.isFinite(g.lg.at))q.lg={n:clamp(g.lg.n|0,0,2),at:g.lg.at}}
  if(Array.isArray(d.cr))S.cr=d.cr.filter(c=>Array.isArray(c)&&Number.isFinite(c[0])&&croVale(c));const m=d.cm;if(m&&typeof m==='object'&&['v','r','t','m','a'].every(k=>Array.isArray(m[k])))S.cm=m}
let croVale=c=>{if(!Object.hasOwn(CRO,c[1]))return false;const a=c[2];return({vas:()=>!!CITD[a],cade:()=>!!REALMS[a],all:()=>!!REALMS[a],tal:()=>Object.hasOwn(COURT,a),mer:()=>MERAV.includes(a),via:()=>Object.hasOwn(VIE,a),gloria:()=>Object.hasOwn(VIE,a),opera:()=>a>=0&&a<4}[c[1]]||(()=>Number.isFinite(+a)))()};
{const S0=second;second=function(){S0();if(!S.founded||S.demo||S.tut)return;croSec();legaSec();if(Math.floor(S.time)%30===0)albSegna()}}

// ---- pagine
UI.vie=function(){const g=glo(),ap=gloAp();this.modal(`<h2>Le vie della gloria</h2><p>${ap?'Scegli come entrare nella storia. Puoi cambiare idea finché la prova finale non è cominciata.':'Si aprono quando il castello raggiunge il livello 4. Intanto puoi già vedere che cosa servirà.'}</p><div class="vie">${Object.keys(VIE).map(k=>{const v=VIE[k],on=g.v===k,ok=viaOk(k),w=g.w.includes(k),pr=!w&&v.on();
   return`<div class="via ${on?'on':''}" style="--vc:${v.c}"><div class="vh"><img src="${v.im()}" alt=""><div><h3>${v.n}</h3><small>${w?'Gloria raggiunta':v.m}</small></div></div><p>${v.d}</p>${v.f().map(r=>`<div class="vr ${r[1]>=r[2]?'si':''}"><i>${r[1]>=r[2]?'✓':'✗'}</i><span>${r[0]}${r[3]?`<br><small>${r[3]}</small>`:''}</span><b>${fm(r[1])} su ${fm(r[2])}</b></div>`).join('')}<div class="vp"><b>Prova finale, ${v.t}</b>${v.p}${on&&pr?`<br><b>${v.rg()}</b>`:''}</div>
   <div class="act">${w?'':!on?`<button class="pri" data-a="vsc" data-v="${k}" ${!ap||provaVia()&&provaVia()!==k?'disabled':''}>Scegli questa via</button>`:pr?v.ap?`<button class="pri" data-a="vap">${v.apT()}</button>`:'':`<button class="pri" data-a="vpr" ${ok&&!v.no?.()?'':'disabled'}>${v.bt}</button>${v.no?.()?`<small class="zn">${v.no()}</small>`:''}`}</div></div>`}).join('')}</div>
  <div class="act"><button data-a="vcr">Cronaca del casato</button><button data-a="alb">Albo d’oro</button><button data-a="mclose">Chiudi</button></div>`);$('modal').classList.add('wide','quattro')};
const punH=()=>{const p=gloPunti();return`<div class="gpt"><b>${p.n}</b><span>${titolo(p.n)}</span></div><div class="pvo">${p.V.filter(v=>v[1]).map(v=>`<div class="row"><span class="f">${v[0]}</span><b>${v[1]}</b></div>`).join('')}<div class="row"><span class="f">Difficoltà ${DIFF[S.diff].n.toLowerCase()}</span><b>×${String(p.k).replace('.',LANG==='it'?',':'.')}</b></div></div>`};
UI.cronaca=function(){this.modal(`<h2>Cronaca del casato</h2>${punH()}<h3>I fatti</h3>${croHtml()}<div class="act"><button data-a="alb">Albo d’oro</button><button class="pri" data-a="mclose">Chiudi</button></div>`);$('modal').classList.add('wide')};
UI.finale=function(v){SPD=0;this.modal(`${scnH({mag:'magnifico',pri:'principe',ban:'banchiere',pac:'paciere'}[v])}<h2>${VIE[v].fi[0]}</h2><p>${VIE[v].fi[1]} ${esc(S.name)} entra nella storia nell’anno ${year()}. Il tesoro cresce di 10.000 monete.</p>${punH()}<h3>I fatti</h3>${croHtml()}<div class="act"><button class="pri" data-a="vgo">Continua a regnare</button><button data-a="alb">Albo d’oro</button></div>`);$('modal').classList.add('wide')};
UI.albo=function(f){const L=Albo.let(),D=Object.keys(DIFF);if(f!==undefined)this.albF=f;const k=this.albF||'',R=L.filter(e=>!k||e.d===k).slice(0,20),io=PLAY&&S&&!S.demo?S.gid||'':null;this.modal(`<h2>Albo d’oro</h2><p>Le partite giocate su questo dispositivo, in ordine di punteggio.</p><div class="fdif">${['',...D].map(d=>`<button data-a="albf" data-v="${d}" class="${d===k?'pri':''}">${d?DIFF[d].n:'Tutte'}</button>`).join('')}</div>${R.map((e,i)=>`<div class="alb ${e.g===io?'io':''}"><i>${i+1}</i><span><b>${esc(e.n)}</b><small>${titolo(e.p)}, ${DIFF[e.d].n.toLowerCase()}, anno ${+e.y||0}${e.o?', caduto':''}${(e.w||[]).filter(w=>VIE[w]).map(w=>', '+VIE[w].n).join('')}</small></span><b>${e.p}</b></div>`).join('')||'<p>Ancora nessuna partita. Fonda un borgo e costruisci il castello per entrare nell’albo.</p>'}<div class="act"><button class="pri" data-a="mclose">Chiudi</button></div>`);$('modal').classList.add('wide')};
Object.assign(UI.acts,{vie(){sfx('click');UI.vie()},vcr(){sfx('click');UI.cronaca()},alb(){if(PLAY)albSegna();UI.albo('')},albf(d){UI.albo(d.v)},vgo(){UI.closeM();SPD=1;UI.top()},
 vsc(d){const g=glo();if(!VIE[d.v]||!gloAp()||provaVia()&&provaVia()!==d.v||g.w.includes(d.v))return;g.v=d.v;cro('via',d.v);sfx('goal');UI.vie();UI.goal()},
 vpr(){const g=glo();if(!g.v||!viaOk(g.v))return;if(VIE[g.v].no?.()||VIE[g.v].on())return;UI.closeM();VIE[g.v].go();UI.goal()},vap(){const g=glo();if(g.v&&VIE[g.v].on())VIE[g.v].ap?.()}});
// riquadro della missione: la via scelta prende il posto degli incarichi; finiti gli incarichi invita a scegliere
{const G0=UI.goal;UI.goal=function(){const g=S.gl,v=g?.v&&!S.demo?VIE[g.v]:null;if(!v){G0.call(this);if(!GOALS[S.goal]&&gloAp()&&g&&g.w.length<Object.keys(VIE).length){const e=$('goal');e.classList.remove('hid');e.classList.toggle('min',this.gMin());this.set('goal',gTesta('Le vie della gloria','')+'<p>Gli incarichi sono finiti. Ora scegli come entrare nella storia.</p><button class="pri gvb" data-a="vie">Scegli la tua via</button>')}return}
  const e=$('goal'),L=v.f(),pr=v.on(),c=pr?clamp(v.pc(),0,1):viaPc(g.v),ur=pr&&v.ur?.();e.classList.remove('hid');e.classList.toggle('min',this.gMin());
  this.set('goal',gTesta(v.n,Math.floor(c*100)+'%')+(pr?`<p>${v.st()}</p>`:L.map(r=>`<div class="vr ${r[1]>=r[2]?'si':''}"><i>${r[1]>=r[2]?'✓':'✗'}</i><span>${r[0]}</span><b>${fm(r[1])} su ${fm(r[2])}</b></div>`).join(''))+pc(c)+`<button class="${!pr&&viaOk(g.v)||ur?'pri ':''}gvb" data-a="${ur?'vap':'vie'}">${ur?v.apT():!pr&&viaOk(g.v)?'Comincia la prova finale':'Vedi la tua via'}</button>`)}}
const gTesta=(n,p)=>`<div class="gh" role="button" aria-label="Apri o chiudi la missione"><svg class="gf" viewBox="0 0 24 24" aria-hidden="true"><path class="p" d="M4 18l-1-11 5 4 4-7 4 7 5-4-1 11z"/></svg><h3>${n}</h3><em>${p}</em><svg class="gc2" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7"/></svg></div>`;
// dalla scheda del castello, dal menu, dalle medaglie e dalle schermate di fine partita
{const P0=UI.p_b;UI.p_b=function(){const h=P0.call(this),b=this.sel;if(!b||b.o||S.demo||S.tut||!S.founded)return h;if(b.t==='castle'&&b.grow>=1)return h+`<h3>Gloria</h3><p>${gloAp()?S.gl?.v?'Stai seguendo una via, '+VIE[S.gl.v].n+'.':'Il casato può scegliere la sua via.':'Al livello 4 si aprono le vie della gloria, il traguardo della partita.'}</p><div class="act"><button class="${gloAp()&&!S.gl?.v?'pri':''}" data-a="vie">Le vie della gloria</button></div>`;return h};
 const M0=UI.menu;UI.menu=function(){M0.call(this);if(!PLAY||S.demo||S.tut||!S.founded)return;const b=$('modal').querySelector('[data-a="gui"]');if(b){const t=document.createElement('button');t.dataset.a='vie';t.innerHTML=mico('flag')+'<b>Le vie della gloria</b>';b.before(t)}};
 const D0=UI.medaglie;UI.medaglie=function(){D0.call(this);const a=$('modal').querySelector('.act:last-child');if(a){const t=document.createElement('button');t.dataset.a='alb';t.textContent='Albo d’oro';a.append(t)}};
 const E0=UI.end;UI.end=function(w){if(!w&&!S.demo&&!S.tut){cro('fine');albSegna()}E0.call(this,w);if(S.demo||S.tut)return;const a=$('modal').querySelector('.act:last-child');if(!a)return;if(!w)a.insertAdjacentHTML('beforebegin',punH());const t=document.createElement('button');t.dataset.a=w?'vie':'vcr';t.textContent=w?'Le vie della gloria':'Cronaca del casato';a.append(t)}}
MED.push(['magnifico','Il Magnifico','Completa la Grande Opera.'],['machiavello','Il Principe della gloria','Spezza la Lega contro di te.']);btnMed();
