// Scheda Regni: solo diplomazia. Elenco delle potenze, poi un'udienza per ciascuna con umore, ragioni e mosse possibili.
// Le merci si comprano e si vendono solo dalla scheda Scambi e con le rotte.
// ---- figure dei governanti
const OROC='#e0b04a',hatCor=g=>{g.ell(0,.488,0,.067,.071,.07,.074,.034,12,OROC);for(let i=0;i<8;i++){const a=i*.785;g.cyl(Math.cos(a)*.068,.52,Math.sin(a)*.072,.014,0,.045,5,OROC,9,0);if(i%2===0)g.ball(Math.cos(a)*.072,.505,Math.sin(a)*.076,.008,.01,.008,'#b5301c',9,5,3)}},
 hatDoge=c=>g=>{g.ell(0,.485,0,.067,.071,.069,.073,.026,12,OROC);g.ball(0,.52,-.008,.068,.05,.072,c,9,10,6);g.ball(0,.565,-.045,.036,.055,.036,c,9,8,5);g.ball(0,.615,-.058,.013,.013,.013,OROC,9,6,4)},
 hatTiara=g=>{g.ell(0,.486,0,.066,.07,.052,.056,.12,12,'#f6f1e4');g.ball(0,.61,0,.05,.045,.054,'#f6f1e4',9,9,5);for(const[y,r]of[[.49,.069],[.54,.063],[.59,.057]])g.ell(0,y,0,r,r*1.05,r,r*1.05,.016,12,OROC);g.cyl(0,.65,0,.007,.007,.05,5,OROC,9);g.box(0,.675,0,.034,.01,.01,OROC,9)},
 hatMitra=g=>{g.ell(0,.486,0,.066,.056,.05,.03,.09,10,'#f6f1e4');g.ell(0,.576,0,.05,.03,.004,.006,.08,10,'#f6f1e4');g.ell(0,.487,0,.069,.059,.067,.057,.02,10,OROC);g.box(0,.51,.045,.014,.12,.01,OROC,9)};
const LEAD={
 duca:c=>({c,arm:'#efe6d0',trim:P.gd,skirt:1,hat:zazz(c,'#2a1c18'),cape:'#3a2030',extra:collana(),beard:'#4a3020',hair:'#4a3020'}),
 signore:c=>({c,arm:c,trim:P.gd,skirt:1,hat:zazz('#a32a2a','#7a1c1c'),extra:collana(),hair:'#2a1c14'}),
 re:c=>({c,arm:'#efe6d0',trim:P.gd,skirt:1,hat:hatCor,cape:'#8f1f2f',extra:collana(),beard:'#6b4226',hair:'#6b4226',long:1}),
 doge:c=>({c:'#d9b25a',arm:'#d9b25a',trim:'#f6f1e4',skirt:1,hat:hatDoge(c),cape:c,extra:collana(),beard:'#e6e0d2',hair:'#e6e0d2'}),
 capitano:c=>({c,arm:'#aeb8c1',plate:1,cape:c,h:'none',extra:collana(),hair:'#1f1612',beard:'#1f1612'}),
 anziano:c=>({c:'#3a2a35',arm:'#3a2a35',trim:c,skirt:1,hat:zazz(c,'#1f1b28'),extra:collana(),beard:'#b5a996',hair:'#b5a996'}),
 papa:()=>({c:'#f6f1e4',arm:'#f6f1e4',trim:P.gd,skirt:1,hat:hatTiara,cape:'#a32a2a',extra:collana(),hair:'#cfc6b6'}),
 vescovo:c=>({c:'#f6f1e4',arm:'#f6f1e4',trim:P.gd,skirt:1,hat:hatMitra,cape:c,extra:collana(),hair:'#8a8078'}),
 imp:()=>({c:'#2a2420',arm:'#d8a43a',trim:P.gd,skirt:1,hat:hatCor,cape:'#2a2420',extra:collana(),beard:'#8a3a1c',hair:'#8a3a1c',long:1}),
 sultano:()=>({c:'#2f7a5a',arm:'#efe6d0',trim:P.gd,skirt:1,hat:turban('#f4ecd8'),cape:'#7a2f2a',sk:'#b98a62',beard:'#1f1612'})};
const leadImg=(k,c)=>Thumb('ld'+k+c,()=>{const g=new Geo();g.ao=0;g.push(0,0,0,.35);man(g,LEAD[k](c));g.pop();return g},1.02,230).u;
const leadR=i=>({'#3f7a3a':'duca','#86215c':'doge','#d08a1b':'re','#6f5aa8':'signore','#2f6fa8':'doge'}[REALMS[i].c]||'duca'),
 LEADC={torino:'duca',mantova:'signore',bologna:'signore',lucca:'anziano',siena:'signore',perugia:'capitano',rimini:'capitano',ferrara:'duca',urbino:'capitano',ancona:'anziano',aquila:'anziano',taranto:'duca',palermo:'capitano',cagliari:'capitano',trento:'vescovo',ragusa:'anziano',milano:'duca'};
// ---- umore: parola, colore e battuta. 0 guerra, 1 ostile, 2 freddo, 3 cordiale, 4 amico, 5 alleato
const umoreN=(v,w,p)=>w?0:p===2?5:v<-20?1:v<20?2:v<55?3:4,UMC=['#a52a17','#b5532a','#8a7a4a','#5f8a3a','#3f7f3a','#2a6fa0'];
const BATT=[ // riga 0 sovrani miti, riga 1 sovrani bellicosi
 ["“We did not want this war, but we shall know how to end it.”","“Your merchants would do well to stay away.”","“We are listening. What brings you to our court?”","“It is always a pleasure to receive your envoys.”","“Your friendship honours our house.”","“Your enemies are ours too.”"],
 ["“My bombards will speak for me.”","“You have some nerve showing up here.”","“Be brief. My time costs as much as an army.”","“You have learned to command respect. Let us talk.”","“With people like you a victory can be shared.”","“Tell me where to march and we shall march together.”"]];
const BATP={papa:["“The Church remembers those who neglect her.”","“Peace be with you, my child.”","“Your offerings have not gone unnoticed in heaven or in Rome.”"],imp:["“The Alps do not stop my landsknechts.”","“Italy is a garden without a master. For now.”","“The emperor knows a prudent vassal when he sees one.”"],sar:["“Your coasts are long and your towers few.”","“The sea is wide. Speak.”","“Our galleys will salute your flag.”"]};
// ---- pezzi di interfaccia
const tacca=(v,n)=>`<s style="left:${(clamp(v,-100,100)+100)/2}%" title="${n}"></s>`;
const relBar=(v,T='')=>`<div class="rbar"><i style="left:${v<0?(v+100)/2:50}%;width:${Math.abs(v)/2}%;background:${v<0?'#b5442a':'#5f8a3a'}"></i>${T}<u style="left:${(clamp(v,-100,100)+100)/2}%"></u></div>`;
const eroe=o=>`<button class="ind" data-a="rback">All realms</button><div class="ud" style="--rc:${o.c}"><img class="ld" src="${o.img}" alt=""><div>${o.ban?`<img class="ub" src="${o.ban}" alt="">`:''}<h2>${o.n}</h2><small>${o.capo}</small><b class="um" style="background:${o.uc}">${o.um}</b></div></div><p class="bat">${o.q}</p><div class="row"><span class="f">Prestige<br><small>${FAMA[famaN(o.p)][1]}</small></span><b>${o.p}</b></div><div class="row"><span class="f">Relations</span><b>${sgn(o.v)||0}</b></div>${relBar(o.v,o.t)}`;
const mossaB=(a,t,s,no,x='',cl='')=>`<button class="ms ${cl}" ${a} ${no?'disabled':''} ${x}><b>${t}</b><small>${no&&no!==1?no[0].toUpperCase()+no.slice(1):s}</small></button>`;
const cartaR=(a,o)=>`<button class="rc" style="--rc:${o.c}" ${a}><img src="${o.img}" alt=""><span class="f"><b>${o.n}</b><small>${o.capo}</small>${o.liv?`<small class="pre">Level <b>${o.liv}</b></small>`:''}<small class="pre">Prestige <b>${o.p}</b>, ${famaT(o.p)}</small>${relBar(o.v)}</span><b class="um" style="background:${o.uc}">${o.um}</b></button>`;
const Mai=s=>s[0].toUpperCase()+s.slice(1);
const infoR=i=>{const r=REALMS[i],v=S.rel[i],u=umoreN(v,S.war[i],S.pact[i]);return{n:r.n,capo:Mai(r.r),c:r.c,img:sovImg(r.fz)||leadImg(leadR(i),r.c),ban:banImg(RBAN[i],60,72),v,um:relName(i),p:prestige(i),uc:UMC[u],q:BATT[r.ag>.5?1:0][u]}};
const infoP=q=>{const o=POT[q.k],v=S.po[q.k].r,n=v<-20?0:v<20?1:v<55?2:3;return{n:o.n,capo:o.t,c:o.c,img:sovImg(q.k)||leadImg({papa:'papa',imp:'imp',sar:'sultano'}[q.k],o.c),v,um:["Hostile","Cool","Cordial","Friendly"][n],p:PREP[q.k],uc:UMC[n+1],q:BATP[q.k][n>1?2:n]}};
const infoC=q=>{const D=CITD[q.i],u=q.vas?3:umoreN(q.r,q.war,q.p);return{n:D.isl,capo:Mai(D.r),c:D.c,img:sovImg(D.k)||leadImg(LEADC[D.k]||'signore',D.c),ban:citBan(q.i).src,v:q.r,um:citRN(q),p:citPre(q),uc:UMC[u],q:BATT[D.ag>.5?1:0][u],liv:livQ(q)}};
// ---- elenco
UI.p_dip=function(){const ord=[-1,0,1,2].filter(i=>i<0||S.rv[i].alive&&!S.rv[i].none).sort((a,b)=>prestige(b)-prestige(a)),mx=Math.max(1,prestige(ord[0])),vai=this.viaggi();
 let h="<h2>Realms</h2>"+vai+"<h3>Prestige</h3>"+ord.map((i,k)=>`<div class="row prs"><b>${k+1}</b><span class="n">${i<0?esc(S.name):REALMS[i].isl}</span><span class="f"><span class="bar" style="display:block"><i style="width:${prestige(i)/mx*100}%;background:${i<0?P.lap:REALMS[i].c}"></i></span></span><b>${prestige(i)}</b></div><div class="prn">${FAMA[famaN(prestige(i))][1]}</div>`).join('');
 const R=[0,1,2].filter(i=>!S.rv[i].none);if(R.length)h+="<h3>Rival realms</h3>"+R.map(i=>S.rv[i].alive?cartaR(`data-a="ud" data-v="r" data-i="${i}"`,infoR(i)):`<p><b>${REALMS[i].n}</b> has fallen.</p>`).join('');
 const L=COPPIE.map(([a,b],k)=>vivo(a)&&vivo(b)?`<div class="fw"><img src="${banImg(RBAN[a],40,48)}" alt=""><img src="${banImg(RBAN[b],40,48)}" alt=""><span class="f">${REALMS[a].isl} and ${REALMS[b].isl}</span><b style="${S.fw[k]?'color:var(--bad)':''}">${Mai(frName(S.fr[k],S.fw[k]))}</b></div>`:'').join('');if(L)h+="<h3>Between the realms</h3>"+L;
 if(S.pot?.length)h+="<h3>Great powers</h3>"+S.pot.map((q,i)=>cartaR(`data-a="ud" data-v="p" data-i="${i}"`,infoP(q))).join('');
 if(S.cit?.length)h+="<h3>Cities of Italy</h3><p>Free cities with their own walls and army. The nearest are at the top.</p>"+S.cit.map((q,i)=>[q,i,citLon(q)]).sort((a,b)=>(b[0].war?1:0)-(a[0].war?1:0)||a[2]-b[2]).map(([q,i])=>cartaR(`data-a="citv" data-i="${i}"`,infoC(q))).join('');
 return h};
UI.viaggi=function(){return EV().filter(e=>e.st!=='back'&&e.st!=='wait').map(e=>`<div class="amb"><img src="${uico(e.own?'ambp':'amb_'+e.i)}" alt="" style="width:44px;height:44px"><span>${e.own?"Your envoy is going to "+(e.dst?e.dn:REALMS[e.i].isl)+': '+e.nome.toLowerCase():"An envoy from "+REALMS[e.i].isl+" is on the way"}</span></div>`).join('')};
// ---- udienza con un regno rivale
function ragioni(i){const R=REALMS[i],o=[],p=(t,s)=>o.push([t,s]);if(S.war[i])p("You are at war",-1);if(R.base>=10)p("Well disposed towards you by nature",1);else if(R.base<=-10)p("Distrusts you by nature",-1);if(S.pact[i]===2)p("You are allies",1);else if(S.pact[i])p("You have a treaty",1);if(TK('orat')&&!S.war[i])p("Your envoy resides at court",1);
 if(!S.war[i]&&!S.pact[i]&&R.ag>.7&&S.army<S.rv[i].mil*.4&&S.time>(S.peace||0))p("Your army is weak and they take advantage",-1);COPPIE.forEach((c,k)=>{if(!c.includes(i))return;const j=c[0]===i?c[1]:c[0];if(S.fw[k]&&S.pact[j]===2)p("You are allied with "+REALMS[j].isl+", their enemy",-1)});return o}
UI.p_reg=function(){const i=this.reg;if(!(i>=0)||!S.rv[i]?.alive||S.rv[i].none)return"<h2>Realms</h2><button class=\"ind\" data-a=\"rback\">All realms</button><p>The realm has fallen.</p>";const o=infoR(i),R=REALMS[i],q=S.rv[i],w=S.war[i],p=S.pact[i],via=EV().some(e=>e.own&&!e.dst&&e.i===i),no=(c,j)=>via?"Your envoy is already on the way":dipPre(i,c,j),m=(c,t,s,j,cl)=>mossaB(`data-a="amb" data-v="${c}" data-i="${i}"${j!==undefined?` data-j="${j}"`:''}`,t,s,no(c,j),'',cl);
 o.t=w?'':(p<1?tacca(pactMin(1),"Treaty"):'')+(p<2?tacca(pactMin(2),"Alliance"):'');
 let h=eroe(o);if(!w&&p<2)h+=`<p class="sog">${p<1?`Treaty from ${sgn(pactMin(1))}, alliance from ${sgn(pactMin(2))}.`:`Alliance from ${sgn(pactMin(2))}.`}</p>`;
 const Q=ragioni(i),D=this.dipLog(i);h+=`<h3>What weighs on relations</h3><p>${R.d}</p>`+(Q.length?`<ul class="rag">${Q.map(([t,s])=>`<li class="${s>0?'up':'dn'}">${t}</li>`).join('')}</ul>`:'')+D;
 h+=`<div class="tiles"><div>Prestige<b>${prestige(i)}</b></div><div>Army<b>${q.mil<8?"Few soldiers":q.mil<20?"Fair":"Large"}</b></div><div>Inhabitants<b>${fm(Math.round(rpop(i)))}</b></div>${COPPIE.map((c,k)=>{if(!c.includes(i))return'';const j=c[0]===i?c[1]:c[0];return vivo(i)&&vivo(j)?`<div>With ${REALMS[j].isl}<b style="${S.fw[k]?'color:var(--bad)':''}">${Mai(frName(S.fr[k],S.fw[k]))}</b></div>`:''}).join('')}</div>`;
 const dn="relations "+sgn(relUp((w?4:9)*(1+.6*TK('doni')+EF('doni'))));
 h+="<h3>Friendship</h3><div class=\"mss\">"+m('gift',"Send a gift",giftC()+" coins, "+dn);
 if(w)h+=m('peace',"Negotiate peace",peaceCost(i)+" coins",undefined,'pri');else{if(p<1)h+=m('pact',"Propose a treaty",pactCost(1)+" coins. Better prices on routes and relations that grow on their own");else if(p<2)h+=m('pact',"Propose an alliance",pactCost(2)+" coins. Sends reinforcements when you are attacked");if(p===2)h+=m('aid',"Ask for reinforcements","Nine soldiers until the next battle, relations −4")}h+='</div>';
 const A=COPPIE.map((c,k)=>[c,k]).filter(([c])=>c.includes(i)&&vivo(i)&&vivo(c[0]===i?c[1]:c[0]));
 if(A.length&&!w)h+="<h3>Intrigue</h3><div class=\"mss\">"+A.map(([c,k])=>{const j=c[0]===i?c[1]:c[0],n=REALMS[j].isl;return S.fw[k]?m('mediate',"Mediate peace with "+n,medG()+" coins, both sides like it",j):m('incite',"Incite against "+n,incG()+" coins, but you may be found out",j)}).join('')+'</div>';
 h+="<h3>Pressure</h3><div class=\"mss\">"+(w?'':m('demand',"Demand tribute",S.army>q.mil*1.4&&S.army>8?"Your army is frightening, relations −14":"Your army is too weak to scare them, relations −10")+m('war',this.wq===''+i?"Confirm war?":"Declare war","Relations collapse and the other realms take note",undefined,'gu'))+(w?"<p>You are at war. Conquer their castle or negotiate peace.</p>":'')+'</div>';
 h+=`<div class="act"><button data-a="regm">Show on the map</button></div><p><small>Messages travel with an envoy: they take effect when he arrives.</small></p>`;return h};
UI.acts.ud=function(d){const i=+d.i;UI.sel=null;UI.ship=null;if(d.v==='r'){UI.reg=i;UI.panel='reg'}else{UI.pot=S.pot[i];UI.panel='pot'}sfx('click');UI.side(1);UI.rail();$('side').scrollTop=0};
UI.acts.rback=function(){UI.panel='dip';sfx('click');UI.side(1);UI.rail();$('side').scrollTop=0};
UI.acts.regm=function(){const i=UI.reg,c=S.rv[i]?.b.find(b=>b.t==='castle')||null,e=W.I[i+1];CAM.x=c?bcx(c):e.wx;CAM.z=c?bcz(c):e.wz;CAM.d=Math.max(CAM.d,30)};
// ---- udienza con una grande potenza: stesso stile, mosse di prima
{const P0=UI.p_pot;UI.p_pot=function(){const q=this.pot;if(!POT[q?.k])return'';const h=P0.call(this),k=h.indexOf('</div>',h.indexOf('class="row"')),r=h.slice(k+6).replace(/^<div class="bar[^>]*>.*?<\/div>/,'');return eroe(infoP(q))+`<p>${POT[q.k].d}</p>`+r}}
// la scheda aperta tiene acceso il pulsante Regni
{const R0=UI.rail;UI.rail=function(){const p=this.panel;if(p==='reg'||p==='pot'||p==='cit'){this.panel='dip';try{return R0.call(this)}finally{this.panel=p}}return R0.call(this)};
 const O0=UI.open;UI.open=function(p){if(p==='dip'&&['reg','pot','cit'].includes(this.panel)){this.panel=null}return O0.call(this,p)}}
