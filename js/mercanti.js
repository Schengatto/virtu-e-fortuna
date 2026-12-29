// Mercanti di passaggio: si commercia solo quando una nave è attraccata al porto o un carro è fermo al mercato.
// Ogni scalo riceve al massimo due visite l'anno; il mercante resta circa due mesi e tratta una quantità limitata di ogni merce.
const VIS_A=2,SOSTA=60;
const mvOf=b=>{const M=S.mv||(S.mv={}),v=M[b.id]||(M[b.id]={y:year(),n:0,t:S.time+40+Math.random()*40});if(v.y!==year()){v.y=year();v.n=0}return v};
const mvNuova=b=>{const v=mvOf(b);v.n++;v.t=S.time+YEAR*(.4+Math.random()*.25)};
const inVista=()=>hubs().filter(b=>b.ms>0),resta=(b,r)=>Math.max(0,hubLot(b)-(b.mq?.[r]||0));
// il mercante presente che offre il prezzo migliore per quella merce
const chiTratta=(r,buy)=>inVista().filter(b=>(r!=='spice'||b.t==='port')&&resta(b,r)>=1).sort((a,b)=>(hubPrice(a,r,buy)-hubPrice(b,r,buy))*(buy?1:-1))[0];
function merArriva(b,w){b.ms=w;b.mq={};b.dl=0;const g=hubDeal(b),c=Math.abs(b.x-CAM.sx)<22&&Math.abs(b.z-CAM.sz)<22;if(!c)sfx('coin');
  emit((b.t==='port'?'Una nave mercantile è attraccata al porto.':'Un carro di mercanti è arrivato al mercato.')+(Math.abs(g)>=1?' Affari conclusi: '+(g>0?'+':'−')+Math.round(Math.abs(g))+' monete.':' Puoi comprare e vendere dalla scheda Scambi finché resta.'),'good',bcx(b),bcz(b))}
function merVisite(){for(const b of hubs()){const v=mvOf(b);
  if(b.ms>0){b.ms--;if(b.ms>0&&b.ms%5===0)hubDeal(b);if(b.ms<=0){b.ms=0;b.mq=null}}
  if(b.dl>0&&--b.dl<=0){b.dl=0;if(b.t==='port')merArriva(b,SOSTA)}
  if(b.ms>0||b.dl>0||v.n>=VIS_A||S.time<v.t||fighting())continue;
  if(b.t==='port'){shipIn(b);b.dl=12}else{const c=caravan(b);if(!c){v.t=S.time+20;continue}c.deal=b.id;c.w0=SOSTA;b.dl=90}
  mvNuova(b)}}
// chi salva durante una visita la ritrova subito dopo il caricamento
const mvPack=()=>{const o={};for(const b of S.b)if(isHub(b)&&!b.o&&S.mv?.[b.id]){const v=S.mv[b.id],c=b.ms>0||b.dl>0;o[b.id]=[v.y,Math.max(0,v.n-(c?1:0)),Math.round(c?S.time+4:v.t)]}return o};
function mvLoad(d){S.mv={};if(d&&typeof d==='object')for(const k in d){const v=d[k];if(/^\d+$/.test(k)&&Array.isArray(v)&&v.length===3&&v.every(Number.isFinite))S.mv[k]={y:y0(v[0]),n:clamp(v[1],0,VIS_A),t:Math.min(v[2],S.time+YEAR)}}}
// scambio a mano con il mercante presente
function tradeNow(r,n){const buy=n>0;if(!inVista().length)return'nessun mercante in visita';if(r==='spice'&&!inVista().some(b=>b.t==='port')&&buy)return'le spezie arrivano solo via mare';const b=chiTratta(r,buy?1:0);if(!b)return'i mercanti presenti non trattano altra merce di questo tipo';let q=Math.min(Math.abs(n),resta(b,r));const p=hubPrice(b,r,buy?1:0);
  if(buy){if(S.gold<q*p)return'monete insufficienti';if((S.st[r]||0)+q>capOf(r))return CIBO.has(r)?'granaio pieno':'magazzino pieno';S.gold-=outG('acq',q*p);S.st[r]=(S.st[r]||0)+q;S.got[r]=(S.got[r]||0)+q}else{q=Math.min(q,Math.floor(S.st[r]||0));if(!q)return'niente da vendere';S.st[r]-=q;S.gold+=inG('comm',q*p)}
  b.mq[r]=(b.mq[r]||0)+q;return''}
const tdB=(r,c)=>{const b=chiTratta(r,c),L=RES[r].n;if(!b)return`<button disabled title="${L}">–</button>`;const q=Math.min(10,Math.floor(resta(b,r))),p=c?Math.ceil(hubPrice(b,r,1)*q):Math.floor(hubPrice(b,r,0)*q),no=c?S.gold<p:(S.st[r]||0)<1,t=(c?'Compra':'Vendi')+' '+q+': '+L+', '+p+' monete';return`<button data-a="${c?'buy':'sell'}" data-r="${r}" title="${t}" aria-label="${t}" ${no?'disabled':''}>${ic('coin')}<span>${c?'−':'+'}${p}</span></button>`};
const merQuando=b=>{const v=mvOf(b);if(b.ms>0)return(b.t==='port'?'Nave in porto, riparte fra ':'Carro al mercato, riparte fra ')+mesiT(b.ms);if(b.dl>0)return b.t==='port'?'Una nave sta entrando in porto':'Un carro è in viaggio verso il mercato';
  let t=v.t;if(v.n>=VIS_A){const m=12-monthN();t=Math.max(t,S.time+m*MESE)}return'Prossima visita fra '+(t-S.time<=30?'poco':'circa '+mesiT(t-S.time))};
const merRiga=b=>`<div class="need"><img class="i" src="${bico(b.t,b.l)}" alt=""><span>${B[b.t].lv[b.l]}<br><small>${merQuando(b)}</small></span><b>${mvOf(b).n} su ${VIS_A}</b></div>`;
// una moneta sopra lo scalo finché il mercante è presente
{const D0=drawTags;drawTags=function(c){D0(c);if(!S.founded||S.demo||CAM.sd>75)return;for(const b of S.b){if(!(b.ms>0)||b.o)continue;const s=scr(bcx(b),b.y+2.6+b.l*.35,bcz(b));if(!s||s[0]<-30||s[0]>VW+30||s[1]<0||s[1]>VH+30)continue;const x=s[0],y=s[1]-14;c.fillStyle='#3d2a14e8';c.beginPath();c.arc(x,y,15,0,7);c.fill();c.lineWidth=3;c.strokeStyle='#e5bd5c';c.beginPath();c.arc(x,y,15,-Math.PI/2,-Math.PI/2+6.2832*clamp(b.ms/SOSTA,0,1));c.stroke();c.drawImage(rico('coin').c,x-10,y-10,20,20)}}}
