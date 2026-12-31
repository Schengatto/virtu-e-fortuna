// ESPERIENZA: chi combatte impara. Tre gradi, ognuno dà il 10% in più di vita e di attacco
const PXP=[150,450,1000], gradoM=u=>1+.1*(u.xl||0), GRADI=["Recruit","Seasoned","Veteran","Elite"];
function grado(u,l){l=clamp(l|0,0,3);const k=(1+.1*l)/gradoM(u);u.xl=l;u.max=Math.round(u.max*k);u.hp=Math.min(u.max,Math.round(u.hp*k))}
function impara(u,n){if(!u||u.foe||u.ally||u.dead||!(n>0))return;u.xp=(u.xp||0)+n;const l=u.xl||0;if(l<3&&u.xp>=PXP[l]){grado(u,l+1);if(!UI.mode)FX.float.push({x:u.x,z:u.z,t:0,c:'#ffd860'});for(let i=0;i<4;i++)puff(u.x+(Math.random()-.5)*.4,uY(u)+.5+Math.random()*.3,u.z+(Math.random()-.5)*.4,0,.5);if(S.sel.includes(u))UI.army()}}
{const H0=hurtU;hurtU=function(t,n,by,pz){const a=t.dead?0:t.hp;H0(t,n,by,pz);if(a>0&&t.foe&&by&&by.k)impara(by,Math.min(a,a-Math.max(0,t.hp))+(t.dead?15:0))}}
// ---- cure: infermeria e ospedale guariscono chi si ferma nella loro zona
const CURA=b=>3+b.l*1.5, infAtt=()=>S.b.filter(b=>b.t==='infirmary'&&b.w>0&&b.grow>=1&&!b.dead);
function curaTick(dt,o,lotta){for(const b of infAtt()){const x=bcx(b),z=bcz(b),r=srad(b);for(const u of o)if(!u.dead&&!u.brd&&u.hp<u.max&&Math.hypot(u.x-x,u.z-z)<r){u.hp=Math.min(u.max,u.hp+dt*CURA(b)*(lotta?.5:1));u.cu=S.time}}}
const inCura=u=>u.cu!==undefined&&S.time-u.cu<1.5&&u.hp<u.max;
UI.vetP=function(L){L=L.filter(u=>!u.ally);if(!L.length)return'';const c=[0,0,0,0];L.forEach(u=>c[u.xl||0]++);const f=L.filter(u=>u.hp<u.max-1).length,q=L.filter(inCura).length;let h='<div class="vet">'+[1,2,3].map(l=>`<span class="${c[l]?'':'no'}" title="${GRADI[l]}, health and attack +${l*10}%"><i>${'★'.repeat(l)}</i>${c[l]}</span>`).join('')+'</div>';
  if(f)h+=`<p class="ht">${q?(q===1?"1 soldier being treated.":q+" soldiers being treated."):infAtt().length?"You have wounded soldiers, bring them near an infirmary.":"You have wounded soldiers, a staffed infirmary treats them."}</p>`;return h};
{const D0=drawTags;drawTags=function(c){D0(c);if(!PLAY||CAM.sd>30)return;for(const u of S.u){if(u.dead||u.brd||!(u.xl||inCura(u)))continue;const s=scr(u.x,uY(u)+(U[u.k].cav?.95:.68)*(U[u.k].big||1),u.z);if(!s||s[0]<0||s[0]>VW||s[1]<0||s[1]>VH)continue;
  if(u.xl){c.font='700 11px sans-serif';const t='★'.repeat(u.xl),w=c.measureText(t).width;c.lineWidth=3;c.strokeStyle='#2b1c10';c.fillStyle='#ffd860';c.strokeText(t,s[0]-w/2,s[1]-5);c.fillText(t,s[0]-w/2,s[1]-5)}
  if(inCura(u)){const x=s[0]+17,y=s[1];c.fillStyle='#fff';c.fillRect(x-6,y-6,12,12);c.fillStyle='#3f9a3a';c.fillRect(x-1.7,y-4.5,3.4,9);c.fillRect(x-4.5,y-1.7,9,3.4)}}}}
