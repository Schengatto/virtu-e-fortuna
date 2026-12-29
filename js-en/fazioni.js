// Fazioni dell'Italia del Quattrocento: danno stendardo, nome del borgo, terra di partenza e un vantaggio.
// casa = regione di partenza sulla mappa Italia (indice in ER4); senza = regno rivale che lascia il posto a Firenze
const FAZ={
 firenze:{n:"Florence",t:"Republic of Florence",s:'Lorenzo de’ Medici',casa:0,b:{c:1,m:0,p:0,e:2},e:{tax:.06,lus:.1},v:"Taxes +6% and luxury workshops 10% faster.",d:"Bankers, weavers and artists make the city on the Arno the most admired workshop in Europe."},
 milano:{n:"Milan",t:"Duchy of Milan",s:'Francesco Sforza',casa:4,terra:1,senza:0,b:{c:2,m:0,p:0,e:7},e:{armi:.15,udm:.05},v:"Weapon workshops 15% faster and soldier damage +5%.",d:"The Sforza duchy lives on armourers and condottieri, and reaches the sea through the port of Genoa."},
 venezia:{n:"Venice",t:"Republic of Venice",s:"Doge Francesco Foscari",casa:2,senza:1,b:{c:1,m:1,p:0,e:6},e:{nav:.15,stiva:15},v:"Ships 15% faster, with 15 more cargo slots.",d:"The Serenissima rules the eastern routes with galleys built in its own Arsenal."},
 napoli:{n:"Naples",t:"Kingdom of Naples",s:"Alfonso of Aragon",casa:3,senza:2,b:{c:4,m:1,p:3,e:4},e:{agr:.12,min:.1},v:"Fields yield 12% more and mines 10% more.",d:"The largest kingdom of the peninsula joins the fertile lands of Campania to the Aragonese court."},
 genova:{n:"Genoa",t:"Republic of Genoa",s:"the Fregoso family",casa:4,senza:0,b:{c:1,m:0,p:0,e:0},e:{vendi:.06,nav:.08},v:"Goods sell for 6% more and ships are 8% faster.",d:"Genoese sailors and financiers keep trading posts from the Black Sea to the Atlantic."},
 siena:{n:'Siena',t:"Republic of Siena",s:'Pandolfo Petrucci',casa:0,b:{c:3,m:0,p:2,e:1},e:{sci:.1,hap:2},v:"Knowledge +10% and happiness +2.",d:"The city of the Palio proudly defends its freedom, its university and its painters’ workshops."},
 ferrara:{n:'Ferrara',t:"Duchy of Ferrara",s:'Ercole d’Este',casa:9,b:{c:5,m:0,p:0,e:7},e:{tdm:.1,thp:.1},v:"Towers and walls have 10% more damage and health.",d:"The Este cast cannons famous all over Italy and are laying out a modern capital between the Po and the sea."},
 urbino:{n:'Urbino',t:"Duchy of Urbino",s:'Federico da Montefeltro',casa:11,terra:1,b:{c:0,m:1,p:3,e:7},e:{adde:.15,paga:.08},v:"Training 15% faster and soldiers’ pay 8% lower.",d:"A duchy of hills led by the most learned condottiere of the century, who loves books as much as arms."}};
const RE_FI={n:"Republic of Florence",r:'Lorenzo de’ Medici',c:'#6f5aa8',ag:.35,base:10,isl:"Florence",sell:['cloth','wine','art','books'],buy:['iron','grain','salt','hides','spice'],d:"Bankers and cloth merchants. It seeks balance among the powers and pays its helpers well."},RB_FI={c:'#6f5aa8',m:0,p:0,e:2};
// copie di partenza: ogni partita ricompone da qui regni rivali e ordine delle regioni
const FZ0={re:REALMS.slice(),rb:RBAN.slice(),er:ER4.slice(),dp:DP3.slice(),sl:SL3.slice(),fh:FH3.slice(),fv:FV3.slice()};
let FZ='firenze';
const fzOk=k=>Object.hasOwn(FAZ,k)?k:'firenze';
// sulla mappa Italia si sceglie solo tra stati con uno sbocco sul mare (terra:1 = senza costa); al posto di Milano, che è una città già fatta, c'è Genova
const RE_GE={n:"Republic of Genoa",r:"Doge Pietro Fregoso",c:'#2f6fa8',ag:.45,base:5,isl:"Genoa",sell:['oil','salt','planks','coal'],buy:['grain','iron','cloth','wine','cheese'],d:"Shipowners and bankers. It defends its trade before its borders and never forgives whoever takes a route from it."},RB_GE={c:'#2f6fa8',m:0,p:0,e:0};
const fzOkM=(k,m)=>{k=fzOk(k);return m==='ita'&&FAZ[k].terra?'firenze':k};
// posti delle regioni: 0 al giocatore, 1-3 ai regni rivali; chi cede il posto si scambia con la Toscana
const fzOrd=(k,mi)=>{const f=FAZ[k],o=FZ0.er.map((_,i)=>i);if(f.casa){const a=f.senza!==undefined?f.senza+1:f.casa;o[0]=f.casa;o[a]=0;if(a!==f.casa)o[f.casa]=a}if(mi&&f.senza!==0)[o[1],o[4]]=[o[4],o[1]];return o};
// mi = partita sulla mappa Italia con Milano come città; le partite più vecchie restano com'erano
function fazione(k,mi){FZ=k=fzOk(k);const f=FAZ[k],o=fzOrd(k,mi),met=(A,B)=>o.forEach((j,i)=>{if(i<A.length)A[i]=B[j]});for(let i=0;i<3;i++){REALMS[i]=f.senza===i?RE_FI:mi&&!i?RE_GE:FZ0.re[i];RBAN[i]=f.senza===i?RB_FI:mi&&!i?RB_GE:FZ0.rb[i]}met(ER4,FZ0.er);met(DP3,FZ0.dp);met(SL3,FZ0.sl);met(FH3,FZ0.fh);met(FV3,FZ0.fv);regniUM();setBan.d=0}
// soldati e ambasciatori con i colori dei regni di questa partita
function regniUM(){for(let i=0;i<3;i++){const o=KU(REALMS[i].c,RBAN[i].e),c=REALMS[i].c;for(const k in o)UM[k+'_'+i]=o[k];UM['amb_'+i]=g=>ambG(g,c)}rinaUM()}
// ---- scelta nella schermata di fondazione
let TF='firenze';try{TF=fzOk(localStorage.getItem('bc_fz'))}catch(e){}
function drawFz(){const f=FAZ[TF];$('tfaz').innerHTML=Object.keys(FAZ).map(k=>`<button type="button" data-f="${k}" class="${k===TF?'on':''}" aria-pressed="${k===TF}"><img src="${banImg(FAZ[k].b,80,96)}" alt=""><span>${FAZ[k].n}</span></button>`).join('');$('tfd').innerHTML=`<img src="${banImg(f.b,168,202)}" alt=""><h3>${f.t}</h3><span>${f.s}</span><p>${f.d}</p><p><b>Advantage</b> ${f.v}</p><p><b>Maps</b> ${f.terra?"Archipelago. On the Italy map it is a city to deal with, because it has no access to the sea.":"Archipelago and Italy."}</p>`}
function sceltaFz(k,nome){TF=fzOk(k);TB={...FAZ[TF].b};if(nome)$('tname').value=FAZ[TF].n;try{localStorage.setItem('bc_fz',TF);localStorage.setItem('bc_ban',JSON.stringify(TB))}catch(e){}if(FAZ[TF].terra)tmapk='arc';fazione(TF,tmapk==='ita');drawFz();drawTB()}
$('tfaz').onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=$('tname').value.trim();sceltaFz(b.dataset.f,!v||Object.values(FAZ).some(f=>f.n===v))};
