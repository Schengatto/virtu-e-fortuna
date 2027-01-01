// Fazioni dell'Italia del Quattrocento: danno stendardo, nome del borgo, terra di partenza e un vantaggio.
// casa = regione di partenza sulla mappa Italia (indice in ER4); senza = regno rivale che lascia il posto a Firenze
const FAZ={
 firenze:{n:"Florence",t:"Republic of Florence",s:'Lorenzo de’ Medici',casa:0,b:{c:8,m:2,p:0,e:2},e:{tax:.06,lus:.1},v:"Taxes +6% and luxury workshops 10% faster.",d:"Bankers, weavers and artists make the city on the Arno the most admired workshop in Europe."},
 milano:{n:"Milan",t:"Duchy of Milan",s:'Francesco Sforza',casa:4,terra:1,senza:0,b:{c:8,m:4,p:0,e:FBIS},e:{armi:.15,udm:.05},v:"Weapon workshops 15% faster and soldier damage +5%.",d:"The Sforza duchy lives on armourers and condottieri, and reaches the sea through the port of Genoa."},
 venezia:{n:"Venice",t:"Republic of Venice",s:"Doge Francesco Foscari",casa:2,senza:1,b:{c:1,m:1,p:0,e:FLEO},e:{nav:.15,stiva:15},v:"Ships 15% faster, with 15 more cargo slots.",d:"The Serenissima rules the eastern routes with galleys built in its own Arsenal."},
 napoli:{n:"Naples",t:"Kingdom of Naples",s:"Alfonso of Aragon",casa:3,senza:2,b:{c:9,m:2,p:6,e:FNO},e:{agr:.12,min:.1},v:"Fields yield 12% more and mines 10% more.",d:"The largest kingdom of the peninsula joins the fertile lands of Campania to the Aragonese court."},
 genova:{n:"Genoa",t:"Republic of Genoa",s:"the Fregoso family",casa:4,senza:0,b:{c:8,m:2,p:7,e:FNO},e:{vendi:.06,nav:.08},v:"Goods sell for 6% more and ships are 8% faster.",d:"Genoese sailors and financiers keep trading posts from the Black Sea to the Atlantic."},
 siena:{n:'Siena',t:"Republic of Siena",s:'Pandolfo Petrucci',casa:0,b:{c:8,m:3,p:2,e:FNO},e:{sci:.1,hap:2},v:"Knowledge +10% and happiness +2.",d:"The city of the Palio proudly defends its freedom, its university and its painters’ workshops."},
 ferrara:{n:'Ferrara',t:"Duchy of Ferrara",s:'Ercole d’Este',casa:9,b:{c:5,m:0,p:0,e:7},e:{tdm:.1,thp:.1},v:"Towers and walls have 10% more damage and health.",d:"The Este cast cannons famous all over Italy and are laying out a modern capital between the Po and the sea."},
 urbino:{n:'Urbino',t:"Duchy of Urbino",s:'Federico da Montefeltro',casa:11,terra:1,b:{c:9,m:4,p:8,e:7},e:{adde:.15,paga:.08},v:"Training 15% faster and soldiers’ pay 8% lower.",d:"A duchy of hills led by the most learned condottiere of the century, who loves books as much as arms."}};
const RE_FI={n:"Republic of Florence",r:'Lorenzo de’ Medici',c:'#6f5aa8',ag:.35,base:10,isl:"Florence",sell:['cloth','wine','art','books','silk'],buy:['iron','grain','salt','hides','spice'],d:"Bankers and cloth merchants. It seeks balance among the powers and pays its helpers well."};
// copie di partenza: ogni partita ricompone da qui regni rivali e ordine delle regioni
// stendardi dati alle fazioni prima della 0.39: chi li ha ancora in un salvataggio passa a quelli storici
const FZV={firenze:{c:1,m:0,p:0,e:2},milano:{c:2,m:0,p:0,e:7},venezia:{c:1,m:1,p:0,e:6},napoli:{c:4,m:1,p:3,e:4},genova:{c:1,m:0,p:0,e:0},siena:{c:3,m:0,p:2,e:1},ferrara:{c:5,m:0,p:0,e:7},urbino:{c:0,m:1,p:3,e:7}};
const banSto=(b,k)=>{const o=FZV[k];return b&&o&&'cmpe'.split('').every(x=>b[x]===o[x])?FAZ[k].b:b};
// colori dei regni rivali: quello storico, oppure il secondo se somiglia troppo a un altro già in campo
const RCO={milano:'#2f62b5',venezia:'#8f1f3c',napoli:'#d08a1b',firenze:'#c4352b',genova:'#c4352b'},TINTE=['#2f62b5','#3f7a3a','#d08a1b','#7a3fa0','#2f9aa0','#c4352b','#c9649a','#6b4a30','#54606c'];
// distanza fra due colori pesata su come li distingue l'occhio
const lonC=(a,b)=>{const v=h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16)),p=v(a),q=v(b),m=(p[0]+q[0])/2,[r,g,l]=p.map((x,i)=>x-q[i]);return Math.sqrt((2+m/256)*r*r+4*g*g+(2+(255-m)/256)*l*l)};
// il colore del giocatore non lo porta nessun altro: chi gli somiglia ne prende uno diverso, anche con uno stendardo personalizzato
function coloriR(b){const io=livCol(cleanBan(b)),K=io+REALMS.map(r=>r.fz).join();if(coloriR.k===K)return 0;coloriR.k=K;const us=[],sc=(c,min)=>{const ok=x=>lonC(x,io)>165&&us.every(y=>lonC(x,y)>min);if(ok(c))return c;return TINTE.find(ok)||[...TINTE].sort((x,y)=>Math.min(lonC(y,io)*.7,...us.map(u=>lonC(y,u)))-Math.min(lonC(x,io)*.7,...us.map(u=>lonC(x,u))))[0]};
  for(const r of REALMS){r.c=sc(RCO[r.fz]||r.c,105);us.push(r.c)}
  const C0=coloriR.c0||(coloriR.c0=CITD.map(d=>d.c));CITD.forEach((d,i)=>{const c=lonC(C0[i],io)>165?C0[i]:TINTE.map((t,k)=>TINTE[(k+i)%TINTE.length]).find(t=>lonC(t,io)>165);if(d.c!==c){d.c=c;for(const k in UM)if(k.endsWith('_c'+i))delete UM[k]}});regniUM();return 1}
window.coloriR=coloriR;
const FZ0={re:REALMS.slice(),er:ER4.slice(),dp:DP3.slice(),sl:SL3.slice(),fh:FH3.slice(),fv:FV3.slice()};
let FZ='firenze';
const fzOk=k=>Object.hasOwn(FAZ,k)?k:'firenze';
// sulla mappa Italia si sceglie solo tra stati con uno sbocco sul mare (terra:1 = senza costa); al posto di Milano, che è una città già fatta, c'è Genova
const RE_GE={n:"Republic of Genoa",r:"Doge Pietro Fregoso",c:'#2f6fa8',ag:.45,base:5,isl:"Genoa",sell:['oil','salt','planks','coal'],buy:['grain','iron','cloth','wine','cheese','maiolica'],d:"Shipowners and bankers. It defends its trade before its borders and never forgives whoever takes a route from it."};
const fzOkM=(k,m)=>{k=fzOk(k);return m==='ita'&&FAZ[k].terra?'firenze':k};
// posti delle regioni: 0 al giocatore, 1-3 ai regni rivali; chi cede il posto si scambia con la Toscana
const fzOrd=(k,mi)=>{const f=FAZ[k],o=FZ0.er.map((_,i)=>i);if(f.casa){const a=f.senza!==undefined?f.senza+1:f.casa;o[0]=f.casa;o[a]=0;if(a!==f.casa)o[f.casa]=a}if(mi&&f.senza!==0)[o[1],o[4]]=[o[4],o[1]];return o};
// mi = partita sulla mappa Italia con Milano come città; le partite più vecchie restano com'erano
function fazione(k,mi){FZ=k=fzOk(k);const f=FAZ[k],o=fzOrd(k,mi),met=(A,B)=>o.forEach((j,i)=>{if(i<A.length)A[i]=B[j]});for(let i=0;i<3;i++){const q=f.senza===i?'firenze':mi&&!i?'genova':['milano','venezia','napoli'][i];REALMS[i]={...(q==='firenze'?RE_FI:q==='genova'?RE_GE:FZ0.re[i]),fz:q};RBAN[i]=FAZ[q].b}met(ER4,FZ0.er);met(DP3,FZ0.dp);met(SL3,FZ0.sl);met(FH3,FZ0.fh);met(FV3,FZ0.fv);coloriR.k='';coloriR(f.b);setBan.d=0}
// soldati e ambasciatori con i colori dei regni di questa partita
function regniUM(){for(let i=0;i<3;i++){const o=KU(REALMS[i].c,RBAN[i].e,RBAN[i]),c=REALMS[i].c;for(const k in o)UM[k+'_'+i]=o[k];UM['amb_'+i]=g=>ambG(g,c)}rinaUM()}
// ---- scelta nella schermata di fondazione
let TF='firenze';try{TF=fzOk(localStorage.getItem('bc_fz'))}catch(e){}
function drawFz(){const f=FAZ[TF];$('tfaz').innerHTML=Object.keys(FAZ).map(k=>`<button type="button" data-f="${k}" class="${k===TF?'on':''}" aria-pressed="${k===TF}"><img src="${banImg(FAZ[k].b,80,96)}" alt=""><span>${FAZ[k].n}</span></button>`).join('');$('tfd').innerHTML=`<img class="sov" decoding="sync" src="${TF==='firenze'?'data:image/webp;base64,'+RITR.lorenzo:sovImg(TF)}" alt=""><h3>${f.t}</h3><span>${f.s}</span><p>${f.d}</p><p><b>Advantage</b> ${f.v}</p>${typeof GLORIE==='object'?`<p><b>Pride</b> ${GLORIE[TF].map(t=>B[t].n).join(" and ")}</p>`:''}<p><b>Maps</b> ${f.terra?"Archipelago. On the Italy map it is a city to deal with, because it has no access to the sea.":"Archipelago and Italy."}</p>`}
// lo stendardo è quello della fazione, a meno che il giocatore non l'abbia cambiato a mano per la stessa fazione
function banFz(){TB={...FAZ[TF].b};coloriR(TB);try{localStorage.setItem('bc_ban',JSON.stringify(TB));localStorage.removeItem('bc_bm')}catch(e){}}
const banMio=()=>{try{return localStorage.getItem('bc_bm')===TF}catch(e){return false}};
$('tsto').onclick=()=>{banFz();drawTB()};
function sceltaFz(k,nome){TF=fzOk(k);banFz();if(nome)$('tname').value=FAZ[TF].n;try{localStorage.setItem('bc_fz',TF);}catch(e){}if(FAZ[TF].terra)tmapk='arc';fazione(TF,tmapk==='ita');drawFz();drawTB()}
$('tfaz').onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=$('tname').value.trim();sceltaFz(b.dataset.f,!v||Object.values(FAZ).some(f=>f.n===v))};
