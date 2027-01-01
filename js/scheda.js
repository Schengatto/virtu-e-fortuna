// Scheda compatta degli edifici sul telefono e anello di avanzamento sopra chi addestra soldati o vara navi
UI.pk=1; // 1 = compatta, 0 = completa: vale per tutti gli edifici finché il giocatore non la cambia
UI.pkOk=function(){return!!(this.mob&&!this.land&&this.panel==='b'&&this.sel&&!this.sel.o)};
UI.pkOn=function(){return this.pkOk()&&!!this.pk};
UI.acts.pkx=function(){UI.pk=UI.pk?0:1;sfx('click');UI.side(1);if(!UI.pk)$('side').scrollTop=0};
// a che punto è l'addestramento o il varo: [parte fatta, quanti in coda, immagine]
const codaDi=b=>b.grow<1||b.site?null:b.q?.length?[clamp((b.qt||0)/U[b.q[0]].t,0,1),b.q.length,b.q[0],0]:b.cq?.length?[clamp(1-(b.cqt??NAVI[b.cq[0]].t)/NAVI[b.cq[0]].t,0,1),b.cq.length,b.cq[0],1]:null;
// contatore degli abitanti sopra l'immagine della casa: verde se è piena, rosso se è vuota
const abitBox=b=>{if(b.t!=='house'||b.site&&!b.site.up)return'';const n=Math.floor(b.n+.01),c=TIERS[b.l].cap,t='Abitanti: '+n+' su '+c;return`<span class="abit ${n>=c?'pieno':n<1?'vuoto':''}" title="${t}" aria-label="${t}" role="img"><i style="width:${Math.min(100,n/c*100)}%"></i><img src="${rico('pop').u}" alt=""><b>${n}</b><small>/ ${c}</small></span>`};
UI.compatta=function(b){const d=B[b.t],mx=MAXLV(b.t),n=d.lv?d.lv[b.l]:d.n,nuovo=b.site&&!b.site.up,cm=v=>v.toFixed(1).replace('.',','),D=[],dato=(t,v,k='')=>D.push(`<div class="${k}"><small>${t}</small><b>${v}</b></div>`),q=codaDi(b),hp=b.hp/maxHp(b);let av='',bt='',nota='';
  const why=b.fire>0?'In fiamme.':b.site?siteWhy(b)||'':b.why&&b.why!=='off'?(b.why.startsWith('in:')?'Manca '+RES[b.why.slice(3)].n.toLowerCase()+'.':WHY[b.why]):b.con<0&&!d.line&&!d.trap&&b.t!=='gate'?WHY.road:!b.on?'Edificio fermo.':'';
  if(b.site){const s=b.site,p=siteReady(s)?s.work/s.tot:sumO(s.got)/Math.max(1,s.m);av=`<div class="pkb"><span>${s.smo?'Smontaggio':siteReady(s)?(s.up?'Evoluzione in corso':'In costruzione'):'Arrivano i materiali'}</span>${pc(p,siteReady(s)?'g':'')}<b>${Math.floor(clamp(p,0,1)*100)}%</b></div>`}
  else if(q)av=`<div class="pkb"><img src="${q[3]?naveT(q[2]):uico(q[2])}" alt=""><span>${q[3]?NAVI[q[2]].n:U[q[2]].n}${q[1]>1?', '+q[1]+' in coda':''}</span>${pc(q[0],'g')}<b>${Math.floor(q[0]*100)}%</b></div>`;
  if(!nuovo){
    if(b.t==='house'){const T=TIERS[b.l];dato(T.n,Math.floor(b.n)+' su '+T.cap);dato('Felicità',Math.round(b.hap)+'%',b.hap<40?'neg':'');dato('Bisogni',Math.round(b.sat*100)+'%',b.sat<.5?'neg':'')}
    if(b.t==='fisher'&&b.pe>=0)dato('Riserva',pesN(b.pe)+' su '+PES_MAX);if(b.t==='castle')dato('Tesoro',fm(S.gold));if(d.dec||b.t==='garden')dato('Zona gradita','+'+Math.round(INFL[b.t][0]*(1+b.l*.3)));if(PREG[b.t]&&!b.o)dato('Prestigio','+'+punti(presDi(b)));if(b.t==='port')dato('Navi',S.fl.length+' su '+fleetMax(b.l));
    if(d.o)dato('Resa al minuto',cm(perMin(b)));if(d.rng){dato('Danno',d.dmg[b.l]);if(!d.w)dato('Gittata',(''+d.rng[b.l]).replace('.',','))}
    if(TRAIN(b).length&&!d.rng)dato('Liberi da arruolare',S.free);
    if(d.w)D.push(`<div class="pkw"><button class="q" data-a="want" data-v="-1" aria-label="Meno lavoratori">−</button><span><small>${nomeL(b)}</small><b>${b.w} su ${b.want}</b></span><button class="q" data-a="want" data-v="1" aria-label="Più lavoratori">+</button></div>`);
    if(b.t!=='house'&&(hp<.995||D.length<2))dato('Vita',Math.round(hp*100)+'%',hp<.5?'neg':'')}
  if(b.site){bt=`<button class="pri" data-a="site" data-v="first" ${queuePos(b)===1?'disabled':''}>${queuePos(b)===1?'Primo in coda':'Costruisci per primo'}</button><button data-a="site" data-v="stop">${UI.rz===-b.id?'Confermi?':'Annulla'}</button>`}
  else{if(b.l<mx){const k=upCost(b.t,b.l),hq=hreq(b.t,b.l),no=b.t==='house'?houseReady(b):b.t==='hall'?'non serve più: ora comanda il castello':HL()<hq?'serve il castello di livello '+hq:techWhy(b,b.l)||(b.t==='castle'&&hallNeeds(b).length?'mancano dei requisiti, vedi i dettagli':'');bt+=`<button class="pri" data-a="up" ${no||!canPay(k)?'disabled':''}>Evolvi</button>`;nota=no?`<small class="pkn">Non ancora: ${no}.</small>`:`<div class="pkc"><small>Evolvere costa</small>${costH(k)}</div>`}else nota='<small class="pkn">Livello massimo raggiunto.</small>';
    if(b.fire>0&&!S.b.some(q=>q.t==='pompieri'))bt+='<button data-a="gopom">Pompieri</button>';if(hp<.995&&!noFix(b))bt+=`<button data-a="fix">Ripara, ${Math.ceil((maxHp(b)-b.hp)*.12)}${ic('coin')}</button>`;
    bt+=this.spBt(b);if(b.t!=='castle'&&(b.t!=='hall'||keep()))bt+=`<button data-a="raze">${this.rz===b.id?'Confermi?':'Demolisci'}</button>`}
  return`<div class="pkh"><span class="pki"><img src="${bico(b.t,b.l)}" alt="">${abitBox(b)}</span><div><h2>${n}</h2><div class="lvl">${nuovo?'In costruzione':!mx?B[b.t].dec?'Decorazioni':'':Array.from({length:mx+1},(_,i)=>`<i class="pip ${i<=b.l?'y':''}"></i>`).join('')+` Livello ${b.l+1} di ${mx+1}`}</div></div></div>${why?`<p class="warn">${why}</p>`:''}${av}${D.length?`<div class="pkd">${D.join('')}</div>`:''}${nota}<div class="act">${bt}<button data-a="pkx">Dettagli</button></div>`};
// trascinare la maniglia: in su apre i dettagli, in giù li richiude o chiude la scheda
{let y0=null;const e=$('side');e.addEventListener('pointerdown',v=>{y0=UI.pkOk()&&(v.target.id==='grab'||UI.pk&&!v.target.closest('button'))?v.clientY:null});addEventListener('pointerup',v=>{if(y0===null)return;const d=v.clientY-y0;y0=null;if(!UI.pkOk()||Math.abs(d)<36)return;UI.held=0;if(d<0){if(UI.pk)UI.acts.pkx()}else if(UI.pk)UI.acts.close();else UI.acts.pkx()});addEventListener('pointercancel',()=>y0=null)}
// anello attorno al ritratto del soldato (o della nave) che si sta preparando
const uCan=k=>{uico(k);return Thumb('u'+k).c},naveCan=t=>{const c=naveCan.c||(naveCan.c={});if(!c[t]){c[t]=new Image();c[t].src=naveT(t)}return c[t]};
{const D0=drawTags;drawTags=function(c){D0(c);if(!S.founded||CAM.sd>75)return;const r=clamp(560/CAM.sd,13,21);
  for(const b of S.b){const q=codaDi(b);if(!q)continue;const s=scr(bcx(b),b.y+(b.t==='castle'||b.t==='rocca'?KAST_H[b.l]-.4:1.9+b.l*.3),bcz(b));if(!s||s[0]<-30||s[0]>VW+30||s[1]<-20||s[1]>VH+60)continue;
    const w=b.why||(b.con<0?'road':''),x=s[0],y=s[1]-r-10-(w&&w!=='off'&&w!=='full'&&w!=='max'&&w!=='min'?34:0),im=q[3]?naveCan(q[2]):uCan(q[2]),R=r+3;
    c.save();c.fillStyle='#2b1c10';c.beginPath();c.arc(x,y,r+6.5,0,7);c.fill();c.beginPath();c.moveTo(x-6,y+r+4);c.lineTo(x+6,y+r+4);c.lineTo(x,y+r+13);c.fill();
    c.fillStyle='#fff6df';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.lineWidth=4.5;c.strokeStyle='#6d563a';c.beginPath();c.arc(x,y,R,0,7);c.stroke();
    if(q[0]>.005){c.strokeStyle='#8fdc55';c.lineCap='round';c.beginPath();c.arc(x,y,R,-Math.PI/2,-Math.PI/2+q[0]*Math.PI*2);c.stroke()}
    c.beginPath();c.arc(x,y,r,0,7);c.clip();if(im&&(im.width||im.naturalWidth)){const z=q[3]?1.05:1.5;c.drawImage(im,x-r*z,y-r*z,r*2*z,r*2*z)};c.restore();
    if(q[1]>1){const X=x+r*.85,Y=y-r*.85;c.fillStyle='#a3200f';c.beginPath();c.arc(X,Y,9.5,0,7);c.fill();c.strokeStyle='#fff3d8';c.lineWidth=1.8;c.stroke();c.fillStyle='#fff';c.font='800 14px "Alegreya Sans",sans-serif';const t=''+q[1],m=c.measureText(t).width;c.fillText(t,X-m/2,Y+4.8)}}}}
