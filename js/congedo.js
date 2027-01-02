'use strict';
// CONGEDO: i soldati lasciano l'esercito, consegnano armi e cavalli al magazzino e tornano a casa a lavorare
const CGE=['weapons','armor','bows','horses'];
// perché un soldato non può essere congedato adesso, oppure niente
function cgNo(u){if(u.brd)return'a bordo di una nave';if(u.ship>0||u.t||u.atk||u.bt||S.foe.some(e=>!e.dead&&Math.hypot(e.x-u.x,e.z-u.z)<14))return'in combattimento';const i=isle(u.x,u.z);return u.mz||S.b.some(b=>!b.o&&!b.dead&&b.grow>=1&&['castle','house','port','outpost'].includes(b.t)&&zoneB(b)===i)?'':'lontani dalle tue terre'}
// ciò che torna in magazzino: l'equipaggiamento intero, metà del legno e del ferro delle artiglierie
function cgRende(L){const o={};for(const u of L){if(u.mz)continue;const k=U[u.k].k;for(const r in k){const q=CGE.includes(r)?k[r]:U[u.k].siege&&(r==='planks'||r==='iron')?k[r]*.5:0;if(q)o[r]=(o[r]||0)+q}}for(const r in o)o[r]=Math.floor(o[r]);return o}
// partono per primi i meno esperti e i feriti
const cgScelti=()=>(UI.cg||[]).flatMap(g=>g.u.slice(0,g.n));
function cgApri(L){const G={},no={};for(const u of L){if(u.dead||u.ally)continue;const e=cgNo(u);if(e){no[e]=(no[e]||0)+1;continue}const k=u.k+(u.mz?'*':'');(G[k]||(G[k]={k:u.k,mz:!!u.mz,n:0,u:[]})).u.push(u)}
  const K=Object.values(G);if(!K.length){const e=Object.keys(no)[0];return say(e?'non puoi congedarli adesso, sono '+e:'non hai soldati')}for(const g of K)g.u.sort((a,b)=>(a.xl||0)-(b.xl||0)||(a.xp||0)-(b.xp||0)||a.hp/a.max-b.hp/b.max);UI.cg=K;UI.cgN=no;cgMostra()}
function cgMostra(){const L=cgScelti(),n=L.length,o=cgRende(L),pg=L.reduce((a,u)=>a+(u.mz?0:pagaS(u)),0),v=L.filter(u=>u.xl>0).length,lv=L.filter(u=>!u.mz).length;
  UI.modal(`<h2>Congeda le truppe</h2><p>Chi lascia l’esercito consegna armi, corazze e cavalli, torna a casa e riprende a lavorare. Partono per primi i meno esperti.</p>`+UI.cg.map((g,i)=>`<div class="row cgr"><img src="${truI(g.k)}" alt=""><span class="f"><b>${g.mz?'Mercenari, ':''}${U[g.k].n}</b><small>${g.u.length}</small></span><button data-a="cgm" data-i="${i}" data-n="-1" ${g.n<1?'disabled':''} aria-label="Uno in meno">−</button><b class="cgn">${g.n}</b><button data-a="cgm" data-i="${i}" data-n="1" ${g.n>=g.u.length?'disabled':''} aria-label="Uno in più">+</button><button data-a="cgm" data-i="${i}" data-n="${g.n>=g.u.length?-999:999}">${g.n>=g.u.length?'Nessuno':'Tutti'}</button></div>`).join('')
   +Object.keys(UI.cgN).map(e=>`<p><small>${UI.cgN[e]} ${UI.cgN[e]===1?'soldato non si può':'soldati non si possono'} congedare, ${e}.</small></p>`).join('')
   +(n?`<div class="box cgb">${lv?`<p>Lavoratori in più <b class="pos">+${lv}</b></p>`:''}${pg>=.05?`<p>Paghe risparmiate al minuto <b class="pos">${n1(pg)}</b></p>`:''}${Object.keys(o).some(r=>o[r])?`<p>Tornano in magazzino <b>${Object.keys(o).filter(r=>o[r]).map(r=>ic(r)+' '+o[r]).join(' ')}</b></p>`:''}${v?`<p class="neg">${v===1?'Un soldato promosso perde':v+' soldati promossi perdono'} il grado</p>`:''}${n>lv?'<p class="neg">Ai mercenari non viene reso il compenso già pagato</p>':''}</div>`:'')
   +`<div class="act"><button data-a="cgk" class="pri" ${n?'':'disabled'}>${n?n===1?'Congeda un soldato':'Congeda '+n+' soldati':'Scegli quanti congedarne'}</button><button data-a="cgx">Annulla</button></div>`)}
function congeda(L){L=L.filter(u=>!u.dead&&!cgNo(u));if(!L.length)return 0;const o=cgRende(L),m=L.filter(u=>u.mz).length;let perso=0;for(const r in o){const a=addRes(r,o[r]);if(o[r]-a>=1)perso=1}
  for(const u of L){if(!u.mz)cgVia(u);u.dead=2}S.sel=S.sel.filter(u=>!u.dead);S.u=S.u.filter(u=>!u.dead);workforce();const n=L.length-m;
  if(n)emit(n===1?'Un soldato torna alla vita civile.':n+' soldati tornano alla vita civile.','good',L[0].x,L[0].z);if(m)emit('Congedati i mercenari, '+m+' uomini lasciano il borgo.','');if(perso)emit('Il magazzino è pieno, parte dell’equipaggiamento è andata persa.','bad');return L.length}
// ---- il ritorno a casa: in abiti civili fino alla porta più vicina
const CG={L:[],t:0,s:null};
function cgVia(u){if(CG.L.length>60)return;CG.L.push({k:'militia',x:u.x,z:u.z,ry:u.ry,mv:0,t:0,f:'f'+(u.id%3+1)+'0'})}
function cgDraw(T){if(CG.s!==S){CG.s=S;CG.L=[];CG.t=S.time}const d=clamp(S.time-CG.t,0,.4);CG.t=S.time;if(!CG.L.length)return;
  for(const u of CG.L){if(!u.ff&&d){const c=comp(u.x,u.z),H=S.b.filter(b=>!b.o&&b.grow>=1&&(b.t==='house'||b.t==='castle')&&compB(b)===c).sort((a,b)=>Math.hypot(bcx(a)-u.x,bcz(a)-u.z)-Math.hypot(bcx(b)-u.x,bcz(b)-u.z)).slice(0,6);if(!H.length){u.fine=1;continue}const b=H[Math.floor(Math.random()*H.length)],D=doorOf(b);const q=CG.L.find(o=>o.ff&&o.b===b);u.b=b;u.D=D;u.ff=q?q.ff:flow([ix(Math.floor(D[0]),Math.floor(D[1]))])}
    u.mv=0;u.t+=d;if(u.t>60||u.b?.dead){u.fine=1;continue}if(d&&u.ff){if(Math.hypot(u.x-u.D[0],u.z-u.D[1])<.6){u.fine=1;continue}const n=follow(u,u.ff,d);if(n)step(u,n[0]+.5,n[1]+.5,d);else step(u,u.D[0],u.D[1],d)}
    if(vicino(u.x,u.z,60))putU(u.f,u.x,uY(u)+.03,u.z,u.ry,T*9+u.x,u.mv?.9:0,0,.95)}CG.L=CG.L.filter(u=>!u.fine)}
{const D0=drawGuerra;drawGuerra=function(dt,T){D0(dt,T);if(PLAY&&S&&!S.demo)cgDraw(T)}}
// ---- comandi
ABN.cong=['Congeda','I soldati scelti lasciano l’esercito e tornano a lavorare. Prima puoi decidere quanti.','<circle cx="9" cy="5.500" r="3"/><path d="M3.500 21v-5a5.500 5.500 0 0 1 9-4.200M13 17h8M17.500 13.500L21 17l-3.500 3.500"/>'];
Object.assign(UI.acts,{cong(){cgApri(S.sel)},conga(){cgApri(S.u)},cgm(d){const g=UI.cg?.[+d.i];if(!g)return;g.n=clamp(g.n+ +d.n,0,g.u.length);cgMostra()},cgx(){UI.cg=null;UI.closeM()},cgk(){const L=cgScelti();UI.cg=null;UI.closeM();if(congeda(L))sfx('place');UI.army();UI.side(1);UI.top()}});
{const W0=UI.p_war;UI.p_war=function(){const h=W0.call(this);return S.founded&&!S.demo&&!S.tut&&S.u.some(u=>!u.dead&&!u.ally)?h.replace('<button data-a="area">','<button data-a="conga">Congeda le truppe</button><button data-a="area">'):h}}
