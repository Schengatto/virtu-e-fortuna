'use strict';
// PRESTIGIO: la fama del feudo. Nasce da gente, edifici, castelli, artisti e soprattutto monumenti; porta felicità, forestieri e talenti, ma anche nemici
const PREG={aiuola:1,statua:4,garden:3,fontana:10,piazza:10,parco:20,monumento:45,piazzona:65,arco:80,battistero:95,colosso:110,tempio:130,anfiteatro:180,chapel:4,academy:8,arena:5,rocca:25,outpost:20};
const FAMA=[[0,'Borgo sconosciuto'],[180,'Borgo rispettato'],[380,'Città nota'],[650,'Città illustre'],[1000,'Splendore d’Italia'],[1500,'Faro del Rinascimento']];
const PMAX=1500, monP=L=>L.reduce((a,b)=>a+(b.grow>=1&&!b.dead?(PREG[b.t]||0)*(1+(B[b.t].dec?0:b.l*.4)):0),0);
let prC=null;
function prestige(i){if(!prC||prC.s!==S||Math.abs(prC.t-S.time)>1.5)prC={s:S,t:S.time,v:{}};if(prC.v[i]!==undefined)return prC.v[i];const L=i<0?S.b:S.rv[i].b,H=i<0?HL():(L.find(b=>b.t==='hall')?.l??-1)+1;return prC.v[i]=Math.round((i<0?POP():rpop(i))+L.filter(b=>!B[b.t].line&&!B[b.t].dec).length*2+(i<0?S.army:S.rv[i].mil)*1.5+H*20+monP(L)+(i<0?S.court.length*12:0))}
const famaN=p=>{let n=0;FAMA.forEach((f,i)=>{if(p>=f[0])n=i});return n}, presK=(i=-1)=>S.founded||i>=0?clamp(prestige(i)/PMAX,0,1):0;
// le grandi potenze hanno una fama antica; quella delle città dipende da grandezza ed esercito
const PREP={papa:1900,imp:2200,sar:2050}, citPre=q=>Math.round(CITT[CITD[q.i].t][1]/45+q.mil*2), famaT=p=>{const f=FAMA[famaN(p)][1];return f[0].toLowerCase()+f.slice(1)};
const presHap=()=>12*presK(), presAtt=()=>10*presK(), corG=c=>Math.round(c.g*(1-.4*presK())/10)*10;
// attacchi: più prestigio, meno tempo fra l'uno e l'altro e più uomini
const presGap=()=>lerp(1.25,.42,presK()), gapMin=()=>lerp(900,330,presK()), presPow=(i=-1)=>4+prestige(i)/21;
// chi viene preso di mira dai pirati: ogni feudo pesa quanto il suo prestigio
function presMira(){const L=[-1,...alive()].map(i=>[i,Math.max(20,prestige(i))]);let q=Math.random()*L.reduce((a,l)=>a+l[1],0);for(const l of L)if((q-=l[1])<=0)return l[0];return -1}
const presTxt=()=>{const p=prestige(-1),n=famaN(p),nx=FAMA[n+1],k=presK();return`<div class="box"><b>${FAMA[n][1]}</b>${nx?`<div class="row"><span class="f">${pc((p-FAMA[n][0])/(nx[0]-FAMA[n][0]))}</span><b>${p} su ${nx[0]}</b></div>`:''}<div class="row"><span class="f">Felicità</span><b class="pos">+${n1(presHap())}</b></div><div class="row"><span class="f">Ondate di immigrati</span><b class="pos">+${Math.round(k*70)}%</b></div><div class="row"><span class="f">Compenso degli artisti a corte</span><b class="pos">−${Math.round(k*40)}%</b></div><div class="row"><span class="f">Un attacco ogni</span><b class="neg">${n1(Math.max(gapMin(),DIFF[S.diff].gap*presGap())/YEAR)} anni circa</b></div><div class="row"><span class="f">Forza degli assalitori</span><b class="neg">${Math.round(presPow()*DIFF[S.diff].k)}</b></div><small>I monumenti lo fanno crescere più di ogni altra cosa. La fama attira gente e talenti, ma anche nemici e rivali invidiosi.</small></div>`};
{const P0=UI.p_dip;UI.p_dip=function(){return P0.call(this).replace('<h3>Regni rivali</h3>',presTxt()+'<h3>Regni rivali</h3>').replace('<h3>Prestigio</h3>','<h3>Classifica del prestigio</h3>')}}
const presB=t=>PREG[t]?`<p class="mant">Prestigio della città: <b>+${PREG[t]}</b></p>`:'';
// le figure scolpite si preparano una alla volta mentre si gioca, così la scheda dei monumenti si apre subito
{let q=0;const f=()=>{if(S&&!S.demo&&S.founded&&q<DECORI.length&&!document.hidden){try{bico(DECORI[q])}catch(e){}q++}if(q<DECORI.length)setTimeout(f,q?1800:9000)};setTimeout(f,9000)}
