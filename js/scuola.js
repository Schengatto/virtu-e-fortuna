'use strict';
// PARTITA TUTORIAL: un'isola disegnata apposta, dal primo approdo alla prima battaglia. Non tocca i salvataggi del giocatore.
const ScM={t:'',s:0,c:null};
// casella consigliata per ogni edificio: la più vicina al centro del borgo che rispetta le regole
function scPosto(t){if(ScM.t===t&&ScM.n===S.b.length&&ScM.r===strade())return ScM.c;ScM.t=t;ScM.n=S.b.length;ScM.r=strade();ScM.c=null;const P0=S.b.find(b=>b.t==='port'),K=S.b.find(b=>b.t==='castle');
  if(t==='port'){const s=S.fl[0];let m=1e9;const y=bayOf(0);for(let z=y[1]-14;z<y[1]+14;z++)for(let x=y[0]-14;x<y[0]+14;x++)for(let r=0;r<4;r++){const d=Math.hypot(x+1.5-y[0],z+1.5-y[1]);if(d>=m||canPlace('port',x,z,r))continue;m=d;ScM.c=[x,z,3,3]}return ScM.c}
  if(!P0)return null;
  if(t==='road'){const L=[];const e=edgeRoad(P0);let x,z;const D=[W.I[0].wx-bcx(P0),W.I[0].wz-bcz(P0)],v=Math.abs(D[0])>Math.abs(D[1])?[Math.sign(D[0]),0]:[0,Math.sign(D[1])];x=Math.floor(bcx(P0))+v[0]*2;z=Math.floor(bcz(P0))+v[1]*2;for(let i=0;i<10;i++,x+=v[0],z+=v[1])if(inb(x,z)&&!W.occ[ix(x,z)]&&W.T[ix(x,z)]&&W.T[ix(x,z)]!==2)L.push([x,z]);else if(L.length)break;if(L.length)ScM.c=[L[0][0],L[0][1],1,1,L];return ScM.c}
  const c=t==='fisher'?P0:K&&t!=='castle'?K:P0,cx=bcx(c),cz=bcz(c),[w,h]=B[t].s;let m=1e9;
  const st=(x,z)=>{for(let i=0;i<w;i++)if(W.road[ix(x+i,z+h)]||W.road[ix(x+i,z-1)])return 1;for(let j=0;j<h;j++)if(W.road[ix(x+w,z+j)]||W.road[ix(x-1,z+j)])return 1;return 0};
  for(const forte of[1,0]){for(let z=Math.max(3,Math.floor(cz)-22);z<Math.min(N-4,cz+22);z++)for(let x=Math.max(3,Math.floor(cx)-22);x<Math.min(N-4,cx+22);x++){let d=Math.hypot(x+w/2-cx,z+h/2-cz);if(t==='lumber'){let a=0;for(let j=-5;j<7;j++)for(let i=-5;i<7;i++)if(W.tree[ix(x+i,z+j)])a++;d+=Math.max(0,26-a)*1.5}if(d>=m)continue;if(forte&&t!=='fisher'&&t!=='tower'&&t!=='lumber'&&!st(x,z))continue;if(canPlace(t,x,z,0))continue;m=d;ScM.c=[x,z,w,h]}if(ScM.c)break}
  return ScM.c}
const scTipo=()=>{const p=Tut.i>=0&&S&&S.tut?Tut.passi[Tut.i]:null;return p&&p.k?(typeof p.k==='function'?p.k():p.k):''};
// riquadro dorato e freccia sulla casella consigliata
{const D0=drawTags;drawTags=function(c){D0(c);if(!S.tut||!PLAY)return;const t=scTipo();if(!t)return;const q=scPosto(t);if(!q)return;const y=(x,z)=>Math.max(0,hAt(x,z))+.06,T=performance.now()/1000,L=q[4]||[[q[0],q[1]]],w=q[2],h=q[3];c.save();c.lineJoin='round';
  for(const[x,z]of L){const A=[[x,z],[x+w,z],[x+w,z+h],[x,z+h]].map(p=>scr(p[0],y(...p),p[1]));if(A.some(a=>!a))continue;c.beginPath();A.forEach((a,i)=>c[i?'lineTo':'moveTo'](a[0],a[1]));c.closePath();c.fillStyle=`rgba(255,214,96,${.26+.12*Math.sin(T*4)})`;c.fill();c.lineWidth=5;c.strokeStyle='#3a2210';c.stroke();c.lineWidth=2.5;c.strokeStyle='#ffe08a';c.stroke()}
  const s=scr(q[0]+w/2,y(q[0]+w/2,q[1]+h/2)+.5,q[1]+h/2);if(s){const Y=s[1]-14-Math.abs(Math.sin(T*3))*12;c.beginPath();c.moveTo(s[0],Y);c.lineTo(s[0]-15,Y-20);c.lineTo(s[0]-6,Y-20);c.lineTo(s[0]-6,Y-42);c.lineTo(s[0]+6,Y-42);c.lineTo(s[0]+6,Y-20);c.lineTo(s[0]+15,Y-20);c.closePath();c.fillStyle='#ffd35a';c.fill();c.lineWidth=2.5;c.strokeStyle='#3a2210';c.stroke()}
  c.restore()}}
const scHa=t=>S.b.some(b=>b.t===t&&!(b.site&&!b.site.up)&&b.grow>=1),scVivi=()=>S.u.filter(u=>!u.dead&&!u.ally).length;
// posa e attesa dei lavori: prima dice dove costruire, poi cosa sta succedendo
const scCos=(t,n,d,o={})=>({n,k:()=>haB(t)?'':t,d:()=>haB(t)?'I manovali portano i materiali dal porto e poi arrivano i costruttori. Se vuoi fare prima premi 4×.':!unlocked(t)?'Prima devono finire i lavori in corso. Puoi alzare la velocità dai pulsanti in alto.':d,q:()=>haB(t)?'#spd [data-v="4"]:not(.on)':perB(t)(),f:()=>scHa(t),...o});
const scPan=p=>()=>UI.panel===p?null:vedi($('rail').querySelector(`[data-p=${p}]`))?`#rail [data-p=${p}]`:`#quick [data-p=${p}]`;
// chiude schede e selezioni che coprirebbero la mappa
function scLibera(){UI.panel=null;UI.sel=null;UI.ship=null;UI.side(1);UI.rail()}
const Scuola={passi:[
 {n:'Benvenuto a Isola Nuova',d:'Qui impari a fondare un borgo e a difenderlo. Una scheda alla volta ti dice cosa premere, il riquadro dorato sulla mappa mostra dove costruire. Bastano dieci minuti.',b:'Cominciamo'},
 {n:'Guardati intorno',d:()=>UI.touch||UI.mob?'Trascina con un dito per spostare la vista, avvicina o allontana due dita per lo zoom.':'Trascina con il mouse o usa WASD per spostare la vista, la rotella per lo zoom.',in(){this.c=[CAM.x,CAM.z,CAM.d]},f(){return Math.hypot(CAM.x-this.c[0],CAM.z-this.c[1])>4||Math.abs(CAM.d-this.c[2])>3}},
 {n:'Fonda il porto',k:'port',d:()=>UI.mode==='port'?'Porta la sagoma sul riquadro dorato e posala. Il porto accoglie i coloni e le merci della nave.':'La nave è già davanti alla baia. Premi «Fonda il porto».',in(){if(!S.founded){UI.selShip(S.fl[0]);const q=scPosto('port');if(q){CAM.x=q[0]+1.5;CAM.z=q[1]+1.5;CAM.d=26}}},q:()=>UI.mode?null:'#side [data-v="found"]',f:()=>S.founded},
 {n:'Traccia una strada',k:'road',d:'Ogni edificio va collegato al porto. Apri «Strade e porti», scegli la strada sterrata e trascinala lungo le caselle dorate, almeno sei.',q:perB('road'),in(){this.c=strade();scLibera()},f(){return strade()>=this.c+6}},
 scCos('castle','Costruisci il castello','È il cuore del borgo e custodisce il tesoro. Apri «Borgo», scegli il castello e posalo accanto alla strada.'),
 scCos('market','Il mercato','Le case si possono costruire solo intorno a un mercato. Posalo lungo la strada: la zona dorata sul terreno mostra dove andranno.'),
 {n:'Un tetto per i coloni',k:()=>haB('house')<3?'house':'',d:()=>'Le case portano abitanti, e gli abitanti lavorano e pagano le tasse. Posane tre lungo la strada, dentro la zona dorata del mercato: ne hai '+Math.min(3,haB('house'))+'.',q:perB('house'),f:()=>haB('house')>=3},
 scCos('fisher','Il pesce per tutti','Il capanno del pescatore sta a cavallo della riva. Lo trovi in «Cibo» e basta a sfamare i primi coloni.'),
 scCos('lumber','Il boscaiolo','Il legno serve per quasi tutto. Metti il capanno accanto al bosco, più alberi ha intorno e meglio lavora.'),
 {n:'Tieni d’occhio i conti',d:'In verde le entrate, in rosso le spese. Tocca le monete in alto per aprire il bilancio.',q:'.bilb',f:()=>UI.panel==='bil'},
 scCos('barracks','La caserma','Con il castello puoi arruolare miliziani, con la caserma anche i picchieri. La trovi nella scheda «Esercito».',{in:()=>scLibera()}),
 {n:'Arruola i primi soldati',d:()=>'Apri «Truppe» e arruola cinque soldati tra miliziani e picchieri. Ogni soldato è un lavoratore in meno. Pronti: '+Math.min(5,scVivi())+'.',in(){S.gold=Math.max(S.gold,900);for(const[r,v]of[['wood',40],['bread',60],['planks',40],['stone',20]])S.st[r]=Math.max(S.st[r]||0,v);S.camp=Math.max(S.camp||0,8)},q:()=>UI.panel==='war'?(S.b.some(b=>b.q?.length)&&scVivi()+S.b.reduce((a,b)=>a+(b.q?.length||0),0)>=5?null:'#side [data-a="rec"]:not([disabled])'):scPan('war')(),f:()=>scVivi()>=5},
 {n:'Alza una torre',k:()=>haB('tower')?'':'tower',d:()=>haB('tower')?'La torre è in costruzione. Da sola tira sui nemici che si avvicinano.':'Una torre tira da sola sui nemici vicini. La trovi in «Difesa», costruiscila accanto al castello.',q:()=>haB('tower')?'#spd [data-v="4"]:not(.on)':perB('tower')(),f:()=>scHa('tower')},
 {n:'Comanda i tuoi soldati',d:()=>S.sel.length?(UI.touch||UI.mob?'Ora tocca il terreno':'Ora fai clic destro sul terreno')+' per farli marciare fin lì.':'Tocca il battaglione in basso a sinistra per selezionarlo.',in(){scLibera();if(UI.mode)UI.setMode(null)},q:()=>S.sel.length||UI.panel?null:'#sqs .sqb',f:()=>S.sel.length>0&&S.u.some(u=>!u.dead&&S.sel.includes(u)&&(Math.hypot((u.gx??u.x)-u.x,(u.gz??u.z)-u.z)>1.5))},
 {n:'Respingi i predoni',d:()=>S.wv?'I predoni sono sull’isola. Seleziona i soldati e indica i nemici per attaccarli: castello e torre ti danno una mano.':'Le vedette hanno visto dei predoni nel bosco. Tieni i soldati vicino al castello, arrivano tra pochi istanti.',in(){if(S.won)return;scAssalto()},q:()=>S.wv&&!S.sel.length?'#sqs .sqb':null,f:()=>S.won>0&&!S.wv}],
 on:0,
 inizia(){busy('Si prepara l’isola del tutorial…',()=>{saveGame.w=0;begin({gid:'',seed:1450,name:'Isola Nuova',fz:TF,diff:'pace',nr:0,ban:FAZ[TF].b,map:'tut'});S.tut=1;this.quiete();S.gold=4200;for(const[r,v]of[['planks',150],['stone',80],['wood',70],['tools',30],['bread',120],['fish',80]])S.st[r]=Math.max(S.st[r]||0,v);startPlay();CAM.d=30;UI.selShip(S.fl[0]);Tut.passi=this.passi;Tut.vai(0)})},
 // niente imprevisti: pestilenze, accampamenti, pirati e attacchi restano fuori dalla lezione
 quiete(){S.evAt=S.cmpT=S.mrT=S.exT=1e12;S.cmp=S.cmp||[];S.pir=[];S.plague=0;if(!S.wv&&Tut.passi[Tut.i]?.n!=='Respingi i predoni')S.wave.at=1e12},
 fine(vinto){Tut.i=-1;document.body.classList.remove('tu');$('tut')?.classList.add('hid');$('tutr')?.classList.add('hid');if(!vinto){showTitle();return}
  try{localStorage.setItem('bc_tut','fatto')}catch(e){}window.Medaglie&&Medaglie.dai('allievo');UI.modal(`<h2>L’isola è salva</h2><p>Hai fondato un borgo, l’hai nutrito e hai respinto il primo attacco. Nelle partite vere troverai regni rivali, rotte commerciali e città da conquistare.</p><div class="act"><button class="pri" data-a="scn">Nuova partita</button><button data-a="sct">Schermata iniziale</button></div>`);SPD=0}};
function scAssalto(){const w=S.wave;w.n=0;w.kind=null;planWave();w.kind='bandit';w.realm=-1;w.trib=0;w.pow=5;w.mira=0;const p=spawnPt('bandit');w.sx=p[0];w.sz=p[1];w.sea=p[2];w.at=S.time+14;emit('Le vedette: predoni in arrivo!','war',w.sx,w.sz);sfx('horn')}
const PASSI0=Tut.passi;
{const S0=startPlay;startPlay=function(){if(!S.tut)Tut.passi=PASSI0;document.body.classList.toggle('scu',!!S.tut);S0()};
 const V0=Tut.vai;Tut.vai=function(i){if(S.tut&&i>=this.passi.length)return Scuola.fine(1);if(!S.tut)return V0.call(this,i);const st=this.st;this.st=()=>null;try{if(i<this.i&&i===2&&S.founded)i=1;V0.call(this,Math.max(0,i))}finally{this.st=st}const t=scTipo(),q=t&&t!=='port'?scPosto(t):null;if(q){const s=scr(q[0]+q[2]/2,hAt(q[0],q[1]),q[1]+q[3]/2);if(!s||s[0]<VW*.3||s[0]>VW*.7||s[1]<VH*.3||s[1]>VH*.65){CAM.x=q[0]+q[2]/2;CAM.z=q[1]+q[3]/2}}};
 const F0=Tut.fine;Tut.fine=function(){return S.tut?Scuola.fine(0):F0.call(this)};
 const T0=Tut.tick;Tut.tick=function(){if(S&&S.tut&&PLAY){Scuola.quiete();if(this.i>=0&&this.i<3&&S.founded&&HL())this.vai(4)}T0.call(this)};
 const G0=saveGame;saveGame=function(f){return S&&S.tut?'':G0(f)};
 // nella lezione il castello non si perde: i predoni si ritirano e si riprova
 const L0=lose;lose=function(){if(!S.tut)return L0()};
 const M0=UI.menu;UI.menu=function(){M0.call(this);if(!S.tut)return;const m=$('modal');m.querySelector('[data-a="saves"]')?.remove();m.querySelector('[data-a="tutv"]')?.remove();const p=m.querySelector('h2+p');if(p)p.textContent='Sei nel tutorial. Questa partita non viene salvata e le tue restano al sicuro.';const n=m.querySelector('[data-a="new"] b');if(n)n.textContent='Esci dal tutorial'}}
UI.acts.scn=()=>{UI.closeM();showTitle();$('tgo').onclick()};UI.acts.sct=()=>{UI.closeM();showTitle()};
$('ttut').onclick=()=>Scuola.inizia();
