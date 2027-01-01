'use strict';
// MENU DELLE COSTRUZIONI: una barra di poche categorie sempre visibile; toccandone una si apre sopra un pannello con tutti i suoi edifici,
// divisi per filiera e senza scorrere di lato. Mentre si posa un edificio il pannello si toglie di mezzo. Accanto restano gli ultimi usati
const catDi=t=>(CATS.find(c=>c[3].includes(t))||CATS[0])[0];
// un edificio unico già costruito: toccarlo porta a vederlo invece di provare a costruirne un altro
const giaFatto=t=>B[t].uniq&&S.founded&&S.b.find(b=>b.t===t&&!b.o);
const COSL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.500 11V7.500a4.500 4.500 0 0 1 9 0V11" fill="none" stroke="currentColor" stroke-width="2.600"/><rect x="5" y="10.500" width="14" height="10.500" rx="2" fill="currentColor"/></svg>', COSC='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500" fill="none" stroke="currentColor" stroke-width="2.600"/><path d="M15.500 15.500 21 21" stroke="currentColor" stroke-width="3.200" stroke-linecap="round"/></svg>';
// demolire: un muro di mattoni spaccato a metà, le macerie a terra e la mazza che lo ha colpito
const COSD=()=>Thumb('bdemo',()=>{const g=new Geo(),M=['#b9583c','#a84b32','#c76a4a','#9c432c'];let n=0;
  for(let r=0;r<7;r++){const L=[7,7,6,6,5,4,3][r];for(let i=0;i<L;i++)g.box(-1.02+i*.3+(r%2)*.15,r*.2,-.28,.28,.185,.34,M[(n++*7+r)%4],1)}
  for(const[x,z,a,q]of[[.5,.1,.4,1.1],[.95,-.1,1.2,1.2],[.72,.42,2.1,1],[.2,.45,.9,.9],[1.15,.35,.2,.9],[.85,.12,2.7,1.2],[-.3,.4,1.7,.8]]){g.push(x,0,z,a);g.box(0,0,0,.3*q,.19*q,.22*q,M[n++%4],1);g.pop()}
  for(const[x,z,q]of[[.4,.3,.13],[1.05,.1,.15],[.05,.3,.1],[.7,-.15,.17]])g.blob(x,.05,z,q*1.3,q*.8,q,'#cdbfa6',1);
  g.seg([-.75,.12,.72],[.5,1.42,.3],.075,.065,'#a8703a',3,7);g.push(.56,1.48,.28,-.32,1,0,-.8);g.box(0,-.19,0,.78,.38,.38,'#6f7880');for(const s of[-1,1])g.box(s*.4,-.22,0,.1,.44,.44,'#aab3ba');g.pop();return g}).u;
const Cos={q:'',rec:null,nuo:new Set,S0:null,t:0,
 aperto:()=>UI.mob?UI.land?UI.barOn():document.body.classList.contains('bld'):!!UI.bo,
 // gli ultimi edifici posati: il più usato torna a un tocco di distanza
 ult(){if(!this.rec){let v=[];try{v=JSON.parse(localStorage.getItem('bc_ult')||'[]')}catch(e){}this.rec=Array.isArray(v)?v.filter(t=>B[t]):[]}return this.rec},
 usa(t){if(!B[t]||B[t].uniq||S.tut)return;this.rec=[t,...this.ult().filter(q=>q!==t)].slice(0,8);try{localStorage.setItem('bc_ult',JSON.stringify(this.rec))}catch(e){}},
 // una catena si vede: la freccia unisce chi produce a chi lavora quella merce
 segue:(a,b)=>Object.keys(B[a]?.o||{}).some(r=>B[b].i?.[r]),
 nor:s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),
 // prima chi ha la parola nel nome, nella merce prodotta o nella categoria, poi chi la cita nella descrizione
 trova(q){q=this.nor(q.trim());const a=[],b=[];for(const c of CATS)for(const[g,L]of c[4])for(const t of L){if(t==='bridge'&&!IT())continue;const d=B[t];if(this.nor([d.n,...(d.lv||[]),...Object.keys(d.o||{}).map(r=>RES[r].n)].join(' ')).includes(q))a.push(t);else if(this.nor(g+' '+c[1]).split(' ').some(w=>w.startsWith(q))||q.length>3&&this.nor(d.d).includes(q))b.push(t)}return[...a,...b]},
 // appena un edificio si sblocca resta segnato finché non lo si è visto
 novita(){if(this.S0!==S){this.S0=S;this.nuo.clear();this.vis=new Set(Object.keys(B).filter(t=>unlocked(t)));return}if(!S.founded||S.tut||S.demo)return;for(const c of CATS)for(const t of c[3])if(!this.vis.has(t)&&unlocked(t)){this.vis.add(t);if(!giaFatto(t))this.nuo.add(t)}},
 carta(t,pre){const u=unlocked(t),f=giaFatto(t),k=!u&&S.founded&&REQ[t]&&HL()<REQ[t][0]?REQ[t][0]:0,o=Object.keys(B[t].o||{})[0];
  return`<button class="ed ${u?'':'lk'} ${f?'fat':''} ${UI.mode===t?'on':''} ${u&&!f&&!canPay(B[t].k)?'po':''}" data-a="b" data-t="${t}"${f?` title="${B[t].n}: già costruito, tocca per vederlo"`:''}>${pre?`<i class="frc"></i>`:''}<img src="${bico(t)}" alt="">${B[t].n}${o&&u?`<img class="pro" src="${rico(o).u}" alt="${RES[o].n}">`:''}${u?'':`<i class="luc" title="${k?'Serve il castello di livello '+k:'Ancora bloccato'}">${COSL}${k||''}</i>`}${f?'<i class="spu">✓</i>':B[t].max&&S.founded&&u?`<i class="cq">${quanti(t)} su ${maxDi(t)}</i>`:''}${this.nuo.has(t)&&u?'<i class="nuo">Nuovo</i>':''}</button>`},
 // lascia la categoria: le novità che conteneva sono state viste
 viste(){const c=CATS.find(c=>c[0]===UI.tab);if(c&&!this.q)for(const t of c[3])this.nuo.delete(t)}};
{const p=$('bot');p.innerHTML=`<div id="bpan"><div id="bhd"><b id="bht"></b><label class="cer">${COSC}<input id="bq" type="search" autocomplete="off" enterkeyhint="search" aria-label="Trova un edificio per nome o per merce"></label><button type="button" data-a="disp" class="dsp"><i></i><span>Solo disponibili</span></button><button type="button" data-a="bx" class="bx" aria-label="Chiudi">×</button></div><div id="blist"></div></div><div id="btb"><div id="bcat"></div><div id="brec"></div></div>`;
 const q=$('bq');q.placeholder='Edificio o merce';q.oninput=()=>{Cos.q=q.value;UI.tabs();UI.cards();$('blist').scrollTop=0};q.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape'){if(q.value){q.value='';q.oninput()}else{q.blur();UI.bchiudi()}}else if(e.key==='Enter'){q.blur();const c=$('blist').querySelectorAll('.ed:not(.lk)');if(c.length===1)c[0].click()}};
 // pannelli e avvisi si appoggiano sopra la barra, alta quanto serve
 new ResizeObserver(()=>document.body.style.setProperty('--bh',p.offsetHeight+'px')).observe(p)}
const rcb=t=>`<button class="rcb ${UI.mode===t?'on':''} ${canPay(B[t].k)?'':'po'}" data-a="b" data-t="${t}" title="${B[t].n}" aria-label="${B[t].n}"><img src="${bico(t)}" alt=""></button>`;
UI.nob=1; // sul telefono in orizzontale la mappa resta libera finché non si tocca Edifici
UI.bapri=function(c){if(c)this.tab=c;this.bo=1;this.nob=0;if(!this.mob){S.sel=[];this.army();this.tip()}this.state();this.tabs();this.cards();$('blist').scrollTop=0};
UI.bchiudi=function(){Cos.viste();Cos.q=$('bq').value='';this.bo=0;this.nob=1;if(this.mob)this.land?this.rail():this.drawer(0);this.tip();this.state();this.tabs();this.cards()};
UI.tabs=function(){const a=Cos.aperto();this.set('bcat',CATS.map(([c,n,i,L])=>`<button data-a="tab" data-c="${c}" aria-expanded="${a&&this.tab===c&&!Cos.q}" class="${a&&this.tab===c&&!Cos.q?'on':''}"><img src="${bico(i)}" alt=""><span>${n}</span>${L.some(t=>Cos.nuo.has(t))?'<i class="pun"></i>':''}</button>`).join('')+`<button data-a="bcer" class="tro">${COSC}<span>Trova</span></button><button data-a="del" class="del${this.mode==='del'?' on':''}"><img src="${COSD()}" alt=""><span>Demolisci</span></button>`);
 const R=S.tut||S.demo||this.mob?[]:Cos.ult().filter(costruibile).slice(0,6);this.set('brec',R.length?'<small>Usati di recente</small><div>'+R.map(rcb).join('')+'</div>':'')};
UI.cards=function(){if(!Cos.aperto())return;const c=CATS.find(c=>c[0]===this.tab)||CATS[0],s=dispOn()&&!S.demo,ok=t=>(t!=='bridge'||IT())&&(!s||costruibile(t)||this.mode===t);$('bhd').querySelector('.dsp').classList.toggle('on',!!s);$('bhd').querySelector('.dsp').setAttribute('aria-pressed',s?'true':'false');let G;
 if(Cos.q.trim()){this.set('bht','Risultati');G=[['',Cos.trova(Cos.q).filter(ok)]]}else{this.set('bht',c[1]);G=c[4].map(([n,L])=>[n,L.filter(ok)]);}
 G=G.filter(g=>g[1].length);const r=this.mob&&!Cos.q.trim()&&!S.tut&&!S.demo?Cos.ult().filter(costruibile).slice(0,6):[];this.set('blist',(r.length>1?'<section class="rce"><h4>Usati di recente</h4><p>'+r.map(rcb).join('')+'</p></section>':'')+(G.length?G.map(([n,L])=>`<section style="--n:${L.length}">${n?`<h4>${n}</h4>`:''}<div>${L.map((t,i)=>Cos.carta(t,n&&i&&Cos.segue(L[i-1],t))).join('')}</div></section>`).join(''):`<p class="vuo">${Cos.q.trim()&&s&&Cos.trova(Cos.q).length?'Quello che cerchi è ancora bloccato o già costruito. Togli «Solo disponibili» per vederlo.':Cos.q.trim()?'Nessun edificio trovato. Prova con il nome di una merce, per esempio pane o lana.':'Per ora qui non c’è niente da costruire. Togli «Solo disponibili» per vedere anche gli edifici bloccati.'}</p>`))};
Object.assign(UI.acts,{bx(){sfx('click');UI.bchiudi()},bcer(){sfx('click');UI.bapri();$('bq').focus()},
 disp(){UI.dsp=dispOn()?0:1;try{localStorage.setItem('bc_solo',UI.dsp)}catch(e){}sfx('click');UI.cards()}});
// toccare di nuovo la categoria aperta la richiude
UI.scegliTab=function(c){const s=Cos.aperto()&&this.tab===c&&!Cos.q;sfx('click');if(s&&!this.mob)return this.bchiudi();if(this.tab!==c)Cos.viste();Cos.q=$('bq').value='';if(this.mode)this.setMode(null);this.bapri(c)};
{const M0=UI.setMode;UI.setMode=function(m){if(m){Cos.viste();this.bo=0;this.nob=1;Cos.q=$('bq').value=''}M0.call(this,m);this.tabs()};
 const S0=UI.state;UI.state=function(){document.body.classList.toggle('bo',!this.mob&&!!this.bo&&!this.mode);S0.call(this)};
 const D0=UI.drawer;UI.drawer=function(v){D0.call(this,v);if(v){this.tabs();this.cards()}};
 const E0=UI.select;UI.select=function(b){if(b&&this.bo)this.bchiudi();E0.call(this,b)};
 const T0=UI.tick;UI.tick=function(){T0.call(this);if(++Cos.t%4===0||Cos.S0!==S)Cos.novita()}}
