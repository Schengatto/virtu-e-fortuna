// LE ALTRE DUE VIE: il Banchiere presta ai sovrani d'Europa, il Paciere tiene unita la Lega italica
// ---- il Banchiere. Tre grandi prestiti: si sceglie il debitore, si aspetta un anno e almeno una volta qualcuno non paga
const TES_B=1e6,SOMME=[150000,220000,300000],ESAT=30000;
const SOVR=[ // nome, interesse, probabilità che non paghi, indole
 ["The King of France",.35,.25,"He is arming a host for his wars. He usually honours his debts, when he wins."],
 ["The King of England",.6,.55,"He promises a great deal, but already owes money to half of Europe."],
 ["The Duke of Burgundy",.45,.35,"He loves feasts and tapestries, and spends more than he earns."],
 ["The King of Aragon",.4,.3,"He has a great fleet and many enemies at sea."],
 ["The King of Portugal",.25,.1,"He sends ships along the coast of Africa and always pays on time."],
 ["The King of Hungary",.5,.4,"He defends the border against the Turks, and war is costly."]];
const fidN=p=>p<.2?"Reliable":p<.33?"Fairly reliable":p<.45?"Uncertain":"Risky",bkS=()=>S.gl?.bk,solN=()=>S.u.filter(u=>!u.dead&&!u.ally).length;
function bkOff(){const b=bkS(),L=SOVR.map((_,i)=>i).filter(i=>!b.h.includes(i));for(let i=L.length;i-->1;){const j=Math.floor(Math.random()*(i+1));[L[i],L[j]]=[L[j],L[i]]}b.of=L.slice(0,3)}
function bkChiudi(g,m,k){const b=bkS(),n=SOVR[b.cur.k][0];if(g>0)S.gold+=inG('banco',Math.round(g));b.cur=null;b.n++;emit(n+m,k,undefined);sfx(k==='good'?'coin':'err');if(b.n<3)bkOff()}
function bkSec(){const b=bkS();if(!b)return;const c=b.cur;if(!c){if(b.n>2&&S.gold>=TES_B)gloVinci('ban');return}if(S.time<c.t)return;const[n,i,p]=SOVR[c.k],s=SOMME[b.n],f=c.s;
  if(f===0){if(Math.random()<p||b.n===2&&!b.d){c.s=1;c.t=S.time+YEAR/2;b.d++;cro('insolv',c.k);emit(n+" cannot pay the debt. Decide what to do.",'bad');sfx('horn');provaApri()}else{cro('saldo',c.k);bkChiudi(s*(1+i)," has repaid everything with interest, "+fm(Math.round(s*(1+i)))+" coins.",'good')}}
  else if(f===1)bkScelta('att');else if(f===2)bkChiudi(s," has repaid the capital, "+fm(s)+" coins.",'good');
  else if(Math.random()<.7)bkChiudi(s*(1+i)," paid up in front of your soldiers, "+fm(Math.round(s*(1+i)))+" coins.",'good');else bkChiudi(0," turned your collectors away. The loan is lost.",'bad')}
function bkScelta(v){const b=bkS(),c=b?.cur;if(!c||c.s!==1)return;if(v==='ven')return bkChiudi(SOMME[b.n]*.6," now owes everything to other bankers. You received "+fm(SOMME[b.n]*.6)+" coins.",'good');if(v==='arm'){if(S.gold<ESAT||solN()<30)return;S.gold-=outG('spedi',ESAT);c.s=3;c.t=S.time+YEAR/2;return}c.s=2;c.t=S.time+YEAR}
function bkPresta(i){const b=bkS(),s=SOMME[b?.n];if(!b||b.cur||b.n>2||!b.of.includes(i))return;if(S.gold<s)return say("not enough coins");S.gold-=outG('dipl',s);b.h.push(i);b.cur={k:i,s:0,t:S.time+YEAR};cro('presta',i);sfx('coin')}
VIE.ban={n:"The Banker",m:"The path of gold",c:'#a3762e',im:()=>bico('bank',2),d:"Kings and dukes wage war with other people’s money. Become the one who lends it.",
 f:()=>[["Bank level",(S.b.filter(b=>b.t==='bank'&&!b.o&&b.grow>=1).reduce((a,b)=>Math.max(a,b.l+1),0)),3],["Running routes",(S.rt||[]).filter(r=>r.n>0).length,4,"With at least one completed journey"],["Coins in the treasury",Math.floor(Math.max(0,S.gold)),TES_B]],
 t:"The debts of kings",p:"Grant three great loans to the sovereigns of Europe. Someone will not pay. In the end the treasury must be back at one million coins.",
 on:()=>!!bkS(),pc:()=>{const b=bkS();return b.n>2?.75+.25*clamp(S.gold/TES_B,0,1):b.n*.25},rg:()=>"Loans closed "+bkS().n+" of 3",bt:"Open credit to kings",go(){glo().bk={n:0,h:[],of:[],cur:null,d:0};bkOff();cro('credito');UI.prova()},
 st(){const b=bkS(),c=b.cur,m=()=>mesiT(Math.max(1,c.t-S.time));if(!c)return b.n>2?"Bring the treasury back to one million coins to close the books.":"The sovereigns await an answer, choose whom to lend to.";const n=SOVR[c.k][0];return c.s===0?n+" will repay the loan in "+m()+'.':c.s===1?n+" cannot pay. Decide within "+m()+'.':c.s===2?n+" asked for time and will pay in "+m()+'.':"Your soldiers return in "+m()+'.'},
 ur:()=>{const b=bkS();return b.cur?b.cur.s===1:b.n<3},ap(){UI.prova()},apT:()=>{const b=bkS();return b.cur?b.cur.s===1?"Decide":"See the loan":b.n<3?"Choose the debtor":"See the books"},
 fi:["Italy calls you the Banker of kings","The ledgers of your bank weigh more than an army, and your name is whispered in the courts of Europe."]};

// ---- il Paciere. Sei crisi fra gli alleati: ogni scelta muove la concordia, che alla fine deve essere almeno 50
const CONC=50,CRISI=[ // testo con A e B, poi le scelte: frase, monete, concordia, rapporti con A e con B
 [(a,b)=>a+" and "+b+" are quarrelling over some border lands and are already arming.",[["Act as arbiter and send gifts to both",6000,14,4,4],["Side with the first",0,-6,12,-15],["Let them sort it out themselves",0,-20,-5,-5]]],
 [(a,b)=>"Famine has struck "+a+". Its ambassadors ask the League for help.",[["Buy grain for the whole city",7000,16,12,2],["Send a little help",2500,4,4,0],["Explain that you can do nothing",0,-18,-15,-3]]],
 [(a,b)=>"Corsairs are plundering the coasts. "+a+" proposes a common fleet.",[["Pay the largest share",8000,16,8,8],["Contribute like the others",3500,5,3,3],["Let each defend its own coast",0,-15,-8,-8]]],
 [(a,b)=>"The lord of "+a+" has died and two heirs contend for the title. "+b+" backs one of them.",[["Summon a diet and host everyone",5500,13,5,5],["Recognise the elder heir at once",0,-5,8,-12],["Take no side",0,-14,-6,-2]]],
 [(a,b)=>"A spy has been found in your castle, sent by "+a+'.',[["Send them home in secret",0,7,6,0],["Demand compensation",-4000,-12,-12,0],["Denounce it all in public",0,-18,-20,4]]],
 [(a,b)=>a+" and "+b+" wish to join their families in marriage, and ask you to host it.",[["Hold a memorable feast",7500,16,8,8],["Offer a modest ceremony",2500,5,3,3],["Decline politely",0,-16,-8,-8]]],
 [(a,b)=>a+" accuses "+b+" of minting false coins.",[["Have your bank check the coins",4000,11,4,4],["Believe the accusation",0,-8,10,-14],["Reply that it is not your concern",0,-15,-5,-5]]],
 [(a,b)=>"A preacher inflames the squares against the League in "+a+" .",[["Send preachers and artists to speak of peace",5000,12,5,0],["Ask the lord to silence him",0,-3,-8,0],["Wait for it to pass",0,-12,0,0]]]];
const liS=()=>S.gl?.li,alleati=()=>[...alive().filter(i=>S.pact[i]===2).map(i=>({n:REALMS[i].isl,r:n=>rel(i,n)})),...(S.cit||[]).filter(q=>q.p===2&&!q.vas).map(q=>({n:CITD[q.i].isl,r:n=>citRel(q,n)}))];
const guerre=()=>S.war.some((w,i)=>w&&S.rv[i]?.alive)||(S.cit||[]).some(q=>q.war),pacA=()=>BIG()?5:gloRiv().length;
function liNuova(){const l=liS(),A=alleati(),U=CRISI.map((_,i)=>i).filter(i=>!l.h.includes(i)),P=U.length?U:(l.h=l.h.slice(-1),CRISI.map((_,i)=>i).filter(i=>!l.h.includes(i))),i=P[Math.floor(Math.random()*P.length)],a=Math.floor(Math.random()*A.length);let b=A.length>1?(a+1+Math.floor(Math.random()*(A.length-1)))%A.length:-1;
  l.h.push(i);l.cs={i,a:A[a]?.n||"Rome",b:b<0?"Rome":A[b].n,t:S.time+YEAR/3};emit("The Italic League is in trouble and awaits your word.",'war');sfx('horn');provaApri()}
function liScelta(k){const l=liS(),c=l?.cs,o=c&&CRISI[c.i][1][k];if(!o)return;if(o[1]>0&&S.gold<o[1])return say("not enough coins");if(o[1]>0)S.gold-=outG('dipl',o[1]);else if(o[1]<0)S.gold+=inG('dono',-o[1]);const A=alleati();A.find(q=>q.n===c.a)?.r(o[3]);A.find(q=>q.n===c.b)?.r(o[4]);l.c=clamp(l.c+o[2],0,100);l.n++;l.cs=null;l.at=S.time+YEAR*.55;
  if(l.c<=0)return liRotta();if(l.n>=6&&l.c>=CONC)return gloVinci('pac');emit("Harmony of the League "+l.c+" of 100."+(l.n>=6?" It must reach "+CONC+'.':''),o[2]>0?'good':'bad');sfx(o[2]>0?'coin':'err')}
function liRotta(){const g=glo();g.li=null;g.liF=S.time+YEAR;cro('rotta');emit("The Italic League has dissolved. In a year you can try again.",'bad');sfx('horn')}
function liSec(){const g=glo();if(guerre())g.pz=null;else if(!Number.isFinite(g.pz))g.pz=S.time;const l=g.li;if(!l)return;const n=alleati().length;if(n<l.al){l.c=clamp(l.c-20*(l.al-n),0,100);emit("An ally has left the League. Harmony "+l.c+" of 100.",'bad');if(l.c<=0){l.al=n;return liRotta()}}l.al=n;
  if(l.cs){if(S.time>l.cs.t)liScelta(2)}else if(S.time>=l.at&&!S.wv)liNuova()}
VIE.pac={n:"The Peacemaker",m:"The path of peace",c:'#2b6f86',im:()=>'icons/saperi/lega.webp',d:"A divided Italy is prey. Bring it all around the same table.",
 f:()=>[["Sworn alliances",alleati().length,Math.max(1,pacA()),BIG()?"With realms and cities":pacA()?"With all the rival realms":"There are no realms in this game"],["Years without war",Number.isFinite(S.gl?.pz)&&!guerre()?Math.floor((S.time-S.gl.pz)/YEAR):0,10,"Against realms and cities"],["Prestige",Math.floor(prestige(-1)),800]],
 t:"The Italic League",p:"Lead the League through six crises. Your choices move its harmony. At zero the League dissolves, and at the end it must be at least 50.",
 no:()=>(S.gl?.liF||0)>S.time?"The allies will trust you again in "+mesiT(S.gl.liF-S.time)+'.':'',
 on:()=>!!liS(),pc:()=>liS().n/6,rg:()=>"Crises overcome "+liS().n+" of 6, harmony "+liS().c,bt:"Summon the Italic League",go(){glo().li={n:0,c:35,h:[],cs:null,al:alleati().length,at:S.time+YEAR/4};cro('italica');emit("The Italic League is born. The allies look to you to hold it together.",'goal');sfx('goal')},
 st(){const l=liS();return l.cs?"A crisis divides the League. Decide within "+mesiT(Math.max(1,l.cs.t-S.time))+'.':"The League is at peace. Harmony "+l.c+" of 100, crises overcome "+l.n+" of 6."},
 ur:()=>!!liS().cs,ap(){liS().cs?UI.prova():UI.vie()},apT:()=>liS().cs?"Face the crisis":"See the League",
 fi:["Italy calls you the Peacemaker","For the first time realms and cities sit at the same table, and the place of honour is yours."]};

// ---- la finestra della prova: offerte dei sovrani, debiti non pagati, crisi della Lega
function provaApri(){if(!PLAY||S.wv||UI.mode||UI.treeOpen||UI.techOpen||!$('modal').classList.contains('hid'))return;UI.prova()}
UI.prova=function(){const g=glo(),b=g.bk,l=g.li,ch="<div class=\"act\"><button data-a=\"mclose\">Later</button></div>",sc=(k,t,s,no)=>`<button data-a="vcs" data-v="${k}" ${no?'disabled':''}>${t}<small>${s}</small></button>`;let h='';
  if(g.v==='ban'&&b){const c=b.cur;if(!c&&b.n<3){const s=SOMME[b.n];h=`${scnH('prestito')}<h2>Who deserves your credit?</h2><p>Loan ${b.n+1} of 3, <b>${fm(s)} coins</b> for one year. You have in the treasury ${fm(S.gold)}.</p><div class="sov">${b.of.map(i=>{const[n,q,p,d]=SOVR[i];return`<div><h3>${n}</h3><p>${d}</p><div class="row"><span class="f">Interest</span><b class="pos">+${Math.round(q*100)}%</b></div><div class="row"><span class="f">Would repay</span><b>${fm(Math.round(s*(1+q)))}</b></div><div class="row"><span class="f">Trust</span><b>${fidN(p)}</b></div><div class="act"><button class="pri" data-a="vcs" data-v="p${i}" ${S.gold<s?'disabled':''}>Grant the loan</button></div></div>`}).join('')}</div>`}
   else if(c?.s===1){const s=SOMME[b.n],q=SOVR[c.k][1];h=`${scnH('insolvente')}<h2>${SOVR[c.k][0]} does not pay</h2><p>The debt is ${fm(Math.round(s*(1+q)))} coins and the coffers are empty. What do you do?</p><div class="scl">${sc('att',"Grant another year","You will surely get the capital back, "+fm(s)+" coins, without interest")}${sc('ven',"Sell the credit to other bankers","At once "+fm(s*.6)+" coins and no worries")}${sc('arm',"Send the collectors with soldiers","Costs 30,000 coins and needs 30 soldiers. Seven times in ten everything is paid, otherwise you lose the loan",S.gold<ESAT||solN()<30)}</div>`}
   else h=`${scnH('prestito')}<h2>The bank’s books</h2><p>${VIE.ban.st()}</p><p>Loans closed ${b.n} of 3.</p>`}
  else if(g.v==='pac'&&l?.cs){const c=l.cs,D=CRISI[c.i];h=`${scnH('crisi')}<h2>Crisis in the League</h2><p>${D[0](c.a,c.b)}</p><div class="row"><span class="f">Harmony</span><b>${l.c} of 100</b></div>${pc(l.c/100,l.c<CONC?'r':'g')}<div class="scl">${D[1].map((o,i)=>sc(i,o[0],(o[1]>0?"Costs "+fm(o[1])+" coins, ":o[1]<0?"You receive "+fm(-o[1])+" coins, ":'')+(o[1]?"harmony ":"Harmony ")+(o[2]>0?'+':'−')+Math.abs(o[2]),o[1]>0&&S.gold<o[1])).join('')}</div>`}
  if(!h)return this.vie();this.modal(h+ch);$('modal').classList.add('wide')};
UI.acts.vcs=d=>{const g=glo(),v=d.v;if(g.v==='ban'){if(/^p\d$/.test(v))bkPresta(+v[1]);else bkScelta(v)}else if(g.v==='pac')liScelta(+v);else return;if(!g.fin||g.fin[1]<S.time-2||g.v)UI.closeM();UI.goal();UI.top()};

// ---- cronaca, salvataggio, tempo
Object.assign(CRO,{credito:()=>"The bank opens credit to the sovereigns of Europe.",presta:i=>"New debtor of the bank, "+SOVR[i][0][0].toLowerCase()+SOVR[i][0].slice(1)+'.',insolv:i=>SOVR[i][0]+" does not pay the debts.",saldo:i=>SOVR[i][0]+" settles the debt with interest.",italica:()=>"The Italic League is born, led by the house.",rotta:()=>"The Italic League dissolves."});
for(const k of['credito','italica','rotta'])CRG.add(k);
{const V0=croVale;croVale=c=>V0(c)&&(!['presta','insolv','saldo'].includes(c[1])||!!SOVR[c[2]]);
 const L0=gloLoad;gloLoad=function(d){L0(d);const g=d.gl;if(!g||typeof g!=='object')return;const q=glo(),F=Number.isFinite,K=L=>Array.isArray(L)?L.filter(i=>Number.isInteger(i)):[];if(F(g.pz))q.pz=g.pz;if(F(g.liF))q.liF=g.liF;const b=g.bk,l=g.li;
  if(b&&F(b.n)){q.bk={n:clamp(b.n|0,0,3),h:K(b.h).filter(i=>SOVR[i]),of:K(b.of).filter(i=>SOVR[i]),cur:b.cur&&SOVR[b.cur.k]&&F(b.cur.t)?{k:b.cur.k,s:clamp(b.cur.s|0,0,3),t:b.cur.t}:null,d:b.d?1:0};if(!q.bk.of.length&&q.bk.n<3)bkOff()}
  if(l&&F(l.n)&&F(l.c)&&F(l.at))q.li={n:Math.max(0,l.n|0),c:clamp(l.c,1,100),h:K(l.h).filter(i=>CRISI[i]),al:+l.al||0,at:l.at,cs:l.cs&&CRISI[l.cs.i]&&F(l.cs.t)?{i:l.cs.i,a:String(l.cs.a).slice(0,40),b:String(l.cs.b).slice(0,40),t:l.cs.t}:null}};
 const S0=second;second=function(){S0();if(!S.founded||S.demo||S.tut||S.over)return;bkSec();liSec()}}
MED.push(['medici',"The Banker of kings","Bring home the debts of sovereigns."],['paciere',"The Peacemaker","Hold the Italic League together."]);btnMed();
