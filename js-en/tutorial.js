// ---- barra degli edifici: mostra solo ciò che si può costruire adesso
const dispOn=()=>{if(UI.dsp===undefined){let v='';try{v=localStorage.getItem('bc_disp')}catch(e){}UI.dsp=v==='1'?1:0}return UI.dsp};
const costruibile=t=>(t!=='bridge'||IT())&&unlocked(t)&&!(B[t].uniq&&S.b.some(b=>b.t===t));
const tabVivi=()=>CATS.filter(c=>c[3].some(costruibile)).map(c=>c[0]);
{const T0=UI.tabs,C0=UI.cards;
 UI.tabs=function(){const f=dispOn()&&!S.demo,L=f?tabVivi():null;if(f&&L.length&&!L.includes(this.tab)){this.tab=L[0];C0.call(this)}T0.call(this);const e=$('tabs');if(f)for(const b of e.querySelectorAll('[data-c]'))b.classList.toggle('hid',!L.includes(b.dataset.c));let q=e.querySelector('.dsp');if(!q){q=document.createElement('button');q.className='dsp';q.dataset.a='disp';q.innerHTML="<i></i><span>Available only</span>";e.prepend(q)}q.classList.toggle('on',!!dispOn());q.setAttribute('aria-pressed',dispOn()?'true':'false');q.title=dispOn()?"Show locked buildings too":"Hide buildings you cannot build yet"};
 UI.cards=function(){C0.call(this);if(!dispOn()||S.demo)return;for(const c of $('cards').children)c.dataset.t&&c.classList.toggle('hid',!costruibile(c.dataset.t)&&this.mode!==c.dataset.t);const v=[...$('cards').children].some(c=>c.dataset.t&&!c.classList.contains('hid'));let m=$('cards').querySelector('.vuo');if(v)m?.remove();else if(!m){m=document.createElement('p');m.className='vuo';m.textContent="Nothing to build for now: wait for work to finish, or show locked buildings too.";$('cards').append(m)}};
 UI.acts.disp=function(){UI.dsp=dispOn()?0:1;try{localStorage.setItem('bc_disp',UI.dsp)}catch(e){}sfx('click');UI.tabs();UI.cards();$('tabs').scrollLeft=0;$('cards').scrollLeft=0}}
// ---- tutorial: una scheda alla volta, si può saltare quando si vuole
const vedi=e=>{if(!e)return null;const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&r.right>4&&r.left<innerWidth-4&&r.bottom>4&&r.top<innerHeight-4&&getComputedStyle(e).visibility!=='hidden'?r:null};
const strade=()=>{let n=0;for(let i=0;i<N*N;i++)if(W.road[i]&&own1(i))n++;return n},haB=t=>S.b.filter(b=>b.t===t).length;
// dove guardare per costruire un edificio: la sua carta, la scheda che lo contiene o il pulsante Edifici del telefono
const perB=t=>()=>UI.mode===t||!unlocked(t)?null:$('cards').querySelector(`[data-t="${t}"]`)&&vedi($('cards').querySelector(`[data-t="${t}"]`))?`#cards [data-t="${t}"]`:vedi($('tabs').querySelector(`[data-c="${CATS.find(c=>c[3].includes(t))[0]}"]`))?`#tabs [data-c="${CATS.find(c=>c[3].includes(t))[0]}"]`:'#rail [data-a="bld"]';
// finché i lavori in corso non sbloccano l'edificio, la scheda dice di aspettare
const atte=(t,d)=>()=>unlocked(t)?d:"Work in progress has to finish first: follow it on the map, or raise the speed at the top. Still needed: "+reqs(t).join(', ')+'.';
const Tut={i:-1,m:0,passi:[
 {n:"Welcome, my lord",d:"Learn to found your town in a few steps. You can skip the tutorial and reopen it from the menu at any time.",b:"Let’s begin"},
 {n:"Look around",d:()=>UI.touch||UI.mob?"Drag with one finger to move the view, pinch with two to zoom.":"Drag with the mouse or use WASD to move the view, and the wheel to zoom.",in(){this.c=[CAM.x,CAM.z,CAM.d]},f(){return Math.hypot(CAM.x-this.c[0],CAM.z-this.c[1])>5||Math.abs(CAM.d-this.c[2])>3}},
 {n:"Choose your landing",d:"Tap the sea to sail close to a coast. Then press “Found the port” and place it on the shore.",q:()=>UI.mode?null:'#side [data-v="found"]',f:()=>S.founded},
 {n:"Lay a road",d:atte('road',"Every building must be connected. Open “Roads and ports”, pick the dirt road and drag it inland from the port: at least 6 tiles."),q:perB('road'),in(){this.c=strade()},f(){return strade()>=this.c+6}},
 {n:"The town hall",d:atte('hall',"It is the heart of the town: nothing else can be built without it. Place it beside the road."),q:perB('hall'),f:()=>haB('hall')},
 {n:"A roof for the settlers",d:atte('house',"Place 3 houses along the road. Builders and labourers do the rest: to go faster, raise the speed at the top."),q:perB('house'),f:()=>haB('house')>=3},
 {n:"Food and market",d:atte('market',"A fisherman’s hut on the shore feeds everyone, and houses need a market to grow. Build both."),q:()=>haB('fisher')?perB('market')():perB('fisher')(),f:()=>haB('fisher')&&haB('market')},
 {n:"Timber and planks",d:atte('lumber',"The woodcutter goes near a forest: timber unlocks the sawmill, and planks build almost everything."),q:perB('lumber'),f:()=>haB('lumber')},
 {n:"Watch your budget",d:"Income is green, expenses are red. Tap the coins to open the budget.",q:'.bilb',f:()=>UI.panel==='bil'},
 {n:"A school to grow",d:"A school makes knowledge points, which unlock 80 discoveries in the Science tab. A red dot tells you when you can spend them.",q:()=>vedi($('rail').querySelector('[data-p=sap]'))?'#rail [data-p=sap]':'#quick [data-p=sap]',b:"Next"},
 {n:"Prepare your defences",d:"You have three years of peace. Build a castle, towers and soldiers: every enemy heads for the castle, and if it falls the game is lost.",b:"Next"},
 {n:"Good luck",d:"From here the missions at the top left guide you. If the building bar feels crowded, turn on “Available only”.",q:'#tabs .dsp',b:"Done"}],
 st(v){try{if(v===undefined)return localStorage.getItem('bc_tut');localStorage.setItem('bc_tut',v)}catch(e){return null}},
 el(){let e=$('tut');if(!e){e=document.createElement('div');e.id='tut';e.className='pan hid';e.setAttribute('role','dialog');e.setAttribute('aria-label','Tutorial');document.body.append(e);const r=document.createElement('div');r.id='tutr';r.className='hid';document.body.append(r)}return e},
 vai(i){this.i=i;const p=this.passi[i];if(!p)return this.fine();p.in?.();this.st(S.gid+':'+i);document.body.classList.add('tu');this.m=0;this.draw();this.pulse()},
 draw(){const e=this.el(),p=this.passi[this.i],n=this.passi.length;e.classList.remove('hid');e.innerHTML=`<div class="th1"><small>Tutorial ${this.i+1} of ${n}</small><button data-a="tuts">Skip</button></div><h3>${p.n}</h3><p>${this.t=typeof p.d==='function'?p.d():p.d}</p><div class="tp"><i style="width:${(this.i+1)/n*100}%"></i></div><div class="tf">${this.i?"<button data-a=\"tutb\" aria-label=\"Previous step\">Back</button>":''}${p.b?`<button class="pri" data-a="tutn">${p.b}</button>`:"<button data-a=\"tutn\">Move on</button>"}</div>`},
 pulse(){const r=$('tutr');if(!r)return;const p=this.passi[this.i];let q=p?.q;if(typeof q==='function')q=q();const b=q&&PLAY&&$('modal').classList.contains('hid')&&!UI.treeOpen?vedi(document.querySelector(q)):null;r.classList.toggle('hid',!b);if(b)r.style.cssText=`left:${b.left-5}px;top:${b.top-5}px;width:${b.width+10}px;height:${b.height+10}px`},
 tick(){if(this.i<0)return;const v=PLAY&&!S.demo&&!UI.treeOpen&&$('modal').classList.contains('hid')&&!S.over;this.el().classList.toggle('hid',!v);if(!v){$('tutr').classList.add('hid');return}const p=this.passi[this.i];if(p.f&&p.f.call(p)){if(!this.m){this.m=1;sfx('goal');this.el().classList.add('ok');setTimeout(()=>{this.el().classList.remove('ok');if(this.i>=0&&this.passi[this.i]===p)this.vai(this.i+1)},900)}}else if(typeof p.d==='function'&&p.d()!==this.t)this.draw();this.pulse()},
 fine(){this.i=-1;this.st('fatto');document.body.classList.remove('tu');$('tut')?.classList.add('hid');$('tutr')?.classList.add('hid');UI.goal()},
 nuova(){if(this.st()==='fatto')return this.via();this.vai(0)},
 via(){this.i=-1;document.body.classList.remove('tu');$('tut')?.classList.add('hid');$('tutr')?.classList.add('hid')},
 riprendi(){const[g,i]=(this.st()||'').split(':');if(g===S.gid&&this.passi[+i])this.vai(+i);else this.via()}};
Object.assign(UI.acts,{tuts(){sfx('click');Tut.fine();emit("Tutorial skipped: you can find it in the menu.",'')},tutn(){sfx('click');Tut.vai(Tut.i+1)},tutb(){sfx('click');Tut.vai(Math.max(0,Tut.i-1))},tutv(){UI.closeM();sfx('click');Tut.vai(S.founded?3:0)}});
setInterval(()=>{try{Tut.tick()}catch(e){console.error(e)}},250);
{const M0=UI.menu;UI.menu=function(){M0.call(this);const b=$('modal').querySelector('[data-a="gui"]');if(b){const t=document.createElement('button');t.dataset.a='tutv';t.innerHTML=mico('book')+"<b>Step-by-step tutorial</b>";b.before(t)}}}
