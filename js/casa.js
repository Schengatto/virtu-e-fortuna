// Dettaglio della casa: a quali beni e servizi arriva chi ci abita, e che cosa serve perché la casa salga di livello
// per livello di partenza: tipi di cibo, felicità, servizi in più oltre a quelli che la casa già vuole
const CAS_R=[{cibi:2,fel:45,sv:[['well',0],['chapel',0]]},{cibi:3,fel:55,sv:[['chapel',1],['bath',0],['school',0]]},{cibi:4,fel:65,sv:[['chapel',2],['arena',0]]}];
const svEd=(()=>{let m;return s=>{if(!m){m={};for(const t in B)if(B[t].sv&&!m[B[t].sv])m[B[t].sv]=t}return m[s]}})();
// un bene basta che arrivi: conta se ne è stato consegnato nell'ultimo minuto, non quanto. Il cibo deve coprire almeno metà del bisogno
function riceve(k,q){const R=S.ric||(S.ric={});if(q>1e-9)R[k]=S.time;return S.time-(R[k]??-1e9)<60?1:0}
const beneV=r=>S.sat[r]??(r==='food'?1:0),beneOk=r=>beneV(r)>=.5,cibiN=()=>FOODS.filter(f=>(S.st[f]||0)>.05);
// 1 arriva, .35 c'è ma va evoluto, -1 c'è ma nessuno ci lavora, 0 manca
const svStato=(b,s,l)=>{const v=hasSv(b,s,l);if(v)return v;return(b.cov?.[s]||[]).some(i=>S.by[i]?.grow>=1)?-1:0};
const svTx=v=>v===1?'Arriva':v>0?'Da evolvere':v<0?'Senza lavoratori':'Manca';
const svNome=(s,l)=>{const t=svEd(s);return B[t].lv?B[t].lv[l]:B[t].n};
function houseReq(b){const q=CAS_R[b.l],T=TIERS[b.l],L=[],add=(im,n,v,ok,w)=>L.push({im,n,v,ok,w});if(!q)return L;const hq=hreq('house',b.l);
  add(bico('castle',hq-1),'Castello','livello '+HL()+' su '+hq,HL()>=hq,'serve il castello di livello '+hq);
  if(b.con<0)add(rico('road').u,'Strada','Manca',0,'la casa non è collegata alla strada');
  add(rico('pop').u,'Casa piena',Math.floor(b.n)+' su '+T.cap,b.n>=T.cap*.95,'la casa deve essere piena ('+Math.floor(b.n)+'/'+T.cap+')');
  add(rico('fel').u,'Felicità',Math.round(b.hap)+' su '+q.fel,b.hap>=q.fel,'la felicità della casa è '+Math.round(b.hap)+' su '+q.fel);
  const a=Math.round(apOf(b));add(bico('garden',0),'Zona gradita',a+' su '+AP_REQ[b.l],a>=AP_REQ[b.l],'la zona è poco gradita, '+a+' su '+AP_REQ[b.l]+', allontana le industrie o aggiungi giardini e servizi');
  const c=cibiN().length;add(rico('bread').u,'Tipi di cibo',c+' su '+q.cibi,c>=q.cibi,'servono '+q.cibi+' tipi di cibo e ne hai '+c);
  for(const r of T.needs){const v=beneOk(r),n=r==='food'?'Cibo':RES[r].n;add(rico(r==='food'?'fish':r).u,n,v?'Arriva':'Manca',v,(r==='food'?'il cibo non basta':'non arriva: '+n.toLowerCase()))}
  const V={};for(const[s,l]of T.sv.concat(q.sv))V[s]=Math.max(V[s]??0,l);
  for(const s in V){const v=svStato(b,s,V[s]),n=svNome(s,V[s]);add(bico(svEd(s),V[s]),n,svTx(v),v===1,(v>0?'va evoluto l’edificio vicino in ':v<0?'mancano lavoratori per ':'nei dintorni manca ')+n.toLowerCase())}
  return L}
houseReady=function(b){if(b.site)return'attendi la fine dei lavori';const M=houseReq(b).filter(q=>!q.ok),n=M.length-1;return n<0?'':M[0].w+(n>1?', e altri '+n+' requisiti':n?', e un altro requisito':'')};
const casBen=(r,v)=>`<div class="bs ${v>=.5?'si':'no'}">${ic(r)}<span>${RES[r].n}</span><b title="${v>=.5?'Arriva':'Manca'}">${v>=.5?'✓':'Manca'}</b></div>`,
  casSer=(s,l,v)=>`<div class="bs ${v===1?'si':v?'mz':'no'}"><img class="i" src="${bico(svEd(s),l)}" alt=""><span>${svNome(s,l)}</span><b title="${svTx(v)}">${v===1?'✓':svTx(v)}</b></div>`;
UI.beniBox=function(b){const T=TIERS[b.l],F=cibiN(),v=beneV('food'),G=Object.keys(AGI).filter(r=>b.l>=AGI[r].l),K={},O=[];for(const[s]of T.sv)K[s]=1;
  for(const s in b.cov||{})if(!K[s]&&svEd(s)){const x=svStato(b,s,0);let l=0;for(const i of b.cov[s])if(S.by[i]?.grow>=1)l=Math.max(l,S.by[i].l);if(x)O.push(casSer(s,l,x))}
  return`<h3>Beni che ricevono</h3><div class="bsg"><div class="bs lg ${v>=.5?'si':'no'}">${ic('bread','Cibo')}<span>Cibo</span><i>${F.length?F.map(f=>ic(f)).join(''):'Nessuna scorta'}</i><b>${v>=.5?'✓':F.length?'Non basta':'Manca'}</b></div>${T.needs.filter(r=>r!=='food').map(r=>casBen(r,beneV(r))).join('')}</div>`+
  (G.length?`<h3>Agi</h3><div class="bsg">${G.map(r=>casBen(r,S.agi?.[r]||0)).join('')}</div><small>Non servono per evolvere la casa. Dove arrivano, la gente è più felice e paga fino al ${Math.round(AGI_T*100*G.length)}% di tasse in più.</small>`:'')+
  `<h3>Servizi che li raggiungono</h3><div class="bsg">${T.sv.map(([s,l])=>casSer(s,l,svStato(b,s,l))).join('')}${O.join('')}</div>`};
UI.reqBox=function(b){const L=houseReq(b);if(!L.length)return'';const k=L.filter(q=>q.ok).length,A=TIERS[b.l],Z=TIERS[b.l+1],N=Z.needs.filter(r=>!A.needs.includes(r));
  return`<h3>Requisiti per salire di livello</h3><div class="row"><span class="f">${pc(k/L.length,k<L.length?'r':'g')}</span><b>${k} su ${L.length}</b></div>${k<L.length?`<div class="rqs">${L.filter(q=>!q.ok).map(q=>`<div class="rq"><i>✗</i><img class="i" src="${q.im}" alt=""><span>${q.n}</span><b>${q.v}</b></div>`).join('')}</div>`:''}<div class="rqo">${L.filter(q=>q.ok).map(q=>`<span title="${q.v}"><i>✓</i><img class="i" src="${q.im}" alt="">${q.n}</span>`).join('')}</div>${N.length?`<p class="poi"><small>Poi i nuovi abitanti chiederanno anche</small><span>${N.map(r=>ic(r)+RES[r].n).join('</span><span>')}</span></p>`:''}`};
