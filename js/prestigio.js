'use strict';
// PRESTIGIO: la fama del feudo. Nasce da gente, edifici, castelli, artisti e soprattutto monumenti; porta felicità, forestieri e talenti, ma anche nemici
const PREG={aiuola:1,garden:3,statua:4,fontana:10,piazza:10,parco:20,monumento:45,piazzona:65,arco:80,battistero:95,colosso:115,tempio:145,anfiteatro:220,opera:90};
const FAMA=[[0,'Borgo sconosciuto'],[150,'Borgo rispettato'],[350,'Città nota'],[600,'Città illustre'],[1050,'Splendore d’Italia'],[1600,'Faro del Rinascimento']], PMAX=2000;
// quanto pesa un abitante secondo la sua casa, i punti del castello per livello e la parte che vale ogni copia in più dello stesso edificio
const PCASA=[.3,.5,.85,1.4],PCAST=[20,50,90,140,200],PCOPIA=.6;
const intatto=b=>b.grow>=1&&!b.dead&&!(b.site&&!b.site.up)?.25+.75*clamp(b.hp/maxHp(b),0,1):0;
// la prima costruzione di un tipo vale tutto, le copie sempre meno: conta la varietà, non la quantità
function copie(L,val){const T={};for(const b of L){const v=val(b);if(v>0)(T[b.t]||(T[b.t]=[])).push(v)}let s=0;for(const t in T)T[t].sort((a,b)=>b-a).forEach((v,k)=>s+=v*PCOPIA**k);return s}
const eCivile=b=>!PREG[b.t]&&!B[b.t].line&&!B[b.t].trap&&!['house','castle','rocca','hall','port','outpost','wall','gate','tower','stakes','fossa'].includes(b.t);
function presParti(i){const io=i<0,L=io?S.b:S.rv[i].b,h=clamp((io?S.hap??60:62)/100,0,1);let pop=0;for(const b of L)if(b.t==='house'&&b.grow>=1&&!b.dead)pop+=(io?b.n||0:TIERS[b.l].cap*.9)*PCASA[b.l];
  const K=L.find(b=>b.t==='castle'&&b.grow>=1&&!b.dead),H=L.find(b=>b.t==='hall'&&b.grow>=1),lv=io?(K?K.l:-1):Math.max(K?K.l:-1,H?H.l:-1);
  return{
    pop:4.2*Math.pow(pop*(.4+1.1*h),.62), // cresce sempre, ma una metropoli non schiaccia il resto
    civ:copie(L.filter(eCivile),b=>4*(1+.5*b.l)*intatto(b)*(io&&(b.con<0||!b.on)?.3:1)),
    mon:copie(L.filter(b=>PREG[b.t]),b=>PREG[b.t]*(b.t==='opera'?1+b.l:1)*intatto(b)),
    pot:(lv>=0?PCAST[Math.min(4,lv)]*(K?intatto(K):1):0)+L.reduce((a,b)=>a+(b.t==='outpost'?25*intatto(b):b.t==='rocca'?(20+10*b.l)*intatto(b):0),0)+(io?(S.cit||[]).reduce((a,q)=>a+(q.vas?[0,20,35,60][CITD[q.i].t]:0),0):0),
    cul:io?Object.keys(S.tech).length*1.5+S.court.length*15:Math.min(120,S.rv[i].step*.8),
    arm:6*Math.sqrt(Math.max(0,io?S.army||0:S.rv[i].mil))+(io?6*Math.sqrt(S.won||0):0)}}
let prC=null;
const presC=i=>{if(!prC||prC.s!==S||Math.abs(prC.t-S.time)>1.5)prC={s:S,t:S.time,v:{}};if(!prC.v[i]){const p=presParti(i);let n=0;for(const k in p)n+=p[k]=Math.round(p[k]);prC.v[i]={p,n}}return prC.v[i]};
function prestige(i){return presC(i).n}
const PVOCI={pop:'Popolo e palazzi',civ:'Botteghe e servizi',mon:'Piazze e monumenti',pot:'Castelli, feudi e vassalli',cul:'Saperi e artisti',arm:'Esercito e vittorie'};
const vociP=i=>{const p=presC(i).p;return Object.keys(PVOCI).map(k=>`<div class="row"><span class="f">${PVOCI[k]}</span><b>${p[k]}</b></div>`).join('')};
// quanto darebbe la prossima copia, e quanto dà un edificio già in piedi
const presPross=t=>PREG[t]*PCOPIA**S.b.filter(b=>b.t===t&&!b.dead).length;
const presDi=b=>{const L=S.b.filter(q=>q.t===b.t&&intatto(q)>0).sort((p,q)=>intatto(q)-intatto(p)||p.id-q.id),k=L.indexOf(b);return k<0?0:PREG[b.t]*PCOPIA**k*intatto(b)};
const famaN=p=>{let n=0;FAMA.forEach((f,i)=>{if(p>=f[0])n=i});return n}, presK=(i=-1)=>S.founded||i>=0?clamp(prestige(i)/PMAX,0,1):0;
// le grandi potenze hanno una fama antica; quella delle città dipende da grandezza ed esercito
const PREP={papa:1900,imp:2200,sar:2050}, citPre=q=>Math.round(60+livQ(q)*92+6*Math.sqrt(Math.max(0,q.mil))), famaT=p=>{const f=FAMA[famaN(p)][1];return f[0].toLowerCase()+f.slice(1)};
const presHap=()=>12*presK(), presAtt=()=>10*presK(), corG=c=>Math.round(c.g*(1-.4*presK())/10)*10;
// attacchi: più prestigio, meno tempo fra l'uno e l'altro e più uomini
const presGap=()=>lerp(1.25,.42,presK()), gapMin=()=>lerp(900,330,presK()), presPow=(i=-1)=>{const p=prestige(i);return 4+Math.min(p,900)/21+Math.max(0,p-900)/40};
// chi viene preso di mira dai pirati: ogni feudo pesa quanto il suo prestigio
function presMira(){const L=[-1,...alive()].map(i=>[i,Math.max(20,prestige(i))]);let q=Math.random()*L.reduce((a,l)=>a+l[1],0);for(const l of L)if((q-=l[1])<=0)return l[0];return -1}
const presTxt=()=>{const p=prestige(-1),n=famaN(p),nx=FAMA[n+1],k=presK();return`<div class="box"><b>${FAMA[n][1]}</b>${nx?`<div class="row"><span class="f">${pc((p-FAMA[n][0])/(nx[0]-FAMA[n][0]))}</span><b>${p} su ${nx[0]}</b></div>`:''}<div class="row"><span class="f">Felicità</span><b class="pos">+${n1(presHap())}</b></div><div class="row"><span class="f">Ondate di immigrati</span><b class="pos">+${Math.round(k*70)}%</b></div><div class="row"><span class="f">Compenso degli artisti a corte</span><b class="pos">−${Math.round(k*40)}%</b></div><div class="row"><span class="f">Un attacco ogni</span><b class="neg">${n1(Math.max(gapMin(),DIFF[S.diff].gap*presGap())/YEAR)} anni circa</b></div><div class="row"><span class="f">Forza degli assalitori</span><b class="neg">${Math.round(presPow()*DIFF[S.diff].k)}</b></div></div><h3>Da dove viene il tuo prestigio</h3><div class="box">${vociP(-1)}<small>Conta la varietà: ogni copia dello stesso edificio vale meno della precedente, e quelli danneggiati o fermi rendono poco. Case evolute e gente felice pesano di più.</small></div><div class="box"><small>I monumenti lo fanno crescere più di ogni altra cosa. La fama attira gente e talenti, ma anche nemici e rivali invidiosi.</small></div>`};
{const P0=UI.p_dip;UI.p_dip=function(){return P0.call(this).replace('<h3>Regni rivali</h3>',presTxt()+'<h3>Regni rivali</h3>').replace('<h3>Prestigio</h3>','<h3>Classifica del prestigio</h3>')}}
const punti=v=>v<1?n1(v):String(Math.round(v));
const presB=(t,b)=>PREG[t]?`<p class="mant">Prestigio della città: <b>+${punti(b?presDi(b):presPross(t))}</b></p>`:'';
{const R0=UI.p_reg;UI.p_reg=function(){const h=R0.call(this),i=this.reg;return i>=0&&S.rv[i]?.alive&&!S.rv[i].none?h+`<h3>Prestigio</h3>`+vociP(i):h}}
// le figure scolpite si preparano una alla volta mentre si gioca, così la scheda dei monumenti si apre subito
{let q=0;const f=()=>{if(S&&!S.demo&&S.founded&&q<DECORI.length&&!document.hidden){try{bico(DECORI[q])}catch(e){}q++}if(q<DECORI.length)setTimeout(f,q?1800:9000)};setTimeout(f,9000)}
