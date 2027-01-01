'use strict';
// RECLUTAMENTO dalla scheda Truppe: sceglie da solo l'edificio adatto con la coda più corta
const recEd=k=>S.b.filter(b=>b.t===U[k].from[0]&&b.grow>=1&&!b.dead&&!(b.site&&!b.site.up)), recOk=k=>recEd(k).filter(b=>b.l>=U[k].from[1]);
const recTempo=b=>(b.q||[]).reduce((a,k)=>a+U[k].t,0)-(b.qt||0);
// perché una truppa non è ancora disponibile, oppure niente se si può arruolare
function recNo(k){const[t,l]=U[k].from,E=recEd(k);if(!E.length)return S.b.some(b=>b.t===t&&b.site)?'In costruzione: '+B[t].n.toLowerCase():'Serve: '+B[t].n.toLowerCase();if(!recOk(k).length)return B[t].n+' di livello '+(l+1);if(UT[k]&&!TK(UT[k]))return'Serve il sapere: '+TECH[UT[k]].n;return''}
function recluta(k,n){let f=0,r='';for(let i=0;i<n;i++){const L=recOk(k).filter(b=>(b.q?.length||0)<8).sort((a,b)=>recTempo(a)-recTempo(b));if(!L.length){r=recOk(k).length?'coda piena':recNo(k);break}r=train(L[0],k);if(r)break;f++}return f?'':r}
UI.recBox=function(){if(!S.founded||S.demo)return'';const K=Object.keys(U).filter(k=>U[k].from),n={},c={},att=[];for(const u of S.u)if(!u.dead&&!u.ally&&!u.mz)n[u.k]=(n[u.k]||0)+1;for(const b of S.b)if(b.q?.length){att.push(b);for(const k of b.q)c[k]=(c[k]||0)+1}
  const si=K.filter(k=>!recNo(k)),no=K.filter(k=>recNo(k)),lib=Math.max(0,S.free||0);
  let h=`<h3>Recluta</h3><p>Ogni soldato è un lavoratore in meno. Liberi da arruolare: <b class="${lib?'':'neg'}">${lib}</b></p>`;
  h+=si.map(k=>{const u=U[k],x=lib<1||!canPay(u.k)||!recOk(k).some(b=>(b.q?.length||0)<8);return`<div class="row recr" title="${u.d}"><img src="${uico(k)}" alt=""><span class="f"><b>${u.n}</b> <small>${n[k]||0}${c[k]?' <span class="pos">+'+c[k]+'</span>':''}</small>${costH(u.k)}${stBox(k)}<small class="neg">paga ${n1(pagaU(k))} al minuto</small></span><span class="recb"><button data-a="rec" data-k="${k}" ${x?'disabled':''} aria-label="Recluta 1 ${u.n}">+1</button><button data-a="rec" data-k="${k}" data-n="5" ${x?'disabled':''} aria-label="Recluta 5 ${u.n}">+5</button></span></div>`}).join('');
  if(!si.length)h+='<p>Per ora non puoi addestrare nessuno. Serve il castello, che addestra i miliziani, e poi la caserma.</p>';
  if(att.length)h+=`<h3>In addestramento</h3><div class="box">`+att.map(b=>`<div class="row"><img src="${uico(b.q[0])}" alt="" style="width:34px;height:34px"><span class="f"><b>${U[b.q[0]].n}</b><br><small>${B[b.t].n}${b.q.length>1?', '+b.q.length+' in coda':''}</small>${pc(clamp((b.qt||0)/U[b.q[0]].t,0,1),'g')}</span></div>`).join('')+'</div>';
  this.recG='';if(no.length){const m=[...new Set(no.filter(k=>!recEd(k).length&&!S.b.some(b=>b.t===U[k].from[0])).map(k=>U[k].from[0]))].filter(t=>unlocked(t));this.recG=`<h3>Da sbloccare</h3>`+no.map(k=>`<div class="row recn"><img src="${uico(k)}" alt=""><span class="f">${U[k].n}<br><small>${recNo(k)}</small></span></div>`).join('')+(m.length?`<div class="act">${m.map(t=>`<button data-a="recc" data-t="${t}">Costruisci: ${B[t].n.toLowerCase()}</button>`).join('')}</div>`:'')}
  return h};
{const W0=UI.p_war;UI.p_war=function(){const h=W0.call(this),i=h.indexOf('<h3>');const q=this.recBox();return(i<0?h+q:h.slice(0,i)+q+h.slice(i))+(q?this.recG:'')}}
Object.assign(UI.acts,{rec(d){const r=recluta(d.k,+d.n||1);say(r,'coin');UI.side(1);UI.top()},recc(d){UI.panel=null;UI.side(1);UI.tab=CATS.find(c=>c[3].includes(d.t))[0];UI.tabs();UI.cards();UI.setMode(d.t)}});
