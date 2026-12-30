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
const scCos=(t,n,d,o={})=>({n,k:()=>haB(t)?'':t,d:()=>haB(t)?"Labourers bring materials from the port, then the builders arrive. Press 4× to speed things up.":!unlocked(t)?"Current works must finish first. You can raise the speed with the buttons at the top.":d,q:()=>haB(t)?'#spd [data-v="4"]:not(.on)':perB(t)(),f:()=>scHa(t),...o});
const scPan=p=>()=>UI.panel===p?null:vedi($('rail').querySelector(`[data-p=${p}]`))?`#rail [data-p=${p}]`:`#quick [data-p=${p}]`;
// chiude schede e selezioni che coprirebbero la mappa
function scLibera(){UI.panel=null;UI.sel=null;UI.ship=null;UI.side(1);UI.rail()}
const Scuola={passi:[
 {n:"Welcome to Isola Nuova",d:"Here you learn to found a town and defend it. One card at a time tells you what to press, and the golden frame on the map shows where to build. It takes about ten minutes.",b:"Let’s begin"},
 {n:"Look around",d:()=>UI.touch||UI.mob?"Drag with one finger to move the view, pinch with two to zoom.":"Drag with the mouse or use WASD to move the view, and the wheel to zoom.",in(){this.c=[CAM.x,CAM.z,CAM.d]},f(){return Math.hypot(CAM.x-this.c[0],CAM.z-this.c[1])>4||Math.abs(CAM.d-this.c[2])>3}},
 {n:"Found the port",k:'port',d:()=>UI.mode==='port'?"Move the outline onto the golden frame and place it. The port takes in the settlers and the ship’s goods.":"The ship is already off the bay. Press “Found the port”.",in(){if(!S.founded){UI.selShip(S.fl[0]);const q=scPosto('port');if(q){CAM.x=q[0]+1.5;CAM.z=q[1]+1.5;CAM.d=26}}},q:()=>UI.mode?null:'#side [data-v="found"]',f:()=>S.founded},
 {n:"Lay a road",k:'road',d:"Every building must be linked to the port. Open “Roads and ports”, choose the dirt road and drag it along the golden tiles, at least six.",q:perB('road'),in(){this.c=strade();scLibera()},f(){return strade()>=this.c+6}},
 scCos('castle',"Build the castle","It is the heart of the town and guards the treasury. Open “Town”, choose the castle and place it beside the road."),
 scCos('market',"The market","Houses can only be built around a market. Place it along the road: the golden area on the ground shows where they will go."),
 {n:"A roof for the settlers",k:()=>haB('house')<3?'house':'',d:()=>"Houses bring people, and people work and pay taxes. Place three along the road, inside the market’s golden area: you have "+Math.min(3,haB('house'))+'.',q:perB('house'),f:()=>haB('house')>=3},
 scCos('fisher',"Fish for everyone","The fisher’s hut sits across the shoreline. You find it in “Food”, and it is enough to feed the first settlers."),
 scCos('lumber',"The woodcutter","Almost everything needs wood. Put the hut beside the forest, the more trees around it the better it works."),
 {n:"Watch your budget",d:"Income is green, expenses are red. Tap the coins at the top to open the budget.",q:'.bilb',f:()=>UI.panel==='bil'},
 scCos('barracks',"The barracks","The castle lets you recruit militiamen, the barracks adds pikemen. You find it in the “Army” tab.",{in:()=>scLibera()}),
 {n:"Recruit your first soldiers",d:()=>"Open “Troops” and recruit five soldiers, militiamen or pikemen. Each soldier is one worker fewer. Ready: "+Math.min(5,scVivi())+'.',in(){S.gold=Math.max(S.gold,900);for(const[r,v]of[['wood',40],['bread',60],['planks',40],['stone',20]])S.st[r]=Math.max(S.st[r]||0,v);S.camp=Math.max(S.camp||0,8)},q:()=>UI.panel==='war'?(S.b.some(b=>b.q?.length)&&scVivi()+S.b.reduce((a,b)=>a+(b.q?.length||0),0)>=5?null:'#side [data-a="rec"]:not([disabled])'):scPan('war')(),f:()=>scVivi()>=5},
 {n:"Raise a tower",k:()=>haB('tower')?'':'tower',d:()=>haB('tower')?"The tower is being built. It shoots at approaching enemies by itself.":"A tower shoots at nearby enemies by itself. You find it in “Defence”, build it beside the castle.",q:()=>haB('tower')?'#spd [data-v="4"]:not(.on)':perB('tower')(),f:()=>scHa('tower')},
 {n:"Command your soldiers",d:()=>S.sel.length?(UI.touch||UI.mob?"Now tap the ground":"Now right-click the ground")+" to march them there.":"Tap the battalion at the bottom left to select it.",in(){scLibera();if(UI.mode)UI.setMode(null)},q:()=>S.sel.length||UI.panel?null:'#sqs .sqb',f:()=>S.sel.length>0&&S.u.some(u=>!u.dead&&S.sel.includes(u)&&(Math.hypot((u.gx??u.x)-u.x,(u.gz??u.z)-u.z)>1.5))},
 {n:"Repel the marauders",d:()=>S.wv?"The marauders are on the island. Select your soldiers and point at the enemies to attack. The castle and the tower will help.":"The lookouts have spotted marauders in the woods. Keep your soldiers near the castle, they will be here in moments.",in(){if(S.won)return;scAssalto()},q:()=>S.wv&&!S.sel.length?'#sqs .sqb':null,f:()=>S.won>0&&!S.wv}],
 on:0,
 inizia(){busy("Preparing the tutorial island…",()=>{saveGame.w=0;begin({gid:'',seed:1450,name:'Isola Nuova',fz:TF,diff:'pace',nr:0,ban:FAZ[TF].b,map:'tut'});S.tut=1;this.quiete();S.gold=4200;for(const[r,v]of[['planks',150],['stone',80],['wood',70],['tools',30],['bread',120],['fish',80]])S.st[r]=Math.max(S.st[r]||0,v);startPlay();CAM.d=30;UI.selShip(S.fl[0]);Tut.passi=this.passi;Tut.vai(0)})},
 // niente imprevisti: pestilenze, accampamenti, pirati e attacchi restano fuori dalla lezione
 quiete(){S.evAt=S.cmpT=S.mrT=S.exT=1e12;S.cmp=S.cmp||[];S.pir=[];S.plague=0;if(!S.wv&&Tut.passi[Tut.i]?.n!=='Respingi i predoni')S.wave.at=1e12},
 fine(vinto){Tut.i=-1;document.body.classList.remove('tu');$('tut')?.classList.add('hid');$('tutr')?.classList.add('hid');if(!vinto){showTitle();return}
  try{localStorage.setItem('bc_tut','fatto')}catch(e){}window.Medaglie&&Medaglie.dai('allievo');UI.modal(`<h2>The island is safe</h2><p>You founded a town, fed it and repelled the first attack. Real games bring rival kingdoms, trade routes and cities to conquer.</p><div class="act"><button class="pri" data-a="scn">New game</button><button data-a="sct">Title screen</button></div>`);SPD=0}};
function scAssalto(){const w=S.wave;w.n=0;w.kind=null;planWave();w.kind='bandit';w.realm=-1;w.trib=0;w.pow=5;w.mira=0;const p=spawnPt('bandit');w.sx=p[0];w.sz=p[1];w.sea=p[2];w.at=S.time+14;emit("Lookouts: marauders approaching!",'war',w.sx,w.sz);sfx('horn')}
const PASSI0=Tut.passi;
{const S0=startPlay;startPlay=function(){if(!S.tut)Tut.passi=PASSI0;document.body.classList.toggle('scu',!!S.tut);S0()};
 const V0=Tut.vai;Tut.vai=function(i){if(S.tut&&i>=this.passi.length)return Scuola.fine(1);if(!S.tut)return V0.call(this,i);const st=this.st;this.st=()=>null;try{if(i<this.i&&i===2&&S.founded)i=1;V0.call(this,Math.max(0,i))}finally{this.st=st}const t=scTipo(),q=t&&t!=='port'?scPosto(t):null;if(q){const s=scr(q[0]+q[2]/2,hAt(q[0],q[1]),q[1]+q[3]/2);if(!s||s[0]<VW*.3||s[0]>VW*.7||s[1]<VH*.3||s[1]>VH*.65){CAM.x=q[0]+q[2]/2;CAM.z=q[1]+q[3]/2}}};
 const F0=Tut.fine;Tut.fine=function(){return S.tut?Scuola.fine(0):F0.call(this)};
 const T0=Tut.tick;Tut.tick=function(){if(S&&S.tut&&PLAY){Scuola.quiete();if(this.i>=0&&this.i<3&&S.founded&&HL())this.vai(4)}T0.call(this)};
 const G0=saveGame;saveGame=function(f){return S&&S.tut?'':G0(f)};
 // nella lezione il castello non si perde: i predoni si ritirano e si riprova
 const L0=lose;lose=function(){if(!S.tut)return L0()};
 const M0=UI.menu;UI.menu=function(){M0.call(this);if(!S.tut)return;const m=$('modal');m.querySelector('[data-a="saves"]')?.remove();m.querySelector('[data-a="tutv"]')?.remove();const p=m.querySelector('h2+p');if(p)p.textContent="You are in the tutorial. This game is not saved, and your own games stay safe.";const n=m.querySelector('[data-a="new"] b');if(n)n.textContent="Leave the tutorial"}}
UI.acts.scn=()=>{UI.closeM();showTitle();$('tgo').onclick()};UI.acts.sct=()=>{UI.closeM();showTitle()};
$('ttut').onclick=()=>Scuola.inizia();
