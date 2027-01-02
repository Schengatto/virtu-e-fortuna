'use strict';
// SERVIZI: evolverli allarga sempre la zona coperta e rende più contente le case servite
const cas1=v=>(Math.round(v*10)/10+'').replace('.',',');
const svRag=(t,l)=>t==='garden'||t==='parco'?ragVerde(t,l):radT(t,l);
function ragVerde(t,l){return INFL[t][1]+l*2}
// felicità in più nelle case servite da edifici evoluti: conta il migliore di ogni servizio
const SVL_H=.8,SVL_M=5;
function svLivH(h){let t=0;for(const s in h.cov||{}){if(s==='market')continue;let m=0;for(const id of h.cov[s]){const b=S.by[id];if(b&&b.grow>=1&&(b.w>0||!B[b.t].w)&&b.l>m)m=b.l}t+=m}return Math.min(SVL_M,t*SVL_H)}
{const G0=UI.gain;UI.gain=function(t,l){let o=G0.call(this,t,l);if(!SVZ.has(t))return o;o=o.filter(x=>x!=='raggio più ampio');o.unshift(`copre ${cas1(svRag(t,l+1))} caselle invece di ${cas1(svRag(t,l))}`);if(B[t].sv)o.splice(1,0,'case servite più felici');return o}}
{const C0=UI.compatta;UI.compatta=function(b){const h=C0.call(this,b);if(!SVZ.has(b.t)||b.site&&!b.site.up)return h;const q=`<div><small>Copertura</small><b>${cas1(svRag(b.t,b.l))} caselle</b></div>`;return h.includes('<div class="pkd">')?h.replace('<div class="pkd">','<div class="pkd">'+q):h.replace('<div class="act">','<div class="pkd">'+q+'</div><div class="act">')}}
{const D0=UI.disturbo;UI.disturbo=function(b){let h=D0.call(this,b);if(SVZ.has(b.t)&&b.t!=='garden'){const q=b.l<MAXLV(b.t);h=`<p><b>Copre ${cas1(svRag(b.t,b.l))} caselle intorno.</b>${q?' Al livello successivo '+cas1(svRag(b.t,b.l+1))+'.':''}</p>`+h}return h}}
