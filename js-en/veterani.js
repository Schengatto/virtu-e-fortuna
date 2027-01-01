// ESPERIENZA: chi combatte impara, ma il grado lo dà il signore. Ogni grado vale il 10% in più di vita e di attacco e una paga più alta di un quarto
const PXP=[300,1000,2400], PGR=.25, gradoM=u=>1+.1*(u.xl||0), GRADI=["Recruit","Seasoned","Senior","Veteran"], GRADIP=["Recruits","Seasoned","Senior","Veterans"];
function grado(u,l){l=clamp(l|0,0,3);const k=(1+.1*l)/gradoM(u);u.xl=l;u.max=Math.round(u.max*k);u.hp=Math.min(u.max,Math.round(u.hp*k))}
// i mercenari sono già uomini d'arme fatti e hanno un contratto fisso: non fanno carriera
const pronto=u=>!u.foe&&!u.ally&&!u.mz&&!u.dead&&(u.xl||0)<3&&(u.xp||0)>=PXP[u.xl||0];
let proT=-1e9,proS=null;
function impara(u,n){if(!u||u.foe||u.ally||u.mz||u.dead||!(n>0))return;const p=pronto(u);u.xp=(u.xp||0)+n;if(p||!pronto(u))return;
 if(proS!==S){proS=S;proT=-1e9}if(S.time-proT>60&&!S.tut){proT=S.time;emit("Some soldiers can rise in rank: pick their battalion to promote them.",'good',u.x,u.z)}if(S.sel.includes(u))UI.army()}
// la paga in più che chiedono i soldati promossi
const promPaga=L=>L.reduce((a,u)=>a+pagaU(u.k)*PGR,0);
function promuovi(L){L=L.filter(pronto);if(!L.length)return say("no soldier is ready for promotion");for(const u of L){grado(u,(u.xl||0)+1);if(!UI.mode)FX.float.push({x:u.x,z:u.z,t:0,c:'#ffd860'});for(let i=0;i<4;i++)puff(u.x+(Math.random()-.5)*.4,uY(u)+.5+Math.random()*.3,u.z+(Math.random()-.5)*.4,0,.5)}
 const G=[0,0,0,0];L.forEach(u=>G[u.xl]++);emit("Promoted: "+[1,2,3].filter(l=>G[l]).map(l=>G[l]+' '+(G[l]===1?GRADI:GRADIP)[l].toLowerCase()).join(', ')+'.','good');sfx('up');UI.army()}
Object.assign(UI.acts,{prom(){promuovi(S.sel)},promt(){promuovi(S.u)}});
const GALO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 13 12 5.500l7.500 7.500M4.500 20 12 12.500l7.500 7.500" fill="none" stroke="currentColor" stroke-width="3.600" stroke-linejoin="round"/></svg>';
UI.promB=function(L,a){const P=L.filter(pronto);if(!P.length)return'';return`<button class="prm" data-a="${a}">${GALO}<span><b>${P.length===1?"Promote to "+GRADI[(P[0].xl||0)+1].toLowerCase():"Promote "+P.length+" soldiers"}</b><small>Pay +${n1(promPaga(P))} per minute</small></span></button>`};
{const H0=hurtU;hurtU=function(t,n,by,pz){const a=t.dead?0:t.hp;H0(t,n,by,pz);if(a>0&&t.foe&&by&&by.k)impara(by,Math.min(a,a-Math.max(0,t.hp))+(t.dead?15:0))}}
// ---- cure: infermeria e ospedale guariscono chi si ferma nella loro zona
const CURA=b=>3+b.l*1.5, infAtt=()=>S.b.filter(b=>b.t==='infirmary'&&b.w>0&&b.grow>=1&&!b.dead);
function curaTick(dt,o,lotta){for(const b of infAtt()){const x=bcx(b),z=bcz(b),r=srad(b);for(const u of o)if(!u.dead&&!u.brd&&u.hp<u.max&&Math.hypot(u.x-x,u.z-z)<r){u.hp=Math.min(u.max,u.hp+dt*CURA(b)*(lotta?.5:1));u.cu=S.time}}}
const inCura=u=>u.cu!==undefined&&S.time-u.cu<1.5&&u.hp<u.max;
UI.vetP=function(L){L=L.filter(u=>!u.ally);if(!L.length)return'';const c=[0,0,0,0],M=L.filter(u=>!u.mz);M.forEach(u=>c[u.xl||0]++);const f=L.filter(u=>u.hp<u.max-1).length,q=L.filter(inCura).length;const mz=L.length-M.length,mm=mz?Math.max(1,Math.ceil((Math.min(...L.filter(u=>u.mz).map(u=>u.mz))-S.time)/MESE)):0;let h=mz?`<p><b>Mercenaries ${mz}</b><br>Months of contract left ${mm}</p>`:'';
  if(L.length===1&&M.length){const u=L[0],l=u.xl||0;h=`<div class="vet"><span>${l?`<i>${'★'.repeat(l)}</i>`:''}${GRADI[l]}</span></div>${l<3?`<div class="xpb" title="Experience towards the rank of ${GRADI[l+1].toLowerCase()}"><small>Experience ${Math.min(PXP[l],Math.floor(u.xp||0))} of ${PXP[l]}</small>${pc((u.xp||0)/PXP[l],'g')}</div>`:''}`}
  else if(M.length)h+='<div class="vet">'+[0,1,2,3].filter(l=>c[l]).map(l=>`<span title="${l?`${GRADIP[l]}: health and attack +${l*10}%, pay +${l*PGR*100}%`:"No rank"}">${l?`<i>${'★'.repeat(l)}</i>`:''}${c[l]} ${(c[l]===1?GRADI:GRADIP)[l].toLowerCase()}</span>`).join('')+'</div>';h+=this.promB(L,'prom');
  if(f)h+=`<p class="ht">${q?(q===1?"1 soldier being treated.":q+" soldiers being treated."):infAtt().length?"You have wounded soldiers, bring them near an infirmary.":"You have wounded soldiers, a staffed infirmary treats them."}</p>`;return h};
{const D0=drawTags;drawTags=function(c){D0(c);if(!PLAY||CAM.sd>46)return;const T=performance.now()/1000;for(const u of S.u){const pr=pronto(u);if(u.dead||u.brd||!(pr||CAM.sd<=30&&(u.xl||inCura(u))))continue;const s=scr(u.x,uY(u)+(U[u.k].cav?.95:.68)*(U[u.k].big||1),u.z);if(!s||s[0]<0||s[0]>VW||s[1]<0||s[1]>VH)continue;
  if(pr)segnoPro(c,s[0],s[1]-(u.xl?24:14)+Math.sin(T*4+u.id)*2);if(CAM.sd>30)continue;
  if(u.xl){c.font='700 11px sans-serif';const t='★'.repeat(u.xl),w=c.measureText(t).width;c.lineWidth=3;c.strokeStyle='#2b1c10';c.fillStyle='#ffd860';c.strokeText(t,s[0]-w/2,s[1]-5);c.fillText(t,s[0]-w/2,s[1]-5)}
  if(inCura(u)){const x=s[0]+17,y=s[1];c.fillStyle='#fff';c.fillRect(x-6,y-6,12,12);c.fillStyle='#3f9a3a';c.fillRect(x-1.7,y-4.5,3.4,9);c.fillRect(x-4.5,y-1.7,9,3.4)}}}}

// pronto per la promozione: due galloni d'oro su un tondo rosso, sopra la testa
function segnoPro(c,x,y){c.save();c.beginPath();c.arc(x,y,9.5,0,7);c.fillStyle='#8e1f2b';c.fill();c.lineWidth=2;c.strokeStyle='#ffe08a';c.stroke();c.lineWidth=2.6;c.lineJoin='round';for(const d of[-1.5,3.5]){c.beginPath();c.moveTo(x-4.5,y+d+1.5);c.lineTo(x,y+d-3);c.lineTo(x+4.5,y+d+1.5);c.stroke()}c.restore()}
{const W0=UI.p_war;UI.p_war=function(){const h=W0.call(this),b=this.promB(S.u,'promt');return b?h.replace('</h2>','</h2>'+b):h}}
