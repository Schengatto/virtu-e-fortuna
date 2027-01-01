// LE ALTRE DUE VIE: il Banchiere presta ai sovrani d'Europa, il Paciere tiene unita la Lega italica
// ---- il Banchiere. Tre grandi prestiti: si sceglie il debitore, si aspetta un anno e almeno una volta qualcuno non paga
const TES_B=1e6,SOMME=[150000,220000,300000],ESAT=30000;
const SOVR=[ // nome, interesse, probabilità che non paghi, indole
 ['Il re di Francia',.35,.25,'Arma un esercito per le sue guerre. Di solito onora i debiti, quando vince.'],
 ['Il re d’Inghilterra',.6,.55,'Promette moltissimo, ma deve già denaro a mezza Europa.'],
 ['Il duca di Borgogna',.45,.35,'Ama feste e arazzi, e spende più di quanto incassa.'],
 ['Il re d’Aragona',.4,.3,'Ha una grande flotta e molti nemici sul mare.'],
 ['Il re del Portogallo',.25,.1,'Manda navi lungo le coste d’Africa e paga sempre puntuale.'],
 ['Il re d’Ungheria',.5,.4,'Difende il confine contro i Turchi, e la guerra costa.']];
const fidN=p=>p<.2?'Affidabile':p<.33?'Abbastanza affidabile':p<.45?'Incerto':'Rischioso',bkS=()=>S.gl?.bk,solN=()=>S.u.filter(u=>!u.dead&&!u.ally).length;
function bkOff(){const b=bkS(),L=SOVR.map((_,i)=>i).filter(i=>!b.h.includes(i));for(let i=L.length;i-->1;){const j=Math.floor(Math.random()*(i+1));[L[i],L[j]]=[L[j],L[i]]}b.of=L.slice(0,3)}
function bkChiudi(g,m,k){const b=bkS(),n=SOVR[b.cur.k][0];if(g>0)S.gold+=inG('banco',Math.round(g));b.cur=null;b.n++;emit(n+m,k,undefined);sfx(k==='good'?'coin':'err');if(b.n<3)bkOff()}
function bkSec(){const b=bkS();if(!b)return;const c=b.cur;if(!c){if(b.n>2&&S.gold>=TES_B)gloVinci('ban');return}if(S.time<c.t)return;const[n,i,p]=SOVR[c.k],s=SOMME[b.n],f=c.s;
  if(f===0){if(Math.random()<p||b.n===2&&!b.d){c.s=1;c.t=S.time+YEAR/2;b.d++;cro('insolv',c.k);emit(n+' non può pagare il debito. Decidi che cosa fare.','bad');sfx('horn');provaApri()}else{cro('saldo',c.k);bkChiudi(s*(1+i),' ha restituito tutto con gli interessi, '+fm(Math.round(s*(1+i)))+' monete.','good')}}
  else if(f===1)bkScelta('att');else if(f===2)bkChiudi(s,' ha restituito il capitale, '+fm(s)+' monete.','good');
  else if(Math.random()<.7)bkChiudi(s*(1+i),' ha pagato davanti ai tuoi armati, '+fm(Math.round(s*(1+i)))+' monete.','good');else bkChiudi(0,' ha respinto i tuoi esattori. Il prestito è perduto.','bad')}
function bkScelta(v){const b=bkS(),c=b?.cur;if(!c||c.s!==1)return;if(v==='ven')return bkChiudi(SOMME[b.n]*.6,' ora deve tutto ad altri banchieri. Hai incassato '+fm(SOMME[b.n]*.6)+' monete.','good');if(v==='arm'){if(S.gold<ESAT||solN()<30)return;S.gold-=outG('spedi',ESAT);c.s=3;c.t=S.time+YEAR/2;return}c.s=2;c.t=S.time+YEAR}
function bkPresta(i){const b=bkS(),s=SOMME[b?.n];if(!b||b.cur||b.n>2||!b.of.includes(i))return;if(S.gold<s)return say('monete insufficienti');S.gold-=outG('dipl',s);b.h.push(i);b.cur={k:i,s:0,t:S.time+YEAR};cro('presta',i);sfx('coin')}
VIE.ban={n:'Il Banchiere',m:'La via dell’oro',c:'#a3762e',im:()=>bico('bank',2),d:'Re e duchi fanno la guerra con il denaro degli altri. Diventa chi lo presta.',
 f:()=>[['Livello del banco',(S.b.filter(b=>b.t==='bank'&&!b.o&&b.grow>=1).reduce((a,b)=>Math.max(a,b.l+1),0)),3],['Rotte avviate',(S.rt||[]).filter(r=>r.n>0).length,4,'Con almeno un viaggio concluso'],['Monete in cassa',Math.floor(Math.max(0,S.gold)),TES_B]],
 t:'I debiti dei re',p:'Concedi tre grandi prestiti ai sovrani d’Europa. Qualcuno non pagherà. Alla fine il tesoro deve tornare a un milione di monete.',
 on:()=>!!bkS(),pc:()=>{const b=bkS();return b.n>2?.75+.25*clamp(S.gold/TES_B,0,1):b.n*.25},rg:()=>'Prestiti conclusi '+bkS().n+' su 3',bt:'Apri il credito ai re',go(){glo().bk={n:0,h:[],of:[],cur:null,d:0};bkOff();cro('credito');UI.prova()},
 st(){const b=bkS(),c=b.cur,m=()=>mesiT(Math.max(1,c.t-S.time));if(!c)return b.n>2?'Riporta il tesoro a un milione di monete per chiudere i conti.':'I sovrani aspettano una risposta, scegli a chi prestare.';const n=SOVR[c.k][0];return c.s===0?n+' restituirà il prestito fra '+m()+'.':c.s===1?n+' non può pagare. Decidi entro '+m()+'.':c.s===2?n+' ha chiesto tempo, pagherà fra '+m()+'.':'I tuoi armati tornano fra '+m()+'.'},
 ur:()=>{const b=bkS();return b.cur?b.cur.s===1:b.n<3},ap(){UI.prova()},apT:()=>{const b=bkS();return b.cur?b.cur.s===1?'Decidi':'Vedi il prestito':b.n<3?'Scegli il debitore':'Vedi i conti'},
 fi:['L’Italia ti chiama il Banchiere dei re','I libri mastri del tuo banco pesano più di un esercito, e nelle corti d’Europa si parla sottovoce del tuo nome.']};

// ---- il Paciere. Sei crisi fra gli alleati: ogni scelta muove la concordia, che alla fine deve essere almeno 50
const CONC=50,CRISI=[ // testo con A e B, poi le scelte: frase, monete, concordia, rapporti con A e con B
 [(a,b)=>a+' e '+b+' litigano per alcune terre di confine e si stanno già armando.',[['Fai da arbitro e manda doni a entrambi',6000,14,4,4],['Dai ragione al primo',0,-6,12,-15],['Lascia che se la vedano da soli',0,-20,-5,-5]]],
 [(a,b)=>'La carestia ha colpito '+a+'. I suoi ambasciatori chiedono aiuto alla Lega.',[['Compra grano per tutta la città',7000,16,12,2],['Manda un piccolo aiuto',2500,4,4,0],['Spiega che non puoi fare nulla',0,-18,-15,-3]]],
 [(a,b)=>'I corsari saccheggiano le coste. '+a+' propone una flotta comune.',[['Paga la parte più grande',8000,16,8,8],['Contribuisci come gli altri',3500,5,3,3],['Ognuno difenda le sue coste',0,-15,-8,-8]]],
 [(a,b)=>'Il signore di '+a+' è morto e due eredi si contendono il titolo. '+b+' ne appoggia uno.',[['Convoca una dieta e ospita tutti',5500,13,5,5],['Riconosci subito l’erede più anziano',0,-5,8,-12],['Non prendere posizione',0,-14,-6,-2]]],
 [(a,b)=>'Nel tuo castello viene scoperta una spia di '+a+'.',[['Rimandala a casa in segreto',0,7,6,0],['Chiedi un risarcimento',-4000,-12,-12,0],['Denuncia tutto in pubblico',0,-18,-20,4]]],
 [(a,b)=>a+' e '+b+' vogliono unire le famiglie con un matrimonio, e ti chiedono di ospitarlo.',[['Organizza una festa memorabile',7500,16,8,8],['Offri una cerimonia modesta',2500,5,3,3],['Rifiuta con cortesia',0,-16,-8,-8]]],
 [(a,b)=>a+' accusa '+b+' di battere monete false.',[['Fai controllare le monete dal tuo banco',4000,11,4,4],['Credi all’accusa',0,-8,10,-14],['Rispondi che non ti riguarda',0,-15,-5,-5]]],
 [(a,b)=>'Un predicatore infiamma le piazze di '+a+' contro la Lega.',[['Manda predicatori e artisti a parlare di pace',5000,12,5,0],['Chiedi al signore di farlo tacere',0,-3,-8,0],['Aspetta che passi',0,-12,0,0]]]];
const liS=()=>S.gl?.li,alleati=()=>[...alive().filter(i=>S.pact[i]===2).map(i=>({n:REALMS[i].isl,r:n=>rel(i,n)})),...(S.cit||[]).filter(q=>q.p===2&&!q.vas).map(q=>({n:CITD[q.i].isl,r:n=>citRel(q,n)}))];
const guerre=()=>S.war.some((w,i)=>w&&S.rv[i]?.alive)||(S.cit||[]).some(q=>q.war),pacA=()=>BIG()?5:gloRiv().length;
function liNuova(){const l=liS(),A=alleati(),U=CRISI.map((_,i)=>i).filter(i=>!l.h.includes(i)),P=U.length?U:(l.h=l.h.slice(-1),CRISI.map((_,i)=>i).filter(i=>!l.h.includes(i))),i=P[Math.floor(Math.random()*P.length)],a=Math.floor(Math.random()*A.length);let b=A.length>1?(a+1+Math.floor(Math.random()*(A.length-1)))%A.length:-1;
  l.h.push(i);l.cs={i,a:A[a]?.n||'Roma',b:b<0?'Roma':A[b].n,t:S.time+YEAR/3};emit('La Lega italica è in difficoltà e aspetta la tua parola.','war');sfx('horn');provaApri()}
function liScelta(k){const l=liS(),c=l?.cs,o=c&&CRISI[c.i][1][k];if(!o)return;if(o[1]>0&&S.gold<o[1])return say('monete insufficienti');if(o[1]>0)S.gold-=outG('dipl',o[1]);else if(o[1]<0)S.gold+=inG('dono',-o[1]);const A=alleati();A.find(q=>q.n===c.a)?.r(o[3]);A.find(q=>q.n===c.b)?.r(o[4]);l.c=clamp(l.c+o[2],0,100);l.n++;l.cs=null;l.at=S.time+YEAR*.55;
  if(l.c<=0)return liRotta();if(l.n>=6&&l.c>=CONC)return gloVinci('pac');emit('Concordia della Lega '+l.c+' su 100.'+(l.n>=6?' Serve arrivare a '+CONC+'.':''),o[2]>0?'good':'bad');sfx(o[2]>0?'coin':'err')}
function liRotta(){const g=glo();g.li=null;g.liF=S.time+YEAR;cro('rotta');emit('La Lega italica si è sciolta. Fra un anno potrai riprovare.','bad');sfx('horn')}
function liSec(){const g=glo();if(guerre())g.pz=null;else if(!Number.isFinite(g.pz))g.pz=S.time;const l=g.li;if(!l)return;const n=alleati().length;if(n<l.al){l.c=clamp(l.c-20*(l.al-n),0,100);emit('Un alleato ha lasciato la Lega. Concordia '+l.c+' su 100.','bad');if(l.c<=0){l.al=n;return liRotta()}}l.al=n;
  if(l.cs){if(S.time>l.cs.t)liScelta(2)}else if(S.time>=l.at&&!S.wv)liNuova()}
VIE.pac={n:'Il Paciere',m:'La via della pace',c:'#2b6f86',im:()=>'icons/saperi/lega.webp',d:'Un’Italia divisa è una preda. Mettila tutta intorno allo stesso tavolo.',
 f:()=>[['Alleanze giurate',alleati().length,Math.max(1,pacA()),BIG()?'Con regni e città':pacA()?'Con tutti i regni rivali':'In questa partita non ci sono regni'],['Anni senza guerre',Number.isFinite(S.gl?.pz)&&!guerre()?Math.floor((S.time-S.gl.pz)/YEAR):0,10,'Contro regni e città'],['Prestigio',Math.floor(prestige(-1)),800]],
 t:'La Lega italica',p:'Guida la Lega attraverso sei crisi. Le tue scelte muovono la concordia. Se arriva a zero la Lega si scioglie, alla fine deve essere almeno 50.',
 no:()=>(S.gl?.liF||0)>S.time?'Gli alleati torneranno a fidarsi fra '+mesiT(S.gl.liF-S.time)+'.':'',
 on:()=>!!liS(),pc:()=>liS().n/6,rg:()=>'Crisi superate '+liS().n+' su 6, concordia '+liS().c,bt:'Convoca la Lega italica',go(){glo().li={n:0,c:35,h:[],cs:null,al:alleati().length,at:S.time+YEAR/4};cro('italica');emit('La Lega italica è nata. Gli alleati guardano a te per tenerla unita.','goal');sfx('goal')},
 st(){const l=liS();return l.cs?'Una crisi divide la Lega. Decidi entro '+mesiT(Math.max(1,l.cs.t-S.time))+'.':'La Lega è in pace. Concordia '+l.c+' su 100, crisi superate '+l.n+' su 6.'},
 ur:()=>!!liS().cs,ap(){liS().cs?UI.prova():UI.vie()},apT:()=>liS().cs?'Affronta la crisi':'Vedi la Lega',
 fi:['L’Italia ti chiama il Paciere','Per la prima volta regni e città siedono allo stesso tavolo, e al posto d’onore ci sei tu.']};

// ---- la finestra della prova: offerte dei sovrani, debiti non pagati, crisi della Lega
function provaApri(){if(!PLAY||S.wv||UI.mode||UI.treeOpen||UI.techOpen||!$('modal').classList.contains('hid'))return;UI.prova()}
UI.prova=function(){const g=glo(),b=g.bk,l=g.li,ch='<div class="act"><button data-a="mclose">Più tardi</button></div>',sc=(k,t,s,no)=>`<button data-a="vcs" data-v="${k}" ${no?'disabled':''}>${t}<small>${s}</small></button>`;let h='';
  if(g.v==='ban'&&b){const c=b.cur;if(!c&&b.n<3){const s=SOMME[b.n];h=`${scnH('prestito')}<h2>Chi merita il tuo credito?</h2><p>Prestito ${b.n+1} di 3, <b>${fm(s)} monete</b> per un anno. In cassa ne hai ${fm(S.gold)}.</p><div class="sov">${b.of.map(i=>{const[n,q,p,d]=SOVR[i];return`<div><h3>${n}</h3><p>${d}</p><div class="row"><span class="f">Interesse</span><b class="pos">+${Math.round(q*100)}%</b></div><div class="row"><span class="f">Restituirebbe</span><b>${fm(Math.round(s*(1+q)))}</b></div><div class="row"><span class="f">Fiducia</span><b>${fidN(p)}</b></div><div class="act"><button class="pri" data-a="vcs" data-v="p${i}" ${S.gold<s?'disabled':''}>Concedi il prestito</button></div></div>`}).join('')}</div>`}
   else if(c?.s===1){const s=SOMME[b.n],q=SOVR[c.k][1];h=`${scnH('insolvente')}<h2>${SOVR[c.k][0]} non paga</h2><p>Il debito è di ${fm(Math.round(s*(1+q)))} monete e le sue casse sono vuote. Che cosa fai?</p><div class="scl">${sc('att','Concedi un altro anno','Riavrai sicuramente il capitale, '+fm(s)+' monete, senza interessi')}${sc('ven','Vendi il credito ad altri banchieri','Subito '+fm(s*.6)+' monete e nessun pensiero')}${sc('arm','Manda gli esattori con gli armati','Costa 30.000 monete e servono 30 soldati. Sette volte su dieci paga tutto, altrimenti perdi il prestito',S.gold<ESAT||solN()<30)}</div>`}
   else h=`${scnH('prestito')}<h2>I conti del banco</h2><p>${VIE.ban.st()}</p><p>Prestiti conclusi ${b.n} su 3.</p>`}
  else if(g.v==='pac'&&l?.cs){const c=l.cs,D=CRISI[c.i];h=`${scnH('crisi')}<h2>Crisi nella Lega</h2><p>${D[0](c.a,c.b)}</p><div class="row"><span class="f">Concordia</span><b>${l.c} su 100</b></div>${pc(l.c/100,l.c<CONC?'r':'g')}<div class="scl">${D[1].map((o,i)=>sc(i,o[0],(o[1]>0?'Costa '+fm(o[1])+' monete, ':o[1]<0?'Incassi '+fm(-o[1])+' monete, ':'')+(o[1]?'concordia ':'Concordia ')+(o[2]>0?'+':'−')+Math.abs(o[2]),o[1]>0&&S.gold<o[1])).join('')}</div>`}
  if(!h)return this.vie();this.modal(h+ch);$('modal').classList.add('wide')};
UI.acts.vcs=d=>{const g=glo(),v=d.v;if(g.v==='ban'){if(/^p\d$/.test(v))bkPresta(+v[1]);else bkScelta(v)}else if(g.v==='pac')liScelta(+v);else return;if(!g.fin||g.fin[1]<S.time-2||g.v)UI.closeM();UI.goal();UI.top()};

// ---- cronaca, salvataggio, tempo
Object.assign(CRO,{credito:()=>'Il banco apre il credito ai sovrani d’Europa.',presta:i=>'Nuovo debitore del banco, '+SOVR[i][0][0].toLowerCase()+SOVR[i][0].slice(1)+'.',insolv:i=>SOVR[i][0]+' non paga i suoi debiti.',saldo:i=>SOVR[i][0]+' salda il debito con gli interessi.',italica:()=>'Nasce la Lega italica, guidata dal casato.',rotta:()=>'La Lega italica si scioglie.'});
for(const k of['credito','italica','rotta'])CRG.add(k);
{const V0=croVale;croVale=c=>V0(c)&&(!['presta','insolv','saldo'].includes(c[1])||!!SOVR[c[2]]);
 const L0=gloLoad;gloLoad=function(d){L0(d);const g=d.gl;if(!g||typeof g!=='object')return;const q=glo(),F=Number.isFinite,K=L=>Array.isArray(L)?L.filter(i=>Number.isInteger(i)):[];if(F(g.pz))q.pz=g.pz;if(F(g.liF))q.liF=g.liF;const b=g.bk,l=g.li;
  if(b&&F(b.n)){q.bk={n:clamp(b.n|0,0,3),h:K(b.h).filter(i=>SOVR[i]),of:K(b.of).filter(i=>SOVR[i]),cur:b.cur&&SOVR[b.cur.k]&&F(b.cur.t)?{k:b.cur.k,s:clamp(b.cur.s|0,0,3),t:b.cur.t}:null,d:b.d?1:0};if(!q.bk.of.length&&q.bk.n<3)bkOff()}
  if(l&&F(l.n)&&F(l.c)&&F(l.at))q.li={n:Math.max(0,l.n|0),c:clamp(l.c,1,100),h:K(l.h).filter(i=>CRISI[i]),al:+l.al||0,at:l.at,cs:l.cs&&CRISI[l.cs.i]&&F(l.cs.t)?{i:l.cs.i,a:String(l.cs.a).slice(0,40),b:String(l.cs.b).slice(0,40),t:l.cs.t}:null}};
 const S0=second;second=function(){S0();if(!S.founded||S.demo||S.tut||S.over)return;bkSec();liSec()}}
MED.push(['medici','Il Banchiere dei re','Riporta a casa i debiti dei sovrani.'],['paciere','Il Paciere','Tieni unita la Lega italica.']);btnMed();
